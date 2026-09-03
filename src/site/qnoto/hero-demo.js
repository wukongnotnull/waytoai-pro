import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { applyMarkdown, continueList, toggleTodo } from './markdown-format.js'
import { renderMarkdownLive, renderMarkdownPreview } from './markdown-preview.js'
import {
  activeNote,
  applyToActive,
  createNote,
  createNotebook,
  hydrateNotebook,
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

export function qnotoDemoSourcePath(file) {
  const full = resolve(process.cwd(), 'src/site/qnoto', file)
  if (!existsSync(full)) {
    throw new Error(`qnoto demo source missing: ${full} (run astro build from the repo root)`)
  }
  return full
}

export const HOVER_EXIT_GRACE_MS = 180
export const TOUR_START_MS = 1600
export const TOUR_NOTCH_MS = 1500
export const TOUR_TAB_MS = 1800
export const TOUR_AIM_MS = 800
export const TOUR_ADD_MS = 1300
export const TOUR_TYPE_MS = 110
export const TOUR_TYPE_HOLD_MS = 2200
export const TOUR_LEAVE_MS = 1500
export const TOUR_TYPE_TEXT = [
  '# 笔记在本机',
  '不用账号，不联网。',
  '',
  '## 就是文件',
  '- 一篇一篇 `.md`',
  '- **你来选文件夹**',
  '- *任何编辑器都能打开*',
].join('\n')

function toolSvg(inner) {
  return `<svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">${inner}</svg>`
}

function toolIcon(d) {
  return toolSvg(`<path fill="currentColor" d="${d}"></path>`)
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
    toolSvg(
      '<circle cx="8" cy="8" r="5.2" fill="none" stroke="currentColor" stroke-width="1.55"></circle><path fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" d="M5.4 8h5.2"></path>'
    ),
  ],
  ['italic', 'I'],
  [
    'link',
    toolSvg(
      '<g fill="none" stroke="currentColor" stroke-width="1.7" transform="rotate(-40 8 8)"><ellipse cx="5.6" cy="8" rx="3.4" ry="2.35"></ellipse><ellipse cx="10.4" cy="8" rx="3.4" ry="2.35"></ellipse></g>'
    ),
  ],
  [
    'orderedList',
    toolSvg(
      '<path fill="currentColor" d="M2.55 2.4h1.25v5.2H2.15V6.4h.4zM1.9 9.05h2.35c.7 0 1.2.38 1.2.98 0 .42-.22.74-.62.9l.78 1.67H4.2L3.55 11.4h-.5v1.2H1.9z"></path><path fill="currentColor" d="M6.6 3.05h8v1.45h-8zm0 4.25h8v1.45h-8zm0 4.25h8v1.45h-8z"></path>'
    ),
  ],
  [
    'quote',
    toolSvg(
      '<path fill="currentColor" d="M2.4 12.4c0-2.7 1.7-4.45 3.7-5.15l.55 1.45C5.4 9.1 4.7 10 4.7 11.05h1.85V14H2.4zm6.5 0c0-2.7 1.7-4.45 3.7-5.15l.55 1.45c-1.25.4-1.95 1.3-1.95 2.35h1.85V14H8.9z"></path>'
    ),
  ],
  ['strikethrough', 'S'],
]

