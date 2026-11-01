// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { renderHero } from '../hero.js'
import { home } from '../../i18n/zh-CN/home.js'
import { initPortrait } from './index.js'
import { Skin } from './physics.mjs'

const cleanups = []

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

it('keeps the latest static portrait visible when WebGL is unavailable', () => {
  document.body.innerHTML = renderHero(home.hero)
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.stubGlobal('matchMedia', () => ({ matches: false }))

  const root = document.querySelector('.hero-portrait')
  initPortrait(root)

  expect(root.querySelector('canvas').hidden).toBe(true)
  expect(root.querySelector('img').hidden).toBe(false)
  expect(root.querySelector('img').getAttribute('src')).toBe('/images/portrait/portrait-comic.webp')
  expect(root.querySelector('[data-portrait-status]').textContent).toBe(home.hero.portrait.fallback)
  expect(root.querySelector('.portrait-controls')).toBeNull()
  expect(root.querySelector('[data-portrait-tip]')).toBeNull()
})

function browserHarness({ decodeFails = false, hasObserver = true, navHeight = 0, gazeFails = false, layerFails = null, reduced = false } = {}) {
  document.body.innerHTML = renderHero(home.hero)
  const root = document.querySelector('.hero-portrait')
  const hero = root.closest('section')
  const nav = document.createElement('nav')
  nav.className = 'navbar fixed-top'
  document.body.prepend(nav)
  const area = { left: 0, top: 0, width: 1200, height: 900 }
  const portraitArea = { left: 700, top: 200, width: 400, height: 400 }
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function () {
    const rect = this === nav ? { left: 0, top: 0, width: 1200, height: navHeight } : this === hero ? area : this.matches('.portrait-frame')
      ? portraitArea
      : { left: 720, top: 240, width: 355, height: 355 }
    return { ...rect, right: rect.left + rect.width, bottom: rect.top + rect.height }
  })
  let hidden = false
  vi.spyOn(document, 'hidden', 'get').mockImplementation(() => hidden)
  vi.stubGlobal('matchMedia', () => ({ matches: reduced }))
  vi.stubGlobal('devicePixelRatio', 1)
  vi.stubGlobal('Image', class {
    width = 2
    height = 2
    decode() { return (decodeFails || (gazeFails && this.src.includes('eye-iris')) || (layerFails && this.src.includes(layerFails))) ? Promise.reject(new Error('decode failed')) : Promise.resolve() }
  })
  const gl = { getShaderParameter: () => true, getProgramParameter: () => true }
  for (const name of ['createShader', 'shaderSource', 'compileShader', 'createProgram',
    'attachShader', 'linkProgram', 'useProgram', 'createTexture', 'activeTexture',
    'bindTexture', 'texParameteri', 'texImage2D', 'uniform1i', 'getUniformLocation',
    'createBuffer', 'bindBuffer', 'bufferData', 'getAttribLocation',
    'enableVertexAttribArray', 'vertexAttribPointer', 'enable', 'blendFunc',
    'clearColor', 'viewport', 'clear', 'bufferSubData', 'uniform2f', 'uniform3f', 'uniform4f', 'uniform1f', 'drawElements']) {
    gl[name] = vi.fn(() => ({}))
  }
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(type =>
    type === 'webgl' ? gl : {
      drawImage() {},
      getImageData: () => ({ data: new Uint8ClampedArray(16).fill(255) }),
    })
  const frames = new Map()
  let sequence = 0
  vi.stubGlobal('requestAnimationFrame', fn => {
    frames.set(++sequence, fn)
    return sequence
  })
  vi.stubGlobal('cancelAnimationFrame', id => frames.delete(id))
  let intersect
  vi.stubGlobal('IntersectionObserver', hasObserver ? class {
    constructor(callback) { intersect = visible => callback([{ target: root, isIntersecting: visible }]) }
    observe() {}
  } : undefined)
  // Remove document/window handlers installed by each isolated instance.
  for (const target of [window, document, document.documentElement]) {
    const add = target.addEventListener.bind(target)
    vi.spyOn(target, 'addEventListener').mockImplementation((type, listener, options) => {
      add(type, listener, options)
      cleanups.push(() => target.removeEventListener(type, listener, options))
    })
  }
  initPortrait(root)
  return {
    root, hero, area, portraitArea, gl, frames,
    enter: () => intersect?.(true),
    leave: () => intersect?.(false),
    hide(value) { hidden = value; document.dispatchEvent(new Event('visibilitychange')) },
    frame(at = performance.now() + 17) {
      const callbacks = [...frames.values()]
      frames.clear()
      for (const callback of callbacks) callback(at)
    },
  }
}

