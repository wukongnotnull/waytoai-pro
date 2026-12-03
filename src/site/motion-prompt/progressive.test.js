import { afterEach, expect, it, vi } from 'vitest'
import { galleryPage, settleGallery } from './gallery-test-helpers.js'

const pages = []
function page(query = '') { const s = galleryPage('en', query); pages.push(s); s.start(); return s }
afterEach(() => pages.splice(0).forEach(s => s.dom.window.close()))
const cards = s => [...s.d.querySelectorAll('.tile-box:not([hidden]) .tile')]
const open = (s, ref) => { s.w.history.replaceState(null, '', '#' + ref); s.w.dispatchEvent(new s.w.HashChangeEvent('hashchange')) }

it('renders a bounded first batch, keeps the full count and defers unused packs and images', () => {
  const s = page()
  expect(cards(s).length).toBeGreaterThan(0)
  expect(cards(s).length).toBeLessThanOrEqual(24)
  const total = String(s.w.MP_CATALOG.elements.length)
  expect(s.d.querySelector('#count').textContent).toContain(total)
  expect(s.d.head.querySelectorAll('script[src*="/packs/"]')).toHaveLength(0)
  expect(s.images).toEqual([])
  expect(s.w.fetch).not.toHaveBeenCalled()
})

it('does not start covered gallery previews when arriving at a detail deep link', () => {
  const s = galleryPage('en', '#photo--backlighting'); pages.push(s)
  s.w.HTMLElement.prototype.getBoundingClientRect = () => ({ width: 300, height: 200, top: 0, bottom: 200 })
  const create = vi.spyOn(s.d, 'createElement')
  s.start()
  expect(create.mock.calls.filter(([tag]) => tag === 'iframe')).toHaveLength(0)
  expect(s.d.head.querySelectorAll('script[src*="/packs/"]')).toHaveLength(0)
})

it('appends on scroll and keyboard approach without replacing cards or changing full result order', () => {
  const s = page(), first = cards(s)[0], total = String(s.w.MP_CATALOG.elements.length)
  s.more()
  expect(cards(s).length).toBe(48)
  expect(cards(s)[0]).toBe(first)
  cards(s).at(-1).focus()
  expect(cards(s).length).toBe(72)
  const expected = [...s.w.MP_CATALOG.elements].sort((a, b) => s.w.MP_SORT.compare(a, b, 'name-asc')).map(e => e.ref)
  expect(cards(s).map(a => a._tile.el.ref)).toEqual(expected.slice(0, 72))
  expect(cards(s)[0].parentNode.getAttribute('aria-setsize')).toBe(total)
})

it('searches unrendered entries and navigates beyond the rendered batch', async () => {
  const s = page(), sorted = [...s.w.MP_CATALOG.elements].sort((a, b) => s.w.MP_SORT.compare(a, b, 'name-asc'))
  open(s, sorted[23].ref); await settleGallery()
  s.d.querySelector('#d-next').click(); await settleGallery()
  expect(s.w.location.hash).toBe('#' + sorted[24].ref)
  expect(s.d.querySelector('#d-name').textContent).toBe(sorted[24].name.en)
  expect(cards(s)).toHaveLength(24)
  const q = s.d.querySelector('#q'); q.value = sorted.at(-1).name.en; q.dispatchEvent(new s.w.Event('input'))
  expect(cards(s).some(a => a._tile.el.ref === sorted.at(-1).ref)).toBe(true)
})

it('ignores late detail responses, clears old attribution and caches successful details', async () => {
  const s = page(), [first, second] = cards(s).map(a => a._tile.el), pending = new Map()
  s.w.fetch.mockImplementation(url => new Promise(resolve => pending.set(url, resolve)))
  open(s, first.ref)
  expect(s.d.querySelector('#d-copy-prompt').disabled).toBe(true)
  open(s, second.ref)
  const finish = el => pending.get(el.detailUrl)({ ok: true, json: async () => JSON.parse(s.data.assets.find(a => a.url === el.detailUrl).content) })
  finish(second); await settleGallery()
  const source = s.d.querySelector('#d-source').textContent
  finish(first); await settleGallery()
  expect(s.d.querySelector('#d-name').textContent).toBe(second.name.en)
  expect(s.d.querySelector('#d-source').textContent).toBe(source)
  expect(s.d.querySelector('#d-copy-prompt').disabled).toBe(false)
  open(s, first.ref); await settleGallery()
  expect(s.w.fetch).toHaveBeenCalledTimes(2)
  expect(s.d.querySelector('#d-name').textContent).toBe(first.name.en)
})

it('recovers failed details without caching failure or exposing stale copy text', async () => {
  const s = page(), el = cards(s)[0]._tile.el
  s.w.fetch.mockResolvedValueOnce({ ok: false, status: 503 })
  open(s, el.ref); await settleGallery()
  expect(s.d.querySelector('#d-copy-prompt').disabled).toBe(true)
  expect(s.d.querySelector('#d-prompt').textContent).toBe('')
  const feedback = s.loading.get(s.d.querySelector('#d-loading'))
  expect(feedback.fail).toHaveBeenCalledOnce()
  feedback.options.retry(); await settleGallery()
  expect(s.d.querySelector('#d-copy-prompt').disabled).toBe(false)
  expect(s.w.fetch).toHaveBeenCalledTimes(2)
})

it('retries a still-pending detail and retains the newer successful cache', async () => {
  const s = page(), el = cards(s)[0]._tile.el
  s.w.fetch.mockImplementationOnce((url, options) => new Promise((resolve, reject) => options.signal.addEventListener('abort', () => reject(new Error('aborted')))))
  open(s, el.ref)
  s.loading.get(s.d.querySelector('#d-loading')).options.retry()
  await settleGallery()
  expect(s.w.fetch).toHaveBeenCalledTimes(2)
  expect(s.d.querySelector('#d-copy-prompt').disabled).toBe(false)
  open(s, el.ref); await settleGallery()
  expect(s.w.fetch).toHaveBeenCalledTimes(2)
})

it('bounds iframe startup, drains the queue after ready and prioritizes a focused card', async () => {
  const s = page(), domCards = cards(s).filter(a => a._tile.el.renderer === 'dom').slice(0, 6)
  s.visibility(domCards.map(target => ({ target, isIntersecting: true })))
  expect(s.d.querySelectorAll('#grid iframe')).toHaveLength(2)
  const ready = frame => s.w.dispatchEvent(new s.w.MessageEvent('message', { source: frame.contentWindow, data: { type: 'mp-preview-status', status: 'ready' } }))
  ready(s.d.querySelector('#grid iframe')); await settleGallery()
  expect(s.d.querySelectorAll('#grid iframe')).toHaveLength(3)
  domCards.at(-1).focus()
  ready(s.d.querySelectorAll('#grid iframe')[1]); await settleGallery()
  expect(domCards.at(-1).querySelector('iframe')).not.toBeNull()
  s.visibility(domCards.map(target => ({ target, isIntersecting: false })))
  expect(s.d.querySelectorAll('#grid iframe')).toHaveLength(0)
})