export const QN_DEMO_TRIGGER =
  '<svg viewBox="0 0 109 105" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M 31.094238 78.597412 C 30.497681 77.959351 29.732666 77.640259 28.799194 77.640259 C 27.865723 77.640259 27.079956 77.959351 26.441895 78.597412 L 17.045532 87.928711 C 16.409302 88.566772 16.091187 89.342651 16.091187 90.256348 C 16.091187 91.170044 16.409302 91.944946 17.045532 92.581177 C 17.64209 93.219238 18.407593 93.538208 19.342041 93.538208 C 20.276489 93.538208 21.05188 93.22998 21.668213 92.613647 L 31.094238 83.1875 C 31.730469 82.590942 32.048584 81.835938 32.048584 80.922241 C 32.048584 80.008545 31.730469 79.233643 31.094238 78.597412 Z M 21.552856 55.552368 C 21.552856 54.659546 21.223877 53.884155 20.56604 53.226196 C 19.908203 52.568359 19.1427 52.23938 18.269653 52.23938 L 4.895752 52.23938 C 3.983032 52.23938 3.202637 52.568359 2.554688 53.226196 C 1.906616 53.884155 1.582642 54.659546 1.582642 55.552368 C 1.582642 56.445313 1.906616 57.220825 2.554688 57.878662 C 3.202637 58.536499 3.983032 58.865479 4.895752 58.865479 L 18.269653 58.865479 C 19.1427 58.865479 19.908203 58.536499 20.56604 57.878662 C 21.223877 57.220825 21.552856 56.445313 21.552856 55.552368 Z M 30.771484 32.246948 C 31.407715 31.630615 31.72583 30.865601 31.72583 29.951904 C 31.72583 29.038208 31.407715 28.262329 30.771484 27.624268 L 21.437378 18.19812 C 20.799316 17.562012 20.018555 17.238403 19.094849 17.227539 C 18.171265 17.216675 17.401367 17.529419 16.785034 18.165649 C 16.168701 18.783813 15.860474 19.554688 15.860474 20.478271 C 15.860474 21.401855 16.168701 22.181763 16.785034 22.817993 L 26.148804 32.246948 C 26.765137 32.883179 27.530151 33.201294 28.443848 33.201294 C 29.357544 33.201294 30.133423 32.883179 30.771484 32.246948 Z M 54.139282 22.933472 C 55.010498 22.933472 55.780396 22.609497 56.449219 21.961548 C 57.118042 21.313477 57.452393 20.533081 57.452393 19.620361 L 57.452393 6.279053 C 57.452393 5.427612 57.118042 4.667603 56.449219 3.998901 C 55.780396 3.3302 55.010498 2.99585 54.139282 2.99585 C 53.246338 2.99585 52.475952 3.3302 51.828003 3.998901 C 51.179932 4.667603 50.855957 5.427612 50.855957 6.279053 L 50.855957 19.620361 C 50.855957 20.533081 51.179932 21.313477 51.828003 21.961548 C 52.475952 22.609497 53.246338 22.933472 54.139282 22.933472 Z M 77.119141 32.569824 C 77.757202 33.207886 78.533081 33.526855 79.446777 33.526855 C 80.360474 33.526855 81.136353 33.207886 81.774414 32.569824 L 91.200562 23.176147 C 91.816895 22.518311 92.125122 21.732056 92.125122 20.817383 C 92.125122 19.902832 91.816895 19.127441 91.200562 18.491211 C 90.5625 17.874878 89.781738 17.56665 88.858154 17.56665 C 87.934448 17.56665 87.164429 17.874878 86.548096 18.491211 L 77.119141 27.979614 C 76.483032 28.595947 76.164917 29.356079 76.164917 30.259766 C 76.164917 31.163574 76.483032 31.933594 77.119141 32.569824 Z M 86.755371 55.552368 C 86.755371 56.445313 87.084839 57.220825 87.743652 57.878662 C 88.402588 58.536499 89.167603 58.865479 90.038818 58.865479 L 103.380005 58.865479 C 104.272705 58.865479 105.047974 58.536499 105.706055 57.878662 C 106.364014 57.220825 106.692993 56.445313 106.692993 55.552368 C 106.692993 54.659546 106.364014 53.884155 105.706055 53.226196 C 105.047974 52.568359 104.272705 52.23938 103.380005 52.23938 L 90.038818 52.23938 C 89.167603 52.23938 88.402588 52.568359 87.743652 53.226196 C 87.084839 53.884155 86.755371 54.659546 86.755371 55.552368 Z M 50.189941 87.482666 C 50.168213 88.261475 50.515137 88.770996 51.230713 89.01123 C 51.946167 89.251465 52.587646 89.109619 53.154907 88.585693 L 60.741943 80.847046 L 69.495972 102.339722 C 69.664063 102.758789 69.942261 103.047485 70.330688 103.205566 C 70.719116 103.363647 71.121948 103.369629 71.539185 103.223267 L 75.702026 101.54834 C 76.121094 101.380249 76.393433 101.092041 76.519043 100.683838 C 76.644531 100.275513 76.612427 99.871826 76.422729 99.472534 L 67.37854 78.440063 L 78.429321 78.322754 C 79.20813 78.320923 79.754639 78.000122 80.06897 77.360596 C 80.383301 76.721069 80.266724 76.095947 79.719238 75.485229 L 53.023071 47.233887 C 52.475586 46.666626 51.86731 46.513916 51.197998 46.775757 C 50.528687 47.037842 50.19397 47.567139 50.19397 48.36377 Z"></path></svg>'