it('stops drawing and scheduling frames outside the viewport, then resumes once', async () => {
  const browser = browserHarness()
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.ready).toBe('true'))
  expect(browser.frames.size).toBe(0)
  browser.enter()
  browser.frame()
  expect(browser.gl.drawElements).toHaveBeenCalledTimes(1)
  browser.leave()
  expect(browser.frames.size).toBe(0)
  browser.frame()
  expect(browser.gl.drawElements).toHaveBeenCalledTimes(1)
  browser.enter()
  browser.enter()
  expect(browser.frames.size).toBe(1)
  browser.frame()
  expect(browser.gl.drawElements).toHaveBeenCalledTimes(2)
})

it('only resumes when both the document and portrait are visible', async () => {
  const browser = browserHarness()
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.ready).toBe('true'))
  browser.enter()
  browser.hide(true)
  expect(browser.frames.size).toBe(0)
  browser.leave()
  browser.hide(false)
  expect(browser.frames.size).toBe(0)
  browser.enter()
  expect(browser.frames.size).toBe(1)
})

it('still renders without IntersectionObserver and pauses with document visibility', async () => {
  const browser = browserHarness({ hasObserver: false })
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.ready).toBe('true'))
  expect(browser.frames.size).toBe(1)
  browser.hide(true)
  expect(browser.frames.size).toBe(0)
  browser.hide(false)
  expect(browser.frames.size).toBe(1)
})

it('hides misleading controls when portrait initialization fails', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  const browser = browserHarness({ decodeFails: true })
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').hidden).toBe(true))
  expect(browser.root.querySelector('img').hidden).toBe(false)
  expect(browser.root.querySelector('.portrait-controls')).toBeNull()
  expect(browser.root.querySelector('[data-portrait-tip]')).toBeNull()
  expect(browser.frames.size).toBe(0)
})

it('resets with Escape without visible portrait controls', async () => {
  const reset = vi.spyOn(Skin.prototype, 'reset')
  const browser = browserHarness()
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.ready).toBe('true'))
  const calls = reset.mock.calls.length
  browser.root.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  expect(reset).toHaveBeenCalledTimes(calls + 1)
  expect(browser.root.querySelector('[data-portrait-status]').textContent).toBe(home.hero.portrait.reset)
  expect(browser.root.querySelector('.portrait-controls')).toBeNull()
})

it('renders across the whole hero and follows changes in its dimensions', async () => {
  const browser = browserHarness()
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.ready).toBe('true'))
  browser.enter()
  browser.frame()
  const canvas = browser.root.querySelector('canvas')
  expect(canvas.style.width).toBe('1200px')
  expect(canvas.style.height).toBe('900px')
  expect(canvas.width).toBe(1200)
  expect(canvas.height).toBe(900)
  expect(browser.gl.uniform4f).toHaveBeenCalledWith(expect.anything(), 700 / 1200, 200 / 900, 400 / 1200, 400 / 900)
  browser.area.width = 900
  browser.area.height = 1100
  browser.frame()
  expect(canvas.width).toBe(900)
  expect(canvas.height).toBe(1100)
})

it('starts drags on opaque portrait pixels without intercepting hero links', async () => {
  const browser = browserHarness()
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.ready).toBe('true'))
  const down = () => new MouseEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, clientX: 900, clientY: 360 })
  browser.hero.querySelector('a').dispatchEvent(down())
  expect(browser.root.querySelector('canvas').classList.contains('dragging')).toBe(false)
  const portraitDown = down()
  browser.root.querySelector('.portrait-stage').dispatchEvent(portraitDown)
  expect(portraitDown.defaultPrevented).toBe(true)
  expect(browser.root.querySelector('canvas').classList.contains('dragging')).toBe(true)
})

