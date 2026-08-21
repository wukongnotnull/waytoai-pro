import { describe, expect, it } from 'vitest'
import {
  clickedPanel,
  createOverlayPolicy,
  mouseEnteredHotzone,
  mouseExitedPanelAndHotzone,
  pointerTarget,
  shouldCollapse,
} from './overlay-policy.js'

describe('overlay policy (Qnoto notch)', () => {
  it('hover expands on hotzone enter and collapses on exit', () => {
    const policy = createOverlayPolicy({ trigger: 'hover' })
    mouseEnteredHotzone(policy)
    expect(policy.state).toBe('expanded')
    mouseExitedPanelAndHotzone(policy)
    expect(policy.state).toBe('collapsed')
  })

  it('click trigger ignores hover and toggles only on hotzone chrome click', () => {
    const policy = createOverlayPolicy({ trigger: 'click' })
    mouseEnteredHotzone(policy)
    expect(policy.state).toBe('collapsed')
    clickedPanel(policy, true)
    expect(policy.state).toBe('expanded')
    clickedPanel(policy, true)
    expect(policy.state).toBe('collapsed')
  })

  it('click trigger ignores expanded content clicks', () => {
    const policy = createOverlayPolicy({ trigger: 'click', state: 'expanded' })
    clickedPanel(policy, false)
    expect(policy.state).toBe('expanded')
  })
})

describe('overlay hit testing', () => {
  const layout = {
    panelHeight: 252,
    chromeHeight: 32,
    chromeMinX: 120,
    chromeWidth: 180,
    editor: { x: 10, y: 36, width: 400, height: 191 },
  }

  it('routes editor before chrome and panel', () => {
    expect(pointerTarget({ pointX: 120, pointY: 100, ...layout })).toBe('editor')
    expect(pointerTarget({ pointX: 200, pointY: 240, ...layout })).toBe('hotzoneChrome')
    expect(pointerTarget({ pointX: 20, pointY: 240, ...layout })).toBe('panel')
  })

  it('collapses only when the pointer leaves both panel and hotzone', () => {
    const panel = { x: 100, y: 600, width: 520, height: 420 }
    const hotzone = { x: 270, y: 988, width: 180, height: 32 }
    expect(shouldCollapse({ mouseX: 300, mouseY: 800, panel, hotzone })).toBe(false)
    expect(
      shouldCollapse({
        mouseX: 300,
        mouseY: 1000,
        panel: { x: 270, y: 988, width: 180, height: 32 },
        hotzone,
      })
    ).toBe(false)
    expect(shouldCollapse({ mouseX: 10, mouseY: 10, panel, hotzone })).toBe(true)
  })
})
