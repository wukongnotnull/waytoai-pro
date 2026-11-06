import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { vi } from 'vitest'
import { renderMotionPromptBody } from './build-landing.js'
import { galleryData } from './gallery-data.js'
import translations from './detail-translations.json' with { type: 'json' }
import guides from './detail-guides.json' with { type: 'json' }

// Historical source-catalog tests deliberately exercise the legacy adapter.
// Supply its old input explicitly; production HTML no longer embeds it.
export function legacyGalleryHtml(locale) {
  const json = data => JSON.stringify(Object.fromEntries(Object.entries(data).filter(([, entry]) => entry[locale]).map(([id, entry]) => [id, entry[locale]]))).replace(/</g, '\\u003c')
  return renderMotionPromptBody(locale).html + `<script type="application/json" id="mp-detail-messages">${json(translations)}</script><script type="application/json" id="mp-detail-guides">${json(guides)}</script>`
}

export function revealAllCards(d, notify) {
  while (!d.querySelector('#mp-more').hidden && !d.querySelector('#detail').open) notify([{ target: d.querySelector('#mp-more'), isIntersecting: true }])
}

export function galleryPage(locale = 'en', query = '') {
  const data = galleryData(locale)
  const dom = new JSDOM(`<html lang="${locale}"><body>${renderMotionPromptBody(locale).html}</body></html>`, { url: 'https://waytoai.cn/motion-prompt' + query, runScripts: 'outside-only', pretendToBeVisual: true })
  const w = dom.window, d = w.document, observers = [], loading = new Map(), images = []
  w.matchMedia = () => ({ matches: false, addEventListener() {} })
  w.requestAnimationFrame = () => 0
  w.cancelAnimationFrame = () => {}
  w.HTMLElement.prototype.scrollIntoView = () => {}
  w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, { get: (o, key) => o[key] || (() => {}) })
  w.Image = class { set src(value) { images.push(value) } }
  w.IntersectionObserver = class {
    constructor(fn, options) { this.fn = fn; this.options = options; this.targets = new Set(); observers.push(this) }
    observe(target) { this.targets.add(target) }
    unobserve(target) { this.targets.delete(target) }
    disconnect() { this.targets.clear() }
  }
  w.WayToAILoading = { mount(host, options) {
    const record = { options, ready: vi.fn(), fail: vi.fn(), reset: vi.fn(), destroy: vi.fn() }
    loading.set(host, record); return record
  } }
  w.fetch = vi.fn(async url => {
    const asset = data.assets.find(a => a.url === url)
    return { ok: !!asset, status: asset ? 200 : 404, json: async () => JSON.parse(asset.content), text: async () => asset?.content || 'code' }
  })
  function start() {
    for (const script of d.querySelectorAll('script[data-mp-script]')) {
      const path = new URL(script.src).pathname
      const asset = data.assets.find(a => a.url === path)
      w.eval(asset ? asset.content : readFileSync(new URL('../../../public' + path, import.meta.url), 'utf8'))
    }
  }
  const visibility = entries => observers.find(o => [...o.targets].some(t => t.classList.contains('tile'))).fn(entries)
  const more = () => observers.find(o => [...o.targets].some(t => t.id === 'mp-more')).fn([{ target: d.querySelector('#mp-more'), isIntersecting: true }])
  return { dom, w, d, data, observers, loading, images, start, visibility, more }
}
export const settleGallery = () => new Promise(resolve => setImmediate(resolve))
