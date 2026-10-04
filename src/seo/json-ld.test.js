import { describe, expect, it } from 'vitest'
import {
  buildBreadcrumbLd,
  buildDocPageLd,
  buildFaqPageLd,
  buildHomeJsonLd,
  buildProductPageLd,
  buildSoftwareApplicationLd,
  buildWebPageLd,
  faqItemsFromDetailsHtml,
  renderJsonLdScript,
} from './json-ld.js'

describe('json-ld', () => {
  it('home graph has Organization logo and real sameAs', () => {
    const data = buildHomeJsonLd('zh-CN')
    const org = data['@graph'].find((x) => x['@type'] === 'Organization')
    expect(org.logo).toBe('https://waytoai.cn/apple-touch-icon.svg')
    expect(org.sameAs).toContain('https://github.com/WuKongNotNull')
    expect(org.sameAs.every((u) => u.startsWith('http'))).toBe(true)
  })

  it('SoftwareApplication accepts product-specific name and OS', () => {
    const chrono = buildSoftwareApplicationLd({
      locale: 'en',
      path: '/chronobee/',
      description: 'Time tracking',
      name: 'Chrono Bee',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'iOS, iPadOS, macOS',
    })
    expect(chrono['@type']).toBe('SoftwareApplication')
    expect(chrono.name).toBe('Chrono Bee')
    expect(chrono.applicationCategory).toBe('LifestyleApplication')
    expect(chrono.operatingSystem).toBe('iOS, iPadOS, macOS')
    expect(chrono.url).toBe('https://waytoai.cn/en/chronobee')
    expect(chrono.inLanguage).toBe('en')
    expect(chrono.aggregateRating).toBeUndefined()
    expect(chrono.offers).toBeUndefined()

    const vole = buildSoftwareApplicationLd({
      locale: 'zh-CN',
      path: '/vole/',
      description: 'macOS cleanup CLI',
      name: 'Vole',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'macOS',
    })
    expect(vole.name).toBe('Vole')
    expect(vole.applicationCategory).toBe('UtilitiesApplication')
    expect(vole.operatingSystem).toBe('macOS')
    expect(vole.url).toBe('https://waytoai.cn/vole')
    expect(vole.inLanguage).toBe('zh-CN')
  })

  it('WebPage links to site', () => {
    const page = buildWebPageLd({
      locale: 'zh-CN',
      path: '/chronobee/privacy/',
      title: 'Privacy',
      description: 'Desc',
    })
    expect(page.isPartOf.url).toBe('https://waytoai.cn/')
  })

  it('buildFaqPageLd maps q/a and rejects empty lists', () => {
    const data = buildFaqPageLd([
      { q: '适合谁？', a: '想知道一天去哪了的人' },
    ])
    expect(data['@type']).toBe('FAQPage')
    expect(data.mainEntity).toEqual([
      {
        '@type': 'Question',
        name: '适合谁？',
        acceptedAnswer: { '@type': 'Answer', text: '想知道一天去哪了的人' },
      },
    ])
    expect(data.aggregateRating).toBeUndefined()
    expect(data.offers).toBeUndefined()
    expect(() => buildFaqPageLd([])).toThrow(/non-empty/)
    expect(buildFaqPageLd([{ q: 'Q', a: 'A' }], { locale: 'zh-TW' }).inLanguage).toBe(
      'zh-TW'
    )
  })

  it('faqItemsFromDetailsHtml maps existing support FAQs and strips markup', () => {
    const items = faqItemsFromDetailsHtml(`
      <details>
        <summary>How do I start recording?</summary>
        <p>Open the Record tab.</p>
      </details>
      <details>
        <summary>What is iCloud sync?</summary>
        <p>It syncs <strong>text</strong> and time.</p>
        <ul><li>Metadata</li></ul>
      </details>
    `)
    expect(items).toEqual([
      { q: 'How do I start recording?', a: 'Open the Record tab.' },
      { q: 'What is iCloud sync?', a: 'It syncs text and time. Metadata' },
    ])
  })

  it('buildBreadcrumbLd writes locale-aware absolute items', () => {
    const data = buildBreadcrumbLd({
      locale: 'en',
      crumbs: [
        { name: 'WayToAI', path: '/' },
        { name: 'Chrono Bee', path: '/chronobee/' },
      ],
    })
    expect(data['@type']).toBe('BreadcrumbList')
    expect(data.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'WayToAI', item: 'https://waytoai.cn/en' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Chrono Bee',
        item: 'https://waytoai.cn/en/chronobee',
      },
    ])
    expect(() => buildBreadcrumbLd({ locale: 'en', crumbs: [{ name: 'Only', path: '/' }] })).toThrow(
      /two crumbs/
    )
  })

  it('product and doc helpers attach breadcrumbs without offers', () => {
    const product = buildProductPageLd({
      locale: 'zh-CN',
      path: '/qnoto/',
      name: 'Qnoto',
      description: 'Notes',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'macOS',
      brandHomeLabel: 'AI之道',
      productLabel: 'Qnoto',
      faqItems: [{ q: '离线吗？', a: '是' }],
    })
    expect(product.map((block) => block['@type'])).toEqual([
      'SoftwareApplication',
      'BreadcrumbList',
      'FAQPage',
    ])
    expect(product[2].inLanguage).toBe('zh-CN')
    expect(product[0].offers).toBeUndefined()

    const doc = buildDocPageLd({
      locale: 'en',
      path: '/chronobee/support/',
      title: 'Chrono Bee Support',
      description: 'Help',
      brandHomeLabel: 'WayToAI',
      productLabel: 'Chrono Bee',
      productPath: '/chronobee/',
      faqItems: [{ q: 'How?', a: 'This way' }],
    })
    expect(doc.map((block) => block['@type'])).toEqual(['WebPage', 'BreadcrumbList', 'FAQPage'])
    expect(doc[1].itemListElement).toHaveLength(3)
  })

  it('renderJsonLdScript escapes angle brackets', () => {
    const html = renderJsonLdScript({ '@type': 'WebPage', name: 'A</script>B' })
    expect(html).toContain('<script type="application/ld+json">')
    expect(html).not.toMatch(/<\/script>B/)
  })
})
