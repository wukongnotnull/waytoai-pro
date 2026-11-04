// @vitest-environment jsdom
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest'
import { initSpotlightMotion } from '../spotlight-motion.js'
import { renderPanguStory } from './pangu.js'
import { panguTimeline } from './pangu.timeline.js'
import { homeStories } from '../../i18n/zh-CN/home-stories.js'

let root, visual, card, story, toggle, preference, observer, animations, dispose
function visible(value = true) { expect(observer, 'story playback observes the visual').toBeTruthy(); observer.callback([{ target: visual, isIntersecting: value }]) }
function pointer() { const event = new Event('pointerenter'); Object.defineProperty(event, 'pointerType', { value: 'mouse' }); card.dispatchEvent(event) }

beforeEach(() => {
  document.body.innerHTML = `<main><button data-spotlight-toggle data-pause-label="暂停动画" data-play-label="播放动画" hidden><span data-spotlight-toggle-label>暂停动画</span></button><a class="chronobee-spotlight" href="/pangu-distill"><div data-spotlight-visual="distill-layers">${renderPanguStory(homeStories['distill-layers'])}</div></a></main>`
  root = document.querySelector('main'); visual = root.querySelector('[data-spotlight-visual]'); card = root.querySelector('a'); story = root.querySelector('[data-spotlight-story]'); toggle = root.querySelector('button')
  preference = Object.assign(new EventTarget(), { matches: false })
  Object.defineProperty(window, 'matchMedia', { configurable: true, value: () => preference })
  Object.defineProperty(document, 'hidden', { configurable: true, value: false })
  Object.defineProperty(window, 'IntersectionObserver', { configurable: true, value: class { constructor(callback) { observer = this; this.callback = callback; this.observe = vi.fn(); this.disconnect = vi.fn() } } })
  animations = []
  Object.defineProperty(Element.prototype, 'animate', { configurable: true, value: vi.fn(function(frames, options) {
    const animation = { element: this, frames, options, playState: 'running', currentTime: 0,
      pause() { this.playState = 'paused' }, play() { this.playState = 'running' }, cancel() { this.playState = 'idle' } }
    animations.push(animation); return animation
  }) })
})
afterEach(() => { dispose?.(); delete window.matchMedia; delete window.IntersectionObserver; delete document.hidden; delete Element.prototype.animate })

describe('a narrative has one shared playhead', () => {
  it('loops without a playback control and still respects viewport and reduced motion changes', () => {
    toggle.remove()
    dispose = initSpotlightMotion(root)
    visible()
    expect(animations.length).toBeGreaterThan(6)
    expect(animations.every(a => a.options.iterations === Infinity && a.playState === 'running')).toBe(true)
    visible(false)
    expect(animations.every(a => a.playState === 'paused')).toBe(true)
    visible()
    expect(animations.every(a => a.playState === 'running')).toBe(true)
    Object.defineProperty(document, 'hidden', { configurable: true, value: true })
    document.dispatchEvent(new Event('visibilitychange'))
    expect(animations.every(a => a.playState === 'paused')).toBe(true)
    Object.defineProperty(document, 'hidden', { configurable: true, value: false })
    document.dispatchEvent(new Event('visibilitychange'))
    expect(animations.every(a => a.playState === 'running')).toBe(true)
    const initial = [...animations], staticScene = story.outerHTML
    preference.matches = true; preference.dispatchEvent(new Event('change'))
    expect(initial.every(a => a.playState === 'idle')).toBe(true)
    expect(story.outerHTML).toBe(staticScene)
    preference.matches = false; preference.dispatchEvent(new Event('change'))
    expect(animations.slice(initial.length)).toHaveLength(initial.length)
    expect(animations.slice(initial.length).every(a => a.currentTime === 0 && a.playState === 'running')).toBe(true)
  })

  it('starts every plot track at zero with the same full-cycle duration and no stagger', () => {
    expect(story).not.toBeNull()
    dispose = initSpotlightMotion(root)
    expect(observer).toBeTruthy()
    visible()
    const targets = panguTimeline.tracks.flatMap(track => [...story.querySelectorAll(`[data-story-part="${track.part}"]`)])
    expect(animations.map(animation => animation.element)).toEqual(targets)
    expect(animations.length).toBeGreaterThan(6)
    expect(animations.every(a => a.options.duration === panguTimeline.duration && (a.options.delay ?? 0) === 0 && a.options.iterations === Infinity && a.currentTime === 0)).toBe(true)
  })

  it('keeps the plot and instances when hovering, focusing, leaving and returning', () => {
    dispose = initSpotlightMotion(root); visible()
    expect(animations.length).toBeGreaterThan(6)
    const initial = [...animations]
    animations.forEach(a => { a.currentTime = 5700 })
    pointer(); card.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    expect(animations).toEqual(initial)
    expect(animations.every(a => a.currentTime === 5700)).toBe(true)
    visible(false)
    expect(animations.every(a => a.playState === 'paused')).toBe(true)
    visible()
    expect(animations.every(a => a.playState === 'running' && a.currentTime === 5700)).toBe(true)
  })

  it('honors manual pause before viewport/focus changes and retains the illustrated static scene on reduce', () => {
    dispose = initSpotlightMotion(root); visible()
    expect(animations.length).toBeGreaterThan(6)
    const initial = [...animations], staticScene = story.outerHTML
    animations.forEach(a => { a.currentTime = 8400 })
    toggle.click(); visible(false); visible(); pointer(); card.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    expect(animations).toEqual(initial)
    expect(animations.every(a => a.playState === 'paused' && a.currentTime === 8400)).toBe(true)
    preference.matches = true; preference.dispatchEvent(new Event('change'))
    expect(animations.every(a => a.playState === 'idle')).toBe(true)
    expect(story.outerHTML).toBe(staticScene)
    expect(toggle.hidden).toBe(true)
    preference.matches = false; preference.dispatchEvent(new Event('change'))
    expect(animations).toEqual(initial)
    expect(toggle.getAttribute('aria-pressed')).toBe('true')
    toggle.click()
    expect(animations.length).toBe(initial.length * 2)
    expect(animations.slice(initial.length).every(a => a.currentTime === 0 && a.playState === 'running')).toBe(true)
  })
})
