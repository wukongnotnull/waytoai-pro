import { describe, expect, it } from 'vitest'
import { getImageInspirerMessages } from '../../i18n/get-image-inspirer-messages.js'
import { LOCALES } from '../../i18n/locales.js'
import { buildImageInspirerLanding } from './build-landing.js'

describe('getImageInspirerMessages', () => {
  it('returns complete localized Image Inspirer catalogs', () => {
    const zh = getImageInspirerMessages('zh-CN').imageInspirerLanding
    const tw = getImageInspirerMessages('zh-TW').imageInspirerLanding
    const en = getImageInspirerMessages('en').imageInspirerLanding

    expect(zh.hero.title).toBe('看得见、学得会、改得了')
    expect(tw.hero.title).toBe('看得見、學得會、改得了')
    expect(en.hero.title).toBe('See it. Learn it. Adapt it.')
    expect(zh.categories.items).toHaveLength(13)
    expect(tw.categories.items).toHaveLength(13)
    expect(en.categories.items).toHaveLength(13)
    expect(zh.capabilities.items).toHaveLength(4)
    expect(zh.howto.steps).toHaveLength(3)
    expect(zh.faq.items).toHaveLength(4)
    expect(zh.installCommand).toBe('npx skills add wukongnotnull/image-inspirer')
    expect(zh.links.github).toBe('https://github.com/wukongnotnull/image-inspirer')
  })

  it('falls back to zh-CN for an unknown locale', () => {
    const { imageInspirerLanding } = getImageInspirerMessages('fr')
    expect(imageInspirerLanding.hero.title).toBe('看得见、学得会、改得了')
  })
})

describe('buildImageInspirerLanding', () => {
  it('renders semantic zh-CN content and install CTAs', () => {
    const html = buildImageInspirerLanding('zh-CN')
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('<h1>看得见、学得会、改得了</h1>')
    expect(html).toContain('class="col-12 ii-demo"')
    expect(html).toContain('城市生命系统图谱')
    expect(html).toContain('class="row g-3 list-unstyled ii-category-grid ds-boxed-row"')
    expect(
      (
        html.match(/<ol class="row g-3 list-unstyled ii-category-grid ds-boxed-row">[\s\S]*?<\/ol>/)?.[0].match(
          /<li /g
        ) || []
      ).length
    ).toBe(13)
    expect(html).toContain('npx skills add wukongnotnull/image-inspirer')
    expect(html).toContain('id="install"')
    expect(html).toContain('data-copy="npx skills add wukongnotnull/image-inspirer"')
    expect(html).toContain('github.com/wukongnotnull/image-inspirer')
    expect(html).toContain('rel="noopener noreferrer"')
    expect(html).toContain('AI之道')
    expect(html).not.toContain('AI之道官网')
    expect(html).toContain('返回首页')
    expect(html).not.toContain('返回官网')
  })

  it('renders locale-prefixed product links and localized copy', () => {
    const en = buildImageInspirerLanding('en')
    const tw = buildImageInspirerLanding('zh-TW')
    expect(en).toContain('href="/en/image-inspirer"')
    expect(en).toContain('See it. Learn it. Adapt it.')
    expect(en).toContain('Back to WayToAI')
    expect(en).toContain('Urban Metabolism Atlas')
    expect(tw).toContain('href="/zh-TW/image-inspirer"')
    expect(tw).toContain('看得見、學得會、改得了')
    expect(tw).toContain('AI之道')
    expect(tw).not.toContain('AI之道官網')
    expect(tw).toContain('返回首頁')
    expect(tw).not.toContain('返回官網')
  })

  it('includes canonical, hreflang and DeveloperApplication JSON-LD', () => {
    const html = buildImageInspirerLanding('en')
    expect(html).toContain(
      'rel="canonical" href="https://waytoai.cn/en/image-inspirer"'
    )
    expect(html).toContain(
      'hreflang="x-default" href="https://waytoai.cn/image-inspirer"'
    )
    expect(html).toContain('"name":"Image Inspirer"')
    expect(html).toContain('"applicationCategory":"DeveloperApplication"')
    expect(html).toContain('"operatingSystem":"Cross-platform"')
    expect(html).toContain('FAQPage')
    expect(html).toContain(
      'property="og:image" content="https://waytoai.cn/og/image-inspirer.png"'
    )
  })

  it('keeps all core information readable before JavaScript runs', () => {
    const html = buildImageInspirerLanding('zh-CN')
    expect(html).toContain('海报与排版')
    expect(html).toContain('1538')
    expect(html).toContain('类型明确')
    expect(html).toContain('帮我找信息图可视化的案例')
    expect(html).toContain('<details>')
    expect(html).toContain('navigator.clipboard')
  })

  it('uses Bootstrap columns for page grids', () => {
    const html = buildImageInspirerLanding('zh-CN')
    expect(html).toContain('class="row g-4 ii-hero-grid"')
    expect(html).toContain('class="col-12 ii-hero-copy"')
    expect(html).toContain('class="col-12 ii-demo"')
    expect(html).toContain('class="row g-4 ii-capability-layout"')
    expect(html).toContain('class="col-12 col-lg-5 ii-capability-head"')
    expect(html).toContain('class="col-12 col-lg-7 ii-capability-list"')
    expect(html).toContain('class="row g-3 list-unstyled ii-category-grid ds-boxed-row"')
    expect(html).toContain('<li class="col-12 col-md-6 col-lg-3">')
    expect(html).toContain('class="row g-4 list-unstyled ii-howto-list"')
    expect(html).toContain('<li class="col-12 col-md-4">')
    expect(html).toContain('class="row g-4 ii-close-grid"')
    expect(html).toContain('class="col-12 col-lg-7"')
    expect(html).toContain('class="col-12 col-lg-5 ii-close-statement"')
    expect(html).not.toContain('class="ii-shell ii-hero-grid"')
    expect(html).not.toContain('class="ii-shell ii-capability-layout"')
    expect(html).not.toContain('class="ii-shell ii-close-grid"')
  })

  it('uses ds-faq for the FAQ accordion list', () => {
    const html = buildImageInspirerLanding('zh-CN')
    expect(html).toContain('class="ds-faq"')
    expect(html).not.toContain('ii-faq-list')
  })

  it('never renders a literal undefined in any locale', () => {
    for (const locale of LOCALES) {
      expect(buildImageInspirerLanding(locale), locale).not.toContain('undefined')
    }
  })

  it('tags copy-install and GitHub CTAs but not in-page install jumps', () => {
    const html = buildImageInspirerLanding('zh-CN')
    expect(html).toContain('data-umami-event="cta-install-image-inspirer"')
    expect((html.match(/data-umami-event="cta-github-image-inspirer"/g) || []).length).toBe(3)
    expect(html).not.toMatch(/href="#install"[^>]*data-umami-event/)
  })
})
