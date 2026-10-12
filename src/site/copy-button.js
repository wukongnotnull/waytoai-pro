/**
 * Inline install-command copy control.
 *
 * The original label is stored on first use. A second click while the
 * "copied" text is showing must restore that label, not the temporary one.
 */
export function initCopyButtons(root = document) {
  const timers = new WeakMap()
  root.addEventListener('click', (event) => {
    const btn = event.target.closest?.('[data-copy]')
    if (!btn || !root.contains(btn)) return
    const text = btn.getAttribute('data-copy')
    if (!text || !navigator.clipboard?.writeText) return
    if (!btn.hasAttribute('data-copy-label')) {
      btn.setAttribute('data-copy-label', btn.textContent)
    }
    btn.setAttribute('aria-live', 'polite')
    navigator.clipboard
      .writeText(text)
      .then(() => {
        const done = btn.getAttribute('data-copied-label') || 'Copied'
        btn.textContent = done
        const view = root.defaultView || window
        view.clearTimeout(timers.get(btn))
        timers.set(
          btn,
          view.setTimeout(() => {
            btn.textContent = btn.getAttribute('data-copy-label')
          }, 1600)
        )
      })
      .catch(() => {})
  })
}

export function renderCopyButtonScript() {
  return `((${initCopyButtons.toString()})(document));`
}
