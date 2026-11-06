import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { galleryData } from '../../src/site/motion-prompt/gallery-data.js'

const base = process.env.MOTION_BASE_URL || 'http://127.0.0.1:4328'
const out = resolve(process.env.MOTION_OUTPUT || '.audit/motion-loading/browser')
await mkdir(out, { recursive: true })
const browser = await chromium.launch({ headless: true })
const results = []
const visible = '.tile-box:not([hidden]) .tile'
async function detailReady(page) {
  await page.waitForFunction(() => document.querySelector('#detail').open && !document.querySelector('#d-copy-prompt').disabled)
  await page.waitForFunction(() => {
    const stage = document.querySelector('#d-preview')
    return stage.querySelector('iframe') ? window.MP_DOM.status(stage) === 'ready' : stage.getAttribute('data-loading-state') === 'ready' || !stage.querySelector('[data-loading-feedback]')
  })
}
try {
  for (const locale of ['zh-CN', 'zh-TW', 'en']) for (const [device, viewport] of Object.entries({ desktop: { width: 1365, height: 900 }, mobile: { width: 390, height: 844 } })) {
    const context = await browser.newContext({ viewport, permissions: ['clipboard-read', 'clipboard-write'] })
    const page = await context.newPage(), errors = []
    page.on('pageerror', e => errors.push(e.message))
    const path = (locale === 'zh-CN' ? '' : '/' + locale) + '/motion-prompt'
    await page.goto(base + path)
    await page.waitForSelector('#mp-grid-loading[hidden]', { state: 'attached' })
    assert.equal(await page.locator(visible).count(), 24)
    assert.match(await page.locator('#count').innerText(), /597/)
    await page.locator(visible).last().scrollIntoViewIfNeeded()
    await page.waitForFunction(() => document.querySelectorAll('.tile-box:not([hidden]) .tile').length >= 48)
    const beforeKeyboard = await page.locator(visible).count()
    await page.locator(visible).last().focus()
    await page.waitForFunction(n => document.querySelectorAll('.tile-box:not([hidden]) .tile').length > n, beforeKeyboard)
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => document.activeElement.classList.contains('tile')), true)
    const link = page.locator(visible).nth(28)
    await link.scrollIntoViewIfNeeded()
    const ref = (await link.getAttribute('href')).slice(1)
    const scrollBefore = await page.evaluate(() => scrollY)
    await link.click()
    await detailReady(page)
    const detail = JSON.parse(galleryData(locale).assets.find(a => a.url === galleryData(locale).index.elements.find(e => e.ref === ref).detailUrl).content)
    assert.equal(await page.locator('#d-name').innerText(), detail.name[locale])
    assert.equal(await page.locator('#d-source a').last().getAttribute('href'), detail.provenance.licenseUrl)
    const prompt = await page.locator('#d-prompt').innerText()
    await page.locator('#d-copy-prompt').click()
    await page.waitForFunction(text => navigator.clipboard.readText().then(value => value === text), prompt)
    const expectedCode = await (await fetch(base + detail.codeUrl)).text()
    await page.locator('#d-copy-code').click()
    await page.waitForFunction(text => navigator.clipboard.readText().then(value => value === text), expectedCode)
    await page.screenshot({ path: resolve(out, locale + '-' + device + '-detail.png') })
    await page.locator('#d-close').click()
    await page.waitForFunction(() => !document.querySelector('#detail').open)
    assert.ok(Math.abs(await page.evaluate(() => scrollY) - scrollBefore) < 3, 'closing detail restores scroll position')
    assert.equal(await page.evaluate(() => document.activeElement.getAttribute('href')), '#' + ref)

    // A Chinese query still finds the same component from the English route.
    const target = galleryData('zh-CN').index.elements.find(e => e.id === 'V001')
    await page.locator('#q').fill(target.name['zh-CN'])
    await page.waitForSelector('#card-' + target.ref + ':not([hidden])')
    assert.match(await page.locator('#count').innerText(), /597/)
    await page.locator('#q').fill('')
    await page.locator('#sort-trigger').click()
    await page.locator('#sort-trigger').press('Home')
    await page.locator('#sort-trigger').press('ArrowDown')
    await page.locator('#sort-trigger').press('Enter')
    const expectedFirst = [...galleryData(locale).index.elements].sort((a, b) => b.name.en.localeCompare(a.name.en, 'en', { sensitivity: 'base' }) || a.ref.localeCompare(b.ref))[0]
    assert.equal(await page.locator(visible).first().getAttribute('href'), '#' + expectedFirst.ref)
    await page.locator('#filter-packs-actions').click()
    assert.match(page.url(), /category=actions/)
    await page.goBack()
    assert.equal(await page.locator('#filter-packs-all').getAttribute('aria-pressed'), 'true')
    assert.equal(await page.locator('#sort').inputValue(), 'name-desc')
    await page.locator('#sort-trigger').click()
    await page.locator('#sort-option-name-asc').click()
    await page.evaluate(() => scrollTo(0, 0))
    await page.waitForTimeout(1200)
    const budget = device === 'mobile' ? 2 : 4
    assert.ok(await page.evaluate(() => [...document.querySelectorAll('.tile')].filter(a => a._tile.animate).length) <= budget)
    await page.locator('#play').click()
    assert.equal(await page.locator('#play').getAttribute('aria-pressed'), 'false')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.equal(await page.locator('#play').getAttribute('aria-pressed'), 'false')
    await page.screenshot({ path: resolve(out, locale + '-' + device + '-list.png') })
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no horizontal page overflow')

    // Legacy links work even when the target is outside the initial batch.
    await page.goto(base + path + '#L201')
    await detailReady(page)
    assert.equal(new URL(page.url()).hash, '#web-motion--automation-flow')
    await page.locator('#d-next').click()
    await detailReady(page)
    assert.notEqual(new URL(page.url()).hash, '#web-motion--automation-flow')
    assert.deepEqual(errors, [])
    results.push({ locale, device, status: 'passed', ref, initialCards: 24, checks: ['scroll batch', 'keyboard continuation', 'detail identity/license', 'native prompt/code clipboard', 'return position/focus', 'cross-language search', 'sort/filter/history', 'play budget', 'pause/reduced motion', 'legacy deep link/full-result navigation', 'no horizontal overflow'] })
    console.log(locale, device, 'passed')
    await context.close()
  }
  // Fault injection is isolated from performance/caching measurements.
  const context = await browser.newContext()
  const page = await context.newPage()
  let attempt = 0
  await page.route('**/motion-prompt/data/en/*.json', route => ++attempt === 1 ? route.fulfill({ status: 503, body: 'unavailable' }) : route.continue())
  await page.goto(base + '/en/motion-prompt#motion--pop-in')
  await page.locator('#d-loading [data-loading-retry]').waitFor({ state: 'visible' })
  assert.equal(await page.locator('#d-copy-prompt').isDisabled(), true)
  assert.equal(await page.locator('#d-source').innerText(), '')
  await page.locator('#d-loading [data-loading-retry]').click()
  await detailReady(page)
  assert.equal(attempt, 2)
  results.push({ status: 'passed', checks: ['detail HTTP failure', 'no stale copy/source', 'retry recovery'] })
  console.log('detail failure/retry passed')
  await context.close()
  const recovery = await browser.newContext()
  const recoveryPage = await recovery.newPage()
  let indexAttempts = 0
  await recoveryPage.route('**/motion-prompt/data/en/index.*.js', route => ++indexAttempts === 1 ? route.abort('failed') : route.continue())
  await recoveryPage.goto(base + '/en/motion-prompt')
  await recoveryPage.locator('#mp-grid-loading [data-loading-retry]').waitFor({ state: 'visible' })
  assert.equal(await recoveryPage.locator(visible).count(), 0)
  await recoveryPage.screenshot({ path: resolve(out, 'index-failure.png') })
  await recoveryPage.locator('#mp-grid-loading [data-loading-retry]').click()
  await recoveryPage.waitForFunction(() => document.querySelector('#mp-grid-loading').hidden)
  assert.equal(await recoveryPage.locator(visible).count(), 24)
  results.push({ status: 'passed', checks: ['index network failure', 'no partial directory', 'reload retry recovery'] })
  console.log('index failure/retry passed')
  await recovery.close()
} catch (error) {
  results.push({ status: 'failed', message: error.message, stack: error.stack })
  throw error
} finally {
  await writeFile(resolve(out, 'results.json'), JSON.stringify({ base, results }, null, 2))
  await browser.close()
}
