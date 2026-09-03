import { describe, expect, it } from 'vitest'
import {
  buildFaqPageLd,
  buildHomeJsonLd,
  buildSoftwareApplicationLd,
  buildWebPageLd,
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
  })

  it('renderJsonLdScript escapes angle brackets', () => {
    const html = renderJsonLdScript({ '@type': 'WebPage', name: 'A</script>B' })
    expect(html).toContain('<script type="application/ld+json">')
    expect(html).not.toMatch(/<\/script>B/)
  })
})
