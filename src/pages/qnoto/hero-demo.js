import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { applyMarkdown, continueList, toggleTodo } from './markdown-format.js'
import {
  activeNote,
  applyToActive,
  createNote,
  createNotebook,
  selectNote,
  tabs,
  updateActiveBody,
} from './notebook.js'
import {
  clickedPanel,
  createOverlayPolicy,
  mouseEnteredHotzone,
  mouseExitedPanelAndHotzone,
  requestExpand,
  toggleTrigger,
} from './overlay-policy.js'

export const HOVER_EXIT_GRACE_MS = 180

function toolIcon(d) {
  return `<svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path fill="currentColor" d="${d}"></path></svg>`
}

const TOOLS = [
  ['heading1', 'H1'],
  ['heading2', 'H2'],
  ['heading3', 'H3'],
  ['bold', 'B'],
  [
    'unorderedList',
    toolIcon(
      'M2.5 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm3-1.25h9v1.5h-9zm-3 5.25a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm3-1.25h9v1.5h-9zm-3 5.25a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm3-1.25h9v1.5h-9z'
    ),
  ],
  [
    'todo',
    toolIcon(
      'M2.5 2.5h4v4h-4zm1.2 1.2v1.6h1.6v-1.6zM8.5 3h6v1.3h-6zM8.5 6.2h6v1.3h-6zM2.5 9.5h4v4h-4zm1.2 1.2v1.6h1.6v-1.6zM8.5 10.7h6v1.3h-6z'
    ),
  ],
  ['italic', 'I'],
  [
    'link',
    toolIcon(
      'M6.2 8a2.3 2.3 0 0 1 2.3-2.3h2.2v1.4H8.5a.9.9 0 1 0 0 1.8h2.2V10H8.5A2.3 2.3 0 0 1 6.2 8zm1.4-1.1h2.1a2.3 2.3 0 0 1 0 4.6H7.6v-1.4h2.1a.9.9 0 1 0 0-1.8H7.6z'
    ),
  ],
  ['orderedList', '1.'],
  [
    'quote',
    toolIcon(
      'M3 3.2h3.6v2.2H4.8v3.4H3zm6.2 0H13v2.2h-1.8v3.4H9.2z'
    ),
  ],
  ['strikethrough', 'S'],
]

