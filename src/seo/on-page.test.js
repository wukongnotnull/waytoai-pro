import { describe, expect, it } from 'vitest'
import { LOCALES } from '../i18n/locales.js'
import { buildHomeHtml } from '../site/build-home.js'
import { PAGES, pageLocales, renderPage } from '../site/registry.js'
import { buildHomeSeo } from './home-seo.js'
import { TWITTER_SITE } from './site.js'

const HYPE = /全网最强|全网最牛|全網最強|全網最牛|best in the world|#1/
const NAME_TOKEN =
  /Block Hoops|Spider Turret|AI之道|WayToAI|Qnoto|Chrono Bee|Vole|Wukong Code|Wukong Git Graph|wukong-animation|灵感绘|靈感繪|Image Inspirer|NiukX|盘古蒸馏|盤古蒸餾|Pangu Distill|页面不存在/

function pageHtml(page, locale) {
  if (page.emit === 'html-input') {
    return `${buildHomeSeo(locale)}${buildHomeHtml(locale)}`
  }
  return renderPage(page, locale)
}

const rendered = []
for (const page of PAGES.filter((p) => p.indexable)) {
  for (const locale of pageLocales(page)) {
    rendered.push({ id: `${page.id}/${locale}`, locale, html: pageHtml(page, locale) })
  }
}

describe('on-page SEO across 简 / 繁 / EN', () => {
  it('covers all 45 indexable URLs', () => {
    expect(rendered).toHaveLength(15 * LOCALES.length)
  })

  it.each(rendered.map((r) => r.id))('%s has one H1, a named title, and a usable description', (id) => {
    const { html, locale } = rendered.find((r) => r.id === id)
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? ''
    const description = html.match(/name="description" content="([^"]+)"/)?.[1] ?? ''
    const h1s = html.match(/<h1[\s>]/g) ?? []
    expect(h1s, 'exactly one H1').toHaveLength(1)
    expect(title).toMatch(NAME_TOKEN)
    expect(title).not.toMatch(HYPE)
    expect(description).not.toMatch(HYPE)
    expect(description.length).toBeGreaterThanOrEqual(24)
    expect(description.length).toBeLessThanOrEqual(180)
    if (locale === 'en') {
      expect(title.length).toBeLessThanOrEqual(70)
    }
    expect(html).toContain(`property="og:title" content="${title}"`)
    expect(html).toContain(`property="og:description" content="${description}"`)
  })

  it.each(rendered.map((r) => r.id))('%s ships share alts, twitter:site, and inLanguage', (id) => {
    const { html, locale } = rendered.find((r) => r.id === id)
    expect(html).toContain('property="og:image:alt"')
    expect(html).toContain('name="twitter:image:alt"')
    expect(html).toContain(`name="twitter:site" content="${TWITTER_SITE}"`)
    expect(html).toContain(`"inLanguage":"${locale}"`)
    expect(html).toContain('hreflang="x-default"')
  })
})
