// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { initSpotlightMotion } from './spotlight-motion.js'

let root, card, visual, parts, preference, observers, animations, dispose, toggle, toggleLabel

function enter(isIntersecting = true) {
  observers[0].callback([{ target: visual, isIntersecting, intersectionRatio: isIntersecting ? 1 : 0 }])
}

function pointer(pointerType) {
  const event = new Event('pointerenter')
  Object.defineProperty(event, 'pointerType', { value: pointerType })
  card.dispatchEvent(event)
}

function reduced(matches) {
  preference.matches = matches
  preference.dispatchEvent(new Event('change'))
}

function hidden(value) {
  Object.defineProperty(document, 'hidden', { configurable: true, value })
  document.dispatchEvent(new Event('visibilitychange'))
}

beforeEach(() => {
  document.body.innerHTML = `<main><button data-spotlight-toggle data-pause-label="暂停动画" data-play-label="播放动画" hidden><span data-spotlight-toggle-label>暂停动画</span></button><a class="chronobee-spotlight" href="/qnoto"><div data-spotlight-visual="notch-hover"><i data-motion="unfold"></i><i data-motion="grow" data-motion-step="3"></i></div><h3>Qnoto</h3></a></main>`
  root = document.querySelector('main')
  card = root.querySelector('a')
  toggle = root.querySelector('[data-spotlight-toggle]')
  toggleLabel = toggle.querySelector('[data-spotlight-toggle-label]')
  visual = root.querySelector('[data-spotlight-visual]')
  parts = [...root.querySelectorAll('[data-motion]')]
  preference = Object.assign(new EventTarget(), { matches: false })
  Object.defineProperty(window, 'matchMedia', { configurable: true, value: vi.fn(() => preference) })
  observers = []
  Object.defineProperty(window, 'IntersectionObserver', {
    configurable: true,
    value: class {
      constructor(callback) {
        this.callback = callback
        this.observe = vi.fn()
        this.disconnect = vi.fn()
        observers.push(this)
      }
    },
  })
  animations = []
  Object.defineProperty(Element.prototype, 'animate', {
    configurable: true,
    value: vi.fn(function (frames, options) {
      const animation = {
        element: this, frames, options, playState: 'running',
        pause: vi.fn(function () { this.playState = 'paused' }),
        play: vi.fn(function () { this.playState = 'running' }),
        cancel: vi.fn(function () { this.playState = 'idle' }),
        finish() { this.playState = 'finished'; this.onfinish?.() },
      }
      animations.push(animation)
      return animation
    }),
  })
  hidden(false)
})

afterEach(() => {
  dispose?.()
  dispose = undefined
  delete Element.prototype.animate
  delete window.IntersectionObserver
  delete window.matchMedia
  delete document.hidden
})