it('keeps stretched hair below the fixed navigation', async () => {
  const positions = vi.spyOn(Skin.prototype, 'positions')
  const browser = browserHarness({ navHeight: 80 })
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.ready).toBe('true'))
  browser.enter()
  browser.frame()
  expect(positions).toHaveBeenLastCalledWith(expect.objectContaining({ top: (80 - 200) / 400 }))
})

it('allows vertical touch scrolling instead of starting an accidental drag', async () => {
  const browser = browserHarness()
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.ready).toBe('true'))
  vi.useFakeTimers()
  try {
    const pointer = (type, y) => {
      const event = new MouseEvent(type, { bubbles: true, button: 0, clientX: 900, clientY: y })
      Object.defineProperties(event, { pointerType: { value: 'touch' }, pointerId: { value: 1 } })
      return event
    }
    browser.root.querySelector('.portrait-stage').dispatchEvent(pointer('pointerdown', 360))
    window.dispatchEvent(pointer('pointermove', 410))
    vi.advanceTimersByTime(400)
    expect(browser.root.querySelector('canvas').classList.contains('dragging')).toBe(false)
    const move = new Event('touchmove', { bubbles: true, cancelable: true })
    browser.hero.dispatchEvent(move)
    expect(move.defaultPrevented).toBe(false)
  } finally {
    vi.useRealTimers()
  }
})

it('applies the final hand movement when a quick swipe ends before the next frame', async () => {
  const step = vi.spyOn(Skin.prototype, 'step')
  const browser = browserHarness()
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.ready).toBe('true'))
  browser.root.querySelector('.portrait-stage').dispatchEvent(new MouseEvent('pointerdown', {
    bubbles: true, button: 0, clientX: 900, clientY: 360,
  }))
  window.dispatchEvent(new MouseEvent('pointermove', { clientX: 1050, clientY: 360 }))
  window.dispatchEvent(new MouseEvent('pointerup', { clientX: 1050, clientY: 360 }))
  expect(step).toHaveBeenCalled()
  expect(step.mock.calls.some(([, hand]) => hand && hand.dx > .2)).toBe(true)
  expect(browser.root.querySelector('canvas').classList.contains('dragging')).toBe(false)
})

it('uses a real closed-eye texture and reaches full closure during a blink', async () => {
  vi.spyOn(performance, 'now').mockReturnValue(1000)
  const browser = browserHarness()
  browser.gl.getUniformLocation.mockImplementation((program, name) => name)
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.expressions).toBe('ready'))
  browser.root.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }))
  browser.enter()
  browser.frame(1100)
  expect(browser.gl.uniform1i).toHaveBeenCalledWith('closedEyes', 3)
  expect(browser.gl.uniform1f).toHaveBeenCalledWith('blink', 1)
  browser.frame(1400)
  expect(browser.gl.uniform1f.mock.calls.filter(([name]) => name === 'blink').at(-1)).toEqual(['blink', 0])
})

it('holds a stopped pointer for three seconds then returns over one second', async () => {
  const browser = await gazeBrowser()
  movePointer(1100, 355)
  advanceGaze(browser)
  advanceGaze(browser, 1200, 174)
  expect(latestGaze(browser)[0]).toBeGreaterThan(.95)
  advanceGaze(browser, 3984, 20)
  expect(latestGaze(browser)[0]).toBeGreaterThan(.3)
  expect(latestGaze(browser)[0]).toBeLessThan(.5)
  advanceGaze(browser, 4304, 44)
  expect(Math.abs(latestGaze(browser)[0])).toBeLessThan(.06)
  advanceGaze(browser, 5008, 45)
  expect(Math.abs(latestGaze(browser)[0])).toBeLessThan(.01)
  performance.now.mockReturnValue(5800)
  movePointer(700, 355)
  advanceGaze(browser, 5800, 6)
  expect(latestGaze(browser)[0]).toBeLessThan(-.5)
})

