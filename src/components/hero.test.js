// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { renderHero } from './hero.js'
import { home as zh } from '../i18n/zh-CN/home.js'
import { home as tw } from '../i18n/zh-TW/home.js'
import { home as en } from '../i18n/en/home.js'

describe('personal introduction hero', () => {
  for (const [locale, home] of [['zh-CN', zh], ['zh-TW', tw], ['en', en]]) {
    it(`introduces the creator and offers products and learning in ${locale}`, () => {
      document.body.innerHTML = renderHero(home.hero)
      const hero = document.querySelector('#home')
      expect(hero.querySelector('h1 br')).not.toBeNull()
      expect(hero.querySelector('.butterfly-side .butterfly-side-body')?.getAttribute('src')).toBe('/images/portrait/butterfly-side.webp')
      expect(hero.querySelector('.butterfly-side .butterfly-side-wing')?.getAttribute('src')).toBe('/images/portrait/butterfly-side.webp')
      expect(hero.querySelector('[data-butterfly-anchor]')?.textContent).toBe(locale === 'en' ? 'i' : '好')
      expect(hero.querySelector('[data-portrait-music]')?.getAttribute('aria-hidden')).toBe('true')
      expect(hero.querySelector('h1 .text-gradient').textContent).toMatch(/悟空非空也|WuKongNotNull/)
      expect([...hero.querySelectorAll('.hero-copy p')].map(p => p.textContent)).toEqual(home.hero.paragraphs)
      expect(hero.querySelectorAll('.hero-copy p')).toHaveLength(3)
      expect(hero.querySelector('.hero-copy p strong')).not.toBeNull()
      expect(hero.querySelector('.hero-copy p strong').textContent).toBe(home.hero.introEmphasis)
      expect(hero.querySelector('.btn-primary').getAttribute('href')).toBe('#work')
      expect(hero.querySelector('.btn-outline-light').getAttribute('href')).toBe(
        'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
      )
      // Source order also gives mobile and screen-reader users title → portrait → copy/actions.
      expect([...hero.querySelector('.hero-layout').children].map(node => node.className)).toEqual([
        'hero-title', 'hero-portrait', 'hero-content',
      ])
      expect(hero.querySelector('.portrait-orbit, .portrait-hello')).toBeNull()
      expect(hero.querySelector('[data-portrait-status]').getAttribute('aria-live')).toBe('polite')
      expect(hero.querySelector('.portrait-controls')).toBeNull()
      expect(hero.querySelector('[data-portrait-tip]')).toBeNull()
      expect(hero.querySelector('h1 .text-gradient').textContent).not.toMatch(/[。.]/)
    })
  }

  it('escapes each introduction paragraph as text', () => {
    document.body.innerHTML = renderHero({
      paragraphs: ['<img src=x onerror=alert(1)>'],
      introEmphasis: '<img src=x onerror=alert(1)>',
    })
    expect(document.querySelector('.hero-copy p').textContent).toBe('<img src=x onerror=alert(1)>')
    expect(document.querySelector('.hero-copy img')).toBeNull()
  })
})
