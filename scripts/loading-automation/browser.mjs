// Exercise real built pages with delayed/failed local resources, without changing
// response headers, preview permissions, or the production readiness protocol.
import assert from 'node:assert/strict'
import { mkdirSync, writeFileSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright'

const base = (process.env.LOADING_BASE_URL || 'http://127.0.0.1:4349').replace(/\/$/, '')
const out = process.env.LOADING_OUTPUT || '.audit/loading-skeleton'
const results = []
const startedAt = new Date().toISOString()
const pages = ['/', '/chronobee', '/chronobee/privacy', '/chronobee/support', '/vole', '/qnoto', '/niukx', '/wukong-code', '/wukong-git-graph', '/image-inspirer', '/pangu-distill', '/motion-prompt', '/block-hoops', '/spider-turret']
const locales = ['', '/zh-TW', '/en']
mkdirSync(out, { recursive: true })
let server, browser

async function run(name, callback) {
  const start = performance.now()
  try {
    await callback()
    results.push({ name, status: 'passed', durationMs: Math.round(performance.now() - start) })
    console.log('Passed: ' + name)
  } catch (error) {
    results.push({ name, status: 'failed', error: String(error), durationMs: Math.round(performance.now() - start) })
    console.error('FAILED: ' + name + ' ' + error)
  }
}

async function context(width = 1280, locale = '', extra = {}) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, ...extra })
  const page = await ctx.newPage()
  page.setDefaultTimeout(15_000)
  page.setDefaultNavigationTimeout(30_000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  return { ctx, page, errors, locale, width }
}

async function state(page, selector, expected) {
  await page.waitForFunction(({ selector, expected }) => document.querySelector(selector)?.getAttribute('data-loading-state') === expected, { selector, expected })
}

async function feedbackVisible(page, selector) {
  await page.waitForFunction(selector => {
    const el = document.querySelector(selector)?.querySelector('[data-loading-feedback]')
    if (!el) return false
    const css = getComputedStyle(el), box = el.getBoundingClientRect()
    return css.visibility !== 'hidden' && css.display !== 'none' && Number(css.opacity) > 0 && box.width > 0 && box.height > 0
  }, selector)
}

async function snapshot(page, name) {
  await page.screenshot({ path: `${out}/${name}.png` })
}