describe('spotlight motion lifecycle', () => {
  it('starts continuous playback on first viewport entry and resumes the same loops on re-entry', () => {
    dispose = initSpotlightMotion(root)
    expect(animations).toHaveLength(0)
    expect(observers[0].observe).toHaveBeenCalledWith(visual)
    enter()
    expect(animations.map(a => a.element)).toEqual(parts)
    expect(animations.every(a => a.options.iterations === Infinity)).toBe(true)
    enter(false)
    enter()
    expect(animations).toHaveLength(2)
  })

  it('replays for mouse hover and keyboard focus, replacing unfinished animations', () => {
    dispose = initSpotlightMotion(root)
    enter()
    const first = [...animations]
    pointer('mouse')
    expect(animations).toHaveLength(4)
    expect(first.every(a => a.cancel.mock.calls.length === 1)).toBe(true)
    card.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    expect(animations).toHaveLength(6)
    expect(card.getAttribute('href')).toBe('/qnoto')
  })

  it('does not replay on touch pointer entry', () => {
    dispose = initSpotlightMotion(root)
    enter()
    pointer('touch')
    expect(animations).toHaveLength(2)
  })

  it('plays and pauses cards independently while preserving the complete static DOM', () => {
    const second = card.cloneNode(true)
    root.append(second)
    const secondVisual = second.querySelector('[data-spotlight-visual]')
    const before = [...root.querySelectorAll('a')].map(a => a.outerHTML)
    dispose = initSpotlightMotion(root)
    enter()
    expect(animations).toHaveLength(2)
    observers[0].callback([{ target: secondVisual, isIntersecting: true }])
    expect(animations).toHaveLength(4)
    enter(false)
    expect(animations.slice(0, 2).every(a => a.playState === 'paused')).toBe(true)
    expect(animations.slice(2).every(a => a.playState === 'running')).toBe(true)
    expect([...root.querySelectorAll('a')].map(a => a.outerHTML)).toEqual(before)
    expect(root.querySelectorAll('a')).toHaveLength(2)
  })

  it('pauses offscreen and while hidden, then resumes the same unfinished animation', () => {
    dispose = initSpotlightMotion(root)
    enter()
    enter(false)
    expect(animations.every(a => a.playState === 'paused')).toBe(true)
    hidden(true)
    enter()
    expect(animations.every(a => a.playState === 'paused')).toBe(true)
    hidden(false)
    expect(animations.every(a => a.playState === 'running')).toBe(true)
    expect(animations).toHaveLength(2)
    hidden(true)
    expect(animations.every(a => a.playState === 'paused')).toBe(true)
  })

  it('delays first playback until the document becomes visible', () => {
    hidden(true)
    dispose = initSpotlightMotion(root)
    enter()
    expect(animations).toHaveLength(0)
    hidden(false)
    expect(animations).toHaveLength(2)
  })

  it('starts static in reduced motion and can animate a visible visual when preference changes', () => {
    preference.matches = true
    dispose = initSpotlightMotion(root)
    enter()
    pointer('mouse')
    card.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    expect(animations).toHaveLength(0)
    expect(toggle.hidden).toBe(true)
    reduced(false)
    expect(toggle.hidden).toBe(false)
    expect(animations).toHaveLength(2)
    reduced(true)
    expect(animations.every(a => a.playState === 'idle')).toBe(true)
    pointer('mouse')
    expect(animations).toHaveLength(2)
  })

  it('rebuilds cancelled loops when restoring motion, without overriding manual pause', () => {
    dispose = initSpotlightMotion(root)
    enter()
    toggle.click()
    expect(toggle.getAttribute('aria-pressed')).toBe('true')
    reduced(true)
    expect(toggle.hidden).toBe(true)
    expect(animations.every(a => a.playState === 'idle')).toBe(true)
    reduced(false)
    expect(toggle.hidden).toBe(false)
    expect(toggle.getAttribute('aria-pressed')).toBe('true')
    expect(animations.every(a => a.playState !== 'running')).toBe(true)
    toggle.click()
    expect(animations.filter(a => a.playState === 'running')).toHaveLength(2)
    expect(animations).toHaveLength(4)
    reduced(true)
    reduced(false)
    expect(animations.filter(a => a.playState === 'running')).toHaveLength(2)
    expect(animations).toHaveLength(6)
  })

  it('gives manual pause priority over scrolling, focus, hover and visibility without losing progress', () => {
    dispose = initSpotlightMotion(root)
    enter()
    animations.forEach(a => { a.currentTime = 1750 })
    expect(toggle.hidden).toBe(false)
    expect(toggle.getAttribute('aria-pressed')).toBe('false')
    expect(toggleLabel.textContent).toBe('暂停动画')
    toggle.click()
    expect(toggle.getAttribute('aria-pressed')).toBe('true')
    expect(toggleLabel.textContent).toBe('播放动画')
    expect(animations.every(a => a.playState === 'paused')).toBe(true)
    enter(false)
    enter()
    hidden(true)
    hidden(false)
    pointer('mouse')
    card.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    expect(animations).toHaveLength(2)
    expect(animations.every(a => a.playState === 'paused' && a.currentTime === 1750)).toBe(true)
    toggle.click()
    expect(toggleLabel.textContent).toBe('暂停动画')
    expect(animations.every(a => a.playState === 'running' && a.currentTime === 1750)).toBe(true)
    expect(animations).toHaveLength(2)
  })

  it('does not start newly visible cards while manually paused', () => {
    dispose = initSpotlightMotion(root)
    toggle.click()
    enter()
    expect(animations).toHaveLength(0)
    toggle.click()
    expect(animations).toHaveLength(2)
  })

  it.each([
    ['暫停動畫', '播放動畫'],
    ['Pause animations', 'Play animations'],
  ])('uses the supplied localized button labels %s / %s', (pauseLabel, playLabel) => {
    toggle.dataset.pauseLabel = pauseLabel
    toggle.dataset.playLabel = playLabel
    dispose = initSpotlightMotion(root)
    expect(toggleLabel.textContent).toBe(pauseLabel)
    toggle.click()
    expect(toggleLabel.textContent).toBe(playLabel)
  })

  it('remains static if the Web Animations API is unavailable', () => {
    delete Element.prototype.animate
    dispose = initSpotlightMotion(root)
    pointer('mouse')
    card.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    expect(animations).toHaveLength(0)
    expect(toggle.hidden).toBe(true)
  })

  it('only responds to intentional hover or focus when IntersectionObserver is unavailable', () => {
    delete window.IntersectionObserver
    dispose = initSpotlightMotion(root)
    expect(animations).toHaveLength(0)
    pointer('mouse')
    expect(animations).toHaveLength(2)
    hidden(true)
    expect(animations.every(a => a.playState === 'paused')).toBe(true)
    hidden(false)
    expect(animations.every(a => a.playState === 'running')).toBe(true)
  })

  it('initializes once and removes listeners, observation and active animations on dispose', () => {
    dispose = initSpotlightMotion(root)
    expect(initSpotlightMotion(root)).toBe(dispose)
    expect(observers).toHaveLength(1)
    enter()
    dispose()
    expect(observers[0].disconnect).toHaveBeenCalledOnce()
    expect(toggle.hidden).toBe(true)
    toggle.click()
    expect(animations.every(a => a.playState === 'idle')).toBe(true)
    pointer('mouse')
    card.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    hidden(true)
    reduced(true)
    expect(animations).toHaveLength(2)
    dispose = initSpotlightMotion(root)
    expect(observers).toHaveLength(2)
  })

  it('loops every supported pattern continuously with matching end poses and only transform/opacity', () => {
    const names = ['rise', 'slide', 'grow', 'unfold', 'bounce', 'aim', 'settle', 'node', 'connect', 'page', 'reply', 'orbit', 'flip', 'scan', 'radar', 'travel-git', 'travel-network', 'travel-distill', 'travel-distill-top', 'travel-distill-bottom', 'transfer', 'cursor', 'unknown']
    visual.innerHTML = names.map(name => `<i data-motion="${name}" data-motion-step="99"></i>`).join('')
    dispose = initSpotlightMotion(root)
    enter()
    expect(animations).toHaveLength(names.length)
    for (const animation of animations) {
      expect(animation.options.iterations).toBe(Infinity)
      expect(animation.options.duration).toBeGreaterThanOrEqual(2400)
      expect(animation.options.duration).toBeLessThanOrEqual(5200)
      const pose = ({ offset, easing, ...properties }) => properties
      expect(pose(animation.frames[0])).toEqual(pose(animation.frames.at(-1)))
      expect(animation.options.fill ?? 'none').toBe('none')
      for (const frame of animation.frames) {
        expect(Object.keys(frame).every(key => ['transform', 'opacity', 'offset', 'easing'].includes(key))).toBe(true)
      }
    }
  })

  it('routes visible signal dots to their diagram endpoints and hides the return trip', () => {
    const routes = {
      'travel-git': 'translate(320px, 0)',
      'travel-network': 'translate(172px, -30px)',
      'travel-distill': 'translate(195px, 0)',
      'travel-distill-top': 'translate(195px, 28px)',
      'travel-distill-bottom': 'translate(195px, -28px)',
    }
    visual.innerHTML = Object.keys(routes).map(name => `<i data-motion="${name}"></i>`).join('')
    dispose = initSpotlightMotion(root)
    enter()
    for (const animation of animations) {
      const endpoint = routes[animation.element.dataset.motion]
      expect(animation.frames.some(frame => frame.transform === endpoint && frame.opacity === 1)).toBe(true)
      expect(animation.frames.at(-2)).toMatchObject({ transform: 'translate(0, 0)', opacity: 0 })
      expect(animation.frames.at(-1)).toMatchObject({ transform: 'translate(0, 0)', opacity: 0 })
      expect(animation.options.easing).toBe('linear')
    }
  })
})
