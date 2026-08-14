import { describe, expect, it } from 'vitest'
import { listIndexableEntries, toSitemapXml } from './sitemap.js'

describe('sitemap', () => {
  it('lists 18 indexable URLs', () => {
    const entries = listIndexableEntries()
    expect(entries).toHaveLength(18)
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/en/chronobee/support/')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/vole/')
    expect(entries.map((e) => e.url)).not.toContain('https://waytoai.cn/vole-macos/')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/wukong-code/')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/en/wukong-code/')
    expect(entries.map((e) => e.url)).toContain(
      'https://waytoai.cn/zh-TW/wukong-code/'
    )
    expect(entries.map((e) => e.url)).not.toContain('https://waytoai.cn/design-system.html')
  })

  it('serializes loc and lastmod only', () => {
    const xml = toSitemapXml({ buildDate: new Date('2026-08-07T12:00:00Z') })
    expect(xml).toContain('<loc>https://waytoai.cn/</loc>')
    expect(xml).toContain('<lastmod>2026-08-07</lastmod>')
    expect(xml).not.toContain('changefreq')
    expect(xml).not.toContain('priority')
  })
})
