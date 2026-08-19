import { describe, expect, it } from 'vitest'
import { buildChronoBeeLanding } from './build-landing.js'

describe('buildChronoBeeLanding', () => {
  it('EN landing uses English headline and prefixed links', () => {
    const html = buildChronoBeeLanding('en')
    expect(html).toContain('lang="en"')
    expect(html).toContain('Don&#39;t let the day end as just “that was fast.”')
    expect(html).toContain('href="/en/chronobee/support"')
    expect(html).toContain('href="/en"')
  })

  it('zh-CN landing keeps unprefixed chronobee paths', () => {
    const html = buildChronoBeeLanding('zh-CN')
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('一天过完，别只剩「好快啊」。')
    expect(html).toContain('href="/chronobee/privacy"')
    expect(html).toContain('src="/favicon.svg"')
    expect(html).toContain('doc-brand-mark')
  })

  it('download buttons open the Chrono Bee App Store listing', () => {
    const html = buildChronoBeeLanding('zh-CN')
    expect(html).toContain('href="https://apps.apple.com/us/app/chrono-bee/id6798507431"')
    expect((html.match(/href="https:\/\/apps\.apple\.com\/us\/app\/chrono-bee\/id6798507431"/g) || []).length).toBe(2)
    expect(html).toContain('升级 Pro')
    expect(html).toContain('href="#download"')
    expect(html).toContain('id="download"')
  })

  it('includes canonical, hreflang, and SoftwareApplication', () => {
    const html = buildChronoBeeLanding('en')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/chronobee"')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/chronobee"')
    expect(html).toContain('LifestyleApplication')
    expect(html).toContain('name="twitter:card" content="summary"')
  })
})
