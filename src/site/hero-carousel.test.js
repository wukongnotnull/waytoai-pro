// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { initHeroCarousel } from './hero-carousel.js'

const HTML = `<div data-hero-carousel>
  <figure data-hero-slide class="is-active"></figure>
  <figure data-hero-slide></figure>
  <button type="button" data-hero-dot class="is-active" aria-selected="true"></button>
  <button type="button" data-hero-dot aria-selected="false"></button>
</div>`

function activeIndex() {
  return [...document.querySelectorAll('[data-hero-slide]')].findIndex((el) =>
    el.classList.contains('is-active')
  )
}

beforeEach(() => {
  vi.useFakeTimers()
  document.body.innerHTML = HTML
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    media: '',
    addEventListener() {},
    removeEventListener() {},
  }))
  Object.defineProperty(document, 'hidden', { value: false, configurable: true })
})

afterEach(() => {
  document.body.innerHTML = ''
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('initHeroCarousel', () => {
  it('advances on a timer and pauses while the pointer is inside', () => {
    initHeroCarousel()
    vi.advanceTimersByTime(4000)
    expect(activeIndex()).toBe(1)

    document.querySelector('[data-hero-carousel]').dispatchEvent(new Event('mouseenter'))
    vi.advanceTimersByTime(8000)
    expect(activeIndex()).toBe(1)

    document.querySelector('[data-hero-carousel]').dispatchEvent(new Event('mouseleave'))
    vi.advanceTimersByTime(4000)
    expect(activeIndex()).toBe(0)
  })

  it('does not resume while focus moves between its own dots', () => {
    initHeroCarousel()
    const [first, second] = document.querySelectorAll('[data-hero-dot]')
    first.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    first.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: second }))
    vi.advanceTimersByTime(8000)
    expect(activeIndex()).toBe(0)
  })

  it('stops while the document is hidden', () => {
    initHeroCarousel()
    Object.defineProperty(document, 'hidden', { value: true, configurable: true })
    document.dispatchEvent(new Event('visibilitychange'))
    vi.advanceTimersByTime(8000)
    expect(activeIndex()).toBe(0)
  })

  it('does not autoplay when reduced motion is requested', () => {
    vi.stubGlobal('matchMedia', () => ({
      matches: true,
      media: '(prefers-reduced-motion: reduce)',
      addEventListener() {},
      removeEventListener() {},
    }))
    initHeroCarousel()
    vi.advanceTimersByTime(8000)
    expect(activeIndex()).toBe(0)
  })
})
