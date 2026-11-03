import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { JSDOM } from 'jsdom'
import { renderSpiderTurretBody } from './build-landing.js'
import { initializeManual } from './manual.js'
import { showFailure } from './failure.js'

let document, root, button, dialog, layer, dom
beforeEach(() => {
  dom = new JSDOM(renderSpiderTurretBody('zh-CN').html)
  document = dom.window.document
  vi.stubGlobal('document', document)
  root = document.querySelector('.spider-experience')
  button = root.querySelector('#manualBtn')
  dialog = root.querySelector('#spiderManual')
  layer = root.querySelector('#spiderManualLayer')
  initializeManual(root)
})
afterEach(() => vi.unstubAllGlobals())

it('opens, confines keyboard focus, and restores focus and background on Escape', () => {
  button.click()
  button.click()
  expect(layer.hidden).toBe(false)
  expect(root.querySelector('.app').inert).toBe(true)
  const [first, last] = dialog.querySelectorAll('[data-manual-close]')
  expect(document.activeElement).toBe(first)
  first.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true }))
  expect(document.activeElement).toBe(last)
  last.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }))
  expect(document.activeElement).toBe(first)
  first.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  expect(layer.hidden).toBe(true)
  expect(root.querySelector('.app').inert).not.toBe(true)
  expect(document.activeElement).toBe(button)
})

it('closes by either close control or the backdrop', () => {
  for (const control of [...dialog.querySelectorAll('[data-manual-close]'), layer]) {
    button.click()
    control.click()
    expect(layer.hidden).toBe(true)
    expect(button.getAttribute('aria-expanded')).toBe('false')
  }
})

it('keeps the manual usable when the 3D scene fails', () => {
  showFailure(root, 'The interactive scene could not load. Reload the page to try again.')
  expect(root.querySelector('#fireBtn').disabled).toBe(true)
  expect(button.disabled).toBe(false)
  expect([...dialog.querySelectorAll('button')].every(control => !control.disabled)).toBe(true)
  button.click()
  expect(layer.hidden).toBe(false)
})

it('restores the background when the scene is disposed with its manual open', () => {
  const fresh = root.cloneNode(true)
  root.replaceWith(fresh)
  const dispose = initializeManual(fresh)
  fresh.querySelector('#manualBtn').click()
  expect(fresh.querySelector('.app').inert).toBe(true)
  dispose()
  expect(fresh.querySelector('.app').inert).not.toBe(true)
  expect(fresh.querySelector('#spiderManualLayer').hidden).toBe(true)
})
