import { describe, expect, it } from 'vitest'
import { buildHomeSeo } from './home-seo.js'

describe('buildHomeSeo', () => {
  it('injects locale home meta without placeholders', () => {
    const html = buildHomeSeo('zh-CN')
    expect(html).toContain('AI之道｜悟空非空也粉丝专享的AI学习与产品')
    expect(html).toContain('"@type":"Organization"')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
    expect(html).toContain('name="twitter:site" content="@wukongnotnull"')
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og/home.png"')
    expect(html).toContain('property="og:image:alt" content="AI之道｜悟空非空也粉丝专享的AI学习与产品"')
    expect(html).not.toMatch(/content="[^"]*placeholder/)
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/"')
    expect(html).toContain('Do not commit placeholders')
  })
})
