import { describe, it, expect, vi } from 'vitest'
import vm from 'node:vm'
import { existsSync, readFileSync } from 'node:fs'

const moduleUrl = new URL('../../../public/motion-prompt/assets/popularity.js', import.meta.url)
const source = existsSync(moduleUrl) ? readFileSync(moduleUrl, 'utf8') : ''
const refs = ['motion--pop-in', 'motion--stagger']
const start = Date.parse('2026-11-03T02:00:00.000Z')
const storageKey = 'motion-prompt:copy-days:v1'

function memoryStorage() {
  const values = new Map()
  return {
    getItem: vi.fn(key => values.get(key) ?? null),
    setItem: vi.fn((key, value) => values.set(key, value)),
  }
}

function setup({ storage = memoryStorage(), hostname = 'waytoai.cn', locks } = {}) {
  let time = start
  const window = {
    location: { hostname }, localStorage: storage,
    MP_CATALOG: { elements: refs.map(ref => ({ ref })) },
    umami: { track: vi.fn(async () => undefined) },
    fetch: vi.fn(), navigator: locks ? { locks } : {},
    AbortController,
    setTimeout: (callback, delay) => setTimeout(callback, delay),
    clearTimeout: timer => clearTimeout(timer),
  }
  const Clock = class extends Date { static now() { return time } }
  function reload() {
    vm.runInNewContext(source, { window, Date: Clock })
    expect(window.MP_POPULARITY, 'the browser popularity module is available').toEqual(expect.objectContaining({
      trackCopy: expect.any(Function), load: expect.any(Function),
    }))
    return window.MP_POPULARITY
  }
  const api = reload()
  return { window, api, storage, reload, now(value) { time = Date.parse(value) } }
}

function snapshot(overrides = {}) {
  return { version: 1, generatedAt: new Date(start).toISOString(), windowDays: 30, scores: { [refs[0]]: 3 }, ...overrides }
}

function deferred() {
  let resolve, reject
  const promise = new Promise((yes, no) => { resolve = yes; reject = no })
  return { promise, resolve, reject }
}

