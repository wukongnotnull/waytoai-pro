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
  expect(root.querySelector('[data-portrait-tip]').hidden).toBe(true)
})

function browserHarness({ decodeFails = false, hasObserver = true } = {}) {
  document.body.innerHTML = renderHero(home.hero)
  const root = document.querySelector('.hero-portrait')
  let hidden = false
  vi.spyOn(document, 'hidden', 'get').mockImplementation(() => hidden)
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
  vi.stubGlobal('devicePixelRatio', 1)
  vi.stubGlobal('Image', class {
    width = 2
    height = 2
    decode() { return decodeFails ? Promise.reject(new Error('decode failed')) : Promise.resolve() }
  })
  const gl = { getShaderParameter: () => true, getProgramParameter: () => true }
  for (const name of ['createShader', 'shaderSource', 'compileShader', 'createProgram',
    'attachShader', 'linkProgram', 'useProgram', 'createTexture', 'activeTexture',
    'bindTexture', 'texParameteri', 'texImage2D', 'uniform1i', 'getUniformLocation',
    'createBuffer', 'bindBuffer', 'bufferData', 'getAttribLocation',
    'enableVertexAttribArray', 'vertexAttribPointer', 'enable', 'blendFunc',
    'clearColor', 'viewport', 'clear', 'bufferSubData', 'uniform2f', 'uniform1f', 'drawElements']) {
    gl[name] = vi.fn(() => ({}))
  }
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(type =>
    type === 'webgl' ? gl : {
      drawImage() {},
      getImageData: () => ({ data: new Uint8ClampedArray(16) }),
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
    root, gl, frames,
    enter: () => intersect?.(true),
    leave: () => intersect?.(false),
    hide(value) { hidden = value; document.dispatchEvent(new Event('visibilitychange')) },
    frame() {
      const callbacks = [...frames.values()]
      frames.clear()
      for (const callback of callbacks) callback(performance.now() + 17)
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
  expect(browser.root.querySelector('[data-portrait-tip]').hidden).toBe(true)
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