try {
  if (!process.env.LOADING_BASE_URL) {
    server = spawn(process.execPath, ['node_modules/astro/astro.js', 'preview', '--host', '127.0.0.1', '--port', '4349'], { stdio: 'ignore' })
    let ready = false
    for (let i = 0; i < 100; i++) {
      try { if ((await fetch(base + '/')).ok) { ready = true; break } } catch {}
      await new Promise(resolve => setTimeout(resolve, 200))
    }
    assert(ready, 'Built preview did not start')
  }
  browser = await chromium.launch({ headless: true })

  // Every actual page and locale, including paths with no asynchronous media.
  for (const locale of locales) for (const width of [1280, 390]) {
    await run(`normal-${locale || 'cn'}-${width}`, async () => {
      const { ctx, page, errors } = await context(width, locale)
      try {
        for (const path of pages) {
          const target = path === '/' ? (locale || '/') : locale + path
          await page.goto(base + target, { waitUntil: 'domcontentloaded' })
          assert(await page.evaluate(() => Boolean(window.WayToAILoading)), path + ': shared runtime')
          assert.equal(await page.locator('style[data-loading-styles]').count(), 1, path + ': inline critical styles')
          const overflow = await page.evaluate(() => [...document.querySelectorAll('[data-loading-feedback]')].some(el => {
            const box = el.getBoundingClientRect()
            return box.width > 0 && (box.right > innerWidth + 2 || box.left < -2)
          }))
          assert.equal(overflow, false, path + ': loading feedback stays within the viewport')
          if (path === '/motion-prompt') {
            await page.locator('.tile').first().waitFor()
            assert.equal(await page.locator('#mp-grid-loading').isVisible(), false)
          }
        }
        assert.deepEqual(errors, [])
      } finally { await ctx.close() }
    })
  }

  // A held defer script also holds DOMContentLoaded: feedback must precede it.
  for (const locale of locales) for (const width of [1280, 390]) {
    await run(`gallery-delay-${locale || 'cn'}-${width}`, async () => {
      const { ctx, page, errors } = await context(width, locale)
      let release
      const gate = new Promise(resolve => { release = resolve })
      await page.route('**/motion-prompt/assets/site.js*', async route => { await gate; await route.continue().catch(() => {}) })
      try {
        await page.goto(base + locale + '/motion-prompt', { waitUntil: 'commit' })
        await feedbackVisible(page, '#mp-grid-loading')
        assert(await page.locator('#mp-search-field').isVisible(), 'Existing controls stay readable')
        await snapshot(page, `gallery-pending-${locale.replace('/', '') || 'cn'}-${width}`)
        if (!locale && width === 1280) {
          await state(page, '#mp-grid-loading', 'slow')
          assert(await page.locator('#mp-grid-loading [data-loading-feedback] button').isVisible())
          await snapshot(page, 'gallery-slow-cn-1280')
        }
        release()
        await page.locator('.tile').first().waitFor()
        assert.equal(await page.locator('#mp-grid-loading').isVisible(), false)
        assert.deepEqual(errors, [])
      } finally { release(); await ctx.close() }
    })
  }

  await run('gallery-script-failure-keyboard-retry-deep-link', async () => {
    const { ctx, page, errors } = await context()
    let fail = true
    await page.route('**/motion-prompt/assets/site.js*', route => fail ? route.abort() : route.continue())
    try {
      await page.goto(base + '/motion-prompt#lp--magnetic-button', { waitUntil: 'domcontentloaded' })
      await state(page, '#mp-grid-loading', 'error')
      await snapshot(page, 'gallery-failed-cn-1280')
      fail = false
      const retry = page.locator('#mp-grid-loading [data-loading-feedback] button')
      await retry.focus()
      await retry.press('Enter')
      await page.locator('#detail[open]').waitFor()
      assert.equal(new URL(page.url()).hash, '#lp--magnetic-button')
      assert.deepEqual(errors, [])
    } finally { await ctx.close() }
  })

  for (const resource of ['lucian.js', 'components-catalog.js']) {
    await run(`gallery-critical-dependency-failure-${resource}`, async () => {
      const { ctx, page, errors } = await context()
      let fail = true
      await page.route(`**/motion-prompt/assets/${resource}*`, route => fail ? route.abort() : route.continue())
      try {
        await page.goto(base + '/motion-prompt#fluid--dropdown', { waitUntil: 'domcontentloaded' })
        await state(page, '#mp-grid-loading', 'error')
        await page.waitForTimeout(100)
        assert(await page.locator('#mp-grid-loading').isVisible(), 'Partial initialization cannot clear a dependency failure')
        fail = false
        await Promise.all([
          page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
          page.locator('#mp-grid-loading [data-loading-feedback] button').press('Enter'),
        ])
        await state(page, '#d-preview', 'ready')
        assert.deepEqual(errors, [])
      } finally { await ctx.close() }
    })
  }

  await run('canvas-pack-delayed-first-paint', async () => {
    const { ctx, page, errors } = await context()
    let release
    const gate = new Promise(resolve => { release = resolve })
    await page.route('**/packs/ui/pack.js', async route => { await gate; await route.continue().catch(() => {}) })
    try {
      await page.goto(base + '/motion-prompt#ui--skeleton-screen', { waitUntil: 'domcontentloaded' })
      await feedbackVisible(page, '#d-preview')
      await snapshot(page, 'canvas-pending-cn-1280')
      release()
      await state(page, '#d-preview', 'ready')
      assert.equal(await page.locator('#d-preview [data-loading-feedback]').count(), 0)
      assert.deepEqual(errors, [])
    } finally { release(); await ctx.close() }
  })

  for (const locale of locales) for (const width of [1280, 390]) {
    await run(`iframe-failure-retry-${locale || 'cn'}-${width}`, async () => {
      const { ctx, page, errors } = await context(width, locale, { reducedMotion: 'reduce' })
      let fail = true
      await page.route('**/components/fluid.js', route => fail ? route.abort() : route.continue())
      try {
        await page.goto(base + locale + '/motion-prompt#fluid--dropdown', { waitUntil: 'domcontentloaded' })
        await state(page, '#d-preview', 'error')
        assert.equal(await page.locator('#d-preview iframe').getAttribute('sandbox'), 'allow-scripts')
        await snapshot(page, `iframe-failed-${locale.replace('/', '') || 'cn'}-${width}`)
        fail = false
        const retry = page.locator('#d-preview [data-loading-feedback] button')
        await retry.focus()
        await retry.press('Enter')
        await state(page, '#d-preview', 'ready')
        const frame = page.frameLocator('#d-preview iframe')
        await frame.locator('html[data-preview-status=ready][data-static=true]').waitFor()
        const dropdown = frame.locator('[aria-haspopup=menu]')
        await dropdown.focus()
        await dropdown.press('Enter')
        await frame.locator('[role=menu]').waitFor()
        await page.evaluate(() => window.postMessage({ type: 'mp-preview-status', status: 'failed' }, '*'))
        await page.waitForTimeout(50)
        assert.equal(await page.locator('#d-preview').getAttribute('data-loading-state'), 'ready', 'Ignore messages from unrelated windows')
        await snapshot(page, `iframe-recovered-${locale.replace('/', '') || 'cn'}-${width}`)
        assert.deepEqual(errors, [])
      } finally { await ctx.close() }
    })
  }

  for (const [ref, css] of [['fluid--dropdown', '**/components/preview.css'], ['web-motion--blur-up-gallery', '**/lucian/tokens.css']]) {
    await run(`iframe-early-stylesheet-failure-${ref}`, async () => {
      const { ctx, page, errors } = await context()
      let fail = true
      await page.route(css, route => fail ? route.abort() : route.continue())
      try {
        await page.goto(base + '/motion-prompt#' + ref, { waitUntil: 'domcontentloaded' })
        await state(page, '#d-preview', 'error')
        await page.waitForTimeout(200)
        assert.equal(await page.locator('#d-preview').getAttribute('data-loading-state'), 'error', 'A later content commit cannot hide missing styles')
        fail = false
        await page.locator('#d-preview [data-loading-feedback] button').press('Enter')
        await state(page, '#d-preview', 'ready')
        assert.deepEqual(errors, [])
      } finally { await ctx.close() }
    })
  }

  for (const locale of locales) for (const width of [1280, 390]) {
    await run(`product-image-failure-retry-${locale || 'cn'}-${width}`, async () => {
      const { ctx, page, errors } = await context(width, locale)
      let fail = true
      await page.route('**/images/chronobee/*.webp', route => /logo/.test(route.request().url()) || !fail ? route.continue() : route.abort())
      try {
        await page.goto(base + locale + '/chronobee', { waitUntil: 'domcontentloaded' })
        const host = page.locator('[data-loading-image-host]').first()
        await page.waitForFunction(() => document.querySelector('[data-loading-image-host]')?.dataset.loadingState === 'error')
        assert(await page.locator('h1').isVisible())
        const before = await host.boundingBox()
        if (!locale) await snapshot(page, `product-image-failed-${width}`)
        fail = false
        await host.locator('[data-loading-feedback] button').focus()
        await host.locator('[data-loading-feedback] button').press('Enter')
        await page.waitForFunction(() => document.querySelector('[data-loading-image-host]')?.dataset.loadingState === 'ready')
        const after = await host.boundingBox()
        assert(Math.abs(before.height - after.height) < 2, 'Image swap preserves reserved height')
        assert.deepEqual(errors, [])
      } finally { await ctx.close() }
    })
  }

  for (const path of ['/block-hoops', '/spider-turret']) {
    await run(`scene-entry-delayed-before-domcontentloaded-${path}`, async () => {
      const { ctx, page, errors } = await context()
      let release
      const gate = new Promise(resolve => { release = resolve })
      await page.route('**/assets/Runtime.*.js', async route => { await gate; await route.continue().catch(() => {}) })
      try {
        await page.goto(base + path, { waitUntil: 'commit' })
        await feedbackVisible(page, '[data-scene-loading-host]')
        if (path === '/block-hoops') await state(page, '[data-scene-loading-host]', 'slow')
        release()
        await state(page, '[data-scene-loading-host]', 'ready')
        assert.deepEqual(errors, [])
      } finally { release(); await ctx.close() }
    })

    await run(`scene-entry-download-failure-${path}`, async () => {
      const { ctx, page, errors } = await context()
      let fail = true
      await page.route('**/assets/Runtime.*.js', route => fail ? route.abort() : route.continue())
      try {
        await page.goto(base + path, { waitUntil: 'domcontentloaded' })
        await state(page, '[data-scene-loading-host]', 'error')
        fail = false
        await Promise.all([
          page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
          page.locator('[data-scene-loading-host] [data-loading-feedback] button').press('Enter'),
        ])
        await state(page, '[data-scene-loading-host]', 'ready')
        assert.deepEqual(errors, [])
      } finally { await ctx.close() }
    })

    await run(`scene-module-failure-url-preserving-retry-${path}`, async () => {
      const { ctx, page, errors } = await context()
      let fail = true
      const pattern = path === '/block-hoops' ? '**/assets/main.*.js' : '**/assets/runtime.*.js'
      await page.route(pattern, route => fail ? route.abort() : route.continue())
      try {
        await page.goto(base + path + '?loading-check=1#scene', { waitUntil: 'domcontentloaded' })
        await state(page, '[data-scene-loading-host]', 'error')
        fail = false
        await Promise.all([
          page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
          page.locator('[data-scene-loading-host] [data-loading-feedback] button').press('Enter'),
        ])
        await state(page, '[data-scene-loading-host]', 'ready')
        assert.equal(new URL(page.url()).search, '?loading-check=1')
        assert.equal(new URL(page.url()).hash, '#scene')
        assert.deepEqual(errors, [])
      } finally { await ctx.close() }
    })

    await run(`scene-context-loss-local-retry-${path}`, async () => {
      const { ctx, page, errors } = await context()
      try {
        await page.goto(base + path, { waitUntil: 'domcontentloaded' })
        await state(page, '[data-scene-loading-host]', 'ready')
        await page.locator('[data-scene-loading-host] canvas').evaluate(canvas => canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true })))
        await state(page, '[data-scene-loading-host]', 'error')
        await snapshot(page, `scene-failed${path.replaceAll('/', '-')}`)
        const retry = page.locator('[data-scene-loading-host] [data-loading-feedback] button')
        await retry.focus()
        await retry.press('Enter')
        await state(page, '[data-scene-loading-host]', 'ready')
        assert.equal(await page.locator('[data-scene-loading-host] canvas').count(), 1)
        assert.equal(await page.evaluate(() => document.activeElement === document.body), false, 'Retry keeps focus in the restored scene')
        if (path === '/block-hoops') {
          const pause = page.locator('#btn-quick-pause')
          const before = await pause.getAttribute('aria-pressed')
          await pause.click()
          assert.notEqual(await pause.getAttribute('aria-pressed'), before)
        }
        assert.deepEqual(errors, [])
        await snapshot(page, `scene-recovered${path.replaceAll('/', '-')}`)
      } finally { await ctx.close() }
    })
  }

  for (const width of [1280, 390]) {
    await run(`product-image-delay-${width}`, async () => {
      const { ctx, page, errors } = await context(width)
      let release
      const gate = new Promise(resolve => { release = resolve })
      await page.route('**/images/chronobee/*.webp', async route => {
        if (!/logo/.test(route.request().url())) await gate
        await route.continue().catch(() => {})
      })
      try {
        await page.goto(base + '/chronobee', { waitUntil: 'domcontentloaded' })
        await feedbackVisible(page, '[data-loading-image-host]')
        const host = page.locator('[data-loading-image-host]').first()
        const before = await host.boundingBox()
        assert(await page.locator('h1').isVisible())
        await snapshot(page, `product-image-pending-${width}`)
        release()
        await state(page, '[data-loading-image-host]', 'ready')
        const after = await host.boundingBox()
        assert(Math.abs(before.height - after.height) < 2)
        assert.deepEqual(errors, [])
      } finally { release(); await ctx.close() }
    })
  }

  await run('qnoto-image-failure-keeps-existing-demo-usable', async () => {
    const { ctx, page, errors } = await context()
    try {
      await page.route('**/images/qnoto/hero-*.webp', route => route.abort())
      await page.goto(base + '/qnoto', { waitUntil: 'domcontentloaded' })
      await state(page, '[data-loading-image-host]', 'error')
      const panelVisible = await page.locator('.qn-demo-lcd').evaluate(el => {
        const box = el.getBoundingClientRect()
        const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
        return hit === el || el.contains(hit)
      })
      assert(panelVisible, 'Image feedback cannot cover the already available application demo')
      assert.deepEqual(errors, [])
      await snapshot(page, 'qnoto-images-failed-demo-usable')
    } finally { await ctx.close() }
  })

  await run('no-javascript-readable-content', async () => {
    const { ctx, page } = await context(390, '', { javaScriptEnabled: false })
    try {
      await page.goto(base + '/chronobee')
      assert(await page.locator('h1').isVisible())
      assert(await page.locator('img[data-loading-image]').first().isVisible())
      assert.equal(await page.locator('[data-loading-feedback]:visible').count(), 0)
    } finally { await ctx.close() }
  })
} finally {
  await browser?.close()
  server?.kill('SIGTERM')
  writeFileSync(`${out}/results.json`, JSON.stringify({ base, startedAt, checkedAt: new Date().toISOString(), status: results.some(result => result.status === 'failed') ? 'failed' : 'passed', actualCount: results.length, failures: results.filter(result => result.status === 'failed').length, results }, null, 2) + '\n')
}
assert(results.length > 0 && results.every(result => result.status === 'passed'), 'Loading browser checks failed; see ' + out + '/results.json')
