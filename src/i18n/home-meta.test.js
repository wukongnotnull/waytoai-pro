import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { home as zh } from './zh-CN/home.js'
import { home as tw } from './zh-TW/home.js'
import { home as en } from './en/home.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const PRODUCTS = ['Qnoto', 'Chrono Bee', 'Vole', 'Wukong Code', '灵感绘', 'NiukX', '盘古蒸馏']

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
      '悟空非空也出品：AI学习与会员服务，以及Qnoto、Chrono Bee、Vole、Wukong Code、灵感绘、NiukX与盘古蒸馏、Wukong Git Graph'
    )
    expect(tw.meta.title).toBe('AI之道｜悟空非空也粉絲專享的AI學習與產品')
    expect(tw.meta.description).toBe(
      '悟空非空也出品：AI學習與會員服務，以及Qnoto、Chrono Bee、Vole、Wukong Code、靈感繪、NiukX與盤古蒸餾、Wukong Git Graph'
    )
    expect(en.meta.title).toBe('WayToAI — AI learning and products for fans | by WuKongNotNull')
    expect(en.meta.description).toBe(
      'Fan-focused AI learning and membership from WuKongNotNull, plus Qnoto, Chrono Bee, Vole, Wukong Code, Image Inspirer, NiukX, Pangu Distill, and Wukong Git Graph'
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
    const community =
      'https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=17fu40ee-44f2-4bf1-bddd-cc76cce37296'
    expect(zh.nav[2].children.map((c) => c.path)).toContain('/image-inspirer/')
    expect(zh.products.spotlights.map((s) => s.path)).toContain('/image-inspirer/')
    expect(zh.nav[2].children.map((c) => c.path)).toContain('/niukx/')
    expect(zh.products.spotlights.map((s) => s.path)).toContain('/niukx/')
    expect(zh.nav[2].children.find((c) => c.path === '/niukx/').tone).toBe('niukx')
    expect(zh.products.spotlights.find((s) => s.path === '/niukx/')?.description).toBe(
      '想开社区或加入别人的，也可以自己搭一份社区平台'
    )
    expect(tw.products.spotlights.find((s) => s.path === '/niukx/')?.description).toBe(
      '想開社群或加入別人的，也可以自己搭一份社群平台'
    )
    expect(en.products.spotlights.find((s) => s.path === '/niukx/')?.description).toBe(
      'Start a community or join someone else’s. Or run your own platform on a cloud server.'
    )
    expect(zh.nav[2].children.map((c) => c.path)).toContain('/pangu-distill/')
    expect(zh.products.spotlights.map((s) => s.path)).toContain('/pangu-distill/')
    expect(zh.nav[2].children.find((c) => c.path === '/pangu-distill/').tone).toBe('pangu')
    expect(zh.products.spotlights.find((s) => s.path === '/pangu-distill/')?.description).toBe(
      '从任意对象，提取可运行的思维框架'
    )
    expect(tw.products.spotlights.find((s) => s.path === '/pangu-distill/')?.description).toBe(
      '從任意對象，提取可運行的思維框架'
    )
    expect(en.products.spotlights.find((s) => s.path === '/pangu-distill/')?.description).toBe(
      'Extract runnable thinking frameworks from anything'
    )
    expect(zh.products.items[0].href).toBe(wiki)
    expect(tw.products.items[0].href).toBe(wiki)
    expect(en.products.items[0].href).toBe(wiki)
    expect(zh.products.items[2].href).toBe(community)
    expect(tw.products.items[2].href).toBe(community)
    expect(en.products.items[2].href).toBe(community)
  })

  it('keeps package.json description aligned with locked home meta and free of hype', () => {
    const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))
    expect(pkg.description).not.toMatch(HYPE)
    expect(pkg.description).toBe(zh.meta.description)
  })

  it('names every product in README hero copy and drops 三款产品', () => {
    const readme = readFileSync(resolve(root, 'README.md'), 'utf8')
    const hero = readFileSync(resolve(root, 'assets/readme/hero.svg'), 'utf8')
    for (const text of [readme, hero]) {
      expect(text).not.toMatch(/三款产品/)
      for (const name of PRODUCTS) {
        expect(text).toContain(name)
      }
    }
  })
})

describe('separate product identities', () => {
  for (const [locale, catalog, panguName] of [['zh-CN', zh, '盘古蒸馏'], ['zh-TW', tw, '盤古蒸餾'], ['en', en, 'Pangu Distill']]) {
    it(`preserves Pangu and Git Graph names independently in ${locale}`, () => {
      const navigation = catalog.nav.flatMap(item => item.children ?? [])
      expect(navigation.find(item => item.path === '/pangu-distill/').label).toBe(panguName)
      expect(catalog.products.spotlights.find(item => item.path === '/pangu-distill/').title).toBe(panguName)
      expect(navigation.find(item => item.path === '/wukong-git-graph/').label).toBe('Wukong Git Graph')
      expect(catalog.products.spotlights.find(item => item.path === '/wukong-git-graph/').title).toBe('Wukong Git Graph')
      expect(catalog.meta.description).toContain('Wukong Git Graph')
    })
  }
})
