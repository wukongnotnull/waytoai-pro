export function createOverlayPolicy({ trigger = 'hover', state = 'collapsed' } = {}) {
  return { trigger, state }
}

export function mouseEnteredHotzone(policy) {
  if (policy.trigger === 'hover') policy.state = 'expanded'
}

export function mouseExitedPanelAndHotzone(policy) {
  if (policy.trigger === 'hover') policy.state = 'collapsed'
}

export function clickedPanel(policy, isHotzoneChrome) {
  if (policy.trigger === 'hover') {
    policy.state = 'expanded'
    return
  }
  if (policy.state === 'collapsed') {
    policy.state = 'expanded'
    return
  }
  if (isHotzoneChrome) policy.state = 'collapsed'
}

export function requestExpand(policy) {
  policy.state = 'expanded'
}

export function requestCollapse(policy) {
  policy.state = 'collapsed'
}

export function toggleTrigger(policy) {
  policy.trigger = policy.trigger === 'hover' ? 'click' : 'hover'
}

function contains(rect, x, y) {
  return x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height
}

export function pointerTarget({
  pointX,
  pointY,
  panelHeight,
  chromeHeight,
  chromeMinX,
  chromeWidth,
  editor,
}) {
  if (
    editor.width > 0 &&
    editor.height > 0 &&
    contains(editor, pointX, pointY)
  ) {
    return 'editor'
  }
  const inTopBand = pointY >= panelHeight - chromeHeight
  const inNotchX = pointX >= chromeMinX && pointX <= chromeMinX + chromeWidth
  if (inTopBand && inNotchX) return 'hotzoneChrome'
  return 'panel'
}

export function shouldCollapse({ mouseX, mouseY, panel, hotzone }) {
  return !contains(panel, mouseX, mouseY) && !contains(hotzone, mouseX, mouseY)
}