it.each([
  ['holding', 2440],
  ['returning', 4328],
])('immediately follows fresh movement while %s and restarts the full three-second hold', async (phase, restartAt) => {
  const browser = await gazeBrowser()
  movePointer(1100, 355)
  advanceGaze(browser, 1000, (restartAt - 1000) / 16)
  const before = latestGaze(browser)[0]
  expect(before).toBeGreaterThan(phase === 'holding' ? .95 : .3)
  performance.now.mockReturnValue(restartAt)
  movePointer(700, 355)
  browser.frame(restartAt + 16)
  expect(latestGaze(browser)[0]).toBeLessThan(before)
  advanceGaze(browser, restartAt + 16, 12)
  expect(latestGaze(browser)[0]).toBeLessThan(-.5)
  advanceGaze(browser, restartAt + 208, 174)
  expect(latestGaze(browser)[0]).toBeLessThan(-.95)
  advanceGaze(browser, restartAt + 2992, 20)
  expect(latestGaze(browser)[0]).toBeLessThan(-.3)
  expect(latestGaze(browser)[0]).toBeGreaterThan(-.5)
  advanceGaze(browser, restartAt + 3312, 80)
  expect(Math.abs(latestGaze(browser)[0])).toBeLessThan(.01)
})

it('keeps following while real mouse movements continue', async () => {
  const browser = await gazeBrowser()
  for (let i = 0; i < 12; i++) {
    const now = 1000 + i * 80
    performance.now.mockReturnValue(now)
    movePointer(1100 + i, 355)
    advanceGaze(browser, now, 5)
  }
  expect(latestGaze(browser)[0]).toBeGreaterThan(.9)
})

it('does not extend attention for pointer events at the same screen coordinates', async () => {
  const browser = await gazeBrowser()
  movePointer(1100, 355)
  advanceGaze(browser)
  for (let i = 0; i < 300; i++) {
    const now = 1200 + i * 16
    performance.now.mockReturnValue(now)
    movePointer(1100, 355)
    browser.frame(now)
  }
  expect(Math.abs(latestGaze(browser)[0])).toBeLessThan(.01)
})

it('keeps the eye opening neutral while following a mouse hovering over the face', async () => {
  vi.spyOn(performance, 'now').mockReturnValue(1000)
  const browser = browserHarness()
  browser.gl.getUniformLocation.mockImplementation((program, name) => name)
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.expressions).toBe('ready'))
  const move = new MouseEvent('pointermove', { clientX: 1000, clientY: 360 })
  Object.defineProperty(move, 'pointerType', { value: 'mouse' })
  window.dispatchEvent(move)
  browser.enter()
  browser.frame(1100)
  browser.frame(1400)
  browser.frame(1600)
  browser.frame(1800)
  expect(browser.root.querySelector('canvas').dataset.expression).toBe('rest')
  expect(browser.gl.uniform2f.mock.calls.filter(([name]) => name === 'gaze').at(-1)[1]).toBeGreaterThan(0)
  expect(browser.gl.uniform2f).toHaveBeenCalledWith('eyeHeights', 17, 17)
})

it('loads the registered iris, sclera and eyelid mask as an atomic set', async () => {
  const browser = browserHarness()
  browser.gl.getUniformLocation.mockImplementation((program, name) => name)
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.gaze).toBe('ready'))
  browser.enter()
  browser.frame()
  expect(browser.gl.uniform1i).toHaveBeenCalledWith('irisLayer', 4)
  expect(browser.gl.uniform1i).toHaveBeenCalledWith('scleraLayer', 5)
  expect(browser.gl.uniform1i).toHaveBeenCalledWith('eyeMask', 6)
  expect(browser.gl.uniform1f).toHaveBeenCalledWith('gazeReady', 1)
})

