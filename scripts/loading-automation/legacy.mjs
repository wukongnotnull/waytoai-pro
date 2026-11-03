// Verify the 200 historical sandbox previews through the real parent readiness
// protocol. This is render/lifecycle coverage, not a full visual or interaction audit.
import assert from 'node:assert/strict'
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from 'playwright'

const base = (process.env.LOADING_BASE_URL || 'http://127.0.0.1:4352').replace(/\/$/, '')
const out = process.env.LEGACY_LOADING_OUTPUT || '.audit/loading-skeleton/legacy'
const catalog = JSON.parse(readFileSync('public/motion-prompt/lucian/catalog.json', 'utf8'))
const items = catalog.elements
assert.equal(items.length, 200, 'The historical collection must contain exactly 200 entries')
assert.equal(catalog.commit, '7e339faa1cc5e87496cb7ce556a5b22aadbe76f8')
assert.equal(new Set(items.map(item => item.id)).size, 200)
assert.deepEqual(items.map(item => Number(item.no)).toSorted((a, b) => a - b), Array.from({ length: 200 }, (_, index) => index + 201))
mkdirSync(out, { recursive: true })
const startedAt = new Date().toISOString(), results = [], screenshots = [], pageErrors = []
const log = join(out, 'progress.jsonl')
writeFileSync(log, '')
let browser
function persist() {
  writeFileSync(join(out, 'results.json'), JSON.stringify({
    startedAt, updatedAt: new Date().toISOString(), base, upstreamCommit: catalog.commit,
    parentLocale: 'en', widths: [1280, 390], expectedCases: 400,
    passed: results.filter(result => result.status === 'passed').length,
    failed: results.filter(result => result.status === 'failed').length,
    limitations: 'Every entry is checked for real current-frame readiness, styles, DOM dimensions and uncaught errors. Screenshots represent categories only; individual interactions and exhaustive visual fidelity are not audited.',
    screenshots, pageErrors, results,
  }, null, 2) + '\n')
}
try {
  assert((await fetch(base + '/en/motion-prompt')).ok, 'The final built preview must already be running')
  browser = await chromium.launch({ headless: true })
  for (const width of [1280, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } })
    const page = await context.newPage(), errors = [], capturedCategories = new Set()
    page.setDefaultTimeout(15_000)
    page.setDefaultNavigationTimeout(30_000)
    page.on('pageerror', error => { const detail = { width, message: error.message, stack: error.stack }; errors.push(detail); pageErrors.push(detail) })
    await page.addInitScript(() => {
      window.__legacyPreviewSignals = []
      window.addEventListener('message', event => {
        const host = document.querySelector('#d-preview'), frame = host?.querySelector('iframe')
        if (!frame || event.source !== frame.contentWindow || event.data?.type !== 'mp-preview-status') return
        window.__legacyPreviewSignals.push({ ref: host.dataset.preview, src: frame.src, status: event.data.status })
      })
    })
    try {
      const initialRef = 'web-motion--' + items[0].slug
      await page.goto(base + '/en/motion-prompt#' + initialRef, { waitUntil: 'domcontentloaded' })
      for (const item of items) {
        const ref = 'web-motion--' + item.slug, started = performance.now(), priorErrors = errors.length
        const result = { width, id: item.id, ref, category: item.category }
        try {
          if (new URL(page.url()).hash !== '#' + ref) await page.evaluate(value => { location.hash = value }, ref)
          const previewPath = '/motion-prompt/lucian/previews/' + item.no + '.html'
          await page.waitForFunction(({ ref, previewPath }) => {
            const host = document.querySelector('#d-preview'), frame = host?.querySelector('iframe')
            return host?.dataset.preview === ref && frame?.getAttribute('src') === previewPath && ['ready', 'error'].includes(host.dataset.loadingState)
          }, { ref, previewPath })
          assert.equal(await page.locator('#d-preview').getAttribute('data-loading-state'), 'ready', ref + ': real parent readiness')
          assert.equal(await page.locator('#d-preview iframe').getAttribute('sandbox'), 'allow-scripts', ref + ': unchanged sandbox')
          const signal = await page.evaluate(ref => window.__legacyPreviewSignals.filter(signal => signal.ref === ref).at(-1), ref)
          assert.equal(signal?.status, 'ready', ref + ': current-frame render message')
          assert.equal(new URL(signal.src).pathname, previewPath)
          const iframe = await page.locator('#d-preview iframe').elementHandle(), frame = await iframe.contentFrame()
          assert(frame, ref + ': active sandbox frame')
          const evidence = await frame.evaluate(() => {
            const fit = document.querySelector('.g-fit'), box = fit?.getBoundingClientRect()
            const roots = fit ? [...fit.children].filter(element => !['STYLE', 'SCRIPT'].includes(element.tagName)) : []
            return {
              documentStatus: document.documentElement.dataset.previewStatus,
              stylesheets: [...document.querySelectorAll('link[rel="stylesheet"]')].map(link => ({ href: link.getAttribute('href'), loaded: Boolean(link.sheet) })),
              fit: box ? { width: box.width, height: box.height } : null,
              effects: roots.map(element => { const rect = element.getBoundingClientRect(); return { tag: element.tagName, width: rect.width, height: rect.height } }),
            }
          })
          assert.equal(evidence.documentStatus, 'ready', ref + ': sandbox committed state')
          assert(evidence.stylesheets.length >= 2 && evidence.stylesheets.every(sheet => sheet.loaded), ref + ': all preview stylesheets loaded')
          assert(evidence.fit?.width > 0 && evidence.fit?.height > 0, ref + ': fitted preview has dimensions')
          assert(evidence.effects.some(effect => effect.width > 0 && effect.height > 0), ref + ': effect DOM has dimensions')
          assert.deepEqual(errors.slice(priorErrors), [], ref + ': no uncaught page/frame error')
          // Include startup errors in the first case as well.
          if (item === items[0]) assert.deepEqual(errors, [], ref + ': no parent startup error')
          result.status = 'passed'; result.evidence = evidence
          if (!capturedCategories.has(item.category)) {
            const filename = `${width}-${item.category}-${item.id}.png`
            await page.locator('#d-preview').screenshot({ path: join(out, filename) })
            capturedCategories.add(item.category); screenshots.push({ width, category: item.category, ref, file: filename })
          }
        } catch (error) {
          result.status = 'failed'; result.error = String(error); result.pageErrors = errors.slice(priorErrors)
          try { await page.screenshot({ path: join(out, `failed-${width}-${item.id}.png`) }) } catch {}
        }
        result.durationMs = Math.round(performance.now() - started)
        results.push(result); appendFileSync(log, JSON.stringify(result) + '\n'); persist()
        if (result.status === 'failed') console.error(`FAILED ${width} ${item.id}: ${result.error}`)
        else if (results.length % 20 === 0) console.log(`Passed ${results.filter(result => result.status === 'passed').length}/${results.length} (${width}, ${item.id})`)
      }
    } finally { await context.close() }
  }
} catch (error) {
  results.push({ status: 'failed', error: String(error), scope: 'runner' })
  console.error(error)
} finally {
  await browser?.close(); persist()
}
const failed = results.filter(result => result.status === 'failed').length
console.log(`Legacy render coverage: ${results.filter(result => result.status === 'passed').length}/400 passed; ${failed} failed; ${pageErrors.length} uncaught errors. Evidence: ${out}`)
if (failed || pageErrors.length || results.length !== 400) process.exitCode = 1
