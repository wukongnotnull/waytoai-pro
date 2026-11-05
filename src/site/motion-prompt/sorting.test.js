import { it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { renderMotionPromptBody } from './build-landing.js'
import { revealAllCards } from './gallery-test-helpers.js'

const assets = new URL('../../../public/motion-prompt/assets/', import.meta.url)
const read = name => readFileSync(new URL(name + '.js', assets), 'utf8')
function load(locale = 'en', query = '', snapshot = { version: 1, generatedAt: null, windowDays: 30, scores: {} }) {
  const dom = new JSDOM(`<html lang="${locale}"><body>${renderMotionPromptBody(locale).html}</body></html>`, { url: 'https://waytoai.cn/motion-prompt' + query, runScripts: 'outside-only', pretendToBeVisual: true })
  const w = dom.window, d = w.document, calls = []
  w.matchMedia = () => ({ matches: true, addEventListener() {} })
  w.requestAnimationFrame = () => 0
  w.HTMLElement.prototype.scrollIntoView = () => {}
  w.HTMLCanvasElement.prototype.getContext = () => ({})
  let more
  w.IntersectionObserver = class { constructor(fn, options) { if (options.rootMargin === '600px 0px') more = fn } observe() {} disconnect() {} }
  w.fetch = async () => ({ ok: true, text: async () => 'reference code' })
  Object.defineProperty(w.navigator, 'clipboard', { value: { writeText: async () => {} } })
  w.MP_POPULARITY = { load: async () => snapshot, trackCopy: (ref, kind) => calls.push({ ref, kind }) }
  for (const name of ['runtime', 'catalog', 'lucian-catalog', 'components-catalog', 'adapter', 'chronology', 'sorting', 'sort-menu', 'taxonomy-data', 'taxonomy', 'lucian', 'playback', 'site']) {
    if (existsSync(new URL(name + '.js', assets))) w.eval(read(name))
  }
  const select = value => { const input = d.querySelector('#sort'); input.value = value; input.dispatchEvent(new w.Event('change')) }
  revealAllCards(d, more)
  const refs = (group = '') => {
    revealAllCards(d, more)
    return [...d.querySelectorAll(`${group ? '#tiles-' + group : '#grid'} .tile-box:not([hidden]) .tile`)].map(a => a._tile.el.ref)
  }
  return { dom, w, d, calls, select, refs }
}
const flush = () => new Promise(resolve => setImmediate(resolve))

it.each(['zh-CN', 'zh-TW', 'en'])('shows All as one ungrouped list in %s', locale => {
  const s = load(locale)
  try {
    expect(s.d.querySelector('#tiles-all'), 'one shared result grid').not.toBeNull()
    expect(s.d.querySelectorAll('#grid > [role="list"]:not([hidden])')).toHaveLength(1)
    expect(s.d.querySelector('#tiles-all').children).toHaveLength(s.w.MP_CATALOG.elements.length)
    expect(s.d.querySelectorAll('#grid .pack:not([hidden])')).toHaveLength(0)
    expect(s.d.querySelector('#tiles-all').getAttribute('aria-labelledby')).toBe('gallery-h')
    expect(s.d.querySelector('#filter-packs-all').getAttribute('aria-pressed')).toBe('true')
  } finally { s.dom.window.close() }
})

it('sorts All across categories for names, dates and popularity', async () => {
  const scores = { 'movin--domain': 20, 'velora--magnetic-button': 10 }
  const s = load('en', '', { version: 1, generatedAt: new Date().toISOString(), windowDays: 30, scores })
  try {
    for (const mode of ['name-asc', 'name-desc', 'added-desc', 'added-asc', 'updated-desc', 'popular']) {
      s.select(mode); await flush()
      const expected = [...s.w.MP_CATALOG.elements].sort((a, b) => {
        const name = a.name.en.localeCompare(b.name.en, 'en', { sensitivity: 'base' })
        let order = name
        if (mode === 'name-desc') order = -name
        if (mode.startsWith('added') || mode.startsWith('updated')) {
          const field = mode.startsWith('updated') ? 'updatedAt' : 'addedAt'
          order = (mode === 'added-asc' ? 1 : -1) * (Date.parse(s.w.MP_CHRONOLOGY[a.ref][field]) - Date.parse(s.w.MP_CHRONOLOGY[b.ref][field])) || name
        }
        if (mode === 'popular') order = (scores[b.ref] || 0) - (scores[a.ref] || 0) || name
        return order || a.ref.localeCompare(b.ref)
      }).map(e => e.ref)
      expect(s.refs(), mode).toEqual(expected)
      expect([...s.d.querySelectorAll('#tiles-all .tile')].map(a => a._tile.el.ref)).toEqual(expected)
    }
  } finally { s.dom.window.close() }
})

it('moves the same cards between All and category views while preserving search and random seed', () => {
  const s = load('en', '?sort=random&seed=example'), { d, w } = s
  try {
    const all = s.refs(), nodes = [...d.querySelectorAll('.tile-box, .tile-stage')]
    const groups = new Set(all.slice(0, 16).map(ref => w.MP_CATALOG.elements.find(e => e.ref === ref).group))
    expect(groups.size).toBeGreaterThan(2)
    d.querySelector('#filter-packs-actions').click()
    expect(d.querySelector('#tiles-all').hidden).toBe(true)
    expect(d.querySelectorAll('.pack:not([hidden])')).toHaveLength(1)
    expect(d.querySelector('#group-actions').hidden).toBe(false)
    expect(s.refs()).toEqual(all.filter(ref => w.MP_CATALOG.elements.find(e => e.ref === ref).group === 'actions'))
    const q = d.querySelector('#q'); q.value = 'button'; q.dispatchEvent(new w.Event('input'))
    d.querySelector('#filter-packs-all').click()
    expect(q.value).toBe('button')
    expect(new URLSearchParams(w.location.search).get('seed')).toBe('example')
    expect(d.querySelectorAll('.pack:not([hidden])')).toHaveLength(0)
    expect(s.refs()).toEqual(all.filter(ref => w.MP_FILTER.matches(w.MP_CATALOG.elements.find(e => e.ref === ref), { q: 'button' })))
    q.value = ''; q.dispatchEvent(new w.Event('input'))
    expect(s.refs()).toEqual(all)
    for (const node of nodes) expect(d.getElementById(node.id)).toBe(node)
    expect(d.querySelectorAll('.tile-box')).toHaveLength(w.MP_CATALOG.elements.length)
    expect(d.querySelector('#play').getAttribute('aria-pressed')).toBe('false')
  } finally { s.dom.window.close() }
})

it('restores All/category layout and order through browser history', async () => {
  const s = load('en', '?sort=random&seed=example'), { d, w } = s
  try {
    const all = s.refs()
    d.querySelector('#filter-packs-graphics').click()
    const category = s.refs()
    d.querySelector('#filter-packs-all').click()
    expect(s.refs()).toEqual(all)
    await new Promise(resolve => { w.addEventListener('popstate', resolve, { once: true }); w.history.back() })
    expect(s.refs()).toEqual(category)
    expect(d.querySelector('#group-graphics').hidden).toBe(false)
    expect(d.querySelector('#tiles-all').hidden).toBe(true)
    await new Promise(resolve => { w.addEventListener('popstate', resolve, { once: true }); w.history.forward() })
    expect(s.refs()).toEqual(all)
    expect(d.querySelectorAll('.pack:not([hidden])')).toHaveLength(0)
  } finally { s.dom.window.close() }
})

it.each(['zh-CN', 'zh-TW', 'en'])('provides seven localized native sorting options and an accessible label in %s', locale => {
  const d = new JSDOM(renderMotionPromptBody(locale).html).window.document
  const select = d.querySelector('#sort')
  expect(select, 'sorting dropdown').not.toBeNull()
  expect(select.getAttribute('aria-controls')).toBe('grid')
  expect(d.querySelector('label[for="sort"]').textContent).toBeTruthy()
  expect([...select.options].map(o => o.value)).toEqual(['name-asc', 'name-desc', 'added-desc', 'added-asc', 'updated-desc', 'random', 'popular'])
  expect([...select.options].every(o => o.textContent && !/[\u3040-\u30ff]/.test(o.textContent))).toBe(true)
  expect(d.querySelector('#reshuffle').hidden).toBe(true)
})

it('sorts selected categories without replacing cards, previews or pause state, and follows the new order in details', () => {
  const s = load(), { d, w } = s
  try {
    const before = s.refs(), nodes = [...d.querySelectorAll('.tile-box')], stages = [...d.querySelectorAll('.tile-stage')]
    expect(before).toHaveLength(w.MP_CATALOG.elements.length)
    s.select('name-desc')
    for (const group of w.MP_CATALOG.groups) {
      d.querySelector('#filter-packs-' + group.pack).click()
      const items = w.MP_CATALOG.elements.filter(e => e.group === group.pack).sort((a, b) => b.name.en.localeCompare(a.name.en, 'en', { sensitivity: 'base' }) || a.ref.localeCompare(b.ref))
      expect(s.refs(group.pack)).toEqual(items.map(e => e.ref))
    }
    d.querySelector('#filter-packs-all').click()
    for (const node of [...nodes, ...stages]) expect(d.getElementById(node.id)).toBe(node)
    expect(d.querySelector('#play').getAttribute('aria-pressed')).toBe('false')
    const sorted = s.refs()
    w.location.hash = '#' + sorted[0]; w.dispatchEvent(new w.HashChangeEvent('hashchange'))
    d.querySelector('#d-next').click()
    expect(w.location.hash).toBe('#' + sorted[1])
  } finally { s.dom.window.close() }
})

it('restores sorting with history, keeps category/search/hash and carries only sorting to other languages', async () => {
  const s = load('zh-CN', '?category=actions&q=button&from=test#velora--magnetic-button'), { w, d } = s
  try {
    s.select('name-desc')
    const p = new URLSearchParams(w.location.search)
    expect(p.get('category')).toBe('actions'); expect(p.get('q')).toBe('button'); expect(p.get('from')).toBe('test')
    expect(w.location.hash).toBe('#velora--magnetic-button')
    for (const a of d.querySelectorAll('#mp-language a')) {
      const target = new URL(a.href)
      expect(target.searchParams.get('sort')).toBe('name-desc')
      expect(target.searchParams.has('q')).toBe(false)
    }
    await new Promise(resolve => { w.addEventListener('popstate', resolve, { once: true }); w.history.back() })
    expect(d.querySelector('#sort').value).toBe('name-asc')
    await new Promise(resolve => { w.addEventListener('popstate', resolve, { once: true }); w.history.forward() })
    expect(d.querySelector('#sort').value).toBe('name-desc')
  } finally { s.dom.window.close() }
})

it('keeps seeded random order across filtering, reload and language switches, and reshuffles on request', () => {
  const s = load('en', '?sort=random&seed=example'), { d, w } = s
  try {
    const order = s.refs()
    expect(d.querySelector('#reshuffle').hidden).toBe(false)
    const q = d.querySelector('#q'); q.value = 'button'; q.dispatchEvent(new w.Event('input'))
    expect(s.refs()).toEqual(order.filter(ref => w.MP_FILTER.matches(w.MP_CATALOG.elements.find(e => e.ref === ref), { q: 'button' })))
    q.value = ''; q.dispatchEvent(new w.Event('input'))
    expect(s.refs()).toEqual(order)
    const other = load('zh-TW', '?sort=random&seed=example')
    try { expect(other.refs()).toEqual(order) } finally { other.dom.window.close() }
    expect(new URL(d.querySelector('#mp-language a').href).searchParams.get('seed')).toBe('example')
    d.querySelector('#reshuffle').click()
    expect(new URLSearchParams(w.location.search).get('seed')).not.toBe('example')
    expect(s.refs()).not.toEqual(order)
    s.select('name-asc')
    expect(new URLSearchParams(w.location.search).has('seed')).toBe(false)
  } finally { s.dom.window.close() }
})

it('normalizes invalid sort and seeds without discarding unrelated parameters or deep links', () => {
  const s = load('en', '?sort=unknown&seed=bad&from=test#motion--pop-in')
  try { expect(s.w.location.search).toBe('?from=test'); expect(s.w.location.hash).toBe('#motion--pop-in') } finally { s.dom.window.close() }
  const random = load('en', '?sort=random&seed=%3Cbad%3E')
  try { expect(new URLSearchParams(random.w.location.search).get('seed')).toMatch(/^[a-z0-9]{1,32}$/i) } finally { random.dom.window.close() }
})

// Each sort has an independent contract and timeout budget. Running all three
// through every category in one JSDOM test exceeded 5s on the Node 20 CI runner.
it.each([['added-desc', 'addedAt', -1], ['added-asc', 'addedAt', 1], ['updated-desc', 'updatedAt', -1]])('orders real catalog chronology and keeps stable name ties for %s', (mode, field, direction) => {
  const s = load()
  try {
    const { w } = s
    expect(w.MP_CHRONOLOGY).toBeDefined()
    s.select(mode)
    for (const group of w.MP_CATALOG.groups) {
      s.d.querySelector('#filter-packs-' + group.pack).click()
      const refs = s.refs(group.pack)
      const expected = w.MP_CATALOG.elements.filter(e => e.group === group.pack).sort((a, b) => direction * (Date.parse(w.MP_CHRONOLOGY[a.ref][field]) - Date.parse(w.MP_CHRONOLOGY[b.ref][field])) || a.name.en.localeCompare(b.name.en, 'en', { sensitivity: 'base' }) || a.ref.localeCompare(b.ref)).map(e => e.ref)
      expect(refs).toEqual(expected)
    }
  } finally { s.dom.window.close() }
})

it('ranks valid popularity counts, tracks only successful copies, and reports empty data honestly', async () => {
  const snapshot = { version: 1, generatedAt: new Date().toISOString(), windowDays: 30, scores: { 'velora--magnetic-button': 20 } }
  const s = load('en', '?category=actions&sort=popular', snapshot)
  try {
    await flush()
    expect(s.refs('actions')[0]).toBe('velora--magnetic-button')
    s.w.location.hash = '#velora--magnetic-button'; s.w.dispatchEvent(new s.w.HashChangeEvent('hashchange'))
    s.d.querySelector('#d-copy-prompt').click(); await flush()
    s.d.querySelector('#d-copy-code').click(); await flush()
    expect(s.calls).toEqual([{ ref: 'velora--magnetic-button', kind: 'prompt' }, { ref: 'velora--magnetic-button', kind: 'code' }])
    s.w.navigator.clipboard.writeText = async () => { throw new Error('clipboard unavailable') }
    s.d.execCommand = () => false
    s.d.querySelector('#d-copy-prompt').click(); await flush()
    expect(s.calls).toHaveLength(2)
  } finally { s.dom.window.close() }
  const empty = load('en', '?sort=popular')
  try { await flush(); expect(empty.d.querySelector('#sort-status').textContent).toContain('Collecting'); expect(empty.refs()).toHaveLength(empty.w.MP_CATALOG.elements.length) } finally { empty.dom.window.close() }
})

it('updates only detail navigation when a delayed popularity snapshot arrives', async () => {
  let resolve
  const pending = new Promise(done => { resolve = done })
  const s = load('en', '?sort=popular#motion--pop-in', pending)
  try {
    const marker = s.d.createElement('p'); marker.textContent = 'keep reader state'
    s.d.querySelector('#d-guide').appendChild(marker)
    s.d.querySelector('#d-copy-prompt').textContent = 'Copied'
    resolve({ version: 1, generatedAt: new Date().toISOString(), windowDays: 30, scores: { 'motion--pop-in': 20 } })
    await flush()
    expect(marker.isConnected).toBe(true)
    expect(s.d.querySelector('#d-copy-prompt').textContent).toBe('Copied')
    const current = s.refs().indexOf('motion--pop-in')
    expect(s.d.querySelector('#d-next')._to).toBe(s.w.MP_CATALOG.elements.find(e => e.ref === s.refs()[current + 1]).id)
  } finally { s.dom.window.close() }
})

it('expires a cached popularity snapshot by its generation time when returning to the page', async () => {
  const start = Date.now()
  const s = load('en', '?sort=popular', { version: 1, generatedAt: new Date(start - 119 * 60000).toISOString(), windowDays: 30, scores: { 'velora--magnetic-button': 20 } })
  try {
    await flush()
    expect(s.refs()[0]).toBe('velora--magnetic-button')
    s.w.Date.now = () => start + 3 * 60000
    // A stale ranking must not keep winning while the fresh request is pending.
    s.w.MP_POPULARITY.load = () => new Promise(() => {})
    s.d.dispatchEvent(new s.w.Event('visibilitychange'))
    expect(s.refs()[0]).not.toBe('velora--magnetic-button')
  } finally { s.dom.window.close() }
})