export function initQnotoHeroDemo(root = document) {
  const demo = root.querySelector('[data-qn-demo]')
  if (!demo) return () => {}

  const overlay = demo.querySelector('[data-qn-overlay]')
  const hotzone = demo.querySelector('[data-qn-hotzone]')
  const panel = demo.querySelector('[data-qn-panel]')
  const editor = demo.querySelector('[data-qn-editor]')
  const placeholder = demo.querySelector('[data-qn-placeholder]')
  const dotsHost = demo.querySelector('[data-qn-dots]')
  const seedNode = demo.querySelector('[data-qn-seed]')
  const media = root.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)')
  const reduce = Boolean(media?.matches)
  const policy = createOverlayPolicy({ trigger: demo.dataset.trigger || 'hover' })
  const book = createNotebook((() => {
    try {
      const parsed = JSON.parse(seedNode?.textContent || '[]')
      if (Array.isArray(parsed) && parsed.length) return parsed
    } catch {
      /* seed stays empty */
    }
    return [{ body: '' }]
  })())
  const TOUR_START_MS = 900
  const view = root.defaultView
  let exitTimer = 0
  let tourTimer = 0
  let tourStep = 0
  let userTookOver = false
  let pageHidden = false
  let offScreen = false

  function stopTour() {
    userTookOver = true
    clearTimeout(tourTimer)
    demo.removeAttribute('data-qn-tour')
  }

  function touring() {
    return demo.hasAttribute('data-qn-tour') && !userTookOver && !reduce
  }

  // 巡演只在可见时烧 CPU：标签页切走或滚出视口就停表。
  function syncIdle() {
    const idle = pageHidden || offScreen
    if (idle) {
      demo.dataset.qnIdle = 'true'
      clearTimeout(tourTimer)
      return
    }
    delete demo.dataset.qnIdle
    if (touring()) {
      clearTimeout(tourTimer)
      tourTimer = setTimeout(runTour, TOUR_START_MS)
    }
  }

  function onVisibility() {
    pageHidden = root.visibilityState === 'hidden'
    syncIdle()
  }

  function onIntersect(entries) {
    offScreen = !entries.some((entry) => entry.isIntersecting)
    syncIdle()
  }

  function runTour() {
    if (!touring() || pageHidden || offScreen) return
    tourStep = (tourStep + 1) % 4
    if (tourStep === 1) {
      mouseEnteredHotzone(policy)
      if (book.notes[0]) selectNote(book, book.notes[0].id)
    } else if (tourStep === 2) {
      if (book.notes[1]) selectNote(book, book.notes[1].id)
    } else if (tourStep === 3) {
      mouseExitedPanelAndHotzone(policy)
    }
    syncNotebook()
    tourTimer = setTimeout(runTour, tourStep === 0 ? 1100 : 1600)
  }

  function editorSelection() {
    if (!editor) {
      const note = activeNote(book)
      return { location: note?.caret ?? 0, length: 0 }
    }
    const start = editor.selectionStart
    const end = editor.selectionEnd
    return { location: start, length: Math.max(0, end - start) }
  }

  function syncOpen() {
    const open = policy.state === 'expanded'
    demo.dataset.open = open ? 'true' : 'false'
    demo.dataset.trigger = policy.trigger
    hotzone?.setAttribute('aria-expanded', open ? 'true' : 'false')
    panel?.setAttribute('aria-hidden', open ? 'false' : 'true')
  }

  function syncNotebook() {
    const note = activeNote(book)
    if (editor && note) {
      editor.value = note.body
      const caret = Math.min(Math.max(note.caret, 0), note.body.length)
      editor.selectionStart = caret
      editor.selectionEnd = caret
    }
    if (placeholder) placeholder.hidden = Boolean(note && note.body)
    renderDots()
    syncOpen()
  }

  function renderDots() {
    if (!dotsHost) return
    dotsHost.replaceChildren()
    for (const tab of tabs(book)) {
      const btn = root.createElement
        ? root.createElement('button')
        : document.createElement('button')
      btn.type = 'button'
      btn.setAttribute('role', 'tab')
      btn.setAttribute('data-qn-dot', '')
      btn.setAttribute('data-note-id', tab.id)
      btn.setAttribute('aria-label', tab.title)
      btn.setAttribute('aria-selected', tab.isActive ? 'true' : 'false')
      if (tab.isActive) btn.classList.add('is-active')
      dotsHost.append(btn)
    }
  }

  function onOverlayEnter() {
    stopTour()
    clearTimeout(exitTimer)
    mouseEnteredHotzone(policy)
    syncOpen()
  }

  function onOverlayLeave() {
    clearTimeout(exitTimer)
    exitTimer = setTimeout(() => {
      mouseExitedPanelAndHotzone(policy)
      syncOpen()
    }, reduce ? 0 : HOVER_EXIT_GRACE_MS)
  }

  function onClick(event) {
    stopTour()
    const add = event.target.closest('[data-qn-add]')
    if (add && demo.contains(add)) {
      createNote(book)
      syncNotebook()
      editor?.focus()
      return
    }
    const md = event.target.closest('[data-qn-md]')
    if (md && demo.contains(md)) {
      const style = md.getAttribute('data-qn-md')
      applyToActive(book, (body) => applyMarkdown(style, body, editorSelection()))
      syncNotebook()
      editor?.focus()
      return
    }
    const trigger = event.target.closest('[data-qn-trigger]')
    if (trigger && demo.contains(trigger)) {
      toggleTrigger(policy)
      syncOpen()
      return
    }
    const dot = event.target.closest('[data-qn-dot]')
    if (dot && demo.contains(dot)) {
      selectNote(book, dot.getAttribute('data-note-id'))
      syncNotebook()
      editor?.focus()
      return
    }
    if (hotzone && (event.target === hotzone || hotzone.contains(event.target))) {
      clickedPanel(policy, true)
      syncOpen()
    }
  }

  function onEditorInput() {
    updateActiveBody(book, editor.value, editor.selectionStart)
    if (placeholder) placeholder.hidden = Boolean(editor.value)
    renderDots()
  }

  function onEditorKeydown(event) {
    if (event.key !== 'Enter' || event.isComposing) return
    const edit = continueList(editor.value, editor.selectionStart)
    if (!edit) return
    event.preventDefault()
    updateActiveBody(book, edit.body, edit.selection.location)
    syncNotebook()
  }

  function onEditorClick() {
    const loc = editor.selectionStart
    const lineStart = editor.value.lastIndexOf('\n', Math.max(0, loc - 1)) + 1
    const lineEnd = editor.value.indexOf('\n', loc)
    const line = editor.value.slice(lineStart, lineEnd === -1 ? editor.value.length : lineEnd)
    const box = line.indexOf('- [')
    if (box < 0) return
    const mark = lineStart + box + 3
    if (loc !== mark) return
    const edit = toggleTodo(editor.value, loc)
    if (!edit) return
    updateActiveBody(book, edit.body, loc)
    syncNotebook()
  }

  overlay?.addEventListener('mouseenter', onOverlayEnter)
  overlay?.addEventListener('mouseleave', onOverlayLeave)
  demo.addEventListener('click', onClick)
  editor?.addEventListener('input', onEditorInput)
  editor?.addEventListener('keydown', onEditorKeydown)
  editor?.addEventListener('click', onEditorClick)

  root.addEventListener('visibilitychange', onVisibility)
  const watcher = view?.IntersectionObserver
    ? new view.IntersectionObserver(onIntersect, { threshold: 0 })
    : null
  watcher?.observe(demo)

  if (reduce) requestExpand(policy)
  syncNotebook()
  if (touring()) {
    tourTimer = setTimeout(runTour, TOUR_START_MS)
  }

  return () => {
    stopTour()
    clearTimeout(exitTimer)
    root.removeEventListener('visibilitychange', onVisibility)
    watcher?.disconnect()
    overlay?.removeEventListener('mouseenter', onOverlayEnter)
    overlay?.removeEventListener('mouseleave', onOverlayLeave)
    demo.removeEventListener('click', onClick)
    editor?.removeEventListener('input', onEditorInput)
    editor?.removeEventListener('keydown', onEditorKeydown)
    editor?.removeEventListener('click', onEditorClick)
  }
}

