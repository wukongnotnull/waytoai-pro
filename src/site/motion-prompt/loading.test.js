import { afterEach, describe, expect, it, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { renderMotionPromptBody } from './build-landing.js'
const read = name => readFileSync(new URL('../../../public/motion-prompt/' + name, import.meta.url), 'utf8')
const doms = []
const scriptByPath = (document, path) => [...document.querySelectorAll('script[src]')]
  .find(script => new URL(script.src, document.URL).pathname === path)
afterEach(() => { for (const dom of doms.splice(0)) dom.window.close() })
function page(locale = 'en') {
  const dom = new JSDOM(`<html lang="${locale}"><body>${renderMotionPromptBody(locale).html}</body></html>`, { url: 'https://waytoai.cn/motion-prompt/#motion--pop-in', runScripts: 'outside-only', pretendToBeVisual: true })
  doms.push(dom)
  const w = dom.window, records = new Map()
  w.WayToAILoading = { mount(host, options) {
    const record = { options, ready: vi.fn(), fail: vi.fn(), reset: vi.fn(), destroy: vi.fn() }
    records.set(host, record); return record
  } }
  return { dom, w, d: w.document, records }
}

describe('gallery loading feedback', () => {
  it.each(['zh-CN', 'zh-TW', 'en'])('ships a localized waiting region before the directory scripts (%s)', locale => {
    const { d } = page(locale)
    const host = d.querySelector('#mp-grid-loading')
    expect(host).not.toBeNull()
    expect(host.querySelector('[data-loading-feedback]')).not.toBeNull()
    expect(host.getAttribute('aria-busy')).toBe('true')
    expect(d.querySelector('script[data-mp-loading]')).not.toBeNull()
    expect(d.querySelector('#grid').children).toHaveLength(0)
  })
  it('removes its failure listener after successful initialization', () => {
    const { w, d, records } = page()
    const bootstrap = d.querySelector('script[data-mp-loading]')
    expect(bootstrap).not.toBeNull()
    w.eval(bootstrap.textContent)
    const host = d.querySelector('#mp-grid-loading'), record = records.get(host)
    w.MP_GALLERY_LOADING.ready()
    expect(host.hidden).toBe(true)
    expect(record.ready).toHaveBeenCalledOnce()
    scriptByPath(d, '/motion-prompt/assets/site.js').dispatchEvent(new w.Event('error'))
    expect(record.fail).not.toHaveBeenCalled()
  })
  function runDirectory(w, skipped) {
    // JSDOM has no viewport observer. Model the normal lazy-preview path so a
    // catalog failure does not create then discard hundreds of hidden iframes.
    let intersect
    w.history.replaceState(null, '', '/motion-prompt/')
    w.IntersectionObserver = class { constructor(fn) { intersect = fn } observe() {} disconnect() {} }
    w.matchMedia = () => ({ matches: false, addEventListener() {} })
    w.requestAnimationFrame = () => 0
    w.cancelAnimationFrame = () => {}
    w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, { get: () => () => {} })
    w.fetch = async () => ({ ok: false, status: 503 })
    for (const name of ['runtime', 'catalog', 'lucian-catalog', 'components-catalog', 'adapter', 'chronology', 'sorting', 'popularity', 'sort-menu', 'taxonomy-data', 'taxonomy', 'lucian', 'playback', 'site']) {
      if (name !== skipped) w.eval(read(`assets/${name}.js`))
    }
    return intersect
  }
  it.each(['lucian-catalog', 'components-catalog'])('retains a recoverable %s failure when the remaining real scripts build a partial grid', skipped => {
    const { w, d, records } = page()
    w.eval(d.querySelector('script[data-mp-loading]').textContent)
    const host = d.querySelector('#mp-grid-loading'), record = records.get(host)
    scriptByPath(d, `/motion-prompt/assets/${skipped}.js`).dispatchEvent(new w.Event('error'))
    const createElement = vi.spyOn(d, 'createElement')
    const intersect = runDirectory(w, skipped)
    const tiles = [...d.querySelectorAll('.tile')]
    expect(tiles.length).toBeGreaterThan(0)
    expect(tiles).toHaveLength(w.MP_CATALOG.elements.length)
    // This directory failure case must not eagerly create every offscreen preview.
    const framesCreated = () => createElement.mock.calls.filter(([tag]) => tag === 'iframe').length
    expect(framesCreated()).toBe(0)
    expect(record.fail).toHaveBeenCalled()
    expect(record.ready).not.toHaveBeenCalled()
    expect(host.hidden).toBe(false)
    expect(typeof record.options.retry).toBe('function')

    // Keep the real preview adapter exercised: one visible card mounts once,
    // leaves the viewport cleanly, and cannot clear the directory's sticky error.
    const tile = tiles.find(node => node._tile.el.renderer === 'dom')
    expect(tile).toBeDefined()
    intersect([{ target: tile, isIntersecting: true }])
    expect(framesCreated()).toBe(1)
    expect(tile.querySelector('iframe').getAttribute('sandbox')).toBe('allow-scripts')
    intersect([{ target: tile, isIntersecting: false }])
    expect(tile.querySelector('iframe')).toBeNull()
    expect(record.ready).not.toHaveBeenCalled()
    expect(host.hidden).toBe(false)
  })
  it('does not build blank DOM previews when the sandbox adapter could not load', () => {
    const { w, d, records } = page()
    w.eval(d.querySelector('script[data-mp-loading]').textContent)
    const host = d.querySelector('#mp-grid-loading'), record = records.get(host)
    scriptByPath(d, '/motion-prompt/assets/lucian.js').dispatchEvent(new w.Event('error'))
    runDirectory(w, 'lucian')
    expect(record.ready).not.toHaveBeenCalled()
    expect(record.fail).toHaveBeenCalled()
    expect(host.hidden).toBe(false)
    expect(d.querySelectorAll('.tile')).toHaveLength(0)
  })
  it('keeps initialization failures sticky even if a late callback reports ready', () => {
    const { w, d, records } = page()
    w.eval(d.querySelector('script[data-mp-loading]').textContent)
    const host = d.querySelector('#mp-grid-loading'), record = records.get(host)
    w.dispatchEvent(new w.ErrorEvent('error', { filename: 'https://waytoai.cn/motion-prompt/assets/adapter.js', message: 'initialization failed' }))
    w.MP_GALLERY_LOADING.ready()
    expect(record.fail).toHaveBeenCalledOnce()
    expect(record.ready).not.toHaveBeenCalled()
    expect(host.hidden).toBe(false)
  })
  it('reports missing prerequisites instead of returning to an empty directory', () => {
    const { w } = page()
    const fail = vi.fn()
    w.MP_GALLERY_LOADING = { fail }
    w.eval(read('assets/site.js'))
    expect(fail).toHaveBeenCalledOnce()
  })
})

