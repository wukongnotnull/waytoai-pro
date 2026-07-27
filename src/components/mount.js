export function mount(selector, html) {
  const el = document.querySelector(selector)
  if (!el) {
    throw new Error(`mount: no element for selector ${selector}`)
  }
  el.innerHTML = html
}