describe('successful-copy popularity sampling', () => {
  it.each(['localhost', 'www.waytoai.cn', 'preview.waytoai.cn'])('never tracks on %s', async hostname => {
    const { api, window } = setup({ hostname })
    expect(await api.trackCopy(refs[0], 'prompt')).toBe(false)
    expect(window.umami.track).not.toHaveBeenCalled()
  })

  it('rejects unknown references and copy kinds', async () => {
    const { api, window } = setup()
    for (const [ref, kind] of [['unknown', 'prompt'], [refs[0], 'view'], [null, 'code'], [refs[0], null]]) {
      expect(await api.trackCopy(ref, kind)).toBe(false)
    }
    expect(window.umami.track).not.toHaveBeenCalled()
  })

  it('contributes once per kind and at most twice per card each Shanghai day', async () => {
    const { api, window } = setup()
    expect(await api.trackCopy(refs[0], 'prompt')).toBe(true)
    expect(await api.trackCopy(refs[0], 'prompt')).toBe(false)
    expect(await api.trackCopy(refs[0], 'code')).toBe(true)
    expect(await api.trackCopy(refs[0], 'code')).toBe(false)
    expect(await api.trackCopy(refs[1], 'prompt')).toBe(true)
    expect(window.umami.track.mock.calls).toEqual([
      ['motion-copy', { ref: refs[0], kind: 'prompt' }],
      ['motion-copy', { ref: refs[0], kind: 'code' }],
      ['motion-copy', { ref: refs[1], kind: 'prompt' }],
    ])
  })

  it('resets at Asia/Shanghai midnight rather than UTC midnight', async () => {
    const s = setup()
    s.now('2026-11-03T15:59:59.999Z')
    expect(await s.api.trackCopy(refs[0], 'prompt')).toBe(true)
    s.now('2026-11-03T16:00:00.000Z')
    expect(await s.api.trackCopy(refs[0], 'prompt')).toBe(true)
    s.now('2026-11-04T00:00:00.000Z')
    expect(await s.api.trackCopy(refs[0], 'prompt')).toBe(false)
  })

  it('shares deduplication across locales, reloads and independent page instances', async () => {
    const first = setup()
    expect(await first.api.trackCopy(refs[0], 'prompt')).toBe(true)
    first.window.location.pathname = '/en/motion-prompt'
    expect(await first.reload().trackCopy(refs[0], 'prompt')).toBe(false)
    const next = setup({ storage: first.storage })
    next.window.location.pathname = '/zh-TW/motion-prompt'
    expect(await next.api.trackCopy(refs[0], 'prompt')).toBe(false)
    expect(await next.api.trackCopy(refs[0], 'code')).toBe(true)
  })

  it('coalesces concurrent copies and preserves the lock through module reload', async () => {
    const s = setup(), pending = deferred()
    s.window.umami.track.mockReturnValue(pending.promise)
    const one = s.api.trackCopy(refs[0], 'prompt')
    const two = s.api.trackCopy(refs[0], 'prompt')
    const three = s.reload().trackCopy(refs[0], 'prompt')
    expect(s.window.umami.track).toHaveBeenCalledTimes(1)
    pending.resolve()
    expect(await Promise.all([one, two, three])).toEqual([true, false, false])
  })

  it('uses browser locks to serialize the same copy across tabs', async () => {
    const queues = new Map()
    const locks = { request: vi.fn((name, callback) => {
      const result = (queues.get(name) || Promise.resolve()).then(callback)
      queues.set(name, result.catch(() => {}))
      return result
    }) }
    const storage = memoryStorage(), first = setup({ storage, locks }), next = setup({ storage, locks })
    expect(await Promise.all([first.api.trackCopy(refs[0], 'prompt'), next.api.trackCopy(refs[0], 'prompt')])).toEqual([true, false])
    expect(first.window.umami.track.mock.calls.length + next.window.umami.track.mock.calls.length).toBe(1)
    expect(locks.request).toHaveBeenCalled()
  })

  it('retries unavailable trackers and explicit failures without consuming the daily contribution', async () => {
    const { api, window } = setup()
    const tracker = window.umami
    delete window.umami
    expect(await api.trackCopy(refs[0], 'prompt')).toBe(false)
    window.umami = tracker
    tracker.track.mockImplementationOnce(() => { throw new Error('not ready') })
      .mockRejectedValueOnce(new Error('send rejected'))
    expect(await api.trackCopy(refs[0], 'prompt')).toBe(false)
    expect(await api.trackCopy(refs[0], 'prompt')).toBe(false)
    expect(await api.trackCopy(refs[0], 'prompt')).toBe(true)
  })

  it('counts a resolved Umami 3.3.1 invocation as an accepted attempt, not a delivery receipt', async () => {
    // The pinned public API resolves undefined and internally swallows transport failures.
    // It cannot report those failures to this caller; the daily limit follows accepted attempts.
    const { api, window } = setup()
    window.umami.track.mockResolvedValue(undefined)
    expect(await api.trackCopy(refs[0], 'prompt')).toBe(true)
    expect(await api.trackCopy(refs[0], 'prompt')).toBe(false)
  })

  it.each(['get', 'set', 'access'])('falls back to memory when storage %s throws', async failure => {
    const s = setup()
    if (failure === 'access') Object.defineProperty(s.window, 'localStorage', { get() { throw new Error('denied') } })
    else s.storage[failure === 'get' ? 'getItem' : 'setItem'].mockImplementation(() => { throw new Error('denied') })
    expect(await s.api.trackCopy(refs[0], 'prompt')).toBe(true)
    expect(await s.reload().trackCopy(refs[0], 'prompt')).toBe(false)
    expect(await s.api.trackCopy(refs[0], 'code')).toBe(true)
  })

  it('repairs corrupt stored data and prunes previous days', async () => {
    const s = setup()
    s.storage.setItem(storageKey, '{broken')
    expect(await s.api.trackCopy(refs[0], 'prompt')).toBe(true)
    s.now('2026-11-04T02:00:00.000Z')
    expect(await s.api.trackCopy(refs[1], 'code')).toBe(true)
    const stored = JSON.parse(s.storage.getItem(storageKey))
    expect(stored.day).toBe('2026-11-04')
    expect(Object.keys(stored.copies)).toEqual([refs[1]])
  })
})

