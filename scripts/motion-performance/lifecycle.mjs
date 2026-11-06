import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
const base = process.env.MOTION_BASE_URL || 'http://127.0.0.1:4330'
const out = process.env.MOTION_OUTPUT || 'docs/wukong-code-project/qa/motion-loading-performance-20261105/lifecycle.json'
const browser = await chromium.launch()
const results = []
// Poll from the parent: the iframe deliberately freezes its RAF and timers.
async function until(page, check) {
  for (let i = 0; i < 60; i++) { if (await check()) return; await page.waitForTimeout(50) }
  assert.fail('Lifecycle condition timed out')
}
try {
  for (const [device, viewport] of Object.entries({ desktop: { width: 1365, height: 900 }, mobile: { width: 390, height: 844 } })) {
    const context = await browser.newContext({ viewport }), page = await context.newPage()
    await page.goto(base + '/motion-prompt')
    // The first two mobile cards are Canvas; bring a real DOM sample on screen.
    await page.locator('#card-affectui--tips-panel').scrollIntoViewIfNeeded()
    await page.waitForFunction(() => window.MP_DOM.status(document.querySelector('#preview-affectui--tips-panel')) === 'ready')
    const iframe = await page.locator('#card-affectui--tips-panel iframe').elementHandle(), frame = await iframe.contentFrame()
    const paused = () => frame.evaluate(() => document.documentElement.classList.contains('paused'))
    await page.locator('#card-affectui--tips-panel .tile').focus()
    await until(page, async () => !await paused())
    await page.locator('#play').click(); await until(page, paused)
    const stopped = await frame.evaluate(() => performance.now())
    await page.waitForTimeout(180); assert.equal(await frame.evaluate(() => performance.now()), stopped)
    await page.locator('#play').click()
    // The global control takes focus; explicitly prioritize this sample again.
    await page.locator('#card-affectui--tips-panel .tile').focus()
    await until(page, async () => !await paused())
    await page.waitForTimeout(180); assert.ok(await frame.evaluate(() => performance.now()) > stopped)
    await page.emulateMedia({ reducedMotion: 'reduce' }); await until(page, paused)
    const reduced = await frame.evaluate(() => performance.now())
    await page.waitForTimeout(180); assert.equal(await frame.evaluate(() => performance.now()), reduced)
    await page.locator('.tile-box:not([hidden]) .tile').last().scrollIntoViewIfNeeded()
    await until(page, () => frame.isDetached())
    results.push({ device, nativeClockPauseResume: true, nativeReducedMotion: true, offscreenFrameDetached: true })
    console.log(device, 'clock and viewport lifecycle passed')
    await context.close()
  }
  const context = await browser.newContext()
  await context.addInitScript(() => { delete window.IntersectionObserver })
  const page = await context.newPage()
  await page.goto(base + '/en/motion-prompt')
  await page.waitForFunction(() => document.querySelector('#mp-grid-loading').hidden)
  assert.equal(await page.locator('.tile-box:not([hidden])').count(), 24)
  await page.locator('.tile-box:not([hidden]) .tile').last().scrollIntoViewIfNeeded()
  await page.waitForFunction(() => document.querySelectorAll('.tile-box:not([hidden])').length >= 48)
  results.push({ noIntersectionObserver: 'passed' })
  await context.close()
  await writeFile(out, JSON.stringify({ browser: browser.version(), results }, null, 2))
  console.log(JSON.stringify(results))
} finally { await browser.close() }
