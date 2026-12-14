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
    expect(showcase.styles).toHaveLength(140)
    const ids = new Set(showcase.styles.map((s) => s.id))
    expect(ids.size).toBe(showcase.styles.length)
    expect(ids.has('ink-wash')).toBe(true)
    expect(ids.has('minimal-presentation')).toBe(true)
    for (const locale of LOCALES) {
      const { categories } = getWukongAnimationMessages(locale).wukongAnimationLanding
      for (const s of showcase.styles) {
        expect(s.name[locale], `${s.id} ${locale}`).toBeTruthy()
        expect(categories[s.category], `${s.category} ${locale}`).toBeTruthy()
        if ('duration' in s) expect(s.duration, `${s.id} duration`).toBeGreaterThan(0)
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
        expect(html).toContain(`<a class="wa-frame" href="${MEDIA_BASE}videos/${s.id}.mp4"`)
        expect(html).toContain(`<img src="${MEDIA_BASE}posters/${s.id}.jpg"`)
      }
      expect(html).toContain(`>${showcase.styles[0].name[locale].replace('&', '&amp;')}<`)
      expect(html).not.toContain('autoplay')
      expect(html).not.toContain('{count}')
      for (const lang of LOCALES) expect(html).toContain(`href="${localePath(lang, '/wukong-animation/')}"`)
      expect(html).toContain('SoftwareApplication')
      expect(html).toContain('FAQPage')
      expect(html).toContain('/plugin install wukong-animation@wukong-animation')
      expect(renderWukongAnimationBody(locale).html.match(/<script/g)).toHaveLength(1)
    })

    it(`renders the category filter with an all-first anchor chip row in ${locale}`, () => {
      const html = page().build(locale)
      const chips = html.match(/<a href="#(?:showcase|cat-[a-z]+)" data-wa-cat="[^"]+"/g)
      expect(chips).toHaveLength(showcase.categories.length + 1)
      expect(html).toContain(`<a href="#showcase" data-wa-cat="all" class="is-active" aria-current="true">${getWukongAnimationMessages(locale).wukongAnimationLanding.all} <span>${showcase.styles.length}</span></a>`)
      for (const cat of showcase.categories) expect(html).toContain(`<a href="#cat-${cat}" data-wa-cat="${cat}">`)
      for (const cat of showcase.categories) expect(html).toContain(`id="cat-${cat}"`)
      // No-JS fallback: every chip is a real anchor and every section keeps its id.
      for (const s of showcase.styles) {
        expect(html).toContain(`<span class="wa-slug">${s.id}</span>`)
        const badge = s.duration ? `<span class="wa-time">${Math.floor(s.duration / 60)}:${String(s.duration % 60).padStart(2, '0')}</span>` : ''
        if (badge) expect(html).toContain(badge)
      }
      expect(html).toContain('<dialog class="wa-dialog" id="wa-dialog">')
      expect(html).toContain('showModal')
      expect(html).toContain('hashchange')
    })
  }

  it('serves media from the same-origin directory outside the deployed site', () => {
    expect(MEDIA_BASE).toBe('/media/wukong-animation/')
  })
})
