// @vitest-environment jsdom
import Collapse from 'bootstrap/js/dist/collapse'
import Dropdown from 'bootstrap/js/dist/dropdown'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { initSite } from './script.js'
import { ICONS } from './components/icon.js'

/**
 * jsdom has no IntersectionObserver, and script.js constructs one unconditionally,
 * so every initSite() call needs this stub.
 */
class FakeIntersectionObserver {
  constructor(callback, options) {
    this.callback = callback
    this.options = options
    this.observed = []
    this.unobserved = []
    observers.push(this)
  }

  observe(el) {
    this.observed.push(el)
  }

  unobserve(el) {
    this.unobserved.push(el)
  }

  disconnect() {}

  emit(entries) {
    this.callback(entries, this)
  }
}

let observers = []
let scrollTo
let warn

const NAV_HTML = `<nav class="navbar navbar-expand-lg">
  <div class="collapse navbar-collapse" id="navbarNav">
    <ul class="navbar-nav">
      <li class="nav-item dropdown">
        <a class="nav-link dropdown-toggle" id="toggle-link" href="#products" role="button" data-bs-toggle="dropdown" aria-expanded="false">产品</a>
        <ul class="dropdown-menu nav-products-menu">
          <li><a class="dropdown-item" href="/qnoto/">Qnoto</a></li>
        </ul>
      </li>
      <li class="nav-item"><a class="nav-link dropdown-toggle" id="plain-toggle-link" href="#products">无 data-bs-toggle</a></li>
      <li class="nav-item"><a class="nav-link" id="hash-link" href="#products">产品矩阵</a></li>
      <li class="nav-item"><a class="nav-link" id="bare-hash-link" href="#">占位</a></li>
      <li class="nav-item"><a class="nav-link" id="missing-link" href="#nowhere">缺失锚点</a></li>
      <li class="nav-item"><a class="nav-link" id="no-href-link">无 href</a></li>
    </ul>
  </div>
</nav>
<section id="products"></section>`

function click(el) {
  const event = new MouseEvent('click', { bubbles: true, cancelable: true })
  el.dispatchEvent(event)
  return event
}

function setOffsetTop(el, value) {
  Object.defineProperty(el, 'offsetTop', { value, configurable: true })
}

function scrollWindowTo(y) {
  Object.defineProperty(window, 'pageYOffset', { value: y, configurable: true })
  window.dispatchEvent(new Event('scroll'))
}

function backToTopButton() {
  return document.querySelector('.back-to-top')
}

function delaysOf(selector) {
  return [...document.querySelectorAll(selector)].map((el) => el.style.transitionDelay)
}

beforeEach(() => {
  observers = []
  vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
  scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  // Most fixtures don't care about the back-to-top button and call initSite()
  // with no label, which now warns; keep that out of the reporter output.
  warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
})

