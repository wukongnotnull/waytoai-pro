import { describe, it, expect } from 'vitest'
import { PAGES } from '../registry.js'
import { getHomeMessages } from '../../i18n/get-home-messages.js'
import { localePath } from '../../i18n/paths.js'

describe('Wukong Git Graph product integration', () => {
  it('registers the new product', () => {
    expect(PAGES.find(p => p.id === 'wukong-git-graph-landing')).toBeDefined()
  })
  for (const locale of ['zh-CN', 'zh-TW', 'en']) {
    it(`renders an accessible, localized product in ${locale}`, () => {
      const page = PAGES.find(p => p.id === 'wukong-git-graph-landing')
      expect(page, 'product must be registered').toBeDefined()
      const html = page.build(locale)
      expect(html.match(/<h1[ >]/g)).toHaveLength(1)
      for (const id of ['graph', 'capabilities', 'install', 'faq', 'cta']) expect(html).toContain(`id="${id}"`)
      expect(html).toContain('href="#install"')
      expect(html).toContain('target="_blank" rel="noopener noreferrer"')
      for (const lang of ['zh-CN', 'zh-TW', 'en']) expect(html).toContain(`href="${localePath(lang, '/wukong-git-graph/')}"`)
      expect(html).toContain('SoftwareApplication')
      expect(html).toContain('FAQPage')
      expect(html).toContain('/wukong-git-graph')
      expect(html).toContain('/git-graph')
      expect(html).toContain('<details>')
    })
    it(`exposes the product on home in ${locale}`, () => {
      const { home } = getHomeMessages(locale)
      expect(home.products.spotlights.some(p => p.path === '/wukong-git-graph/')).toBe(true)
      expect(home.nav.flatMap(n => n.children ?? []).some(p => p.path === '/wukong-git-graph/')).toBe(true)
    })
  }
})

import { getWukongGitGraphMessages } from '../../i18n/get-wukong-git-graph-messages.js'
import { renderWukongGitGraphBody } from './build-landing.js'
import { homeSpotlightTrackEvent } from '../../components/umami-event.js'
import { renderProductSpotlight } from '../../components/product-spotlight.js'

describe('Wukong Git Graph content contract', () => {
  it('falls back to the default locale and preserves the approved headline', () => {
    expect(getWukongGitGraphMessages('unknown')).toBe(getWukongGitGraphMessages('zh-CN'))
    expect(getWukongGitGraphMessages('zh-CN').wukongGitGraphLanding.title).toBe('在 AI 编程时，看清每一次提交。')
  })
  it('keeps FAQ structured data identical to the visible answers in each locale', () => {
    for (const locale of ['zh-CN', 'zh-TW', 'en']) {
      const t = getWukongGitGraphMessages(locale).wukongGitGraphLanding
      const html = PAGES.find(p => p.id === 'wukong-git-graph-landing').build(locale)
      const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]))
      const faq = schemas.find(s => s['@type'] === 'FAQPage')
      expect(faq.mainEntity.map(q => ({q:q.name,a:q.acceptedAnswer.text}))).toEqual(t.faq)
      for (const caption of t.commits) expect(html).toContain(caption)
      expect(html).toContain(t.example)
      expect(html).not.toContain('git clone')
      expect(html).not.toContain('npx skills')
      expect(renderWukongGitGraphBody(locale).html).not.toContain('<script')
    }
  })
  it('uses a compact localized SVG preview and the product tracking event on home', () => {
    const { home } = getHomeMessages('zh-TW')
    const product = home.products.spotlights.find(p => p.path === '/wukong-git-graph/')
    const html = renderProductSpotlight({...product,href:product.path,trackEvent:homeSpotlightTrackEvent(product.path)})
    expect(html).toContain('<svg')
    expect(html).toContain(product.visualLabel)
    expect(html).toContain('data-umami-event="cta-product-wukong-git-graph"')
  })
})


it('binds every graph node to its own history row so wrapped captions retain alignment', () => {
  for (const locale of ['zh-CN', 'zh-TW', 'en']) {
    const html = renderWukongGitGraphBody(locale).html
    const history = html.match(/<div class="gg-history">([\s\S]*?)<\/ol>/)[1]
    expect(history.match(/class="gg-row-track"/g)).toHaveLength(4)
    expect(history.match(/class="gg-node /g)).toHaveLength(4)
    expect(history.match(/preserveAspectRatio="none"/g)).toHaveLength(3)
    expect(history).not.toContain('class="gg-tracks"')
  }
})
