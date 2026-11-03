import { existsSync, readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const runtimeUrl = new URL('../../public/assets/loading-state.js', import.meta.url)
const runtime = existsSync(runtimeUrl) ? readFileSync(runtimeUrl, 'utf8') : ''
let dom
let doc
let api

function boot(body = '<div id="host"><p>Already readable</p></div>', lang = 'en', beforeRuntime) {
  dom = new JSDOM(`<!doctype html><html lang="${lang}"><head></head><body>${body}</body></html>`, { runScripts: 'outside-only', url: 'https://example.test/' })
  doc = dom.window.document
  beforeRuntime?.(dom.window)
  dom.window.eval(runtime)
  api = dom.window.WayToAILoading
  expect(api, 'shared loading controller is available before page scripts').toBeDefined()
  return doc.getElementById('host')
}
function imageProperties(img, { complete = false, width = 0 } = {}) {
  Object.defineProperty(img, 'complete', { configurable: true, get: () => complete })
  Object.defineProperty(img, 'naturalWidth', { configurable: true, get: () => width })
}
beforeEach(() => vi.useFakeTimers())
afterEach(() => {
  dom?.window.close()
  dom = null
  vi.useRealTimers()
})

describe('local loading state', () => {
  it('shows a static skeleton only after 200ms, leaving existing content intact', () => {
    const host = boot()
    api.mount(host)
    expect(host.dataset.loadingState).toBe('pending')
    expect(host.getAttribute('aria-busy')).toBe('true')
    expect(host.dataset.loadingVisible).toBe('false')
    expect(host.querySelector('p').textContent).toBe('Already readable')
    vi.advanceTimersByTime(199)
    expect(host.dataset.loadingVisible).toBe('false')
    vi.advanceTimersByTime(1)
    expect(host.dataset.loadingVisible).toBe('true')
    expect(host.querySelector('[data-loading-feedback]')).not.toBeNull()
  })

  it('does not flash the skeleton when content is already ready', () => {
    const host = boot()
    api.mount(host).ready()
    vi.advanceTimersByTime(11000)
    expect(host.dataset.loadingState).toBe('ready')
    expect(host.querySelector('[data-loading-feedback]')).toBeNull()
    expect(host.hasAttribute('aria-busy')).toBe(false)
  })

  it('switches to a localized slow message at 10 seconds and still accepts readiness', () => {
    const host = boot(undefined, 'zh-TW')
    const state = api.mount(host, { retry() {} })
    vi.advanceTimersByTime(9999)
    expect(host.dataset.loadingState).toBe('pending')
    vi.advanceTimersByTime(1)
    expect(host.dataset.loadingState).toBe('slow')
    expect(host.querySelector('[data-loading-message]').textContent).toContain('載入較慢')
    expect(host.querySelector('button').hidden).toBe(false)
    state.ready()
    expect(host.dataset.loadingState).toBe('ready')
  })

  it('shows a real error immediately and retries only this resource', () => {
    const host = boot()
    const retry = vi.fn()
    const state = api.mount(host, { retry })
    state.fail()
    expect(host.dataset.loadingState).toBe('error')
    expect(host.dataset.loadingVisible).toBe('true')
    const button = host.querySelector('button')
    expect(button.textContent).toBe('Retry')
    button.focus()
    button.click()
    expect(retry).toHaveBeenCalledOnce()
    expect(host.dataset.loadingState).toBe('pending')
    expect(doc.activeElement).toBe(host)
  })

  it('accepts a localized failure explanation as text without injecting markup', () => {
    const host = boot()
    api.mount(host, { retry() {} }).fail('WebGL <unavailable>')
    expect(host.querySelector('[data-loading-message]').textContent).toBe('WebGL <unavailable>')
    expect(host.querySelector('unavailable')).toBeNull()
  })

  it('does not expose a retry action without a recovery handler', () => {
    const host = boot()
    api.mount(host).fail()
    expect(host.querySelector('button').hidden).toBe(true)
    expect(host.querySelector('[data-loading-message]').textContent).toBe('Temporarily unavailable.')
  })

  it('can report a subsequent failure after an earlier successful frame', () => {
    const host = boot()
    const state = api.mount(host, { retry() {} })
    state.ready()
    state.fail()
    expect(host.dataset.loadingState).toBe('error')
    expect(host.querySelector('[data-loading-feedback]')).not.toBeNull()
  })

  it('cleans timers and ignores callbacks belonging to a destroyed resource', () => {
    const host = boot()
    const old = api.mount(host)
    old.destroy()
    old.destroy()
    const current = api.mount(host)
    old.ready()
    expect(host.dataset.loadingState).toBe('pending')
    current.destroy()
    vi.advanceTimersByTime(11000)
    expect(host.querySelector('[data-loading-feedback]')).toBeNull()
    expect(host.hasAttribute('aria-busy')).toBe(false)
    expect(host.hasAttribute('data-loading-state')).toBe(false)
  })

  it('ignores a rejected old retry once the region has a new owner', async () => {
    const host = boot()
    let reject
    const old = api.mount(host, { retry: () => new Promise((_, fail) => { reject = fail }) })
    old.fail()
    host.querySelector('button').click()
    api.mount(host).ready()
    reject(new Error('old attempt'))
    await vi.advanceTimersByTimeAsync(0)
    expect(host.dataset.loadingState).toBe('ready')
  })
})

describe('opted-in product images', () => {
  const markup = '<div id="host" data-loading-image-host><img data-loading-image src="/shot.png" width="800" height="600" alt="Product screenshot"></div>'

  it('starts lazy image timers only near the viewport', () => {
    boot(markup)
    let notify
    dom.window.IntersectionObserver = class { constructor(callback) { notify = callback } observe() {} unobserve() {} disconnect() {} }
    const img = doc.querySelector('img')
    imageProperties(img)
    api.scanImages()
    vi.advanceTimersByTime(11000)
    expect(doc.getElementById('host').hasAttribute('data-loading-state')).toBe(false)
    notify([{ target: img, isIntersecting: true }])
    vi.advanceTimersByTime(200)
    expect(doc.getElementById('host').dataset.loadingVisible).toBe('true')
  })

  it('does not show a skeleton for a successfully cached image', () => {
    boot(markup)
    const img = doc.querySelector('img')
    imageProperties(img, { complete: true, width: 800 })
    api.scanImages()
    vi.advanceTimersByTime(11000)
    expect(doc.getElementById('host').dataset.loadingState).toBe('ready')
    expect(doc.querySelector('[data-loading-feedback]')).toBeNull()
  })

  it('uses image completion rather than a timer to remove its skeleton', async () => {
    const host = boot(markup)
    const img = doc.querySelector('img')
    imageProperties(img)
    img.decode = vi.fn().mockResolvedValue(undefined)
    api.scanImages()
    vi.advanceTimersByTime(200)
    imageProperties(img, { complete: true, width: 800 })
    img.dispatchEvent(new dom.window.Event('load'))
    await vi.advanceTimersByTimeAsync(0)
    expect(host.dataset.loadingState).toBe('ready')
  })

  it('ignores an old image decode completion after retry', async () => {
    const host = boot(markup)
    const img = doc.querySelector('img')
    imageProperties(img)
    let finish
    img.decode = () => new Promise(resolve => { finish = resolve })
    api.scanImages()
    vi.advanceTimersByTime(200)
    imageProperties(img, { complete: true, width: 800 })
    img.dispatchEvent(new dom.window.Event('load'))
    img.dispatchEvent(new dom.window.Event('error'))
    host.querySelector('button').click()
    finish()
    await vi.advanceTimersByTimeAsync(0)
    expect(host.dataset.loadingState).toBe('pending')
  })

  it('offers retry after image error and does not discard the image alt text', () => {
    const host = boot(markup, 'zh-CN')
    const img = doc.querySelector('img')
    imageProperties(img)
    api.scanImages()
    img.dispatchEvent(new dom.window.Event('error'))
    expect(host.dataset.loadingState).toBe('error')
    expect(host.querySelector('button').textContent).toBe('重试')
    expect(img.alt).toBe('Product screenshot')
    host.querySelector('button').click()
    expect(host.dataset.loadingState).toBe('pending')
    expect(img.getAttribute('src')).toBe('/shot.png')
  })
})


describe('scene feedback before its entry module is available', () => {
  function bootStreamingPage() {
    // A deferred module can keep the loading runtime's DOMContentLoaded handler pending.
    boot('<p id="intro">Existing page text</p>', 'en', window => {
      window.document.addEventListener('DOMContentLoaded', event => event.stopImmediatePropagation(), true)
    })
  }
  function appendScene() {
    const host = doc.createElement('div')
    host.setAttribute('data-scene-loading-host', '')
    host.innerHTML = '<canvas aria-hidden="true"></canvas>'
    doc.body.appendChild(host)
    return host
  }
  function scriptFailure(type = 'module') {
    const script = doc.createElement('script')
    script.type = type
    script.src = '/_astro/Runtime.entry.js'
    doc.head.appendChild(script)
    script.dispatchEvent(new dom.window.Event('error'))
  }

  it('starts scene feedback from streamed markup without waiting for DOMContentLoaded or the scene module', async () => {
    bootStreamingPage()
    const host = appendScene()
    await vi.advanceTimersByTimeAsync(0)
    expect(host.dataset.loadingState).toBe('pending')
    expect(doc.querySelector('#intro').textContent).toBe('Existing page text')
    vi.advanceTimersByTime(200)
    expect(host.dataset.loadingVisible).toBe('true')
    vi.advanceTimersByTime(9800)
    expect(host.dataset.loadingState).toBe('slow')
    expect(host.querySelector('button').hidden).toBe(false)
  })

  it('reports an entry module download failure even when it happens before the body host arrives', async () => {
    bootStreamingPage()
    scriptFailure()
    const host = appendScene()
    await vi.advanceTimersByTimeAsync(0)
    expect(host.dataset.loadingState).toBe('error')
    expect(host.querySelector('[data-loading-message]').textContent).toBe('Unable to load. Please retry.')
    expect(host.querySelector('button').hidden).toBe(false)
  })

  it('reports entry module failure immediately after a scene host has appeared', async () => {
    bootStreamingPage()
    const host = appendScene()
    await vi.advanceTimersByTimeAsync(0)
    scriptFailure()
    expect(host.dataset.loadingState).toBe('error')
    vi.advanceTimersByTime(11000)
    expect(host.dataset.loadingState).toBe('error')
  })

  it('does not confuse a classic script failure with the scene entry module', async () => {
    bootStreamingPage()
    scriptFailure('text/javascript')
    const host = appendScene()
    await vi.advanceTimersByTimeAsync(0)
    expect(host.dataset.loadingState).toBe('pending')
  })

  it('hands the region to the real scene controller without keeping old fallback timers', async () => {
    bootStreamingPage()
    const host = appendScene()
    await vi.advanceTimersByTimeAsync(0)
    vi.advanceTimersByTime(500)
    const scene = api.mount(host, { retry() {} })
    scene.ready()
    vi.advanceTimersByTime(11000)
    expect(host.dataset.loadingState).toBe('ready')
    expect(host.querySelector('[data-loading-feedback]')).toBeNull()
    scriptFailure()
    expect(host.dataset.loadingState).toBe('ready')
  })

  it('does not overwrite a real controller mounted before the mutation observer runs during scene rebuild', async () => {
    bootStreamingPage()
    const host = appendScene()
    api.mount(host, { retry() {} }).ready()
    await vi.advanceTimersByTimeAsync(0)
    vi.advanceTimersByTime(11000)
    expect(host.dataset.loadingState).toBe('ready')
    expect(host.querySelector('[data-loading-feedback]')).toBeNull()
  })
})