afterEach(() => {
  document.body.innerHTML = ''
  delete window.pageYOffset
  window.location.hash = ''
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('initSite navbar', () => {
  it('scrolls a nav link hash into view below the navbar instead of navigating', () => {
    document.body.innerHTML = NAV_HTML
    setOffsetTop(document.querySelector('#products'), 500)
    const pushState = vi.spyOn(history, 'pushState')
    initSite()

    const event = click(document.querySelector('#hash-link'))

    expect(event.defaultPrevented).toBe(true)
    expect(scrollTo).toHaveBeenCalledTimes(1)
    expect(scrollTo).toHaveBeenCalledWith({ top: 430, behavior: 'smooth' })
    expect(pushState).toHaveBeenCalledWith(null, '', '#products')
  })

  it('scrolls a hash already in the URL so a shared products link lands below the navbar', () => {
    document.body.innerHTML = NAV_HTML
    setOffsetTop(document.querySelector('#products'), 500)
    window.location.hash = '#products'
    initSite()

    expect(scrollTo).toHaveBeenCalledTimes(1)
    expect(scrollTo).toHaveBeenCalledWith({ top: 430, behavior: 'auto' })
  })

  it('does not push another history entry when the hash is already in the URL', () => {
    document.body.innerHTML = NAV_HTML
    setOffsetTop(document.querySelector('#products'), 500)
    window.location.hash = '#products'
    const pushState = vi.spyOn(history, 'pushState')
    initSite()
    pushState.mockClear()

    click(document.querySelector('#hash-link'))

    expect(pushState).not.toHaveBeenCalled()
    expect(scrollTo).toHaveBeenCalledWith({ top: 430, behavior: 'smooth' })
  })

  it('lets the product dropdown open instead of scrolling to its hash', () => {
    document.body.innerHTML = NAV_HTML
    setOffsetTop(document.querySelector('#products'), 500)
    initSite()

    click(document.querySelector('#toggle-link'))

    expect(document.querySelector('.dropdown-menu').classList.contains('show')).toBe(true)
    expect(document.querySelector('#toggle-link').getAttribute('aria-expanded')).toBe('true')
    expect(scrollTo).not.toHaveBeenCalled()
  })

  it('prevents default on dropdown toggles so hash hrefs do not reload the page', () => {
    // No data-bs-toggle, so bootstrap ignores this link and only script.js can
    // preventDefault — isolating the guard from bootstrap's own handling.
    document.body.innerHTML = NAV_HTML
    setOffsetTop(document.querySelector('#products'), 500)
    initSite()

    const event = click(document.querySelector('#plain-toggle-link'))

    expect(event.defaultPrevented).toBe(true)
    expect(scrollTo).not.toHaveBeenCalled()
  })

  it('does not stack duplicate navbar listeners when initSite runs again', () => {
    document.body.innerHTML = NAV_HTML
    setOffsetTop(document.querySelector('#products'), 500)
    initSite()
    initSite()

    click(document.querySelector('#hash-link'))

    expect(scrollTo).toHaveBeenCalledTimes(1)
  })

  it('passes through a bare "#" href, a missing href and an unmatched hash', () => {
    document.body.innerHTML = NAV_HTML
    initSite()

    const bareHash = click(document.querySelector('#bare-hash-link'))
    const noHref = click(document.querySelector('#no-href-link'))
    const missing = click(document.querySelector('#missing-link'))

    expect(bareHash.defaultPrevented).toBe(false)
    expect(noHref.defaultPrevented).toBe(false)
    expect(missing.defaultPrevented).toBe(false)
    expect(scrollTo).not.toHaveBeenCalled()
  })

  it('collapses an open mobile menu after scrolling to the section', () => {
    document.body.innerHTML = NAV_HTML
    const menu = document.querySelector('.navbar-collapse')
    menu.classList.add('show')
    new Collapse(menu, { toggle: false })
    initSite()

    click(document.querySelector('#hash-link'))

    expect(scrollTo).toHaveBeenCalledTimes(1)
    expect(menu.classList.contains('show')).toBe(false)
  })

  it('still scrolls when an open menu has no bootstrap instance attached', () => {
    document.body.innerHTML = NAV_HTML
    const menu = document.querySelector('.navbar-collapse')
    menu.classList.add('show')
    initSite()

    click(document.querySelector('#hash-link'))

    expect(Collapse.getInstance(menu)).toBe(null)
    expect(scrollTo).toHaveBeenCalledTimes(1)
    expect(menu.classList.contains('show')).toBe(true)
  })
})

describe('initSite scroll reveal', () => {
  const REVEAL_HTML = `<div class="about-content">about</div>
    <div class="tech-grid">tech</div>
    <div class="membership-steps">
      <article class="step-card">01</article>
      <article class="step-card">02</article>
      <article class="step-card">03</article>
    </div>`

  it('flags every animated element and observes it just below the viewport', () => {
    document.body.innerHTML = REVEAL_HTML
    initSite()

    const animated = [...document.querySelectorAll('.animate-on-scroll')]
    expect(animated.map((el) => el.className.replace(' animate-on-scroll', ''))).toEqual([
      'about-content',
      'tech-grid',
      'step-card',
      'step-card',
      'step-card',
    ])
    expect(observers).toHaveLength(1)
    expect(observers[0].options).toEqual({
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    })
    expect(observers[0].observed).toEqual(animated)
  })

  it('reveals an intersecting element once and then stops observing it', () => {
    document.body.innerHTML = REVEAL_HTML
    initSite()
    const [first, second] = document.querySelectorAll('.step-card')

    observers[0].emit([
      { isIntersecting: true, target: first },
      { isIntersecting: false, target: second },
    ])

    expect(first.classList.contains('is-visible')).toBe(true)
    expect(second.classList.contains('is-visible')).toBe(false)
    expect(observers[0].unobserved).toEqual([first])
  })

  it('staggers cards that are direct children of their container', () => {
    document.body.innerHTML = REVEAL_HTML
    initSite()

    expect(delaysOf('.step-card')).toEqual(['0ms', '80ms', '160ms'])
    expect(document.querySelector('.about-content').style.transitionDelay).toBe('')
    expect(document.querySelector('.tech-grid').style.transitionDelay).toBe('')
  })

  it('restarts the stagger inside each container', () => {
    document.body.innerHTML = `<div class="membership-steps">
        <article class="step-card">01</article>
        <article class="step-card">02</article>
      </div>
      <div class="membership-steps">
        <article class="step-card">03</article>
        <article class="step-card">04</article>
      </div>`
    initSite()

    expect(delaysOf('.step-card')).toEqual(['0ms', '80ms', '0ms', '80ms'])
  })

  it('cascades cards that each sit in their own layout column', () => {
    // Mirrors build-home.js, which wraps each card in its own Bootstrap column.
    // A per-parentElement lookup sees only the card itself and flattens this to
    // 0ms across the board, so this is the regression guard for that revert.
    document.body.innerHTML = `<div class="row g-3">
        <div class="col-lg-4 col-md-6"><div class="service-card">A</div></div>
        <div class="col-lg-4 col-md-6"><div class="service-card">B</div></div>
        <div class="col-lg-4 col-md-6"><div class="service-card">C</div></div>
      </div>`
    initSite()

    expect(delaysOf('.service-card')).toEqual(['0ms', '80ms', '160ms'])
  })

  it('keeps each row of the same kind cascading independently', () => {
    // Two rows of the same card kind inside one section: climbing past the row
    // to the section would run them together as 0/80/160/240.
    document.body.innerHTML = `<section>
        <div class="row g-3">
          <div class="col-lg-4"><div class="product-card">A</div></div>
          <div class="col-lg-4"><div class="product-card">B</div></div>
        </div>
        <div class="row g-3">
          <div class="col-lg-4"><div class="product-card">C</div></div>
          <div class="col-lg-4"><div class="product-card">D</div></div>
        </div>
      </section>`
    initSite()

    expect(delaysOf('.product-card')).toEqual(['0ms', '80ms', '0ms', '80ms'])
  })

  it('groups only cards of the same kind inside a shared row', () => {
    document.body.innerHTML = `<div class="row g-3">
        <div class="col-lg-4"><div class="service-card">A</div></div>
        <div class="col-lg-4"><div class="product-card">B</div></div>
        <div class="col-lg-4"><div class="service-card">C</div></div>
        <div class="col-lg-4"><div class="product-card">D</div></div>
      </div>`
    initSite()

    expect(delaysOf('.service-card')).toEqual(['0ms', '80ms'])
    expect(delaysOf('.product-card')).toEqual(['0ms', '80ms'])
  })

  it('reveals an element already in the viewport before the observer can hide it', () => {
    document.body.innerHTML = `<div class="about-content">about</div>
      <div class="service-card">later</div>`
    window.innerHeight = 800
    const about = document.querySelector('.about-content')
    const card = document.querySelector('.service-card')
    about.getBoundingClientRect = () => ({
      top: 80,
      bottom: 280,
      left: 0,
      right: 200,
      width: 200,
      height: 200,
    })
    card.getBoundingClientRect = () => ({
      top: 900,
      bottom: 1100,
      left: 0,
      right: 200,
      width: 200,
      height: 200,
    })

    initSite()

    expect(about.classList.contains('is-visible')).toBe(true)
    expect(card.classList.contains('is-visible')).toBe(false)
    expect(observers[0].observed).toEqual([card])
  })

  it('leaves a card with no peers of its kind undelayed', () => {
    // Nothing to cascade against, so the lookup must give up rather than climb
    // to the body and line the card up behind unrelated sections.
    document.body.innerHTML = `<section>
        <div class="row g-3">
          <div class="col-lg-4"><div class="product-card">only one</div></div>
        </div>
      </section>
      <section>
        <div class="membership-steps">
          <article class="step-card">01</article>
          <article class="step-card">02</article>
        </div>
      </section>`
    initSite()

    expect(delaysOf('.product-card')).toEqual([''])
    expect(
      document.querySelector('.product-card').classList.contains('animate-on-scroll')
    ).toBe(true)
    expect(delaysOf('.step-card')).toEqual(['0ms', '80ms'])
  })
})

describe('initSite back-to-top button', () => {
  it('injects exactly one hidden button carrying the supplied label', () => {
    initSite({ backToTopLabel: 'Back to top' })

    const buttons = document.querySelectorAll('.back-to-top')
    expect(buttons).toHaveLength(1)
    expect(buttons[0].parentElement).toBe(document.body)
    expect(buttons[0].getAttribute('aria-label')).toBe('Back to top')
    const icon = buttons[0].querySelector('svg.icon')
    expect(icon).not.toBe(null)
    // The button already carries the label, so the arrow itself is decorative.
    expect(icon.querySelector('path').getAttribute('d')).toBe(ICONS['arrow-up'].path)
    expect(icon.getAttribute('aria-hidden')).toBe('true')
    expect(buttons[0].style.opacity).toBe('0')
    expect(buttons[0].style.visibility).toBe('hidden')
    expect(warn).not.toHaveBeenCalled()
  })

  it('skips the button and warns when no label is supplied', () => {
    initSite()

    expect(backToTopButton()).toBe(null)
    expect(warn).toHaveBeenCalledTimes(1)
    expect(warn.mock.calls[0][0]).toContain('backToTopLabel')
  })

  it('treats a blank label as missing rather than shipping an unlabelled button', () => {
    initSite({ backToTopLabel: '   ' })

    expect(backToTopButton()).toBe(null)
    expect(warn).toHaveBeenCalledTimes(1)
  })

  it('never renders a label in the wrong language for a non-zh locale', () => {
    initSite({ backToTopLabel: 'Back to top' })

    expect(backToTopButton().getAttribute('aria-label')).toBe('Back to top')
    expect(document.body.innerHTML).not.toContain('返回顶部')
  })

  it('appears past 300px of scroll and hides again at the boundary', () => {
    initSite({ backToTopLabel: 'Back to top' })
    const btn = backToTopButton()

    scrollWindowTo(301)
    expect(btn.style.opacity).toBe('1')
    expect(btn.style.visibility).toBe('visible')

    scrollWindowTo(300)
    expect(btn.style.opacity).toBe('0')
    expect(btn.style.visibility).toBe('hidden')
  })

  it('smooth-scrolls to the document top when clicked', () => {
    initSite({ backToTopLabel: 'Back to top' })

    backToTopButton().click()

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })
  })

  it('jumps to the top when the user prefers reduced motion', () => {
    vi.stubGlobal('matchMedia', () => ({
      matches: true,
      media: '(prefers-reduced-motion: reduce)',
      addEventListener() {},
      removeEventListener() {},
    }))
    initSite({ backToTopLabel: 'Back to top' })

    backToTopButton().click()

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'auto' })
  })

  it('only recolors on hover, never moving or shadowing the button', () => {
    initSite({ backToTopLabel: 'Back to top' })
    const btn = backToTopButton()

    btn.dispatchEvent(new Event('mouseenter'))
    expect(btn.style.background).toBe('var(--button-primary-bg-hover)')
    expect(btn.style.borderColor).toBe('var(--button-primary-border-hover)')

    btn.dispatchEvent(new Event('mouseleave'))
    expect(btn.style.background).toBe('var(--button-primary-bg)')
    expect(btn.style.borderColor).toBe('var(--button-primary-border)')

    expect(btn.style.transform).toBe('')
    expect(btn.style.boxShadow).toBe('')
  })
})

