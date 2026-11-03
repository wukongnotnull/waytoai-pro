export function initializeManual(root) {
  const button = root.querySelector('#manualBtn')
  const dialog = root.querySelector('#spiderManual')
  const layer = root.querySelector('#spiderManualLayer')
  if (!button || !dialog || !layer) return
  const closeButtons = [...dialog.querySelectorAll('[data-manual-close]')]
  const background = [...root.ownerDocument.querySelectorAll('.doc-topbar, .spider-experience > .app')]
  let previousInert = []

  function close() {
    layer.hidden = true
    button.setAttribute('aria-expanded', 'false')
    background.forEach((element, index) => { element.inert = previousInert[index] })
    button.focus()
  }
  button.addEventListener('click', () => {
    if (!layer.hidden) return
    previousInert = background.map(element => element.inert)
    background.forEach(element => { element.inert = true })
    layer.hidden = false
    button.setAttribute('aria-expanded', 'true')
    closeButtons[0].focus()
  })
  closeButtons.forEach(control => control.addEventListener('click', close))
  layer.addEventListener('click', event => { if (event.target === layer) close() })
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
    } else if (event.key === 'Tab') {
      const first = closeButtons[0], last = closeButtons.at(-1)
      const active = root.ownerDocument.activeElement
      if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }
  })
  return () => {
    if (layer.hidden) return
    layer.hidden = true
    background.forEach((element, index) => { element.inert = previousInert[index] })
  }
}
