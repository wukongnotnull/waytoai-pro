import { describe, it, expect } from 'vitest'
import vm from 'node:vm'
import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { renderMotionPromptBody } from './build-landing.js'

function setup() {
  const window = {}, queue = new Map(), draws = []
  vm.runInNewContext(readFileSync(new URL('../../../public/motion-prompt/assets/playback.js', import.meta.url), 'utf8'), { window })
  let id = 0, visible = true, playing = false
  const loop = window.MP_PLAYBACK.create({
    request: fn => { queue.set(++id, fn); return id },
    cancel: key => queue.delete(key),
    isVisible: () => visible,
    shouldAnimate: () => playing,
    draw: dt => draws.push(dt),
  })
  return { loop, queue, draws, visible: value => { visible = value }, playing: value => { playing = value }, tick: now => {
    const [key, fn] = queue.entries().next().value
    queue.delete(key); fn(now)
  } }
}

describe('on-demand preview scheduler', () => {
  it('coalesces invalidations and draws paused previews once', () => {
    const s = setup()
    s.loop.invalidate(); s.loop.invalidate()
    expect(s.queue.size).toBe(1)
    s.tick(0)
    expect(s.draws).toEqual([0])
    expect(s.queue.size).toBe(0)
    s.loop.invalidate(); s.tick(1000)
    expect(s.draws).toEqual([0, 0])
  })
  it('animates only while requested and clamps long frames', () => {
    const s = setup(); s.playing(true); s.loop.sync()
    s.tick(0); s.tick(16); s.tick(2000)
    expect(s.draws).toEqual([0, .016, .1])
    s.playing(false); s.loop.sync(); s.tick(2016)
    expect(s.queue.size).toBe(0)
  })
  it('cancels background work and resumes without advancing hidden time', () => {
    const s = setup(); s.playing(true); s.loop.sync(); s.tick(0); s.tick(16)
    s.visible(false); s.loop.sync(); s.loop.invalidate()
    expect(s.queue.size).toBe(0)
    s.visible(true); s.loop.sync(); s.tick(10000)
    expect(s.draws.at(-1)).toBe(0)
    s.tick(10016); expect(s.draws.at(-1)).toBe(.016)
  })
})

it('integrates visibility, filtering, pack readiness and paused detail redraws', async () => {
  const dom = new JSDOM(`<html lang="zh-CN"><body>${renderMotionPromptBody().html}</body></html>`, {
    url: 'https://waytoai.cn/motion-prompt', runScripts: 'outside-only', pretendToBeVisual: true,
  })
  const w = dom.window, d = w.document, queue = new Map(), painted = []
  let next = 0, observe, hidden = false
  const tick = now => {
    const [id, fn] = queue.entries().next().value
    queue.delete(id); fn(now)
  }
  Object.defineProperty(d, 'hidden', { get: () => hidden })
  w.matchMedia = () => ({ matches: false })
  w.requestAnimationFrame = fn => { queue.set(++next, fn); return next }
  w.cancelAnimationFrame = id => queue.delete(id)
  w.IntersectionObserver = class { constructor(fn, options) { if (options.rootMargin !== '600px 0px') observe = fn } observe() {} disconnect() {} }
  w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, { get: (o, key) => o[key] || (() => {}) })
  w.fetch = async () => ({ ok: true, text: async () => 'code' })
  const read = name => readFileSync(new URL(`../../../public/motion-prompt/assets/${name}.js`, import.meta.url), 'utf8')
  for (const name of ['runtime', 'catalog', 'lucian-catalog', 'adapter', 'sorting', 'popularity', 'taxonomy-data', 'taxonomy', 'lucian', 'playback', 'site']) w.eval(read(name))
  tick(0)
  expect(queue.size).toBe(0) // unloaded/offscreen packs do not spin
  const tiles = [...d.querySelectorAll('.tile')].filter(a => a._tile.el.renderer !== 'dom').slice(0, 2)
  for (const a of tiles) {
    const el = a._tile.el
    const pack = w.MotionPrompt.packs[el.pack] ||= { cells: [], fonts: [] }
    pack.cells[+el.no - 1] = () => painted.push(el.id)
  }
  observe(tiles.map(target => ({ target, isIntersecting: true })))
  for (const script of d.head.querySelectorAll('script')) script.onload()
  tick(16)
  expect(painted).toEqual(tiles.map(a => a.dataset.id))
  expect(queue.size).toBe(1)
  const q = d.querySelector('#q')
  q.value = tiles[0]._tile.el.name.en; q.dispatchEvent(new w.Event('input'))
  observe([{ target: tiles[0], isIntersecting: true }])
  painted.length = 0; tick(32)
  expect(painted).toEqual([tiles[0].dataset.id]) // hidden tile stays intersecting until IO updates
  hidden = true; d.dispatchEvent(new w.Event('visibilitychange'))
  expect(queue.size).toBe(0)
  hidden = false; d.dispatchEvent(new w.Event('visibilitychange')); tick(10000)
  d.querySelector('#play').click(); tick(10016)
  expect(queue.size).toBe(0)
  w.location.hash = '#' + tiles[0]._tile.el.ref
  w.dispatchEvent(new w.HashChangeEvent('hashchange'))
  painted.length = 0; tick(10032)
  expect(painted).toEqual([tiles[0].dataset.id])
  expect(queue.size).toBe(0)
  w.dispatchEvent(new w.Event('resize')); tick(10048)
  expect(painted).toHaveLength(2)
  w.location.hash = '#web-motion--automation-flow'; w.dispatchEvent(new w.HashChangeEvent('hashchange'))
  painted.length = 0; tick(10064)
  expect(painted).toEqual([])
  expect(queue.size).toBe(0)
  w.location.hash = ''; w.dispatchEvent(new w.HashChangeEvent('hashchange'))
  q.value = ''; q.dispatchEvent(new w.Event('input'))
  observe(tiles.map(target => ({ target, isIntersecting: true })))
  const bad = tiles[0]._tile.el
  w.MotionPrompt.packs[bad.pack].cells[+bad.no - 1] = () => { throw new Error('bad drawing') }
  d.querySelector('#play').click(); tick(10080)
  expect(tiles[0].classList.contains('is-broken')).toBe(true)
  expect(painted).toEqual([tiles[1].dataset.id]) // one bad sample cannot stop the others
  await new Promise(resolve => setImmediate(resolve))
  dom.window.close()
})
