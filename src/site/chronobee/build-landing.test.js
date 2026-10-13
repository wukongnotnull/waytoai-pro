import { describe, expect, it } from 'vitest'
import { LOCALES } from '../../i18n/locales.js'
import { buildChronoBeeLanding } from './build-landing.js'

describe('buildChronoBeeLanding', () => {
  it('scopes the landing body to the shared light theme', () => {
    const html = buildChronoBeeLanding('zh-CN')
    expect(html).toContain('class="ds-product cb-landing theme-light"')
  })

  it('EN landing uses English headline and prefixed links', () => {
    const html = buildChronoBeeLanding('en')
    expect(html).toContain('lang="en"')
    expect(html).toContain('Don&#39;t let the day end as just “that was fast”')
    expect(html).toContain('href="/en/chronobee/support"')
    expect(html).not.toContain('href="/en/privacy"')
    expect(html).toContain('href="/en"')
  })

  it('zh-CN landing keeps unprefixed chronobee paths', () => {
    const html = buildChronoBeeLanding('zh-CN')
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('一天过完，别只剩「好快啊」')
    expect(html).toContain('href="/chronobee/privacy"')
    expect(html).not.toContain('href="/privacy"')
    expect(html).toContain('src="/favicon.svg"')
    expect(html).toContain('doc-brand-mark')
    expect(html).toContain('AI之道')
    expect(html).not.toContain('AI之道官网')
    expect(html).toContain('返回首页')
    expect(html).not.toContain('返回官网')
  })

  it('download buttons open the Chrono Bee App Store listing', () => {
    const html = buildChronoBeeLanding('zh-CN')
    expect(html).toContain('href="https://apps.apple.com/us/app/chrono-bee/id6798507431"')
    expect((html.match(/href="https:\/\/apps\.apple\.com\/us\/app\/chrono-bee\/id6798507431"/g) || []).length).toBe(2)
    expect(html).toContain('升级Pro')
    expect(html).toContain('href="#download"')
    expect(html).toContain('id="download"')
  })

  it('tags App Store download buttons', () => {
    const html = buildChronoBeeLanding('zh-CN')
    expect((html.match(/data-umami-event="cta-download-chronobee"/g) || []).length).toBe(2)
    expect(html).not.toMatch(/href="#pro"[^>]*data-umami-event/)
    expect(html).not.toMatch(/href="#download"[^>]*data-umami-event/)
  })

  it('hero shots are a timed carousel of the two product frames', () => {
    const html = buildChronoBeeLanding('zh-CN')
    const hero = html.match(/<section class="cb-hero"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(hero).toContain('class="cb-hero-shots"')
    expect(hero).toContain('data-hero-carousel')
    expect((hero.match(/data-hero-slide/g) || []).length).toBe(2)
    expect((hero.match(/data-hero-dot/g) || []).length).toBe(2)
    expect(hero).toContain('/images/chronobee/record-footprints.webp')
    expect(hero).toContain('/images/chronobee/ai-profile.webp')
    expect((hero.match(/width="1024" height="768"/g) || []).length).toBe(2)
    expect(hero).toContain('fetchpriority="high"')
    expect(hero).toContain('fetchpriority="low"')
    expect(hero).toContain('decoding="async"')
    expect(hero).toContain('id="cb-brand"')
    expect(hero).toContain('/images/chronobee/logo.webp')
    expect(hero).not.toContain('cb-hero-lead')
    expect(hero).not.toContain('cb-hero-body')
    expect(hero.indexOf('cb-hero-copy')).toBeLessThan(hero.indexOf('cb-hero-shots'))
    expect(hero.indexOf('cb-hero-shots')).toBeLessThan(hero.indexOf('cb-daytape'))
    expect(hero.indexOf('在App Store下载')).toBeLessThan(hero.indexOf('cb-hero-shots'))
    expect(html).toContain('4000')
    expect(html).toContain('prefers-reduced-motion')
  })

  it('includes canonical, hreflang, and SoftwareApplication', () => {
    const html = buildChronoBeeLanding('en')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/chronobee"')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/chronobee"')
    expect(html).toContain('LifestyleApplication')
    expect(html).toContain('FAQPage')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og/chronobee.png"')
  })

  it('below-the-fold sections use card grids', () => {
    const html = buildChronoBeeLanding('zh-CN')
    expect(html).toContain('row g-4 list-unstyled cb-card-grid ds-card-grid')
    expect(html).toContain('一天，拆给你看')
    const features = html.match(/<ol class="row g-4 list-unstyled cb-card-grid ds-card-grid">[\s\S]*?<\/ol>/)?.[0] ?? ''
    expect((features.match(/<li /g) || []).length).toBe(6)
    const howto = html.match(/<ol class="row g-4 list-unstyled cb-card-grid ds-card-grid">[\s\S]*?<\/ol>/g)?.[1] ?? ''
    expect((howto.match(/<li /g) || []).length).toBe(4)
    expect(howto).toContain('class="cb-card-idx ds-card-idx"')
    const pro = html.match(/<ul class="row g-4 list-unstyled cb-card-grid ds-card-grid">[\s\S]*?<\/ul>/)?.[0] ?? ''
    expect((pro.match(/<li /g) || []).length).toBe(4)
    expect(html).not.toContain('class="cb-footprint"')
    expect(html).not.toContain('class="cb-checklist"')
  })

  it('uses the shared ds-faq accordion, not product-chrome cb-faq', () => {
    const html = buildChronoBeeLanding('zh-CN')
    expect(html).toMatch(/class="[^"]*\bds-faq\b/)
    expect(html).not.toMatch(/\bcb-faq\b/)
  })

  it('loads shared chrome plus Chrono Bee–only rules, not Qnoto', () => {
    const html = buildChronoBeeLanding('zh-CN')
    expect(html).toContain('/styles/ds-core.css')
    expect(html).toContain('/styles/product-chrome.css')
    expect(html).toContain('/styles/chronobee-landing.css')
    expect(html).not.toContain('qnoto-landing.css')
  })

  it('never renders a literal undefined in any locale', () => {
    for (const locale of LOCALES) {
      expect(buildChronoBeeLanding(locale), locale).not.toContain('undefined')
    }
  })
})
