// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import {
  initWukongCodeInteractions,
  renderWukongCodeInteractionScript,
} from './interactions.js'

afterEach(() => {
  document.body.innerHTML = ''
})

describe('initWukongCodeInteractions', () => {
  it('toggles one pipeline detail without hiding its fallback content', () => {
    document.body.innerHTML = `<li class="wc-stage" data-expanded="true">
      <button class="wc-stage-trigger" aria-expanded="true" disabled>TDD</button>
      <div class="wc-stage-detail">RED → GREEN → REFACTOR</div>
    </li>`
    initWukongCodeInteractions(document)
    expect(document.querySelector('button').disabled).toBe(false)
    expect(document.querySelector('.wc-stage').dataset.expanded).toBe('false')
    expect(document.querySelector('button').getAttribute('aria-expanded')).toBe(
      'false'
    )
    expect(
      document.querySelector('.wc-stage-detail').getAttribute('aria-hidden')
    ).toBe('true')
    document.querySelector('button').click()
    expect(document.querySelector('.wc-stage').dataset.expanded).toBe('true')
    expect(document.querySelector('button').getAttribute('aria-expanded')).toBe(
      'true'
    )
    expect(document.querySelector('.wc-stage-detail').textContent).toContain('RED')
    expect(
      document.querySelector('.wc-stage-detail').getAttribute('aria-hidden')
    ).toBe('false')
  })

  it('cycles the design comparison between split and render', () => {
    document.body.innerHTML = `<div class="wc-design-compare" data-compare-state="split">
      <button class="wc-compare-toggle" aria-pressed="false" disabled>toggle</button>
    </div>`
    initWukongCodeInteractions(document)
    expect(document.querySelector('button').disabled).toBe(false)
    document.querySelector('button').click()
    expect(
      document.querySelector('.wc-design-compare').dataset.compareState
    ).toBe('render')
    expect(document.querySelector('button').getAttribute('aria-pressed')).toBe(
      'true'
    )
  })

  it('reinitializes without stacking delegated listeners', () => {
    document.body.innerHTML = `<div class="wc-design-compare" data-compare-state="split">
      <button class="wc-compare-toggle" aria-pressed="false">toggle</button>
    </div>`
    initWukongCodeInteractions(document)
    initWukongCodeInteractions(document)
    document.querySelector('button').click()
    expect(
      document.querySelector('.wc-design-compare').dataset.compareState
    ).toBe('render')
  })

  it('returns cleanup that removes event listeners', () => {
    document.body.innerHTML = `<button class="wc-stage-trigger" aria-expanded="false">TDD</button>`
    const cleanup = initWukongCodeInteractions(document)
    cleanup()
    document.querySelector('button').click()
    expect(document.querySelector('button').getAttribute('aria-expanded')).toBe(
      'false'
    )
  })

  it('renders a self-contained inline script for static output', () => {
    const script = renderWukongCodeInteractionScript()
    expect(script).toContain('initWukongCodeInteractions')
    expect(script).toContain('document')
    expect(script.indexOf('initWukongCodeInteractions')).toBeLessThan(
      script.indexOf("classList.add('wc-js')")
    )
    expect(script).not.toContain('import ')
  })
})
