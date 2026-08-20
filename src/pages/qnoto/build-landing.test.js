import { describe, expect, it } from 'vitest'
import { LOCALES } from '../../i18n/locales.js'
import { buildQnotoLanding } from './build-landing.js'

describe('buildQnotoLanding', () => {
  it('zh-CN landing uses Qnoto brand and unprefixed /qnoto path', () => {
    const html = buildQnotoLanding('zh-CN')
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('Qnoto')
    expect(html).toContain('随手记，快速记')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/qnoto"')
    expect(html).toContain('href="/qnoto"')
    expect(html).toContain('src="/favicon.svg"')
    expect(html).toContain('doc-brand-mark')
    expect(html).not.toMatch(/qnote/i)
  })

  it('EN landing uses English copy, Qnoto brand, and prefixed links', () => {
    const html = buildQnotoLanding('en')
    expect(html).toContain('lang="en"')
    expect(html).toContain('Qnoto')
    expect(html).toContain('Jot it down. Fast.')
    expect(html).toContain('href="/en"')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/qnoto"')
    expect(html).not.toMatch(/qnote/i)
  })

  it('includes canonical, hreflang, and SoftwareApplication for macOS', () => {
    const html = buildQnotoLanding('en')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/qnoto"')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/qnoto"')
    expect(html).toContain('UtilitiesApplication')
    expect(html).toContain('macOS')
    expect(html).toContain('name="twitter:card" content="summary"')
    expect(html).toContain('"name":"Qnoto"')
  })

  it('download buttons start a same-origin Qnoto dmg download', () => {
    const html = buildQnotoLanding('zh-CN')
    expect(html).toContain('href="/downloads/qnoto.dmg"')
    expect(html).toContain('download="Qnoto.dmg"')
    expect((html.match(/href="\/downloads\/qnoto\.dmg"/g) || []).length).toBe(2)
  })

  it('hero follows Chrono Bee layout: brand row, two CTAs, carousel, then notch', () => {
    const html = buildQnotoLanding('zh-CN')
    const hero = html.match(/<section class="cb-hero"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(hero).toContain('class="cb-hero-brand-row"')
    expect(hero).toContain('qn-logo-placeholder')
    expect(hero).toContain('id="qnoto-brand"')
    expect(hero).toContain('class="cb-hero-shots"')
    expect(hero).toContain('data-hero-carousel')
    expect((hero.match(/data-hero-slide/g) || []).length).toBe(2)
    expect((hero.match(/data-hero-dot/g) || []).length).toBe(2)
    expect((hero.match(/qn-shot-placeholder/g) || []).length).toBe(2)
    expect(hero).toContain('href="/downloads/qnoto.dmg"')
    expect(hero).toContain('href="#pro"')
    expect(hero.indexOf('cb-hero-copy')).toBeLessThan(hero.indexOf('cb-hero-shots'))
    expect(hero.indexOf('cb-hero-shots')).toBeLessThan(hero.indexOf('qnoto-notch'))
    expect(hero).not.toContain('qnoto-hero-lead')
    expect(hero).not.toContain('qnoto-hero-body')
    expect(html).toContain('4000')
    expect(html).toContain('prefers-reduced-motion')
  })

  it('maps landing copy sections and the download anchor', () => {
    const html = buildQnotoLanding('zh-CN')
    expect(html).toContain('id="features"')
    expect(html).toContain('id="howto"')
    expect(html).toContain('id="pro"')
    expect(html).toContain('id="privacy"')
    expect(html).toContain('id="faq"')
    expect(html).toContain('id="download"')
    expect(html).toContain('让记录快过遗忘')
    expect(html).toContain('Quick Note. Quick Mind.')
    expect((html.match(/<details>/g) || []).length).toBe(4)
  })

  it('below-the-fold sections use Chrono Bee card grids', () => {
    const html = buildQnotoLanding('zh-CN')
    expect(html).toContain('cb-card-grid-features')
    expect(html).toContain('cb-card-grid-4')
    expect(html).toContain('href="#download"')
    const features = html.match(/<ol class="cb-card-grid cb-card-grid-features">[\s\S]*?<\/ol>/)?.[0] ?? ''
    expect((features.match(/<li>/g) || []).length).toBe(6)
    expect((features.match(/<time>/g) || []).length).toBe(6)
    const howto = html.match(/<ol class="cb-card-grid cb-card-grid-4">[\s\S]*?<\/ol>/)?.[0] ?? ''
    expect((howto.match(/<li>/g) || []).length).toBe(4)
    const pro = html.match(/<section class="cb-pro"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect((pro.match(/<li>/g) || []).length).toBe(4)
    const privacy = html.match(/<section class="cb-section" id="privacy"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect((privacy.match(/<li>/g) || []).length).toBe(4)
    expect(html).toContain('cb-close-tape')
    expect(html).not.toContain('id="pain"')
    expect(html).not.toContain('id="personalize"')
    expect(html).not.toContain('id="requirements"')
    expect(html).not.toContain('id="data"')
  })

  it('keeps FAQ count identical across locales and never uses qnote', () => {
    const counts = LOCALES.map(
      (locale) => (buildQnotoLanding(locale).match(/<details>/g) || []).length
    )
    expect(new Set(counts).size).toBe(1)
    expect(counts[0]).toBe(4)
    for (const locale of LOCALES) {
      expect(buildQnotoLanding(locale)).not.toMatch(/qnote/i)
    }
  })
})
