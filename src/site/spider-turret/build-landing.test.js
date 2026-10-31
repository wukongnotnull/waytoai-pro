import { describe, it, expect } from 'vitest'
import { JSDOM } from 'jsdom'
import { PAGES } from '../registry.js'
import { getHomeMessages } from '../../i18n/get-home-messages.js'
import { localePath } from '../../i18n/paths.js'

const labels = { 'zh-CN': ['行走', '线框'], 'zh-TW': ['行走', '線框'], en: ['Walk', 'Wireframe'] }
describe('Spider Turret product', () => {
  for (const locale of Object.keys(labels)) {
    it(`ships a localized interactive landing page in ${locale}`, () => {
      const page = PAGES.find(p => p.id === 'spider-turret-landing')
      expect(page, 'interactive product must be registered').toBeDefined()
      const html = page.build(locale)
      const doc = new JSDOM(html).window.document
      expect(doc.querySelectorAll('h1')).toHaveLength(1)
      expect(doc.querySelector('h1').textContent).toBe('Spider Turret')
      expect(doc.querySelector('#stage')).not.toBeNull()
      expect(doc.querySelector('footer')).toBeNull()
      expect(doc.querySelectorAll('[data-gait]')).toHaveLength(5)
      expect(doc.querySelectorAll('[data-view]')).toHaveLength(6)
      expect(doc.querySelectorAll('[data-view="top"]')).toHaveLength(1)
      expect(doc.querySelector('[data-thumb]')).toBeNull()
      expect(doc.querySelector('.eyebrow')).toBeNull()
      expect(doc.querySelector('.dims')).toBeNull()
      expect(doc.querySelector('.bp')).toBeNull()
      expect(doc.querySelector('.spider-header .kin')).not.toBeNull()
      const manualButton = doc.querySelector('.dock #manualBtn')
      const manual = doc.querySelector('[role="dialog"]#spiderManual')
      expect(manualButton).not.toBeNull()
      expect(manual).not.toBeNull()
      expect(manualButton.getAttribute('aria-controls')).toBe(manual.id)
      expect(doc.querySelector('#spiderManualLayer').hasAttribute('hidden')).toBe(true)
      expect(manual.querySelectorAll('h3')).toHaveLength(7)
      expect(manual.querySelectorAll('[data-manual-close]')).toHaveLength(2)
      for (const id of ['wireBtn', 'explodeBtn', 'resetBtn', 'liveBtn', 'fireBtn', 'orbitBtn', 'dial']) expect(doc.getElementById(id)).not.toBeNull()
      expect(doc.querySelector('#sfxBtn').getAttribute('aria-pressed')).toBe('false')
      expect(doc.querySelector('#musicBtn').getAttribute('aria-pressed')).toBe('false')
      for (const text of labels[locale]) expect(doc.body.textContent).toContain(text)
      for (const lang of Object.keys(labels)) expect(html).toContain(`href="${localePath(lang, '/spider-turret/')}"`)
      expect(doc.querySelector('link[rel=canonical]').href).toBe(`https://waytoai.cn${localePath(locale, '/spider-turret/')}`)
      expect(html).not.toMatch(/https:\/\/(fonts\.googleapis|cdnjs|cdn\.jsdelivr)/)
    })
    it(`offers a product entry on the ${locale} homepage`, () => {
      const product = getHomeMessages(locale).home.products.spotlights.find(p => p.path === '/spider-turret/')
      expect(product).toBeDefined()
      expect(product.title).toBe('Spider Turret')
    })
  }
})

import experience from './experience.js'
import { translateSpiderText } from './messages.js'
it('translates every artwork label and accessible instruction in both Chinese locales', () => {
  const labels = [...experience.matchAll(/\{\{(.*?)\}\}/g)].map(m => m[1])
  for (const locale of ['zh-CN', 'zh-TW']) {
    for (const label of labels) expect(translateSpiderText(locale, label), `${locale}: ${label}`).not.toBe(label)
  }
})
