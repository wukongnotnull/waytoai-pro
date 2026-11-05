import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const base = process.env.MOTION_BASE_URL || 'http://127.0.0.1:4328'
const out = resolve(process.env.MOTION_OUTPUT || '.audit/motion-loading/baseline')
const reloadOnly = process.env.MOTION_MEASURE_RELOAD === '1'
await mkdir(out, { recursive: true })
const browser = await chromium.launch({ headless: true })
const results = []
try {
  for (const [device, viewport] of Object.entries({ desktop: { width: 1365, height: 900 }, mobile: { width: 390, height: 844 } })) {
    const context = await browser.newContext({ viewport, deviceScaleFactor: 1 })
    const page = await context.newPage()
    const cdp = await context.newCDPSession(page)
    await cdp.send('Network.enable')
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 60, downloadThroughput: 1600000, uploadThroughput: 750000 })
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
    await page.addInitScript(() => {
      window.__measure = { gallery: null, preview: null, longTasks: [], errors: [] }
      new PerformanceObserver(list => window.__measure.longTasks.push(...list.getEntries().map(e => ({ start: e.startTime, duration: e.duration })))).observe({ type: 'longtask', buffered: true })
      addEventListener('error', e => window.__measure.errors.push(e.message || 'resource error'))
      addEventListener('message', e => { if (e.data?.type === 'mp-preview-status' && e.data.status === 'ready' && window.__measure.preview == null) window.__measure.preview = performance.now() })
      new MutationObserver(() => {
        if (document.querySelector('#mp-grid-loading')?.hidden && window.__measure.gallery == null) {
          window.__measure.gallery = performance.now()
          window.__measure.initialCards = document.querySelectorAll('.tile').length
        }
        if (window.__measure.preview == null && [...document.querySelectorAll('.tile')].some(a => a._tile?.painted)) window.__measure.preview = performance.now()
      }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'data-loading-state'] })
    })
    // Warm Astro's server-side transform separately from browser navigation.
    await fetch(base + '/motion-prompt')
    if (reloadOnly) {
      await page.goto(base + '/motion-prompt', { waitUntil: 'domcontentloaded' })
      await page.waitForFunction(() => window.__measure.gallery != null)
      await page.waitForTimeout(4000)
    }
    for (let sample = 1; sample <= 2; sample++) {
      for (const cache of reloadOnly ? ['reload'] : ['cold', 'warm']) {
        if (cache === 'cold') await cdp.send('Network.clearBrowserCache')
        const transfers = []
        const loaded = e => transfers.push(e.encodedDataLength)
        cdp.on('Network.loadingFinished', loaded)
        if (cache === 'reload') await page.reload({ waitUntil: 'domcontentloaded' })
        else await page.goto(base + '/motion-prompt', { waitUntil: 'domcontentloaded' })
        await page.waitForFunction(() => window.__measure.gallery != null, { timeout: 30000 })
        await page.waitForTimeout(4000)
        const data = await page.evaluate(() => ({ ...window.__measure, cards: document.querySelectorAll('.tile').length, frames: document.querySelectorAll('#grid iframe').length, elements: document.querySelectorAll('#grid *').length, navigation: performance.getEntriesByType('navigation')[0].toJSON(), resources: performance.getEntriesByType('resource').map(e => ({ name: new URL(e.name).pathname, transfer: e.transferSize, encoded: e.encodedBodySize, decoded: e.decodedBodySize })) }))
        cdp.off('Network.loadingFinished', loaded)
        results.push({ device, viewport, sample, cache, wireBytes: transfers.reduce((a, b) => a + b, 0), ...data })
        if (sample === 1 && cache === 'cold') await page.screenshot({ path: resolve(out, device + '.png') })
        console.log(JSON.stringify({ device, sample, cache, gallery: Math.round(data.gallery), preview: Math.round(data.preview), cards: data.initialCards, frames: data.frames, wireBytes: results.at(-1).wireBytes, longTaskMs: Math.round(data.longTasks.reduce((n, e) => n + e.duration, 0)), errors: data.errors }))
      }
    }
    await context.close()
  }
} finally { await browser.close() }
await writeFile(resolve(out, 'measurements.json'), JSON.stringify({ base, settings: { latencyMs: 60, downloadBytesPerSec: 1600000, cpuRate: 4, observationAfterGalleryMs: 4000, cacheDefinition: 'cold=cache-cleared navigation; warm=cached navigation; reload=actual page.reload after priming', environment: 'local Astro dev, server transform prewarmed; not a production timing claim' }, results }, null, 2))
