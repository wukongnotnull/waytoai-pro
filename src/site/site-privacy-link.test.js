import { describe, expect, it } from 'vitest'
import { renderSitePrivacyLink, sitePrivacyHref } from './site-privacy-link.js'

describe('site privacy link', () => {
  it('uses slashless locale paths', () => {
    expect(sitePrivacyHref('zh-CN')).toBe('/privacy')
    expect(sitePrivacyHref('en')).toBe('/en/privacy')
    expect(sitePrivacyHref('zh-TW')).toBe('/zh-TW/privacy')
  })

  it('renders a labeled anchor', () => {
    expect(renderSitePrivacyLink('en', 'Site privacy notice')).toBe(
      '<a href="/en/privacy">Site privacy notice</a>',
    )
    expect(renderSitePrivacyLink('zh-CN', '')).toBe('')
  })
})
