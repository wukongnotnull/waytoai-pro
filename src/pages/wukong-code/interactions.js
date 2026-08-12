export function initWukongCodeInteractions(root = document) {
  const cleanupKey = '__wukongCodeInteractionCleanup'
  if (typeof root[cleanupKey] === 'function') root[cleanupKey]()

  const onClick = (event) => {
    const stageButton = event.target.closest?.('.wc-stage-trigger')
    if (stageButton && root.contains(stageButton)) {
      const stage = stageButton.closest('.wc-stage')
      const expanded = stageButton.getAttribute('aria-expanded') === 'true'
      stageButton.setAttribute('aria-expanded', String(!expanded))
      if (stage) stage.dataset.expanded = String(!expanded)
      return
    }

    const toggle = event.target.closest?.('.wc-compare-toggle')
    if (!toggle || !root.contains(toggle)) return
    const compare = toggle.closest('.wc-design-compare')
    if (!compare) return
    const showRender = compare.dataset.compareState !== 'render'
    compare.dataset.compareState = showRender ? 'render' : 'split'
    toggle.setAttribute('aria-pressed', String(showRender))
  }

  const cleanup = () => {
    root.removeEventListener('click', onClick)
    if (root[cleanupKey] === cleanup) delete root[cleanupKey]
  }
  root.addEventListener('click', onClick)
  root[cleanupKey] = cleanup
  return cleanup
}

export function renderWukongCodeInteractionScript() {
  return `document.documentElement.classList.add('wc-js');(${initWukongCodeInteractions.toString()})(document);`.replace(
    /</g,
    '\\x3c'
  )
}
