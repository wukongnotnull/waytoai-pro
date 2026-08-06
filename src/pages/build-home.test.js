import { describe, expect, it } from 'vitest'
import { buildHomeHtml } from './build-home.js'

describe('buildHomeHtml i18n', () => {
  it('renders Simplified Chinese by default', () => {
    const html = buildHomeHtml('zh-CN')
    expect(html).toContain('成为会员')
    expect(html).toContain('关于我们')
    expect(html).toContain('href="/chronobee/"')
  })

  it('renders English', () => {
    const html = buildHomeHtml('en')
    expect(html).toContain('Become a Member')
    expect(html).toContain('About')
    expect(html).toContain('href="/en/chronobee/"')
    expect(html).not.toContain('成为会员')
  })

  it('renders Traditional Chinese', () => {
    const html = buildHomeHtml('zh-TW')
    expect(html).toContain('成為會員')
    expect(html).toContain('href="/zh-TW/chronobee/"')
  })
})
