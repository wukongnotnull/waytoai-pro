// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { renderHero } from '../hero.js'
import { home } from '../../i18n/zh-CN/home.js'
import { initPortrait } from './index.js'

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

it('keeps the latest static portrait visible when WebGL is unavailable', () => {
  document.body.innerHTML = renderHero(home.hero)
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.stubGlobal('matchMedia', () => ({ matches: false }))

  const root = document.querySelector('.hero-portrait')
  initPortrait(root)

  expect(root.querySelector('canvas').hidden).toBe(true)
  expect(root.querySelector('img').hidden).toBe(false)
  expect(root.querySelector('img').getAttribute('src')).toBe('/images/portrait/portrait-comic.webp')
  expect(root.querySelector('[data-portrait-status]').textContent).toBe(home.hero.portrait.fallback)
})
