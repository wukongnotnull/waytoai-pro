import { describe, it, expect } from 'vitest'
import { PAGES } from '../registry.js'
import { localePath } from '../../i18n/paths.js'
import { getWukongAnimationMessages } from '../../i18n/get-wukong-animation-messages.js'
import { renderWukongAnimationBody, MEDIA_BASE } from './build-landing.js'
import showcase from './showcase.json' with { type: 'json' }

const LOCALES = ['zh-CN', 'zh-TW', 'en']
const page = () => PAGES.find((p) => p.id === 'wukong-animation-landing')

describe('wukong-animation showcase data', () => {
  it('lists every demo once, each with a localized name and a known category', () => {
    expect(showcase.styles).toHaveLength(138)
    expect(new Set(showcase.styles.map((s) => s.id)).size).toBe(138)
    for (const locale of LOCALES) {
      const { categories } = getWukongAnimationMessages(locale).wukongAnimationLanding
      for (const s of showcase.styles) {
        expect(s.name[locale], `${s.id} ${locale}`).toBeTruthy()
        expect(categories[s.category], `${s.category} ${locale}`).toBeTruthy()
      }
    }
  })
})

describe('wukong-animation landing', () => {
  for (const locale of LOCALES) {
    it(`renders every demo as a click-to-play video in ${locale}`, () => {
      const html = page().build(locale)
      expect(html.match(/<h1[ >]/g)).toHaveLength(1)
      for (const id of ['showcase', 'install', 'faq', 'cta']) expect(html).toContain(`id="${id}"`)
      for (const s of showcase.styles) {
        expect(html).toContain(`id="style-${s.id}"`)
        expect(html).toContain(`<video controls preload="none" playsinline poster="${MEDIA_BASE}posters/${s.id}.jpg" src="${MEDIA_BASE}videos/${s.id}.mp4"`)
      }
      expect(html).toContain(`>${showcase.styles[0].name[locale].replace('&', '&amp;')}<`)
      expect(html).not.toContain('autoplay')
      expect(html).not.toContain('{count}')
      for (const lang of LOCALES) expect(html).toContain(`href="${localePath(lang, '/wukong-animation/')}"`)
      expect(html).toContain('SoftwareApplication')
      expect(html).toContain('FAQPage')
      expect(html).toContain('/plugin install wukong-animation@wukong-animation')
      expect(renderWukongAnimationBody(locale).html).not.toContain('<script')
    })
  }

  it('serves media from the same-origin directory outside the deployed site', () => {
    expect(MEDIA_BASE).toBe('/media/wukong-animation/')
  })
})
