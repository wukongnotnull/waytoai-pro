import { describe, expect, it } from 'vitest'
import { renderSitePrivacyBody, sitePrivacySeo } from './build-privacy.js'

describe('site privacy page', () => {
  it('renders h1 and Umami disclosure for zh-CN', () => {
    const { html } = renderSitePrivacyBody('zh-CN')
    expect(html).toMatch(/<h1>/)
    expect(html).toMatch(/Umami|umami/)
    expect(html).toContain('analytics.waytoai.cn')
    expect(html).toContain('waytoai.cn')
  })

  it('emits SEO title/description', () => {
    const seo = sitePrivacySeo('zh-CN')
    expect(seo).toContain('<title>')
    expect(seo).toContain('隐私')
  })
})