export function initQnotoHeroDemo(root = document) {
  const demo = root.querySelector('[data-qn-demo]')
  if (!demo) return () => {}

  const overlay = demo.querySelector('[data-qn-overlay]')
  const hotzone = demo.querySelector('[data-qn-hotzone]')
  const panel = demo.querySelector('[data-qn-panel]')
  const editor = demo.querySelector('[data-qn-editor]')
  const preview = demo.querySelector('[data-qn-preview]')
  const placeholder = demo.querySelector('[data-qn-placeholder]')
  const dotsHost = demo.querySelector('[data-qn-dots]')
  const seedNode = demo.querySelector('[data-qn-seed]')
  const typeNode = demo.querySelector('[data-qn-type]')
  const media = root.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)')
  const reduce = Boolean(media?.matches)
  const policy = createOverlayPolicy({ trigger: demo.dataset.trigger || 'hover' })
  const seedNotes = (() => {
    try {
      const parsed = JSON.parse(seedNode?.textContent || '[]')
      if (Array.isArray(parsed) && parsed.length) return parsed
    } catch {
      /* seed stays empty */
    }
    return [{ body: '' }]
  })()
  const typeText = (typeNode?.textContent || TOUR_TYPE_TEXT).replace(/^\n|\n$/g, '')
  const book = createNotebook(seedNotes)
  const view = root.defaultView
  let exitTimer = 0
  let tourTimer = 0
  let tourPhase = 'notch-aim'
  let tourTab = 0
  let typeAt = 0
  let userTookOver = false
  let pageHidden = false
  let offScreen = false

  function pinCursor(el) {
    const layer = demo.querySelector('.qn-demo-cursor-layer')
    const host = layer?.parentElement
    if (!layer) return
    layer.style.transform = ''
    if (!el || !host) return
    const er = el.getBoundingClientRect()
    const hr = host.getBoundingClientRect()
    if (!er.width || !hr.width || !hr.height) return
    const x = ((er.left + er.width * 0.3 - hr.left) / hr.width) * 100 - 50
    const y = ((er.top + er.height * 0.4 - hr.top) / hr.height) * 100 - 2
    layer.style.transform = `translate3d(${x}%, ${y}%, 0)`
  }

  function setAim(aim, el) {
    demo.dataset.qnAim = aim
    pinCursor(el)
  }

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
      hydrateNotebook(book, seedNotes)
      mouseExitedPanelAndHotzone(policy)
      tourPhase = 'notch-aim'
      typeAt = 0
      tourTab = 0
      setAim('rest')
      syncNotebook()
      scheduleTour(TOUR_START_MS)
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

  function scheduleTour(ms) {
    clearTimeout(tourTimer)
    tourTimer = setTimeout(runTour, ms)
  }

  function runTour() {
    if (!touring() || pageHidden || offScreen) return
    if (tourPhase === 'notch-aim') {
      setAim('notch', hotzone)
      syncNotebook()
      tourPhase = 'notch-open'
      scheduleTour(TOUR_AIM_MS)
      return
    }
    if (tourPhase === 'notch-open') {
      mouseEnteredHotzone(policy)
      if (book.notes[0]) selectNote(book, book.notes[0].id)
      setAim('read')
      syncNotebook()
      pinCursor(preview || editor)
      tourPhase = 'tab-aim'
      tourTab = 1
      scheduleTour(TOUR_NOTCH_MS)
      return
    }
    if (tourPhase === 'tab-aim') {
      setAim(`dot-${tourTab}`)
      syncNotebook()
      pinCursor(dotsHost?.children[tourTab])
      tourPhase = 'tab-click'
      scheduleTour(TOUR_AIM_MS)
      return
    }
    if (tourPhase === 'tab-click') {
      const note = book.notes[tourTab]
      if (note) selectNote(book, note.id)
      setAim('read')
      syncNotebook()
      pinCursor(preview || editor)
      tourTab += 1
      if (tourTab < seedNotes.length) {
        tourPhase = 'tab-aim'
        scheduleTour(TOUR_TAB_MS)
        return
      }
      tourPhase = 'add-aim'
      scheduleTour(TOUR_TAB_MS)
      return
    }
    if (tourPhase === 'add-aim') {
      const add = demo.querySelector('[data-qn-add]')
      setAim('add', add)
      syncNotebook()
      pinCursor(add)
      tourPhase = 'add-click'
      scheduleTour(TOUR_AIM_MS)
      return
    }
    if (tourPhase === 'add-click') {
      createNote(book)
      syncNotebook()
      tourPhase = 'type'
      typeAt = -1
      scheduleTour(TOUR_ADD_MS)
      return
    }
    if (tourPhase === 'type') {
      setAim('type')
      if (typeAt < 0) {
        typeAt = 0
        syncNotebook()
        scheduleTour(TOUR_TYPE_MS)
        return
      }
      if (typeAt < typeText.length) {
        typeAt += 1
        updateActiveBody(book, typeText.slice(0, typeAt))
        syncNotebook()
        scheduleTour(TOUR_TYPE_MS)
        return
      }
      tourPhase = 'type-preview'
    }
    if (tourPhase === 'type-preview') {
      setAim('read')
      syncNotebook()
      pinCursor(preview || editor)
      tourPhase = 'leave-aim'
      scheduleTour(TOUR_TYPE_HOLD_MS)
      return
    }
    if (tourPhase === 'leave-aim') {
      setAim('leave')
      syncNotebook()
      tourPhase = 'leave-close'
      scheduleTour(TOUR_AIM_MS)
      return
    }
    setAim('leave')
    mouseExitedPanelAndHotzone(policy)
    hydrateNotebook(book, seedNotes)
    syncNotebook()
    tourPhase = 'notch-aim'
    scheduleTour(TOUR_LEAVE_MS)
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
    const editing = demo.dataset.qnAim === 'type'
    const live = editing && Boolean(note?.body)
    const previewing = touring() && !editing && Boolean(note?.body)
    if (editor && note) {
      editor.hidden = previewing || live
      editor.value = note.body
      const caret = Math.min(Math.max(note.caret, 0), note.body.length)
      editor.selectionStart = caret
      editor.selectionEnd = caret
    }
    if (preview) {
      preview.hidden = !(previewing || live)
      preview.innerHTML = live
        ? renderMarkdownLive(note.body)
        : previewing
          ? renderMarkdownPreview(note.body)
          : ''
    }
    if (placeholder) placeholder.hidden = Boolean(note && note.body) || previewing || live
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
  setAim('rest')
  syncNotebook()
  if (touring()) {
    scheduleTour(TOUR_START_MS)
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
  return readFileSync(qnotoDemoSourcePath(file), 'utf8')
    .replace(/^import[\s\S]*?from ['"].+['"];?\s*$/gm, '')
    .replace(/^export /gm, '')
}

function initQnotoHeroDemoSource() {
  const src = readFileSync(qnotoDemoSourcePath('hero-demo.js'), 'utf8')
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
    browserSource('markdown-preview.js'),
    browserSource('notebook.js'),
    `const HOVER_EXIT_GRACE_MS = ${HOVER_EXIT_GRACE_MS}`,
    `const TOUR_START_MS = ${TOUR_START_MS}`,
    `const TOUR_NOTCH_MS = ${TOUR_NOTCH_MS}`,
    `const TOUR_TAB_MS = ${TOUR_TAB_MS}`,
    `const TOUR_AIM_MS = ${TOUR_AIM_MS}`,
    `const TOUR_ADD_MS = ${TOUR_ADD_MS}`,
    `const TOUR_TYPE_MS = ${TOUR_TYPE_MS}`,
    `const TOUR_TYPE_HOLD_MS = ${TOUR_TYPE_HOLD_MS}`,
    `const TOUR_LEAVE_MS = ${TOUR_LEAVE_MS}`,
    `const TOUR_TYPE_TEXT = ${JSON.stringify(TOUR_TYPE_TEXT)}`,
    initQnotoHeroDemoSource(),
    'initQnotoHeroDemo(document);',
  ].join('\n')
  return `(function(){\n${code}\n})();`.replace(/<\/script/gi, '<\\/script')
}

export { TOOLS as QN_DEMO_TOOLS }
