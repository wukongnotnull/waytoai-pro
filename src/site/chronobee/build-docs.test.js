import { describe, expect, it } from 'vitest'
import { LOCALES } from '../../i18n/locales.js'
import { buildChronoBeePrivacy } from './build-privacy.js'
import { buildChronoBeeSupport } from './build-support.js'

describe('Chrono Bee legal builders', () => {
  it('scopes privacy and support bodies to the shared light theme', () => {
    expect(buildChronoBeePrivacy('zh-CN')).toContain('class="ds-product cb-page theme-light"')
    expect(buildChronoBeeSupport('zh-CN')).toContain('class="ds-product cb-page theme-light"')
  })

  it('EN privacy has English title and prefixed footer links', () => {
    const html = buildChronoBeePrivacy('en')
    expect(html).toContain('Chrono Bee Privacy Policy')
    expect(html).toContain('href="/en/chronobee/support"')
    expect(html).not.toContain('href="/en/privacy"')
    expect(html).toContain('Principles we follow')
  })

  it('EN support has English title and prefixed footer links', () => {
    const html = buildChronoBeeSupport('en')
    expect(html).toContain('Chrono Bee Support')
    expect(html).toContain('href="/en/chronobee/privacy"')
    expect(html).toContain('Recommended troubleshooting')
  })

  it('zh-CN privacy keeps unprefixed paths', () => {
    const html = buildChronoBeePrivacy('zh-CN')
    expect(html).toContain('Chrono Bee隐私政策')
    expect(html).toContain('href="/chronobee"')
    expect(html).not.toContain('href="/privacy"')
    expect(html).toContain('AI之道')
    expect(html).not.toContain('AI之道官网')
    expect(html).toContain('返回首页')
    expect(html).not.toContain('返回官网')
  })

  it('privacy includes canonical and WebPage JSON-LD', () => {
    const html = buildChronoBeePrivacy('en')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/chronobee/privacy"')
    expect(html).toContain('"@type":"WebPage"')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/chronobee/privacy"')
  })

  it('support includes canonical, WebPage, breadcrumbs, and FAQ JSON-LD', () => {
    const html = buildChronoBeeSupport('zh-CN')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/chronobee/support"')
    expect(html).toContain('"@type":"WebPage"')
    expect(html).toContain('"@type":"BreadcrumbList"')
    expect(html).toContain('"@type":"FAQPage"')
    expect(html).toContain('如何开始记录？')
    expect(html).toContain('返回首页')
    expect(html).not.toContain('返回官网')
  })

  it('privacy never renders a literal undefined in any locale', () => {
    for (const locale of LOCALES) {
      expect(buildChronoBeePrivacy(locale), locale).not.toContain('undefined')
    }
  })

  it('support never renders a literal undefined in any locale', () => {
    for (const locale of LOCALES) {
      expect(buildChronoBeeSupport(locale), locale).not.toContain('undefined')
    }
  })
})