it('keeps the original eyes when the eye atlas cannot load', async () => {
  const browser = browserHarness({ gazeFails: true })
  browser.gl.getUniformLocation.mockImplementation((program, name) => name)
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.gaze).toBe('unavailable'))
  expect(browser.root.querySelector('canvas').dataset.ready).toBe('true')
  browser.enter()
  browser.frame()
  expect(browser.gl.uniform1f).toHaveBeenCalledWith('gazeReady', 0)
  expect(browser.root.querySelector('canvas').hidden).toBe(false)
})

function movePointer(x, y, type = 'mouse') {
  const event = new MouseEvent('pointermove', { clientX: x, clientY: y })
  Object.defineProperty(event, 'pointerType', { value: type })
  window.dispatchEvent(event)
}
const latestGaze = browser => browser.gl.uniform2f.mock.calls.filter(([name]) => name === 'gaze').at(-1).slice(1)
async function gazeBrowser(options) {
  vi.spyOn(performance, 'now').mockReturnValue(1000)
  const browser = browserHarness(options)
  browser.gl.getUniformLocation.mockImplementation((program, name) => name)
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.ready).toBe('true'))
  browser.enter()
  return browser
}
function advanceGaze(browser, start = 1000, count = 12) {
  for (let i = 1; i <= count; i++) browser.frame(start + i * 16)
}

it('recentres during a drag and follows new movement after release', async () => {
  const browser = await gazeBrowser()
  movePointer(1100, 355)
  advanceGaze(browser)
  const before = latestGaze(browser)[0]
  browser.root.querySelector('.portrait-stage').dispatchEvent(new MouseEvent('pointerdown', {
    bubbles: true, button: 0, clientX: 900, clientY: 360,
  }))
  movePointer(1100, 355)
  advanceGaze(browser, 1200, 20)
  expect(Math.abs(latestGaze(browser)[0])).toBeLessThan(before * .05)
  window.dispatchEvent(new MouseEvent('pointerup'))
  advanceGaze(browser, 1520)
  expect(Math.abs(latestGaze(browser)[0])).toBeLessThan(.05)
  performance.now.mockReturnValue(1800)
  movePointer(1101, 355)
  advanceGaze(browser, 1800)
  expect(latestGaze(browser)[0]).toBeGreaterThan(.1)
})

it('does not renew stationary mouse attention after scrolling or resizing the portrait', async () => {
  const browser = await gazeBrowser()
  movePointer(1100, 355)
  advanceGaze(browser)
  expect(latestGaze(browser)[0]).toBeGreaterThan(0)
  browser.portraitArea.left = 1200
  window.dispatchEvent(new Event('scroll'))
  advanceGaze(browser, 1200, 300)
  expect(Math.abs(latestGaze(browser)[0])).toBeLessThan(.05)
})

it('waits for fresh movement after becoming visible', async () => {
  const browser = await gazeBrowser()
  movePointer(1100, 355)
  advanceGaze(browser)
  const before = latestGaze(browser)[0]
  browser.leave()
  browser.enter()
  browser.frame(1016)
  expect(before).toBeGreaterThan(.5)
  expect(latestGaze(browser)).toEqual([0, 0])
  advanceGaze(browser, 1016)
  expect(latestGaze(browser)).toEqual([0, 0])
})

it('keeps mouse tracking and dragging with reduced motion while suppressing automatic blinks', async () => {
  const browser = await gazeBrowser({ reduced: true })
  movePointer(1100, 355)
  advanceGaze(browser)
  expect(latestGaze(browser)[0]).toBeGreaterThan(.5)
  browser.frame(3900)
  browser.frame(4000)
  expect(browser.gl.uniform1f.mock.calls.filter(([name]) => name === 'blink').at(-1)).toEqual(['blink', 0])
  browser.root.querySelector('.portrait-stage').dispatchEvent(new MouseEvent('pointerdown', {
    bubbles: true, button: 0, clientX: 900, clientY: 360,
  }))
  expect(browser.root.querySelector('canvas').classList.contains('dragging')).toBe(true)
})

it('keeps a forward gaze for touch input', async () => {
  const browser = await gazeBrowser()
  movePointer(1100, 355, 'touch')
  advanceGaze(browser)
  expect(latestGaze(browser)).toEqual([0, 0])
})

