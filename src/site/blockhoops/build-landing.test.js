import { describe, it, expect } from 'vitest'
import { JSDOM } from 'jsdom'
import { PAGES } from '../registry.js'
import { getHomeMessages } from '../../i18n/get-home-messages.js'
import { localePath } from '../../i18n/paths.js'

for (const [locale, controls] of Object.entries({ 'zh-CN': '控制面板', 'zh-TW': '控制面板', en: 'Controls' })) {
  describe(`Block Hoops ${locale}`, () => {
    it('registers a localized interactive artwork with site navigation', () => {
      const page = PAGES.find(p => p.id === 'blockhoops-landing')
      expect(page, 'Block Hoops must be registered').toBeDefined()
      const html = page.build(locale)
      const doc = new JSDOM(html).window.document
      expect(doc.querySelector('html').lang).toBe(locale)
      expect(doc.querySelectorAll('h1')).toHaveLength(1)
      expect(doc.querySelector('h1').textContent).toBe('Block Hoops')
      expect(doc.querySelector('h1').classList.contains('visually-hidden')).toBe(true)
      expect(doc.querySelector('.artwork-title')).toBeNull()
      expect(doc.querySelector('.doc-topbar')).not.toBeNull()
      expect(doc.querySelector('canvas#stage')).not.toBeNull()
      expect(doc.querySelector('#btn-panel').textContent).toContain(controls)
      expect(doc.querySelector('#btn-panel').getAttribute('aria-label')).toBe(controls)
      expect(doc.querySelector('[data-setting="lang"]')).toBeNull()
      expect(doc.querySelectorAll('.panel-sec')).toHaveLength(6)
      expect(doc.querySelector('link[rel="canonical"]').href).toBe(`https://waytoai.cn${localePath(locale, '/block-hoops/')}`)
      for (const lang of ['zh-CN', 'zh-TW', 'en']) expect(html).toContain(`href="${localePath(lang, '/block-hoops/')}"`)
      expect(html).not.toMatch(/cdn\.jsdelivr|fonts\.googleapis|<iframe/)
      expect(doc.querySelector('noscript')).not.toBeNull()
      expect(doc.querySelector('[data-scene-loading-host] > [data-loading-feedback]')).not.toBeNull()
    })
    it('offers a homepage artwork entry', () => {
      expect(getHomeMessages(locale).home.products.spotlights.find(p => p.path === '/block-hoops/')?.title).toBe('Block Hoops')
    })
  })
}
