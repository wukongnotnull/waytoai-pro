import { describe, expect, it } from 'vitest'
import { getWukongCodeMessages } from '../../i18n/get-wukong-code-messages.js'

describe('getWukongCodeMessages', () => {
  it('returns complete localized Wukong Code catalogs', () => {
    const zh = getWukongCodeMessages('zh-CN').wukongCodeLanding
    const tw = getWukongCodeMessages('zh-TW').wukongCodeLanding
    const en = getWukongCodeMessages('en').wukongCodeLanding

    expect(zh.hero.title).toBe('让编程智能体像工程师一样工作')
    expect(tw.hero.title).toBe('讓程式設計智能體像工程師一樣工作')
    expect(en.hero.title).toBe('Make coding agents work like engineers')
    expect(zh.pipeline.stages).toHaveLength(7)
    expect(tw.pipeline.stages).toHaveLength(7)
    expect(en.pipeline.stages).toHaveLength(7)
    expect(zh.capabilities.items).toHaveLength(6)
    expect(zh.environments.items).toHaveLength(10)
  })

  it('falls back to zh-CN for an unknown locale', () => {
    const { wukongCodeLanding } = getWukongCodeMessages('fr')
    expect(wukongCodeLanding.hero.title).toBe('让编程智能体像工程师一样工作')
  })
})