it('still allows a deliberate keyboard blink with reduced motion', async () => {
  const browser = await gazeBrowser({ reduced: true })
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.expressions).toBe('ready'))
  browser.root.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }))
  browser.frame(1100)
  expect(browser.gl.uniform1f).toHaveBeenCalledWith('blink', 1)
})

it('recentres when the browser window loses focus', async () => {
  const browser = await gazeBrowser()
  movePointer(1100, 355)
  advanceGaze(browser)
  window.dispatchEvent(new Event('blur'))
  advanceGaze(browser, 1200, 20)
  expect(Math.abs(latestGaze(browser)[0])).toBeLessThan(.05)
})

it.each(['eye-sclera', 'eye-aperture'])('keeps the original eyes when the %s layer fails', async layerFails => {
  const browser = browserHarness({ layerFails })
  browser.gl.getUniformLocation.mockImplementation((program, name) => name)
  await vi.waitFor(() => expect(browser.root.querySelector('canvas').dataset.gaze).toBe('unavailable'))
  browser.enter()
  browser.frame()
  expect(browser.gl.uniform1f).toHaveBeenCalledWith('gazeReady', 0)
  expect(browser.root.querySelector('canvas').hidden).toBe(false)
})

it('tracks a butterfly on touch screens, prioritises it over the mouse and releases it after greeting', async () => {
 const browser = await gazeBrowser()
 movePointer(1100,355,'touch')
 const pose=detail=>browser.root.dispatchEvent(new CustomEvent('butterfly-pose',{detail}))
 pose({point:{clientX:750,clientY:250},humming:0})
 advanceGaze(browser)
 expect(latestGaze(browser)[0]).toBeLessThan(-.3)
 expect(latestGaze(browser)[1]).toBeLessThan(-.3)
 advanceGaze(browser, 1400, 30)
 expect(latestGaze(browser)[0]).toBeLessThan(-.3)
 pose(null)
 advanceGaze(browser,1900,30)
 expect(Math.abs(latestGaze(browser)[0])).toBeLessThan(.02)
})

it('uses the joyful singing face and gives dragging priority over the butterfly', async () => {
 const browser = await gazeBrowser()
 await vi.waitFor(()=>expect(browser.root.querySelector('canvas').dataset.expressions).toBe('ready'))
 const drag=vi.fn();browser.root.addEventListener('portrait-drag',drag)
 browser.root.dispatchEvent(new CustomEvent('butterfly-pose',{detail:{point:null,humming:.7,singing:1}}))
 advanceGaze(browser)
 expect(browser.gl.uniform1f.mock.calls.filter(([name])=>name==='singing').at(-1)).toEqual(['singing',1])
 expect(browser.gl.uniform1f.mock.calls.filter(([name])=>name==='expressionMix').at(-1)).toEqual(['expressionMix',0])
 browser.root.querySelector('.portrait-stage').dispatchEvent(new MouseEvent('pointerdown',{bubbles:true,button:0,clientX:900,clientY:360}))
 expect(drag).toHaveBeenCalledTimes(1)
 advanceGaze(browser,1200,30)
 expect(Math.abs(latestGaze(browser)[0])).toBeLessThan(.02)
 expect(browser.gl.uniform1f.mock.calls.filter(([name])=>name==='singing').at(-1)).toEqual(['singing',0])
})

it.each([false,true])('restores the original mouth after the song and respects reduced motion (%s)',async reduced=>{
 const browser=await gazeBrowser({reduced});
 const pose=detail=>browser.root.dispatchEvent(new CustomEvent('butterfly-pose',{detail}));
 pose({point:null,humming:.8,singing:1});advanceGaze(browser);
 expect(browser.gl.uniform1f.mock.calls.filter(([name])=>name==='singing').at(-1)).toEqual(['singing',reduced?0:1]);
 pose(null);advanceGaze(browser,1200);
 expect(browser.gl.uniform1f.mock.calls.filter(([name])=>name==='singing').at(-1)).toEqual(['singing',0]);
});

