import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
import { studies } from './catalog.mjs'

const host = process.env.MOTION_BASE_URL || 'http://127.0.0.1:4330'
const ref = s => `web-studies--${s.slug}`
const evidence = '.audit/web-studies/screens'
const browser = await chromium.launch()

async function onDetail(page, study) {
  await page.evaluate(hash => { location.hash = hash }, ref(study))
  const iframe = page.locator('#d-preview iframe')
  await page.waitForFunction(slug => document.querySelector('#d-preview iframe')?.src.includes(slug), ref(study))
  const frame = iframe.contentFrame()
  await frame.locator('html[data-preview-status="ready"]').waitFor({ state: 'attached' })
  assert.equal(await iframe.getAttribute('sandbox'), 'allow-scripts')
  await page.locator('#d-source a:first-child').waitFor({ state: 'attached' })
  return { frame, iframe }
}

async function verifyMatrix({ locale, route, width, height, reduce, screenshots }) {
  const context = await browser.newContext({ viewport: { width, height }, permissions: ['clipboard-read','clipboard-write'], reducedMotion: reduce ? 'reduce' : 'no-preference' })
  const page = await context.newPage()
  page.setDefaultTimeout(9000)
  const errors = []
  const external = []
  page.on('pageerror', error => errors.push(String(error)))
  page.on('request', request => { if (request.url().startsWith('https://') && !request.url().includes('google-analytics')) external.push(request.url()) })
  const result = []
  await page.goto(`${host}${route}#${ref(studies[0])}`)
  for (const [i, study] of studies.entries()) {
    const { frame, iframe } = await onDetail(page, study)
    const preview = await page.locator('#d-preview').getAttribute('data-preview')
    assert.equal(preview, ref(study))
    assert.match(await page.locator('#d-name').textContent(), new RegExp(study.name[locale].replace(/[()]/g, '\\$&')))
    const canvas = frame.locator('canvas')
    const range = frame.getByRole('slider')
    assert.equal(await frame.locator('html').getAttribute('data-static'), String(reduce))
    if (reduce) assert.equal(Number(await range.inputValue()), Math.round(study.still * 1000))
    const before = errors.length
    const values = []
    for (const t of ['165', '550', '865']) {
      await range.fill(t)
      assert.equal(await canvas.getAttribute('data-position'), t)
      values.push(await canvas.evaluate(node => node.toDataURL()))
    }
    assert.ok(new Set(values).size >= 2, `identical preview frames: ${ref(study)}`)
    await range.press('ArrowRight')
    assert.equal(await range.inputValue(), '866')
    if (study.action) {
      const button = frame.locator('#trigger')
      assert.equal(await button.textContent(), study.action)
      await button.press('Space')
      assert.equal(Number(await range.inputValue()), Math.round(study.still * 1000))
      const a = await canvas.evaluate(node => node.toDataURL())
      await button.press('Enter')
      const b = await canvas.evaluate(node => node.toDataURL())
      assert.notEqual(a, b, `action did not change the drawing: ${ref(study)}`)
    }
    if (study.pointer) {
      await range.fill('600')
      const b = await canvas.boundingBox()
      await page.mouse.move(b.x + b.width * .35, b.y + b.height * .7)
      const a = await canvas.evaluate(node => node.toDataURL())
      await page.mouse.move(b.x + b.width * .65, b.y + b.height * .28)
      assert.notEqual(a, await canvas.evaluate(node => node.toDataURL()), `pointer did not change the drawing: ${ref(study)}`)
    }
    if ([0, 9, 23, studies.length - 1].includes(i)) {
      const source = page.locator('#d-source')
      assert.equal(await page.locator('#d-body > :last-child').getAttribute('id'), 'd-source')
      assert.equal(await source.locator('a:nth-of-type(2)').getAttribute('href'), `https://prompt-motion.com/${study.reference.path}`)
      assert.match(await source.locator('a:last-child').textContent(), /MIT.*WayToAI/)
      await page.locator('#d-copy-prompt').click()
      await page.waitForFunction(async name => (await navigator.clipboard.readText()).includes(name), study.name[locale])
      await page.locator('#d-copy-code').click()
      await page.waitForFunction(async () => (await navigator.clipboard.readText()).includes('===== LICENSES.txt ====='))
      assert.ok((await page.evaluate(() => navigator.clipboard.readText())).includes(`https://prompt-motion.com/${study.reference.path}`))
      await frame.locator('#reset').click()
      assert.equal(await range.inputValue(), reduce ? String(Math.round(study.still * 1000)) : '0')
    }
    assert.equal(errors.length, before, `${ref(study)} browser errors: ${errors.slice(before).join(' ')}`)
    const fit = await frame.locator('html').evaluate(node => node.scrollWidth <= innerWidth + 1 && node.scrollHeight <= innerHeight + 1)
    assert.ok(fit, `${ref(study)} overflows ${locale}: ${width}`)
    if (screenshots) {
      if (study.pointer) await page.mouse.move(0,0)
      await range.fill(String(Math.round(study.still * 1000)))
      await iframe.screenshot({ path: `${evidence}/${String(i+1).padStart(2,'0')}-${study.slug}.jpg`, type:'jpeg', quality:82 })
    }
    result.push({ ref: ref(study), locale, width, reduce })
  }
  assert.deepEqual(errors, [])
  const previewExternal = external.filter(url => url.includes('prompt-motion.com'))
  assert.deepEqual(previewExternal, [])
  await context.close()
  return result
}

