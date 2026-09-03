// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  TOUR_ADD_MS,
  TOUR_AIM_MS,
  TOUR_LEAVE_MS,
  TOUR_NOTCH_MS,
  TOUR_START_MS,
  TOUR_TAB_MS,
  TOUR_TYPE_HOLD_MS,
  TOUR_TYPE_MS,
  TOUR_TYPE_TEXT,
  initQnotoHeroDemo,
  qnotoDemoSourcePath,
  renderQnotoHeroDemoScript,
} from './hero-demo.js'

const DEMO_HTML = `<aside class="qn-hero-demo" data-qn-demo data-open="false" data-trigger="hover">
  <div class="qn-demo-mac">
    <img class="qn-demo-photo" src="/images/qnoto/hero-macbook.webp" alt="">
    <div class="qn-demo-stage" data-qn-overlay>
      <button type="button" data-qn-hotzone aria-expanded="false">notch</button>
      <div data-qn-panel aria-hidden="true">
        <div data-qn-dots></div>
        <button type="button" data-qn-add>+</button>
        <div data-qn-preview></div>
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
    vi.advanceTimersByTime(TOUR_START_MS)
    expect(demo.dataset.qnAim).toBe('notch')
    expect(demo.dataset.open).toBe('false')
    vi.advanceTimersByTime(TOUR_AIM_MS)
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

  it('tour rests, opens the notch, previews rendered tabs, types a new note, then leaves', () => {
    vi.useFakeTimers()
    document.body.innerHTML = TOUR_HTML.replace(
      '[{"body":"想到什么，马上写下来。"},{"body":"- [ ] 买咖啡"}]',
      '[{"body":"# 悬停即开\\n⌥⌘N 随时呼出。"},{"body":"## 待办随手勾\\n- [ ] 闪过的任务\\n- [x] 点一下就打勾"},{"body":"**停笔即存**\\n隐藏、退出，内容都在。"}]'
    )
    const demo = document.querySelector('[data-qn-demo]')
    const preview = document.querySelector('[data-qn-preview]')
    const editor = document.querySelector('[data-qn-editor]')
    initQnotoHeroDemo(document)

    expect(demo.dataset.qnAim).toBe('rest')
    expect(demo.dataset.open).toBe('false')

    vi.advanceTimersByTime(TOUR_START_MS)
    expect(demo.dataset.qnAim).toBe('notch')
    expect(demo.dataset.open).toBe('false')

    vi.advanceTimersByTime(TOUR_AIM_MS)
    expect(demo.dataset.qnAim).toBe('read')
    expect(demo.dataset.open).toBe('true')
    expect(preview.hidden).toBe(false)
    expect(preview.innerHTML).toContain('qn-md-h1')
    expect(preview.textContent).toContain('悬停即开')
    expect(preview.innerHTML).not.toContain('# 悬停即开')
    expect(preview.textContent).not.toContain('待办随手勾')

    vi.advanceTimersByTime(TOUR_NOTCH_MS)
    expect(demo.dataset.qnAim).toBe('dot-1')
    expect(demo.dataset.qnAim).not.toBe('dot-0')
    expect(preview.textContent).toContain('悬停即开')
    expect(preview.textContent).not.toContain('闪过的任务')

    vi.advanceTimersByTime(TOUR_AIM_MS)
    expect(preview.innerHTML).toContain('qn-md-todo')
    expect(preview.textContent).toContain('闪过的任务')
    expect(preview.innerHTML).not.toContain('- [ ]')
    expect(preview.textContent).not.toContain('悬停即开')
    expect(demo.dataset.qnAim).toBe('read')

    vi.advanceTimersByTime(TOUR_TAB_MS)
    expect(demo.dataset.qnAim).toBe('dot-2')
    expect(preview.textContent).toContain('闪过的任务')
    expect(preview.innerHTML).not.toContain('停笔即存')

    vi.advanceTimersByTime(TOUR_AIM_MS)
    expect(preview.innerHTML).toContain('<strong>停笔即存</strong>')
    expect(preview.textContent).not.toContain('闪过的任务')
    expect(demo.dataset.qnAim).toBe('read')

    vi.advanceTimersByTime(TOUR_TAB_MS)
    expect(demo.dataset.qnAim).toBe('add')
    expect(demo.querySelectorAll('[data-qn-dot]')).toHaveLength(3)

    vi.advanceTimersByTime(TOUR_AIM_MS)
    expect(demo.querySelectorAll('[data-qn-dot]')).toHaveLength(4)
    expect(editor.hidden).toBe(false)
    expect(editor.value).toBe('')

    vi.advanceTimersByTime(TOUR_ADD_MS)
    expect(demo.dataset.qnAim).toBe('type')
    const firstLine = TOUR_TYPE_TEXT.split('\n')[0]
    vi.advanceTimersByTime(TOUR_TYPE_MS * firstLine.length)
    expect(preview.hidden).toBe(false)
    expect(preview.innerHTML).toContain(firstLine)
    expect(preview.innerHTML).not.toContain('qn-md-h1')

    vi.advanceTimersByTime(TOUR_TYPE_MS)
    expect(preview.innerHTML).toContain('qn-md-h1')
    expect(preview.innerHTML).not.toContain(firstLine)

    vi.advanceTimersByTime(TOUR_TYPE_MS * (TOUR_TYPE_TEXT.length - firstLine.length - 1))
    expect(editor.value).toBe(TOUR_TYPE_TEXT)
    expect(editor.value).not.toMatch(/qnote/i)

    vi.advanceTimersByTime(TOUR_TYPE_MS)
    expect(demo.dataset.qnAim).toBe('read')
    expect(demo.dataset.open).toBe('true')
    expect(preview.hidden).toBe(false)
    expect(preview.innerHTML).toContain('qn-md-h1')
    expect(preview.innerHTML).toContain('qn-md-h2')
    expect(preview.innerHTML).not.toContain('qn-md-quote')
    expect(preview.innerHTML).toContain('<strong>')
    expect(preview.innerHTML).toContain('<em>')
    expect(preview.innerHTML).toContain('<code>')
    expect(preview.textContent).toContain('笔记在本机')
    expect(preview.innerHTML).not.toContain('# 笔记在本机')
    expect(preview.innerHTML).not.toContain('- [ ]')
    expect(preview.textContent).not.toContain('不在别人的服务器上')
    expect(preview.textContent).not.toContain('&gt;')
    expect(preview.textContent).not.toContain('悬停即开')
    expect(preview.textContent).not.toContain('闪过的任务')
    expect(preview.textContent).not.toContain('停笔即存')
    expect(editor.hidden).toBe(true)

    vi.advanceTimersByTime(TOUR_TYPE_HOLD_MS)
    expect(demo.dataset.qnAim).toBe('leave')
    expect(demo.dataset.open).toBe('true')
    expect(preview.hidden).toBe(false)
    expect(demo.querySelectorAll('[data-qn-dot]')).toHaveLength(4)

    vi.advanceTimersByTime(TOUR_AIM_MS)
    expect(demo.dataset.qnAim).toBe('leave')
    expect(demo.dataset.open).toBe('false')
    expect(demo.querySelectorAll('[data-qn-dot]')).toHaveLength(3)
  })

  it('throws a repo-root hint when the demo source file is missing', () => {
    expect(() => qnotoDemoSourcePath('not-a-real-file.js')).toThrow(/repo root/)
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
