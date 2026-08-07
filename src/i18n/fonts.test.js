import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { fontFamilies, fontLinksHtml, fontsHref } from './fonts.js'

const src = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => readFileSync(resolve(src, p), 'utf8')

describe('fontsHref 按 locale 分流 CJK 字形', () => {
  it('简体与 en 用 SC 字族', () => {
    for (const locale of ['zh-CN', 'en']) {
      const href = fontsHref(locale)
      expect(href, locale).toContain('family=Noto+Sans+SC')
      expect(href, locale).toContain('family=Noto+Serif+SC')
      expect(href, locale).not.toContain('Noto+Sans+TC')
      expect(href, locale).not.toContain('Noto+Serif+TC')
    }
  })

  it('繁体用 TC 字族，不加载 SC', () => {
    const href = fontsHref('zh-TW')
    expect(href).toContain('family=Noto+Sans+TC')
    expect(href).toContain('family=Noto+Serif+TC')
    expect(href).not.toContain('Noto+Sans+SC')
    expect(href).not.toContain('Noto+Serif+SC')
  })

  it('三语共用拉丁与等宽字族', () => {
    for (const locale of ['zh-CN', 'zh-TW', 'en']) {
      const href = fontsHref(locale)
      expect(href, locale).toContain('family=Inter')
      expect(href, locale).toContain('family=JetBrains+Mono')
      expect(href, locale).toContain('family=Source+Serif+4')
      expect(href, locale).toContain('display=swap')
    }
  })

  it('字族按字母序排列（Google Fonts 约定）', () => {
    for (const locale of ['zh-CN', 'zh-TW', 'en']) {
      const names = fontFamilies(locale).map((f) => f.split(':')[0])
      expect(names, locale).toEqual([...names].sort())
    }
  })

  it('不再加载 Playfair Display', () => {
    for (const locale of ['zh-CN', 'zh-TW', 'en']) {
      expect(fontsHref(locale)).not.toContain('Playfair')
    }
  })

  it('fontLinksHtml 带上两个 preconnect', () => {
    const html = fontLinksHtml('zh-CN')
    expect(html).toContain('rel="preconnect" href="https://fonts.googleapis.com"')
    expect(html).toContain('href="https://fonts.gstatic.com" crossorigin')
    expect(html).toContain(fontsHref('zh-CN'))
  })
})

/**
 * 四个静态 HTML 是手写的（进不了 JS 管道），只能靠测试保证它们
 * 和 fontsHref 不漂移。design-system.html 是固定简中的样张页。
 */
describe('静态 HTML 的字体链接与 fontsHref 一致', () => {
  const pages = [
    ['index.html', 'zh-CN'],
    ['en/index.html', 'en'],
    ['zh-TW/index.html', 'zh-TW'],
    ['design-system.html', 'zh-CN'],
  ]

  for (const [page, locale] of pages) {
    it(`${page} → ${locale}`, () => {
      expect(read(page)).toContain(fontsHref(locale))
    })
  }

  it('没有任何页面残留 Playfair', () => {
    for (const [page] of pages) {
      expect(read(page), page).not.toContain('Playfair')
    }
  })
})
