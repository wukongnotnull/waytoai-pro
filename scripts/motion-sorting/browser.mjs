// Run against a built Astro preview; artifacts are local regression evidence.
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const base = process.env.MOTION_PREVIEW_URL || 'http://127.0.0.1:4326'
const output = resolve(process.env.MOTION_QA_DIR || 'docs/wukong-code/qa/motion-prompt/sorting-20261103')
await mkdir(output, { recursive: true })
const browser = await chromium.launch({ headless: true })
const results = [], errors = []
async function choose(page, value) {
  await page.locator('#sort-trigger').click()
  await page.locator('#sort-option-' + value).click()
}
try {
  for (const [locale, prefix] of [['zh-CN', ''], ['zh-TW', 'zh-TW/'], ['en', 'en/']]) {
    for (const [device, width, height] of [['desktop', 1440, 1000], ['mobile', 320, 780]]) {
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'] })
      const page = await context.newPage()
      page.on('pageerror', error => errors.push(`${locale}/${device}: ${error.message}`))
      let snapshot = { version: 1, generatedAt: null, windowDays: 30, scores: {} }
      await context.route('**/motion-prompt/popularity.json', route => route.fulfill({ json: snapshot }))
      await page.goto(`${base}/${prefix}motion-prompt?from=sort-qa`)
      await page.waitForFunction(() => document.querySelectorAll('.tile').length === window.MP_CATALOG.elements.length)
      const refs = () => page.locator('#grid .tile-box:not([hidden]) .tile').evaluateAll(nodes => nodes.map(n => n._tile.el.ref))
      const total = await page.evaluate(() => window.MP_CATALOG.elements.length)
      assert.equal((await refs()).length, total)
      assert.equal(await page.locator('#sort option').count(), 7)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'no horizontal overflow')

      // Keyboard focus, open/commit/cancel and all name/time modes.
      await page.locator('#q').focus()
      await page.keyboard.press('Tab')
      assert.equal(await page.evaluate(() => document.activeElement.id), 'sort-trigger')
      await page.keyboard.press('Tab')
      assert.equal(await page.evaluate(() => document.activeElement.id), 'play')
      await page.keyboard.press('Shift+Tab')
      assert.equal(await page.evaluate(() => document.activeElement.id), 'sort-trigger')
      await page.keyboard.press('Enter'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter')
      assert.equal(await page.locator('#sort').inputValue(), 'name-desc')
      await page.keyboard.press('Enter'); await page.keyboard.press('End'); await page.keyboard.press('Escape')
      assert.equal(await page.locator('#sort').inputValue(), 'name-desc')
      assert.equal(await page.locator('#sort-trigger').getAttribute('aria-expanded'), 'false')
      for (const mode of ['name-asc', 'name-desc', 'added-desc', 'added-asc', 'updated-desc']) {
        await choose(page, mode)
        assert.equal(await page.evaluate(mode => [...document.querySelectorAll('.pack')].every(group => {
          const list = [...group.querySelectorAll('.tile')].map(n => n._tile.el)
          for (let i = 1; i < list.length; i++) {
            const a = list[i - 1], b = list[i], name = a.name.en.localeCompare(b.name.en, 'en', { sensitivity: 'base' })
            let order = name
            if (mode === 'name-desc') order = -name
            if (mode.startsWith('added') || mode === 'updated-desc') {
              const field = mode === 'updated-desc' ? 'updatedAt' : 'addedAt'
              order = (mode === 'added-asc' ? 1 : -1) * (Date.parse(window.MP_CHRONOLOGY[a.ref][field]) - Date.parse(window.MP_CHRONOLOGY[b.ref][field])) || name
            }
            if (order > 0) return false
          }
          return true
        }), mode), true, `${mode} sorted within each group`)
      }
      await choose(page, 'random')
      const firstRandom = await refs(), seed = new URL(page.url()).searchParams.get('seed')
      assert.ok(seed)
      await page.fill('#q', 'button')
      const filtered = await refs()
      assert.deepEqual(filtered, firstRandom.filter(ref => filtered.includes(ref)))
      await page.fill('#q', 'nothing-matches-sort-qa')
      assert.equal(await page.locator('#empty').isVisible(), true)
      await page.fill('#q', '')
      assert.deepEqual(await refs(), firstRandom)
      await page.reload(); await page.waitForSelector('.tile')
      assert.deepEqual(await refs(), firstRandom)
      await page.locator('#reshuffle').click()
      assert.notDeepEqual(await refs(), firstRandom)
      const repeatSeed = new URL(page.url()).searchParams.get('seed')
      await choose(page, 'random')
      assert.equal(new URL(page.url()).searchParams.get('seed'), repeatSeed)
      assert.notEqual(new URL(page.url()).searchParams.get('seed'), seed)
      const languageUrl = await page.locator('#mp-language a:not([aria-current])').first().getAttribute('href')
      assert.equal(new URL(languageUrl, base).searchParams.get('seed'), new URL(page.url()).searchParams.get('seed'))
      const languageOrder = await refs()
      await page.locator('#mp-language a:not([aria-current])').first().click()
      await page.waitForSelector('.tile')
      assert.deepEqual(await refs(), languageOrder)
      await page.goBack(); await page.waitForSelector('.tile')
      assert.deepEqual(await refs(), languageOrder)

      // A real detail, clipboard copy, source credit, and sorted next navigation.
      const sorted = await refs()
      await page.locator(`.tile[href="#${sorted[0]}"]`).click()
      await page.waitForSelector('#detail[open]')
      assert.equal(await page.locator('#d-source').isVisible(), true)
      await page.locator('#d-copy-prompt').click()
      const copied = await page.evaluate(() => navigator.clipboard.readText())
      assert.ok(copied.includes('#' + sorted[0]))
      await page.locator('#d-next').click()
      assert.equal(new URL(page.url()).hash, '#' + sorted[1])
      await page.keyboard.press('Escape')
      await page.waitForSelector('#detail:not([open])', { state: 'attached' })
      assert.equal(await page.locator('#play').getAttribute('aria-pressed'), 'false')

      // Bootstrap, a genuine-shape fixture, and network failure all remain usable.
      await choose(page, 'popular')
      await page.waitForFunction(() => !document.querySelector('#sort-status').hidden && /积累|累積|Collecting/.test(document.querySelector('#sort-status').textContent))
      snapshot = { version: 1, generatedAt: new Date().toISOString(), windowDays: 30, scores: { 'velora--magnetic-button': 20 } }
      await page.reload(); await page.waitForFunction(() => document.querySelector('#tiles-actions .tile')._tile.el.ref === 'velora--magnetic-button')
      assert.equal((await refs()).length, total)
      await context.unroute('**/motion-prompt/popularity.json')
      await context.route('**/motion-prompt/popularity.json', route => route.abort())
      await page.reload()
      await page.waitForFunction(() => /不可用|無法使用|unavailable/.test(document.querySelector('#sort-status').textContent))
      await choose(page, 'random')
      await page.evaluate(() => window.scrollTo(0, 0))
      await page.screenshot({ path: resolve(output, `${locale}-${device}.png`) })
      await page.locator('#sort-trigger').click()
      const bounds = await page.locator('#sort-menu').boundingBox()
      assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= width && bounds.y + bounds.height <= height, 'open menu fits viewport')
      await page.screenshot({ path: resolve(output, `${locale}-${device}-open.png`) })
      await page.keyboard.press('Escape')
      results.push({ locale, device, viewport: { width, height }, cards: total, checks: ['seven modes', 'keyboard open/navigation/commit/cancel/focus', 'no overflow', 'random filter/reload/share', 'language switch/back', 'empty search', 'clipboard', 'detail navigation/source', 'reduced motion', 'popularity empty/valid/failure'] })
      await context.close()
    }
  }
  const framePage = await browser.newPage({ viewport: { width: 1440, height: 1800 }, reducedMotion: 'reduce' })
  await framePage.goto(`${base}/en/motion-prompt?category=actions`)
  await framePage.waitForFunction(() => document.querySelectorAll('.tile-box:not([hidden]) iframe').length === window.MP_CATALOG.elements.filter(e => e.group === 'actions' && e.renderer === 'dom').length)
  const frames = framePage.frames().filter(frame => frame.parentFrame())
  for (const frame of frames) { await frame.waitForLoadState('load'); await frame.evaluate(() => { window.__sortingPreviewMarker = 'preserved' }) }
  assert.ok(frames.length > 0)
  assert.equal(await framePage.evaluate(() => typeof Element.prototype.moveBefore), 'function')
  await choose(framePage, 'name-desc')
  for (const frame of frames) assert.equal(await frame.evaluate(() => window.__sortingPreviewMarker), 'preserved', 'moving visible cards preserves iframe context')
  await framePage.close()
  const stylePage = await browser.newPage({ viewport: { width: 983, height: 954 }, reducedMotion: 'reduce' })
  await stylePage.goto(`${base}/motion-prompt`)
  await stylePage.waitForSelector('#sort-trigger')
  await stylePage.locator('#sort-trigger').click()
  await stylePage.screenshot({ path: resolve(output, 'dropdown-983.png') })
  await stylePage.setViewportSize({ width: 320, height: 390 })
  await stylePage.locator('#sort-trigger').focus()
  await stylePage.keyboard.press('End')
  const shortBounds = await stylePage.locator('#sort-menu').boundingBox()
  assert.ok(shortBounds.x >= 0 && shortBounds.x + shortBounds.width <= 320 && shortBounds.y + shortBounds.height <= 390, 'short-screen menu fits')
  assert.equal(await stylePage.locator('#sort-trigger').getAttribute('aria-activedescendant'), 'sort-option-popular')
  await stylePage.screenshot({ path: resolve(output, 'dropdown-short-mobile.png') })
  await stylePage.goto(`${base}/en/motion-prompt`)
  await stylePage.waitForSelector('#sort-trigger')
  await stylePage.addStyleTag({ content: '.sort-menu [role="option"] { font-size:20px }' })
  await stylePage.locator('#sort-trigger').click()
  await stylePage.keyboard.press('End')
  const largeBounds = await stylePage.locator('#sort-menu').boundingBox()
  assert.ok(largeBounds.x >= 0 && largeBounds.x + largeBounds.width <= 320 && largeBounds.y + largeBounds.height <= 390, 'enlarged menu text fits')
  await stylePage.screenshot({ path: resolve(output, 'dropdown-large-text.png') })
  await stylePage.close()
  assert.deepEqual(errors, [], 'no page runtime errors')
  await writeFile(resolve(output, 'results.json'), JSON.stringify({ base, results, iframeContextsPreserved: frames.length, errors }, null, 2) + '\n')
  console.log(`Motion sorting browser checks passed: ${results.length} locale/device cases`)
} finally { await browser.close() }
