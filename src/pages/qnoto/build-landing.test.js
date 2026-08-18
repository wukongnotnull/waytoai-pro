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
    expect(html).not.toContain('href="#download"')
  })

  it('maps landing copy sections and the download anchor', () => {
    const html = buildQnotoLanding('zh-CN')
    expect(html).toContain('id="pain"')
    expect(html).toContain('id="howto"')
    expect(html).toContain('id="features"')
    expect(html).toContain('id="data"')
    expect(html).toContain('id="personalize"')
    expect(html).toContain('id="requirements"')
    expect(html).toContain('id="faq"')
    expect(html).toContain('id="download"')
    expect(html).toContain('灵感不该浪费在打开软件的路上')
    expect(html).toContain('让记录快过遗忘')
    expect(html).toContain('Quick Note. Quick Mind.')
    expect((html.match(/<details>/g) || []).length).toBe(4)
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