function browserSource(file) {
  const here = dirname(fileURLToPath(import.meta.url))
  return readFileSync(join(here, file), 'utf8')
    .replace(/^import[\s\S]*?from ['"].+['"];?\s*$/gm, '')
    .replace(/^export /gm, '')
}

function initQnotoHeroDemoSource() {
  const here = dirname(fileURLToPath(import.meta.url))
  const src = readFileSync(join(here, 'hero-demo.js'), 'utf8')
  const start = src.indexOf('export function initQnotoHeroDemo')
  const end = src.indexOf('\nfunction browserSource')
  if (start < 0 || end < 0) {
    throw new Error('initQnotoHeroDemo source not found')
  }
  return src.slice(start, end).replace(/^export /m, '')
}

export function renderQnotoHeroDemoScript() {
  const code = [
    browserSource('overlay-policy.js'),
    browserSource('markdown-format.js'),
    browserSource('notebook.js'),
    `const HOVER_EXIT_GRACE_MS = ${HOVER_EXIT_GRACE_MS}`,
    initQnotoHeroDemoSource(),
    'initQnotoHeroDemo(document);',
  ].join('\n')
  return `(function(){\n${code}\n})();`.replace(/<\/script/gi, '<\\/script')
}

export { TOOLS as QN_DEMO_TOOLS }