describe('initSite scroll progress', () => {
  function setDocumentHeight(scrollHeight, innerHeight) {
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      value: scrollHeight,
      configurable: true,
    })
    window.innerHeight = innerHeight
  }

  it('widens the bar to the share of scrollable height already scrolled', () => {
    document.body.innerHTML = '<div class="scroll-progress" id="scrollProgress"></div>'
    setDocumentHeight(3000, 1000)
    initSite()
    const bar = document.querySelector('#scrollProgress')
    expect(bar.style.width).toBe('')

    scrollWindowTo(500)
    expect(bar.style.width).toBe('25%')

    scrollWindowTo(2000)
    expect(bar.style.width).toBe('100%')
  })

  it('clamps to 100% when scrolled beyond the scrollable height', () => {
    document.body.innerHTML = '<div class="scroll-progress" id="scrollProgress"></div>'
    setDocumentHeight(1200, 1000)
    initSite()

    scrollWindowTo(300)
    expect(document.querySelector('#scrollProgress').style.width).toBe('100%')
  })

  it('clamps to 0% when overscrolled above the top', () => {
    document.body.innerHTML = '<div class="scroll-progress" id="scrollProgress"></div>'
    setDocumentHeight(3000, 1000)
    initSite()

    scrollWindowTo(-120)
    expect(document.querySelector('#scrollProgress').style.width).toBe('0%')
  })

  it('resets to 0% instead of going stale on a page shorter than the viewport', () => {
    // scrollHeight <= innerHeight used to make this NaN%, which CSS rejects,
    // leaving the bar frozen at whatever width it last had.
    document.body.innerHTML = '<div class="scroll-progress" id="scrollProgress"></div>'
    setDocumentHeight(3000, 1000)
    initSite()
    const bar = document.querySelector('#scrollProgress')

    scrollWindowTo(1000)
    expect(bar.style.width).toBe('50%')

    setDocumentHeight(800, 1000)
    scrollWindowTo(0)
    expect(bar.style.width).toBe('0%')
  })
})


