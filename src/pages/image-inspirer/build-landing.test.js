import { describe, expect, it } from 'vitest'
import { buildImageInspirerLanding } from './build-landing.js'

describe('image-inspirer landing', () => {
  it('zh-CN keeps the live title and install command', () => {
    const html = buildImageInspirerLanding('zh-CN')
    expect(html).toContain('灵感绘｜1538个图片提示词案例')
    expect(html).toContain('npx skills add wukongnotnull/image-inspirer')
    expect(html).toContain('FAQPage')
    expect(html).toContain('og:url" content="https://waytoai.cn/image-inspirer"')
    expect(html).toContain('class="ii-landing')
  })

  it('prefixes locale paths', () => {
    const html = buildImageInspirerLanding('en')
    expect(html).toContain('See it. Learn it. Adapt it.')
    expect(html).toContain('href="/en"')
    expect(html).toContain('og:url" content="https://waytoai.cn/en/image-inspirer"')
  })
})