describe('sandbox loading feedback', () => {
  it('waits for the current sandbox render signal, handles failure and retries without relaxing isolation', () => {
    const { w, d, records } = page()
    w.matchMedia = () => ({ matches: false })
    w.eval(read('assets/lucian.js'))
    const host = d.createElement('div'); d.body.append(host)
    const el = { id: 'V001', no: '1', name: { en: 'Magnetic button' }, previewUrl: '/motion-prompt/components/previews/velora--magnetic-button.html' }
    w.MP_DOM.update(host, el, true, true, true)
    const first = host.querySelector('iframe'), record = records.get(host)
    expect(record).toBeDefined()
    first.dispatchEvent(new w.Event('load'))
    expect(record.ready).not.toHaveBeenCalled()
    w.dispatchEvent(new w.MessageEvent('message', { source: w, data: { type: 'mp-preview-status', status: 'ready' } }))
    expect(record.ready).not.toHaveBeenCalled()
    w.dispatchEvent(new w.MessageEvent('message', { source: first.contentWindow, data: { type: 'mp-preview-status', status: 'ready' } }))
    expect(record.ready).toHaveBeenCalledOnce()
    w.dispatchEvent(new w.MessageEvent('message', { source: first.contentWindow, data: { type: 'mp-preview-status', status: 'failed' } }))
    expect(record.fail).toHaveBeenCalledOnce()
    record.options.retry()
    const second = host.querySelector('iframe')
    expect(second).not.toBe(first)
    expect(second.getAttribute('sandbox')).toBe('allow-scripts')
    expect(second.src).toContain('?interactive=1')
    const nextRecord = records.get(host)
    w.dispatchEvent(new w.MessageEvent('message', { source: first.contentWindow, data: { type: 'mp-preview-status', status: 'ready' } }))
    expect(nextRecord.ready).not.toHaveBeenCalled()
    w.MP_DOM.clear(host)
    expect(nextRecord.destroy).toHaveBeenCalledOnce()
    expect(host.querySelector('iframe')).toBeNull()
  })
  it('reports committed content after native paint boundaries even while preview animation is paused', async () => {
    const { w, d } = page(), frames = [], reports = []
    w.requestAnimationFrame = fn => { frames.push(fn); return frames.length }
    Object.defineProperty(w, 'parent', { value: { postMessage: message => reports.push(message) } })
    d.getAnimations = () => []
    w.eval(read('lucian/clock.js'))
    d.documentElement.dataset.previewStatus = 'ready'
    await Promise.resolve()
    expect(reports).toEqual([])
    expect(frames).toHaveLength(1)
    frames.shift()(); frames.shift()()
    expect(reports).toEqual([{ type: 'mp-preview-status', status: 'ready' }])
    w.dispatchEvent(new w.ErrorEvent('error', { message: 'preview failed' }))
    expect(reports.at(-1)).toEqual({ type: 'mp-preview-status', status: 'failed' })
    await Promise.resolve()
    d.documentElement.dataset.previewStatus = 'ready' // a late React commit cannot erase a resource failure
    await Promise.resolve()
    while (frames.length) frames.shift()()
    expect(reports).toEqual([{ type: 'mp-preview-status', status: 'ready' }, { type: 'mp-preview-status', status: 'failed' }])
    expect(d.documentElement.dataset.previewStatus).toBe('failed')
    expect(d.documentElement.classList.contains('paused')).toBe(true)
  })
})

