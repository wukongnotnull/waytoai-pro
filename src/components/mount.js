function requireEl(selector) {
  const el = document.querySelector(selector)
  if (!el) {
    throw new Error(`mount: no element for selector ${selector}`)
  }
  return el
}

export function mount(selector, html) {
  requireEl(selector).innerHTML = html
}

/** Fill an empty root. Leave prerendered markup alone so Bootstrap nodes stay live. */
export function mountIfNeeded(selector, html) {
  const el = requireEl(selector)
  if (el.innerHTML.trim()) return
  el.innerHTML = html
}
