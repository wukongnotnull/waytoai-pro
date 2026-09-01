import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { fontLinksHtml, fontsHref } from './fonts.js'

const src = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => readFileSync(resolve(src, p), 'utf8')

const FONT_CDN = /fonts\.googleapis\.com|fonts\.gstatic\.com/

describe('fontsHref 按 locale 分流 CJK 字形', () => {
  it('简体与 en 用 SC 字族，不走字体 CDN', () => {
    for (const locale of ['zh-CN', 'en']) {
      const href = fontsHref(locale)
      expect(href, locale).toMatch(/fonts-sc\.css$/)
      expect(href, locale).not.toMatch(FONT_CDN)
    }
  })

  it('繁体用 TC 字族，不加载 SC，不走字体 CDN', () => {
    const href = fontsHref('zh-TW')
    expect(href).toMatch(/fonts-tc\.css$/)
    expect(href).not.toMatch(/fonts-sc\.css/)
    expect(href).not.toMatch(FONT_CDN)
  })

  it('fontLinksHtml 只链本站 stylesheet，不含 preconnect 到 Google', () => {
    const html = fontLinksHtml('zh-CN')
    expect(html).toContain(fontsHref('zh-CN'))
    expect(html).not.toMatch(FONT_CDN)
    expect(html).not.toContain('preconnect')
  })

  it('不再加载 Playfair Display', () => {
    for (const locale of ['zh-CN', 'zh-TW', 'en']) {
      expect(fontsHref(locale)).not.toContain('Playfair')
      expect(fontLinksHtml(locale)).not.toContain('Playfair')
    }
  })
})

/**
 * 四个静态 HTML 是手写的（进不了 JS 管道），只能靠测试保证它们
 * 和 fontsHref 的 locale 分流不漂移。design-system.html 是固定简中的样张页。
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
      const html = read(page)
      const file = locale === 'zh-TW' ? 'fonts-tc.css' : 'fonts-sc.css'
      expect(html, page).toContain(file)
      expect(html, page).not.toMatch(FONT_CDN)
    })
  }

  it('没有任何页面残留 Playfair', () => {
    for (const [page] of pages) {
      expect(read(page), page).not.toContain('Playfair')
    }
  })
})

describe('自托管字体 CSS 只拉站点实际用到的字族与字重', () => {
  it('latin 层覆盖 Inter / JetBrains Mono / Source Serif 4', () => {
    const css = read('styles/fonts/fonts-latin.css')
    expect(css).toContain('@fontsource/inter/latin-400.css')
    expect(css).toContain('@fontsource/inter/latin-500.css')
    expect(css).toContain('@fontsource/inter/latin-600.css')
    expect(css).toContain('@fontsource/inter/latin-700.css')
    expect(css).toContain('@fontsource/jetbrains-mono/latin-400.css')
    expect(css).toContain('@fontsource/jetbrains-mono/latin-500.css')
    expect(css).toContain('@fontsource/source-serif-4/latin-400.css')
    expect(css).toContain('@fontsource/source-serif-4/latin-400-italic.css')
    expect(css).toContain('@fontsource/source-serif-4/latin-500.css')
    expect(css).toContain('@fontsource/source-serif-4/latin-600.css')
    expect(css).not.toContain('@fontsource/inter/index.css')
    expect(css).not.toContain('Playfair')
    expect(css).not.toMatch(FONT_CDN)
  })

  it('SC 层叠加简体 Noto，不含繁体包', () => {
    const css = read('styles/fonts/fonts-sc.css')
    expect(css).toContain("fonts-latin.css")
    expect(css).toContain('@fontsource/noto-sans-sc/chinese-simplified-400.css')
    expect(css).toContain('@fontsource/noto-sans-sc/chinese-simplified-500.css')
    expect(css).toContain('@fontsource/noto-sans-sc/chinese-simplified-700.css')
    expect(css).toContain('@fontsource/noto-serif-sc/chinese-simplified-400.css')
    expect(css).toContain('@fontsource/noto-serif-sc/chinese-simplified-600.css')
    expect(css).not.toContain('@fontsource/noto-sans-sc/index.css')
    expect(css).not.toContain('@fontsource/noto-serif-sc/index.css')
    expect(css).not.toContain('noto-sans-tc')
    expect(css).not.toContain('noto-serif-tc')
  })

  it('TC 层叠加繁体 Noto，不含简体包', () => {
    const css = read('styles/fonts/fonts-tc.css')
    expect(css).toContain("fonts-latin.css")
    expect(css).toContain('@fontsource/noto-sans-tc/chinese-traditional-400.css')
    expect(css).toContain('@fontsource/noto-sans-tc/chinese-traditional-500.css')
    expect(css).toContain('@fontsource/noto-sans-tc/chinese-traditional-700.css')
    expect(css).toContain('@fontsource/noto-serif-tc/chinese-traditional-400.css')
    expect(css).toContain('@fontsource/noto-serif-tc/chinese-traditional-600.css')
    expect(css).not.toContain('@fontsource/noto-sans-tc/index.css')
    expect(css).not.toContain('@fontsource/noto-serif-tc/index.css')
    expect(css).not.toContain('noto-sans-sc')
    expect(css).not.toContain('noto-serif-sc')
  })
})