describe('public popularity snapshot', () => {
  it('requests the same-origin static aggregate without cache and returns validated data', async () => {
    const { api, window } = setup()
    window.fetch.mockResolvedValue({ ok: true, json: async () => snapshot() })
    expect(await api.load()).toEqual(snapshot())
    expect(window.fetch).toHaveBeenCalledWith('/motion-prompt/popularity.json', {
      cache: 'no-store', credentials: 'omit', signal: expect.any(AbortSignal),
    })
  })

  it.each(['fetch', 'body'])('aborts and resolves a hanging %s after five seconds', async stage => {
    vi.useFakeTimers()
    try {
      const { api, window } = setup()
      const stalled = new Promise(() => {})
      window.fetch.mockImplementation((_url, options) => stage === 'fetch'
        ? new Promise((_resolve, reject) => options.signal.addEventListener('abort', () => reject(options.signal.reason)))
        : Promise.resolve({ ok: true, json: () => stalled }))
      let settled = false
      const pending = api.load().then(value => { settled = true; return value })
      const signal = window.fetch.mock.calls[0][1].signal
      expect(signal).toBeInstanceOf(AbortSignal)
      expect(signal.aborted).toBe(false)
      await vi.advanceTimersByTimeAsync(4999)
      expect(settled).toBe(false)
      await vi.advanceTimersByTimeAsync(1)
      expect(await pending).toBe(null)
      expect(signal.aborted).toBe(true)
      expect(vi.getTimerCount()).toBe(0)
    } finally { vi.useRealTimers() }
  })

  it('clears the timeout after a valid response without aborting it', async () => {
    vi.useFakeTimers()
    try {
      const { api, window } = setup()
      window.fetch.mockResolvedValue({ ok: true, json: async () => snapshot() })
      expect(await api.load()).toEqual(snapshot())
      const signal = window.fetch.mock.calls[0][1].signal
      expect(signal).toBeInstanceOf(AbortSignal)
      expect(vi.getTimerCount()).toBe(0)
      await vi.advanceTimersByTimeAsync(5000)
      expect(signal.aborted).toBe(false)
    } finally { vi.useRealTimers() }
  })

  it('preserves valid empty and all-zero snapshots so the UI can show collecting status', async () => {
    const { api, window } = setup()
    for (const scores of [{}, { [refs[0]]: 0 }]) {
      window.fetch.mockResolvedValue({ ok: true, json: async () => snapshot({ scores }) })
      expect(await api.load()).toEqual(snapshot({ scores }))
    }
  })

  it('accepts the exact empty bootstrap sentinel without inventing a generation date', async () => {
    const { api, window } = setup()
    const data = snapshot({ generatedAt: null, scores: {} })
    window.fetch.mockResolvedValue({ ok: true, json: async () => data })
    expect(await api.load()).toEqual(data)
    window.fetch.mockResolvedValue({ ok: true, json: async () => snapshot({ generatedAt: null }) })
    expect(await api.load()).toBe(null)
  })

  it.each([
    null, [], {},
    snapshot({ version: 2 }), snapshot({ windowDays: 7 }),
    snapshot({ generatedAt: 'invalid' }), snapshot({ generatedAt: '2026-02-30T01:00:00.000Z' }),
    snapshot({ generatedAt: '2026-11-03T02:00:00.001Z' }),
    snapshot({ generatedAt: '2026-11-02T23:59:59.999Z' }),
    snapshot({ scores: null }), snapshot({ scores: [] }),
    snapshot({ scores: { unknown: 3 } }), snapshot({ scores: { [refs[0]]: -1 } }),
    snapshot({ scores: { [refs[0]]: 1.5 } }), snapshot({ scores: { [refs[0]]: '3' } }),
    snapshot({ scores: { [refs[0]]: Number.MAX_SAFE_INTEGER + 1 } }),
  ])('rejects invalid, stale, future or unknown aggregate data: %j', async data => {
    const { api, window } = setup()
    window.fetch.mockResolvedValue({ ok: true, json: async () => data })
    expect(await api.load()).toBe(null)
  })

  it('accepts exactly two-hour-old data and valid ISO UTC timestamps without milliseconds', async () => {
    const { api, window } = setup()
    const data = snapshot({ generatedAt: '2026-11-03T00:00:00Z' })
    window.fetch.mockResolvedValue({ ok: true, json: async () => data })
    expect(await api.load()).toEqual(data)
  })

  it('returns null for missing, blocked, rejected, HTTP and JSON failures', async () => {
    const { api, window } = setup()
    for (const response of [undefined, { ok: false }, { ok: true, json: async () => { throw new Error('malformed') } }]) {
      window.fetch.mockResolvedValue(response)
      expect(await api.load()).toBe(null)
    }
    window.fetch.mockRejectedValue(new Error('offline'))
    expect(await api.load()).toBe(null)
    delete window.fetch
    expect(await api.load()).toBe(null)
  })
})