it('animates one puckered texture with independent eye and cheek rhythm',async()=>{
 const browser=await gazeBrowser();
 await vi.waitFor(()=>expect(browser.root.querySelector('canvas').dataset.song).toBe('ready'));
 browser.root.dispatchEvent(new CustomEvent('butterfly-pose',{detail:{point:null,singing:1,humming:.1,motion:{mouth:.1,eyes:.4,cheeks:.6}}}));
 advanceGaze(browser);
 expect(browser.gl.uniform1f.mock.calls.filter(([name])=>name==='singing').at(-1)).toEqual(['singing',1]);
 expect(browser.gl.uniform1f.mock.calls.filter(([name])=>name==='expressionMix').at(-1)).toEqual(['expressionMix',0]);
 expect(browser.gl.uniform3f.mock.calls.filter(([name])=>name==='songMotion').at(-1)).toEqual(['songMotion',.1,.4,.6]);
 expect(browser.gl.uniform2f.mock.calls.filter(([name])=>name==='eyeHeights').at(-1)).toEqual(['eyeHeights',0,0]);
 browser.root.dispatchEvent(new CustomEvent('butterfly-pose',{detail:{point:null,singing:1,humming:.9,motion:{mouth:.9,eyes:.8,cheeks:.7}}}));advanceGaze(browser,1200);
 expect(browser.gl.uniform1f.mock.calls.filter(([name])=>name==='expressionMix').at(-1)).toEqual(['expressionMix',0]);
 expect(browser.gl.uniform3f.mock.calls.filter(([name])=>name==='songMotion').at(-1)).toEqual(['songMotion',.9,.8,.7]);
});
it.each(['singing-pucker','singing-closed'])('keeps the original face if %s cannot load',async layerFails=>{
 const browser=await gazeBrowser({layerFails});
 await vi.waitFor(()=>expect(browser.root.querySelector('canvas').dataset.song).toBe('unavailable'));
 browser.root.dispatchEvent(new CustomEvent('butterfly-pose',{detail:{point:null,singing:1,humming:.8}}));advanceGaze(browser);
 expect(browser.gl.uniform1f.mock.calls.filter(([name])=>name==='singing').at(-1)).toEqual(['singing',0]);
 expect(browser.root.querySelector('canvas').hidden).toBe(false);
});

it('clears all three facial motions when the song ends',async()=>{
 const browser=await gazeBrowser();await vi.waitFor(()=>expect(browser.root.querySelector('canvas').dataset.song).toBe('ready'));
 browser.root.dispatchEvent(new CustomEvent('butterfly-pose',{detail:{point:null,singing:1,motion:{mouth:.8,eyes:.5,cheeks:.7}}}));advanceGaze(browser);
 expect(browser.gl.uniform3f.mock.calls.filter(([name])=>name==='songMotion').at(-1)).toEqual(['songMotion',.8,.5,.7]);
 browser.root.dispatchEvent(new CustomEvent('butterfly-pose',{detail:null}));advanceGaze(browser,1200);
 expect(browser.gl.uniform3f.mock.calls.filter(([name])=>name==='songMotion').at(-1)).toEqual(['songMotion',0,0,0]);
});

it('passes separate lip, eye and cheek recovery to the renderer and clears it at rest',async()=>{
 const browser=await gazeBrowser();await vi.waitFor(()=>expect(browser.root.querySelector('canvas').dataset.song).toBe('ready'));
 browser.root.dispatchEvent(new CustomEvent('butterfly-pose',{detail:{point:null,singing:.8,settle:{mouth:1,rest:.25,eyes:.4,cheeks:.2}}}));advanceGaze(browser);
 expect(browser.gl.uniform4f.mock.calls.filter(([name])=>name==='songRelax').at(-1)).toEqual(['songRelax',1,.25,.4,.2]);
 browser.root.dispatchEvent(new CustomEvent('butterfly-pose',{detail:null}));advanceGaze(browser,1200);
 expect(browser.gl.uniform4f.mock.calls.filter(([name])=>name==='songRelax').at(-1)).toEqual(['songRelax',0,0,0,0]);
});
