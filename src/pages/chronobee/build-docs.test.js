import { describe, expect, it } from 'vitest'
import { buildChronoBeePrivacy } from './build-privacy.js'
import { buildChronoBeeSupport } from './build-support.js'

describe('Chrono Bee legal builders', () => {
  it('EN privacy has English title and prefixed footer links', () => {
    const html = buildChronoBeePrivacy('en')
    expect(html).toContain('Chrono Bee Privacy Policy')
    expect(html).toContain('href="/en/chronobee/support/"')
    expect(html).toContain('Principles we follow')
  })

  it('EN support has English title and prefixed footer links', () => {
    const html = buildChronoBeeSupport('en')
    expect(html).toContain('Chrono Bee Support')
    expect(html).toContain('href="/en/chronobee/privacy/"')
    expect(html).toContain('Recommended troubleshooting')
  })

  it('zh-CN privacy keeps unprefixed paths', () => {
    const html = buildChronoBeePrivacy('zh-CN')
    expect(html).toContain('Chrono Bee 隐私政策')
    expect(html).toContain('href="/chronobee/"')
  })
})