it('tracks only visible canvas waits, completes after a successful draw, and retries a failed pack', () => {
  const { w, d, records } = page(), queue = new Map()
  let id = 0, observe
  w.history.replaceState(null, '', '/motion-prompt/')
  w.matchMedia = () => ({ matches: false })
  w.requestAnimationFrame = fn => { queue.set(++id, fn); return id }
  w.cancelAnimationFrame = key => queue.delete(key)
  w.IntersectionObserver = class { constructor(fn) { observe = fn } observe() {} disconnect() {} }
  w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, { get: (o, key) => o[key] || (() => {}) })
  w.fetch = async () => ({ ok: true, text: async () => 'code' })
  for (const name of ['runtime', 'catalog', 'lucian-catalog', 'adapter', 'sorting', 'popularity', 'taxonomy-data', 'taxonomy', 'lucian', 'playback', 'site']) w.eval(read(`assets/${name}.js`))
  const tile = [...d.querySelectorAll('.tile')].find(a => a._tile.el.renderer !== 'dom')
  const host = tile.querySelector('.tile-stage'), el = tile._tile.el
  expect(records.has(host)).toBe(false)
  observe([{ target: tile, isIntersecting: true }])
  const record = records.get(host)
  expect(record).toBeDefined()
  expect(record.ready).not.toHaveBeenCalled()
  const script = [...d.head.querySelectorAll('script')].find(s => s.src.includes('/packs/' + el.pack + '/'))
  script.onerror()
  expect(record.fail).toHaveBeenCalledOnce()
  expect(record.options.retry).toBeUndefined() // keep the original single-link card keyboard contract
  w.location.hash = '#' + el.ref; w.dispatchEvent(new w.HashChangeEvent('hashchange'))
  expect(record.destroy).toHaveBeenCalledOnce()
  const detailRecord = records.get(d.querySelector('#d-preview'))
  expect(detailRecord.fail).toHaveBeenCalledOnce()
  detailRecord.options.retry()
  const retryScript = [...d.head.querySelectorAll('script')].find(s => s.src.includes('/packs/' + el.pack + '/'))
  expect(retryScript).not.toBe(script)
  w.MotionPrompt.packs[el.pack] = { cells: [], fonts: [] }
  w.MotionPrompt.packs[el.pack].cells[+el.no - 1] = () => {}
  retryScript.onload()
  const [key, draw] = queue.entries().next().value
  queue.delete(key); draw(0)
  expect(detailRecord.ready).toHaveBeenCalledOnce()
  w.location.hash = ''; w.dispatchEvent(new w.HashChangeEvent('hashchange'))
  expect(detailRecord.destroy).toHaveBeenCalledOnce()
})

it.each(['components', 'lucian'])('installs the failure observer before any preview stylesheet (%s)', family => {
  const paths = family === 'components'
    ? JSON.parse(read('components/catalog.json')).map(entry => entry.previewUrl.replace('/motion-prompt/', ''))
    : JSON.parse(read('lucian/catalog.json')).elements.map(entry => 'lucian/previews/' + entry.no + '.html')
  for (const path of paths) {
    const html = read(path)
    const clock = html.indexOf('clock.js')
    const stylesheet = html.indexOf('<link rel="stylesheet"')
    expect(clock, path + ' has an early failure observer').toBeGreaterThan(0)
    expect(clock, path + ' stylesheet errors must be observed').toBeLessThan(stylesheet)
  }
})
