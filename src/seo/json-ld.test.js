import { describe, expect, it } from 'vitest'
import {
  buildHomeJsonLd,
  buildSoftwareApplicationLd,
  buildWebPageLd,
  renderJsonLdScript,
} from './json-ld.js'

describe('json-ld', () => {
  it('home graph has Organization without logo and real sameAs', () => {
    const data = buildHomeJsonLd('zh-CN')
    const org = data['@graph'].find((x) => x['@type'] === 'Organization')
    expect(org.logo).toBeUndefined()
    expect(org.sameAs).toContain('https://github.com/WuKongNotNull')
    expect(org.sameAs.every((u) => u.startsWith('http'))).toBe(true)
  })

  it('SoftwareApplication has locked fields', () => {
    const app = buildSoftwareApplicationLd({
      locale: 'en',
      path: '/chronobee/',
      description: 'Time tracking',
    })
    expect(app['@type']).toBe('SoftwareApplication')
    expect(app.applicationCategory).toBe('LifestyleApplication')
    expect(app.operatingSystem).toBe('iOS, iPadOS, macOS')
    expect(app.url).toBe('https://waytoai.cn/en/chronobee/')
    expect(app.aggregateRating).toBeUndefined()
    expect(app.offers).toBeUndefined()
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

  it('renderJsonLdScript escapes angle brackets', () => {
    const html = renderJsonLdScript({ '@type': 'WebPage', name: 'A</script>B' })
    expect(html).toContain('<script type="application/ld+json">')
    expect(html).not.toMatch(/<\/script>B/)
  })
})
