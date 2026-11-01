// @vitest-environment jsdom
import { it, expect } from 'vitest'
import { renderBlockhoopsBody } from './build-landing.js'
import { createPanel } from './ui/panel.js'
import { DEFAULT_PREFS } from './ui/preferences.js'

it('opens and operates the migrated panel without a second language selector', () => {
  document.body.innerHTML = renderBlockhoopsBody('zh-TW').html
  let paused = false
  let picked = null
  const panel = createPanel({ onPause: () => { paused = !paused }, onPrefs: patch => { picked = patch } })
  panel.render(DEFAULT_PREFS, { paused, rules: DEFAULT_PREFS.rules, nextRules: null, lang: 'zh-TW' })
  expect(document.querySelector('#btn-pause').textContent).toBe('暫停')
  document.querySelector('#btn-quick-pause').click()
  expect(paused).toBe(true)
  document.querySelector('[data-setting="weather"] [data-value="downpour"]').click()
  expect(picked).toEqual({ weather: 'downpour' })
  panel.open()
  expect(document.querySelector('#panel').hidden).toBe(false)
  expect(document.querySelector('#btn-panel').getAttribute('aria-expanded')).toBe('true')
  panel.close()
  expect(document.querySelector('#btn-panel').getAttribute('aria-expanded')).toBe('false')
})