describe('initSite repeated initialization and HMR', () => {
  function fixture() {
    document.body.innerHTML = '<div id="scrollProgress"></div>'
    Object.defineProperty(document.documentElement, 'scrollHeight', { value: 3000, configurable: true })
    window.innerHeight = 1000
  }

  it('reuses one back-to-top button, updates its label and keeps scrolling functional', () => {
    fixture()
    initSite({ backToTopLabel: 'Back to top' })
    const button = backToTopButton()
    scrollWindowTo(500)
    expect(button.style.visibility).toBe('visible')

    initSite({ backToTopLabel: '返回顶部' })
    expect(document.querySelectorAll('.back-to-top')).toHaveLength(1)
    expect(backToTopButton()).toBe(button)
    expect(button.getAttribute('aria-label')).toBe('返回顶部')
    scrollWindowTo(0)
    expect(button.style.visibility).toBe('hidden')
    button.click()
    expect(scrollTo).toHaveBeenCalledTimes(1)
  })

  it('stops updating the old progress bar after replacing the page controls', () => {
    fixture()
    initSite()
    const oldBar = document.querySelector('#scrollProgress')
    scrollWindowTo(500)
    fixture()
    initSite()
    scrollWindowTo(1000)
    expect(oldBar.style.width).toBe('25%')
    expect(document.querySelector('#scrollProgress').style.width).toBe('50%')
  })

  it('removes the old scroll binding when the next page has no controls', () => {
    fixture()
    initSite()
    const oldBar = document.querySelector('#scrollProgress')
    scrollWindowTo(500)
    document.body.innerHTML = ''
    initSite()
    scrollWindowTo(1000)
    expect(oldBar.style.width).toBe('25%')
  })

  it('replaces the scroll binding even after the script module is evaluated again', async () => {
    fixture()
    initSite()
    const oldBar = document.querySelector('#scrollProgress')
    scrollWindowTo(500)
    fixture()
    vi.resetModules()
    const reloaded = await import('./script.js')
    reloaded.initSite()
    scrollWindowTo(1000)
    expect(oldBar.style.width).toBe('25%')
    expect(document.querySelector('#scrollProgress').style.width).toBe('50%')
  })
})
