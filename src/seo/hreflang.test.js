import { describe, expect, it } from 'vitest'
import { renderHreflangLinks } from './hreflang.js'

describe('renderHreflangLinks', () => {
  it('emits three locales plus x-default to zh-CN for chronobee', () => {
    const html = renderHreflangLinks('/chronobee/')
    expect(html).toContain('hreflang="zh-CN" href="https://waytoai.cn/chronobee/"')
    expect(html).toContain('hreflang="zh-TW" href="https://waytoai.cn/zh-TW/chronobee/"')
    expect(html).toContain('hreflang="en" href="https://waytoai.cn/en/chronobee/"')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/chronobee/"')
  })

  it('x-default for home is zh-CN root', () => {
    const html = renderHreflangLinks('/')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/"')
  })
})
