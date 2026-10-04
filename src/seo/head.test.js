import { describe, expect, it } from 'vitest'
import { renderSeoHead } from './head.js'

describe('renderSeoHead', () => {
  it('renders core tags for en chronobee without image', () => {
    const html = renderSeoHead({
      locale: 'en',
      path: '/chronobee/',
      title: 'Chrono Bee',
      description: 'Track time',
      jsonLd: { '@type': 'SoftwareApplication', name: 'Chrono Bee' },
      extraHead: '<!-- Search console verification: paste real meta tags here when available -->',
    })
    expect(html).toContain('<title>Chrono Bee</title>')
    expect(html).toContain('name="description" content="Track time"')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/chronobee"')
    expect(html).toContain('property="og:locale" content="en_US"')
    expect(html).toContain('name="twitter:card" content="summary"')
    expect(html).toContain('name="twitter:site" content="@wukongnotnull"')
    expect(html).toContain('name="theme-color" content="#f0eee6"')
    expect(html).not.toContain('og:image')
    expect(html).not.toContain('property="twitter:')
    expect(html).toContain('application/ld+json')
    expect(html).toContain('Search console verification')
  })

  it('uses summary_large_image when ogImage set', () => {
    const html = renderSeoHead({
      locale: 'zh-CN',
      path: '/',
      title: 'AI之道',
      description: '平台',
      ogImage: 'https://waytoai.cn/og.png',
    })
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og.png"')
    expect(html).toContain('property="og:image:alt" content="AI之道"')
    expect(html).toContain('property="og:image:type" content="image/png"')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
    expect(html).toContain('name="twitter:image" content="https://waytoai.cn/og.png"')
    expect(html).toContain('name="twitter:image:alt" content="AI之道"')
    expect(html).toContain('name="twitter:site" content="@wukongnotnull"')
    expect(html).toContain('property="og:image:width" content="1200"')
    expect(html).toContain('property="og:image:height" content="630"')
  })

  it('skips hreflang when includeHreflang is false', () => {
    const html = renderSeoHead({
      locale: 'zh-CN',
      path: '/404.html',
      title: '页面不存在｜AI之道',
      description: '这个地址没有对应页面。',
      robots: 'noindex, follow',
      includeHreflang: false,
    })
    expect(html).toContain('name="robots" content="noindex, follow"')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/404.html"')
    expect(html).not.toContain('hreflang=')
    expect(html).not.toContain('og:locale:alternate')
  })
})
