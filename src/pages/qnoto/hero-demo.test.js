// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { initQnotoHeroDemo, renderQnotoHeroDemoScript } from './hero-demo.js'

const DEMO_HTML = `<aside class="qn-hero-demo" data-qn-demo data-open="false" data-trigger="hover">
  <div class="qn-demo-mac">
    <img class="qn-demo-photo" src="/images/qnoto/hero-macbook.png" alt="">
    <div class="qn-demo-stage" data-qn-overlay>
      <button type="button" data-qn-hotzone aria-expanded="false">notch</button>
      <div data-qn-panel aria-hidden="true">
        <div data-qn-dots></div>
        <button type="button" data-qn-add>+</button>
        <textarea data-qn-editor></textarea>
        <span data-qn-placeholder>开始输入…</span>
        <button type="button" data-qn-md="heading1">H1</button>
        <button type="button" data-qn-md="todo">todo</button>
        <button type="button" data-qn-trigger></button>
      </div>
    </div>
  </div>
  <script type="application/json" data-qn-seed>[{"body":"想到什么，马上写下来。"},{"body":"- [ ] 买咖啡"}]</script>
</aside>`

const TOUR_HTML = DEMO_HTML.replace('data-qn-demo', 'data-qn-demo data-qn-tour')

function setVisibility(state) {
  Object.defineProperty(document, 'visibilityState', {
    value: state,
    configurable: true,
  })
  document.dispatchEvent(new Event('visibilitychange'))
}

afterEach(() => {
  vi.useRealTimers()
  document.body.innerHTML = ''
  setVisibility('visible')
})

describe('initQnotoHeroDemo', () => {
  it('expands when the pointer enters the notch and collapses after leaving the overlay', () => {
    vi.useFakeTimers()
    document.body.innerHTML = DEMO_HTML
    const demo = document.querySelector('[data-qn-demo]')
    const overlay = document.querySelector('[data-qn-overlay]')
    initQnotoHeroDemo(document)
    overlay.dispatchEvent(new Event('mouseenter', { bubbles: true }))
    expect(demo.dataset.open).toBe('true')
    expect(document.querySelector('[data-qn-hotzone]').getAttribute('aria-expanded')).toBe(
      'true'
    )
    overlay.dispatchEvent(new Event('mouseleave', { bubbles: true }))
    expect(demo.dataset.open).toBe('true')
    vi.advanceTimersByTime(180)
    expect(demo.dataset.open).toBe('false')
  })

  it('creates a blank tab from plus, then applies H1 to the empty note', () => {
    document.body.innerHTML = DEMO_HTML
    const demo = document.querySelector('[data-qn-demo]')
    initQnotoHeroDemo(document)
    document.querySelector('[data-qn-overlay]').dispatchEvent(
      new Event('mouseenter', { bubbles: true })
    )
    document.querySelector('[data-qn-add]').click()
    const editor = document.querySelector('[data-qn-editor]')
    expect(editor.value).toBe('')
    expect(document.querySelector('[data-qn-placeholder]').hidden).toBe(false)
    expect(demo.querySelectorAll('[data-qn-dot]')).toHaveLength(3)
    document.querySelector('[data-qn-md="heading1"]').click()
    expect(editor.value).toBe('# ')
  })

  it('click trigger ignores hover and toggles on notch click', () => {
    document.body.innerHTML = DEMO_HTML
    const demo = document.querySelector('[data-qn-demo]')
    initQnotoHeroDemo(document)
    document.querySelector('[data-qn-trigger]').click()
    expect(demo.dataset.trigger).toBe('click')
    document.querySelector('[data-qn-overlay]').dispatchEvent(
      new Event('mouseenter', { bubbles: true })
    )
    expect(demo.dataset.open).toBe('false')
    document.querySelector('[data-qn-hotzone]').click()
    expect(demo.dataset.open).toBe('true')
    document.querySelector('[data-qn-hotzone]').click()
    expect(demo.dataset.open).toBe('false')
  })

  it('parks the tour while the page is hidden and resumes when it comes back', () => {
    vi.useFakeTimers()
    document.body.innerHTML = TOUR_HTML
    const demo = document.querySelector('[data-qn-demo]')
    initQnotoHeroDemo(document)

    setVisibility('hidden')
    expect(demo.dataset.qnIdle).toBe('true')
    vi.advanceTimersByTime(10000)
    expect(demo.dataset.open).toBe('false')

    setVisibility('visible')
    expect(demo.dataset.qnIdle).toBeUndefined()
    vi.advanceTimersByTime(1000)
    expect(demo.dataset.open).toBe('true')
  })

  it('renders a self-contained inline script for static output', () => {
    const script = renderQnotoHeroDemoScript()
    expect(script).toContain('initQnotoHeroDemo')
    expect(script).toContain('prefers-reduced-motion')
  })

  it('inline script parses as JavaScript so hover can boot', () => {
    const script = renderQnotoHeroDemoScript()
    expect(script).not.toMatch(/__vite_ssr/)
    expect(script).toContain('HOVER_EXIT_GRACE_MS')
    expect(() => new Function(script)).not.toThrow()
  })

  it('evaluating the inline script expands on overlay mouseenter', () => {
    document.body.innerHTML = DEMO_HTML
    new Function(renderQnotoHeroDemoScript())()
    document.querySelector('[data-qn-overlay]').dispatchEvent(
      new Event('mouseenter', { bubbles: true })
    )
    expect(document.querySelector('[data-qn-demo]').dataset.open).toBe('true')
  })
})
