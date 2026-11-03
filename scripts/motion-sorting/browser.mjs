// Run against an authorized, built Astro preview; artifacts are local regression evidence.
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const base = process.env.MOTION_PREVIEW_URL || 'http://127.0.0.1:4326'
const output = resolve(process.env.MOTION_QA_DIR || 'docs/wukong-code/qa/motion-prompt/all-ungrouped-20261103')
await mkdir(output, { recursive: true })
const browser = await chromium.launch({ headless: true })
const results = [], errors = []
const modes = ['name-asc', 'name-desc', 'added-desc', 'added-asc', 'updated-desc', 'random', 'popular']
async function choose(page, value) {
  await page.locator('#sort-trigger').click()
  await page.locator('#sort-option-' + value).click()
}
const ready = page => page.waitForFunction(() => window.MP_CATALOG && document.querySelectorAll('.tile').length === window.MP_CATALOG.elements.length)
// Independent oracle: do not reuse MP_SORT.compare or inherit DOM/group order.
async function expected(page, mode, scores = {}) {
  return page.evaluate(({ mode, scores }) => {
    const state = window.MP_FILTER.parse(location.search)
    const hash = value => { let n = 2166136261; for (let i = 0; i < value.length; i++) n = Math.imul(n ^ value.charCodeAt(i), 16777619); return n >>> 0 }
    return [...window.MP_CATALOG.elements].sort((a, b) => {
      const name = a.name.en.localeCompare(b.name.en, 'en', { sensitivity: 'base' }), tie = name || a.ref.localeCompare(b.ref, 'en')
      if (mode === 'name-desc') return -name || a.ref.localeCompare(b.ref, 'en')
      if (mode === 'random') return hash(state.seed + ':' + a.ref) - hash(state.seed + ':' + b.ref) || tie
      if (mode === 'popular') return (scores[b.ref] || 0) - (scores[a.ref] || 0) || tie
      if (mode.startsWith('added') || mode === 'updated-desc') {
        const field = mode === 'updated-desc' ? 'updatedAt' : 'addedAt'
        return (mode === 'added-asc' ? 1 : -1) * (Date.parse(window.MP_CHRONOLOGY[a.ref][field]) - Date.parse(window.MP_CHRONOLOGY[b.ref][field])) || tie
      }
      return tie
    }).filter(el => window.MP_FILTER.matches(el, state)).map(el => el.ref)
  }, { mode, scores })
}
async function presentation(page, category = '') {
  const structure = await page.evaluate(() => {
    const boxes = [...document.querySelectorAll('#grid .tile-box')], all = document.querySelector('#tiles-all')
    return {
      count: boxes.length, total: window.MP_CATALOG.elements.length, unique: new Set(boxes.map(n => n.id)).size,
      allCount: all.querySelectorAll('.tile-box').length, allHidden: all.hidden, role: all.getAttribute('role'),
      label: document.getElementById(all.getAttribute('aria-labelledby'))?.textContent.trim(),
      sections: [...document.querySelectorAll('#grid .pack:not([hidden])')].map(n => n.id),
      parents: boxes.every(box => box.parentElement.id === (all.hidden ? 'tiles-' + box.querySelector('.tile')._tile.el.group : 'tiles-all')),
    }
  })
  assert.equal(structure.count, structure.total)
  assert.equal(structure.unique, structure.total, 'every card occurs once')
  assert.equal(structure.parents, true, 'original cards live in the active result container')
  assert.equal(structure.role, 'list')
  assert.ok(structure.label, 'global list has a localized accessible name')
  assert.equal(structure.allHidden, !!category)
  assert.equal(structure.allCount, category ? 0 : structure.total)
  assert.deepEqual(structure.sections, category ? ['group-' + category] : [], 'All has no visible category sections')
  if (category) assert.equal(await page.locator('#pack-' + category).isVisible(), true, 'category retains its heading')
}
async function rememberCards(page) {
  await page.evaluate(() => {
    window.__sortingCards = [...document.querySelectorAll('.tile')].map(a => ({ a, tile: a._tile, box: a._tile.box, stage: a._tile.stage, canvas: a._tile.canvas }))
  })
}
async function sameCards(page) {
  assert.equal(await page.evaluate(() => window.__sortingCards.every(({ a, tile, box, stage, canvas }) =>
    a.isConnected && a._tile === tile && document.getElementById(box.id) === box && document.getElementById(stage.id) === stage && tile.canvas === canvas
  )), true, 'sort/filter/container changes retain original cards and preview nodes')
}
async function tabOrder(page, sorted) {
  const groups = await page.evaluate(() => Object.fromEntries(window.MP_CATALOG.elements.map(el => [el.ref, el.group])))
  const boundary = sorted.findIndex((ref, i) => i > 0 && groups[ref] !== groups[sorted[i - 1]])
  for (const index of new Set([0, Math.max(0, boundary - 1), Math.floor(sorted.length / 2)])) {
    await page.locator(`.tile[href="#${sorted[index]}"]`).focus()
    for (let next = index + 1; next <= Math.min(index + 3, sorted.length - 1); next++) {
      await page.keyboard.press('Tab')
      assert.equal(await page.evaluate(() => document.activeElement?._tile?.el.ref), sorted[next], 'actual Tab order follows visible DOM order')
    }
  }
}
async function visiblePreviewsReady(page) {
  await page.waitForFunction(() => [...document.querySelectorAll('#grid .tile-box:not([hidden]) .tile')].every(a => {
    const r = a._tile.stage.getBoundingClientRect()
    return a._tile.el.renderer !== 'dom' || r.bottom <= 0 || r.top >= innerHeight || r.right <= 0 || r.left >= innerWidth || a._tile.stage.querySelector('iframe')
  }))
  for (const iframe of await page.locator('#grid iframe').elementHandles()) {
    if (!await iframe.evaluate(node => { const r = node.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth })) continue
    const url = new URL(await iframe.getAttribute('src'), page.url()), frame = await iframe.contentFrame()
    await frame.waitForURL(url.href)
    await frame.waitForLoadState('load')
    if (url.pathname.includes('/components/previews/')) await frame.locator('html[data-preview-status=ready]').waitFor()
    await frame.evaluate(async () => { await document.fonts.ready })
  }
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
      await ready(page)
      const refs = () => page.locator('#grid .tile-box:not([hidden]) .tile').evaluateAll(nodes => nodes.map(n => n._tile.el.ref))
      const total = await page.evaluate(() => window.MP_CATALOG.elements.length)
      assert.equal((await refs()).length, total)
      await presentation(page)
      await rememberCards(page)
      assert.deepEqual(await refs(), await expected(page, 'name-asc'))
      assert.equal(await page.locator('#grid .tiles:visible').count(), 1, 'All is one continuous visible grid')
      assert.equal(await page.locator('#sort option').count(), 7)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'no horizontal overflow')

      // Keyboard focus, open/commit/cancel and all seven global sort modes.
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
      for (const mode of modes) {
        await choose(page, mode)
        assert.deepEqual(await refs(), await expected(page, mode), `${mode} sorts the entire All list`)
        await presentation(page)
        await page.locator('#filter-packs-actions').click()
        await presentation(page, 'actions')
        assert.deepEqual(await refs(), await expected(page, mode), `${mode} also sorts a category subset`)
        await page.locator('#filter-packs-all').click()
        assert.deepEqual(await refs(), await expected(page, mode), `${mode} restores global order after returning to All`)
      }
      await sameCards(page)
      await choose(page, 'random')
      const firstRandom = await refs(), seed = new URL(page.url()).searchParams.get('seed')
      assert.ok(seed)
      assert.deepEqual(firstRandom, await expected(page, 'random'))
      await page.fill('#q', 'button')
      const filtered = await refs()
      assert.ok(filtered.length > 1 && filtered.length < total)
      assert.deepEqual(filtered, await expected(page, 'random'))
      assert.deepEqual(filtered, firstRandom.filter(ref => filtered.includes(ref)))
      await tabOrder(page, filtered)
      await page.locator('#filter-packs-actions').click()
      await presentation(page, 'actions')
      assert.deepEqual(await refs(), await expected(page, 'random'))
      assert.equal(await page.locator('#cats').isHidden(), true, 'a single-child category does not expose redundant chips')
      const nested = await page.evaluate(() => window.MP_TAXONOMY.tree.filter(n => n.children?.length > 1).flatMap(n => n.children.map(child => ({ group: n.slug, child: child.slug }))).find(n => window.MP_CATALOG.elements.some(el => window.MP_FILTER.matches(el, { path: [n.group, n.child], q: 'button' }))))
      assert.ok(nested, 'a multi-child category has a matching subcategory')
      await page.locator('#filter-packs-' + nested.group).click()
      await page.locator('#filter-cats-' + nested.group + '--' + nested.child).click()
      await presentation(page, nested.group)
      assert.deepEqual(await refs(), await expected(page, 'random'), 'subcategory keeps its own filtered subset')
      await page.locator('#filter-packs-all').click()
      await presentation(page)
      assert.deepEqual(await refs(), filtered)
      assert.equal(new URL(page.url()).searchParams.get('q'), 'button')
      assert.equal(new URL(page.url()).searchParams.get('sort'), 'random')
      assert.equal(new URL(page.url()).searchParams.get('seed'), seed)
      assert.equal(new URL(page.url()).searchParams.has('category'), false)
      await page.goBack()
      await page.locator('#filter-packs-' + nested.group + '[aria-pressed=true]').waitFor()
      await presentation(page, nested.group)
      assert.equal(new URL(page.url()).searchParams.get('category'), nested.group + '/' + nested.child)
      await page.goForward()
      await page.locator('#filter-packs-all[aria-pressed=true]').waitFor()
      await presentation(page)
      assert.deepEqual(await refs(), filtered, 'history restores the ungrouped All view')
      await sameCards(page)

      // Filtered details use the visible sequence, in both directions.
      await page.locator(`.tile[href="#${filtered[0]}"]`).click()
      await page.waitForSelector('#detail[open]')
      await page.locator('#d-next').click()
      assert.equal(new URL(page.url()).hash, '#' + filtered[1])
      await page.locator('#d-prev').click()
      assert.equal(new URL(page.url()).hash, '#' + filtered[0])
      await page.keyboard.press('Escape')
      await page.waitForSelector('#detail:not([open])', { state: 'attached' })
      await page.reload(); await ready(page)
      await presentation(page)
      assert.deepEqual(await refs(), filtered, 'refresh restores search, seed and All presentation')
      await page.fill('#q', 'nothing-matches-sort-qa')
      assert.deepEqual(await refs(), [])
      assert.equal(await page.locator('#empty').isVisible(), true)
      assert.equal(await page.locator('#grid .pack:visible').count(), 0, 'empty All results have no category headings')
      await page.fill('#q', '')
      assert.deepEqual(await refs(), firstRandom)
      await page.reload(); await ready(page)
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
      await ready(page)
      await presentation(page)
      assert.deepEqual(await refs(), languageOrder)
      await page.goBack(); await ready(page)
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
      await page.locator('#d-prev').click()
      assert.equal(new URL(page.url()).hash, '#' + sorted[0])
      await page.keyboard.press('Escape')
      await page.waitForSelector('#detail:not([open])', { state: 'attached' })
      assert.equal(await page.locator('#play').getAttribute('aria-pressed'), 'false')

      // Filtered-out direct links navigate the full global order; numeric links still open.
      const outside = sorted.find((ref, i) => !filtered.includes(ref) && i < sorted.length - 1), outsideIndex = sorted.indexOf(outside)
      assert.ok(outside)
      await page.goto(`${base}/${prefix}motion-prompt?sort=random&seed=${repeatSeed}&q=button#${outside}`)
      await page.waitForSelector('#detail[open]')
      await page.locator('#d-next').click()
      assert.equal(new URL(page.url()).hash, '#' + sorted[outsideIndex + 1])
      const numeric = await page.evaluate(() => window.MP_CATALOG.elements.find(el => /^L?\d{3}$/.test(el.id)).id)
      await page.goto(`${base}/${prefix}motion-prompt?sort=random&seed=${repeatSeed}#${numeric}`)
      await page.waitForSelector('#detail[open]')
      assert.equal(await page.locator('#d-name').textContent(), await page.evaluate(id => { const el = window.MP_CATALOG.elements.find(el => el.id === id); return el.name[document.documentElement.lang] || el.name.en }, numeric))
      await page.keyboard.press('Escape')
      await page.waitForSelector('#detail:not([open])', { state: 'attached' })

      // Bootstrap, a genuine-shape fixture, and network failure all remain usable.
      await choose(page, 'popular')
      await page.waitForFunction(() => !document.querySelector('#sort-status').hidden && /积累|累積|Collecting/.test(document.querySelector('#sort-status').textContent))
      assert.deepEqual(await refs(), await expected(page, 'popular'))
      snapshot = { version: 1, generatedAt: new Date().toISOString(), windowDays: 30, scores: { 'velora--magnetic-button': 20, 'motion--pop-in': 10 } }
      await page.reload(); await page.waitForFunction(() => document.querySelector('#tiles-all .tile')._tile.el.ref === 'velora--magnetic-button')
      await presentation(page)
      assert.deepEqual(await refs(), await expected(page, 'popular', snapshot.scores), 'popularity ranks across categories')
      assert.equal((await refs()).length, total)
      await context.unroute('**/motion-prompt/popularity.json')
      await context.route('**/motion-prompt/popularity.json', route => route.abort())
      await page.reload()
      await page.waitForFunction(() => /不可用|無法使用|unavailable/.test(document.querySelector('#sort-status').textContent))
      assert.deepEqual(await refs(), await expected(page, 'popular'))
      await choose(page, 'random')
      await page.evaluate(() => window.scrollTo(0, 0))
      await visiblePreviewsReady(page)
      await page.screenshot({ path: resolve(output, `${locale}-${device}.png`) })
      await page.locator('#sort-trigger').click()
      const bounds = await page.locator('#sort-menu').boundingBox()
      assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= width && bounds.y + bounds.height <= height, 'open menu fits viewport')
      await page.screenshot({ path: resolve(output, `${locale}-${device}-open.png`) })
      await page.keyboard.press('Escape')
      results.push({ locale, device, viewport: { width, height }, cards: total, checks: ['seven global modes', 'one All list/no category headings', 'category/subcategory sorting', 'original card/preview nodes', 'actual Tab/DOM/detail order', 'keyboard open/navigation/commit/cancel/focus', 'no overflow', 'random filter/category/All/history/reload/share', 'language switch/back', 'empty search', 'clipboard', 'detail navigation/source', 'filtered-out/numeric deep links', 'reduced motion', 'popularity empty/valid/failure'] })
      await context.close()
    }
  }
  // A unique component stays visible while its live iframe crosses containers.
  const framePage = await browser.newPage({ viewport: { width: 1440, height: 1800 }, reducedMotion: 'reduce' })
  framePage.on('pageerror', error => errors.push(`iframe: ${error.message}`))
  await framePage.goto(`${base}/en/motion-prompt`)
  await ready(framePage)
  const target = await framePage.evaluate(() => window.MP_CATALOG.elements.filter(el => el.renderer === 'dom' && el.previewUrl?.includes('/components/')).map(el => ({ ref: el.ref, group: el.group, q: el.name.en })).find(el => window.MP_CATALOG.elements.filter(other => window.MP_FILTER.matches(other, { q: el.q })).length === 1))
  assert.ok(target, 'a component has a unique searchable name')
  const targetUrl = `${base}/en/motion-prompt?category=${target.group}&q=${encodeURIComponent(target.q)}`
  await framePage.goto(targetUrl)
  const preview = framePage.locator('#preview-' + target.ref)
  const frame = preview.locator('iframe').contentFrame()
  await frame.locator('html[data-static=true].paused').waitFor()
  await frame.locator('html').evaluate(() => { window.__sortingPreviewMarker = 'preserved' })
  await rememberCards(framePage)
  const moveBefore = await framePage.evaluate(() => typeof Element.prototype.moveBefore === 'function')
  await choose(framePage, 'name-desc')
  for (const category of ['', target.group, '']) {
    await framePage.locator('#filter-packs-' + (category || 'all')).click()
    await presentation(framePage, category)
    await sameCards(framePage)
    if (moveBefore) assert.equal(await frame.locator('html').evaluate(() => window.__sortingPreviewMarker), 'preserved', 'cross-container movement preserves the live iframe context')
    await frame.locator('html[data-static=true].paused').waitFor()
  }
  await framePage.screenshot({ path: resolve(output, 'iframe-cross-container.png') })
  await framePage.fill('#q', '')
  await framePage.evaluate(() => window.scrollTo(0, 0))
  await framePage.waitForFunction(() => [...document.querySelectorAll('#grid iframe')].some(node => { const r = node.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight }))
  const topFrame = await framePage.evaluate(() => [...document.querySelectorAll('#grid iframe')].find(node => { const r = node.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight }).closest('.tile-stage').id)
  await framePage.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await framePage.waitForFunction(id => !document.getElementById(id).querySelector('iframe'), topFrame)
  assert.equal(await framePage.locator('#grid .tile-box[hidden] iframe').count(), 0, 'filtered-out cards hold no iframe resources')
  await framePage.fill('#q', 'nothing-matches-sort-qa')
  await framePage.waitForFunction(() => document.querySelectorAll('#grid iframe').length === 0)
  await framePage.fill('#q', target.q)
  await preview.scrollIntoViewIfNeeded()
  await frame.locator('html[data-static=true].paused').waitFor()
  // Headless pages stay foregrounded; dispatch the document-hidden lifecycle deterministically.
  await framePage.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, value: true }); document.dispatchEvent(new Event('visibilitychange')) })
  assert.equal(await framePage.locator('#grid iframe').count(), 0, 'document-hidden lifecycle releases previews after moving to All')
  await framePage.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')) })
  await frame.locator('html[data-static=true].paused').waitFor()
  await framePage.locator('#play').click()
  await frame.locator('html[data-static=true]:not(.paused)').waitFor()
  await framePage.emulateMedia({ reducedMotion: 'no-preference' })
  await frame.locator('html[data-static=false]:not(.paused)').waitFor()
  await framePage.locator('#play').click()
  await frame.locator('html.paused').waitFor()
  await framePage.close()

  // Force legacy insertion: iframe reloads must recover paused/reduced state.
  const fallbackContext = await browser.newContext({ viewport: { width: 1440, height: 1800 }, reducedMotion: 'reduce' })
  await fallbackContext.addInitScript(() => Object.defineProperty(Element.prototype, 'moveBefore', { configurable: true, value: undefined }))
  const fallbackPage = await fallbackContext.newPage()
  fallbackPage.on('pageerror', error => errors.push(`iframe-fallback: ${error.message}`))
  await fallbackPage.goto(targetUrl)
  await ready(fallbackPage)
  await rememberCards(fallbackPage)
  const fallbackPreview = fallbackPage.locator('#preview-' + target.ref + ' iframe').contentFrame()
  await fallbackPreview.locator('html[data-static=true].paused').waitFor()
  const reloaded = fallbackPage.waitForEvent('framenavigated', { predicate: frame => !!frame.parentFrame() && frame.url().includes(target.ref) })
  await fallbackPage.locator('#filter-packs-all').click()
  await reloaded
  await fallbackPreview.locator('html[data-static=true].paused').waitFor()
  await sameCards(fallbackPage)
  await fallbackPage.locator('#play').click()
  await fallbackPreview.locator('html[data-static=true]:not(.paused)').waitFor()
  await fallbackContext.close()
  const stylePage = await browser.newPage({ viewport: { width: 983, height: 954 }, reducedMotion: 'reduce' })
  stylePage.on('pageerror', error => errors.push(`dropdown: ${error.message}`))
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
  await writeFile(resolve(output, 'results.json'), JSON.stringify({ base, results, iframe: { ref: target.ref, moveBefore, crossContainer: true, legacyReload: true, offscreenRelease: true, filteredRelease: true, documentHiddenLifecycle: 'controlled event in headless browser', pauseAndReducedMotion: true }, errors }, null, 2) + '\n')
  console.log(`Motion sorting browser checks passed: ${results.length} locale/device cases`)
} finally { await browser.close() }
