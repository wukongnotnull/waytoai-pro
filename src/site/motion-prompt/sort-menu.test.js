import { it, expect } from 'vitest'
import { JSDOM } from 'jsdom'
import { existsSync, readFileSync } from 'node:fs'
import { renderMotionPromptBody } from './build-landing.js'

function setup(locale = 'en') {
  const dom = new JSDOM(renderMotionPromptBody(locale).html, { url: 'https://waytoai.cn/motion-prompt', runScripts: 'outside-only' })
  const script = new URL('../../../public/motion-prompt/assets/sort-menu.js', import.meta.url)
  if (existsSync(script)) dom.window.eval(readFileSync(script, 'utf8'))
  const d = dom.window.document
  const key = value => {
    const event = new dom.window.KeyboardEvent('keydown', { key: value, bubbles: true, cancelable: true })
    d.querySelector('#sort-trigger').dispatchEvent(event)
    return event
  }
  return { dom, w: dom.window, d, key }
}

it.each(['zh-CN', 'zh-TW', 'en'])('enhances the localized select with a labeled styled menu in %s', locale => {
  const s = setup(locale), { d } = s
  try {
    const trigger = d.querySelector('#sort-trigger')
    expect(trigger, 'page-styled dropdown trigger').not.toBeNull()
    expect(trigger.getAttribute('role')).toBe('combobox')
    expect(trigger.getAttribute('aria-controls')).toBe('sort-menu')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(d.querySelector('#sort').hidden).toBe(true)
    expect(d.querySelector('label[for="sort-trigger"]').textContent).toBeTruthy()
    expect(d.querySelector('#sort-menu').hidden).toBe(true)
    expect(d.querySelectorAll('#sort-menu [role="option"]')).toHaveLength(7)
    expect(d.querySelector('#sort-current').textContent).toBe(d.querySelector('#sort option').textContent)
  } finally { s.dom.window.close() }
})

it('commits a clicked option through the existing select change contract and returns focus', () => {
  const s = setup(), { d, w } = s
  try {
    const values = []; d.querySelector('#sort').addEventListener('change', () => values.push(d.querySelector('#sort').value))
    d.querySelector('#sort-trigger').click()
    expect(d.querySelector('#sort-menu').hidden).toBe(false)
    d.querySelector('#sort-option-added-desc').click()
    expect(values).toEqual(['added-desc'])
    expect(d.querySelector('#sort').value).toBe('added-desc')
    expect(d.querySelector('#sort-option-added-desc').getAttribute('aria-selected')).toBe('true')
    expect(d.querySelector('#sort-current').textContent).toBe('Recently added')
    expect(d.activeElement.id).toBe('sort-trigger')
    expect(d.querySelector('#sort-menu').hidden).toBe(true)
    d.querySelector('#sort-trigger').click(); d.querySelector('#sort-option-added-desc').click()
    expect(values).toHaveLength(1)
    expect(new w.URL(w.location.href).hash).toBe('')
  } finally { s.dom.window.close() }
})

it('supports keyboard navigation, cancel and confirm without the global search shortcut stealing focus', () => {
  const s = setup(), { d } = s
  try {
    let forwarded = 0; d.addEventListener('keydown', event => { if (event.key === '/') forwarded++ })
    d.querySelector('#sort-trigger').focus()
    s.key('Enter'); s.key('End')
    expect(d.querySelector('#sort-trigger').getAttribute('aria-activedescendant')).toBe('sort-option-popular')
    s.key('Escape')
    expect(d.querySelector('#sort').value).toBe('name-asc')
    expect(d.activeElement.id).toBe('sort-trigger')
    s.key('ArrowDown'); s.key('ArrowDown'); s.key('Enter')
    expect(d.querySelector('#sort').value).toBe('name-desc')
    s.key(' '); s.key('Home'); s.key('ArrowDown'); s.key('ArrowDown'); s.key(' ')
    expect(d.querySelector('#sort').value).toBe('added-desc')
    s.key('/')
    expect(forwarded).toBe(0)
  } finally { s.dom.window.close() }
})

it('supports typeahead, external click, focus departure and normal Tab traversal', () => {
  const s = setup(), { d, w } = s
  try {
    d.querySelector('#sort-trigger').focus(); s.key('r')
    expect(d.querySelector('#sort-menu').hidden).toBe(false)
    expect(d.querySelector('#sort-trigger').getAttribute('aria-activedescendant')).toBe('sort-option-added-desc')
    s.key('e')
    expect(d.querySelector('#sort-trigger').getAttribute('aria-activedescendant')).toBe('sort-option-added-desc')
    s.key('c'); s.key('Enter')
    expect(d.querySelector('#sort').value).toBe('added-desc')
    d.querySelector('#sort-trigger').click()
    d.querySelector('#q').dispatchEvent(new w.Event('pointerdown', { bubbles: true }))
    expect(d.querySelector('#sort-menu').hidden).toBe(true)
    d.querySelector('#sort-trigger').click(); d.querySelector('#q').focus()
    expect(d.querySelector('#sort-menu').hidden).toBe(true)
    d.querySelector('#sort-trigger').focus(); s.key('Enter')
    const tab = s.key('Tab')
    expect(tab.defaultPrevented).toBe(false)
    expect(d.querySelector('#sort-menu').hidden).toBe(true)
  } finally { s.dom.window.close() }
})

it('syncs a restored value without a change event or random reshuffle', () => {
  const s = setup(), { d, w } = s
  try {
    let changes = 0; d.querySelector('#sort').addEventListener('change', () => changes++)
    d.querySelector('#sort').value = 'random'; w.MP_SORT_MENU.sync()
    expect(d.querySelector('#sort-current').textContent).toBe('Random order')
    d.querySelector('#sort-trigger').click(); d.querySelector('#sort-option-random').click()
    expect(changes).toBe(0)
    expect(d.querySelector('#sort-option-random').getAttribute('aria-selected')).toBe('true')
  } finally { s.dom.window.close() }
})

it('starts a new typeahead prefix after arrow or pointer navigation', () => {
  const s = setup(), { d, w } = s
  try {
    s.key('r'); s.key('ArrowDown'); s.key('m')
    expect(d.querySelector('#sort-trigger').getAttribute('aria-activedescendant')).toBe('sort-option-popular')
    d.querySelector('#sort-option-name-asc').dispatchEvent(new w.Event('pointermove'))
    s.key('r')
    expect(d.querySelector('#sort-trigger').getAttribute('aria-activedescendant')).toBe('sort-option-added-desc')
  } finally { s.dom.window.close() }
})
