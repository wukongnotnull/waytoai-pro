import { describe, expect, it } from 'vitest'
import { home as zh } from './zh-CN/home.js'
import { home as tw } from './zh-TW/home.js'
import { home as en } from './en/home.js'

describe('home meta', () => {
  it('drops hype and stays locale-specific', () => {
    expect(zh.meta.title).not.toMatch(/全网最强/)
    expect(zh.meta.title).toBe('AI之道｜悟空非空也粉丝专享的 AI 学习平台')
    expect(zh.meta.description).toContain('Chrono Bee')
    expect(tw.meta.title).toContain('粉絲')
    expect(en.meta.description).toMatch(/WuKongNotNull/)
  })
})