async function playbackAndRetry() {
  const context = await browser.newContext({ viewport:{width:1280,height:900} })
  const page = await context.newPage()
  const study = studies[0]
  await page.goto(`${host}/en/motion-prompt?category=navigation%2Fswitching&q=One-surface+Control+Morph`)
  const card = page.locator(`#card-${ref(study)} a`)
  await card.waitFor()
  const tile = page.locator(`#preview-${ref(study)} iframe`)
  await tile.contentFrame().locator('html[data-preview-status="ready"]').waitFor({state:'attached'})
  assert.equal(await tile.contentFrame().locator('#controls').isHidden(),true)
  await card.press('Enter')
  const { frame } = await onDetail(page, study)
  assert.equal(await tile.count(),0)
  const range = frame.getByRole('slider')
  const b = await range.boundingBox()
  await page.mouse.move(b.x + 5,b.y + b.height/2)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width*.69,b.y + b.height/2,{steps:7})
  await page.mouse.up()
  assert.ok(Number(await range.inputValue()) > 600)
  await frame.locator('#play').click()
  const prior = await range.inputValue()
  await page.waitForTimeout(160)
  assert.notEqual(await range.inputValue(),prior)
  await page.locator('#d-play').click()
  await frame.locator('html.paused').waitFor({state:'attached'})
  const freeze = await range.inputValue()
  await page.waitForTimeout(200)
  assert.equal(await range.inputValue(),freeze)
  await page.emulateMedia({reducedMotion:'reduce'})
  await frame.locator('html[data-static="true"]').waitFor({state:'attached'})
  assert.equal(await frame.locator('#play').isDisabled(),true)
  await page.emulateMedia({reducedMotion:'no-preference'})
  await frame.locator('html[data-static="false"]').waitFor({state:'attached'})
  let inject = true
  await page.route('**/motion-prompt/lucian/clock.js?*', async route => {
    if (!inject) return route.continue()
    inject = false
    const response = await context.request.get(route.request().url())
    await route.fulfill({status:200,contentType:'text/javascript',body:`${await response.text()}\nwindow.addEventListener('load',()=>{throw Error('QA failure')})`})
  })
  await page.reload()
  await page.locator('#d-preview').getByRole('button',{name:/retry/i}).click()
  await page.frameLocator('#d-preview iframe').locator('html[data-preview-status="ready"]').waitFor({state:'attached'})
  await context.close()
}

try {
  await mkdir(evidence, {recursive:true})
  const modes = [
    { locale:'zh-CN', route:'/motion-prompt', width:1280, height:850, reduce:false, screenshots:true },
    { locale:'zh-TW', route:'/zh-TW/motion-prompt', width:390, height:830, reduce:false, screenshots:false },
    { locale:'en', route:'/en/motion-prompt', width:1280, height:850, reduce:true, screenshots:false },
  ]
  const matrices = process.argv.includes('--focused') ? [] : await Promise.all(modes.map(verifyMatrix))
  await playbackAndRetry()
  if (matrices.length) await writeFile('.audit/web-studies/browser-results.json',JSON.stringify(matrices.flat(),null,2)+'\n')
  if (matrices.length) console.log(`Passed ${matrices.flat().length} study/locale visits.`)
  console.log('Focused playback, keyboard, retry and copy checks passed.')
} finally { await browser.close() }
