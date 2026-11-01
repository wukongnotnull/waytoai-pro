import { describe, expect, it } from 'vitest'
import { listIndexableEntries, toSitemapXml } from './sitemap.js'

describe('sitemap', () => {
  it('lists 42 indexable URLs', () => {
    const entries = listIndexableEntries()
    expect(entries).toHaveLength(42)
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/')
    expect(entries.map((e) => e.url)).not.toContain('https://waytoai.cn/privacy')
    expect(entries.map((e) => e.url)).not.toContain('https://waytoai.cn/en/privacy')
    expect(entries.map((e) => e.url)).not.toContain('https://waytoai.cn/zh-TW/privacy')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/en/chronobee/support')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/vole')
    expect(entries.map((e) => e.url)).not.toContain('https://waytoai.cn/vole-macos')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/wukong-code')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/en/wukong-code')
    expect(entries.map((e) => e.url)).toContain(
      'https://waytoai.cn/zh-TW/wukong-code'
    )
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/qnoto')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/en/qnoto')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/zh-TW/qnoto')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/image-inspirer')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/en/image-inspirer')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/zh-TW/image-inspirer')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/niukx')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/en/niukx')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/zh-TW/niukx')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/pangu-distill')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/en/pangu-distill')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/zh-TW/pangu-distill')
    expect(entries.map((e) => e.url)).not.toContain('https://waytoai.cn/design-system.html')
  })

  it('serializes loc and xhtml hreflang', () => {
    const xml = toSitemapXml()
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"')
    expect(xml).toContain('<loc>https://waytoai.cn/</loc>')
    expect(xml).toContain(
      '<xhtml:link rel="alternate" hreflang="zh-CN" href="https://waytoai.cn/" />'
    )
    expect(xml).toContain(
      '<xhtml:link rel="alternate" hreflang="zh-TW" href="https://waytoai.cn/zh-TW" />'
    )
    expect(xml).toContain(
      '<xhtml:link rel="alternate" hreflang="en" href="https://waytoai.cn/en" />'
    )
    expect(xml).toContain(
      '<xhtml:link rel="alternate" hreflang="x-default" href="https://waytoai.cn/" />'
    )
    expect(xml).not.toContain('changefreq')
    expect(xml).not.toContain('priority')
    expect(xml).not.toContain('lastmod')
  })

  it('emits no lastmod at all', () => {
    // A build-time `new Date()` claimed all 27 URLs changed today, every build.
    // Absent beats wrong; see the note in sitemap.js for why the git-derived
    // alternative does not survive CI's shallow checkout.
    const xml = toSitemapXml()
    expect(xml).not.toContain('lastmod')
  })

  it('emits one url element per indexable entry', () => {
    const xml = toSitemapXml()
    const urls = xml.match(/<url>/g) ?? []
    expect(urls).toHaveLength(listIndexableEntries().length)
  })
})
