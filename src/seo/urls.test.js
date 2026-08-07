import { describe, expect, it } from 'vitest'
import { absoluteUrl } from './urls.js'
import { SITE_ORIGIN } from './site.js'

describe('absoluteUrl', () => {
  it('builds production absolutes for default and prefixed locales', () => {
    expect(SITE_ORIGIN).toBe('https://waytoai.cn')
    expect(absoluteUrl('zh-CN', '/')).toBe('https://waytoai.cn/')
    expect(absoluteUrl('zh-CN', '/chronobee/')).toBe('https://waytoai.cn/chronobee/')
    expect(absoluteUrl('en', '/')).toBe('https://waytoai.cn/en/')
    expect(absoluteUrl('zh-TW', '/chronobee/privacy/')).toBe(
      'https://waytoai.cn/zh-TW/chronobee/privacy/'
    )
  })
})
