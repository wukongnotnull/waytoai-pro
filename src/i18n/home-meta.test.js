import { describe, expect, it } from 'vitest'
import { home as zh } from './zh-CN/home.js'
import { home as tw } from './zh-TW/home.js'
import { home as en } from './en/home.js'

const HYPE = /全网最强|全网最牛|全網最強|全網最牛/

function copySurfaces(catalog) {
  return [
    catalog.meta.title,
    catalog.meta.description,
    catalog.hero.subtitle,
    ...catalog.nav.flatMap((item) => [
      item.description,
      ...(item.children ?? []).map((child) => child.description),
    ]),
    ...catalog.products.spotlights.map((item) => item.description),
    ...catalog.products.items.map((item) => item.description),
  ].filter(Boolean)
}

describe('home meta', () => {
  it('locks titles that name every shipped product and drop hype', () => {
    expect(zh.meta.title).toBe('AI之道｜悟空非空也粉丝专享的AI学习与产品')
    expect(zh.meta.description).toBe(
      '悟空非空也出品：AI学习与会员服务，以及Qnoto、Chrono Bee、Vole、Wukong Code与灵感绘'
    )
    expect(tw.meta.title).toBe('AI之道｜悟空非空也粉絲專享的AI學習與產品')
    expect(tw.meta.description).toBe(
      '悟空非空也出品：AI學習與會員服務，以及Qnoto、Chrono Bee、Vole、Wukong Code與靈感繪'
    )
    expect(en.meta.title).toBe('WayToAI — AI learning and products for fans | by WuKongNotNull')
    expect(en.meta.description).toBe(
      'Fan-focused AI learning and membership from WuKongNotNull, plus Qnoto, Chrono Bee, Vole, Wukong Code, and Image Inspirer'
    )
  })

  it('rejects hype in title, subtitle, and product descriptions', () => {
    for (const [locale, catalog] of [
      ['zh-CN', zh],
      ['zh-TW', tw],
      ['en', en],
    ]) {
      for (const text of copySurfaces(catalog)) {
        expect(text, `${locale}: ${text}`).not.toMatch(HYPE)
      }
    }
    expect(zh.hero.subtitle).toBe('粉丝专享的AI学习与产品站')
    expect(tw.hero.subtitle).toBe('粉絲專享的AI學習與產品站')
  })

  it('lists Image Inspirer and links the knowledge card', () => {
    const wiki = 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf'
    expect(zh.nav[2].children.map((c) => c.path)).toContain('/image-inspirer/')
    expect(zh.products.spotlights.map((s) => s.path)).toContain('/image-inspirer/')
    expect(zh.products.items[0].href).toBe(wiki)
    expect(tw.products.items[0].href).toBe(wiki)
    expect(en.products.items[0].href).toBe(wiki)
  })
})
