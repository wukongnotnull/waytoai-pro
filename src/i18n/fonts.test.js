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

describe('Astro layouts pick fonts through fontAssetName', () => {
  it('matches fontsHref', () => {
    expect(read('site/asset-urls.js')).toContain("locale === 'zh-TW' ? 'fonts-tc'")
    expect(read('site/asset-urls.js')).toContain("'fonts-sc'")
  })

  it('document shells call fontAssetName or fonts-sc, not a font CDN', () => {
    const base = read('layouts/BaseLayout.astro')
    const designSystem = read('pages/design-system.html.astro')
    expect(base).toContain('fontAssetName')
    expect(base).toContain('assetUrl(fontAssetName(locale))')
    expect(designSystem).toContain("assetUrl('fonts-sc')")
    expect(base).not.toMatch(FONT_CDN)
    expect(designSystem).not.toMatch(FONT_CDN)
    expect(read('layouts/HomeLayout.astro')).not.toMatch(FONT_CDN)
    expect(read('layouts/ProductLayout.astro')).not.toMatch(FONT_CDN)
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

  it('SC 层叠加简体 Noto 子集，不含繁体包，也不拉整包字重', () => {
    const css = read('styles/fonts/fonts-sc.css')
    expect(css).toContain("fonts-latin.css")
    expect(css).toContain("font-family: 'Noto Sans SC'")
    expect(css).toContain("font-family: 'Noto Serif SC'")
    expect(css).toContain("url('./cjk/noto-sans-sc-400.woff2')")
    expect(css).toContain("url('./cjk/noto-sans-sc-500.woff2')")
    expect(css).toContain("url('./cjk/noto-sans-sc-700.woff2')")
    expect(css).toContain("url('./cjk/noto-serif-sc-400.woff2')")
    expect(css).toContain("url('./cjk/noto-serif-sc-600.woff2')")
    expect(css).toContain('font-display: swap')
    expect(css).not.toContain('@fontsource/noto-sans-sc')
    expect(css).not.toContain('@fontsource/noto-serif-sc')
    expect(css).not.toContain('noto-sans-tc')
    expect(css).not.toContain('noto-serif-tc')
  })

  it('TC 层叠加繁体 Noto 子集，不含简体包', () => {
    const css = read('styles/fonts/fonts-tc.css')
    expect(css).toContain("fonts-latin.css")
    expect(css).toContain("font-family: 'Noto Sans TC'")
    expect(css).toContain("font-family: 'Noto Serif TC'")
    expect(css).toContain("url('./cjk/noto-sans-tc-400.woff2')")
    expect(css).toContain("url('./cjk/noto-sans-tc-500.woff2')")
    expect(css).toContain("url('./cjk/noto-sans-tc-700.woff2')")
    expect(css).toContain("url('./cjk/noto-serif-tc-400.woff2')")
    expect(css).toContain("url('./cjk/noto-serif-tc-600.woff2')")
    expect(css).toContain('font-display: swap')
    expect(css).not.toContain('@fontsource/noto-sans-tc')
    expect(css).not.toContain('@fontsource/noto-serif-tc')
    expect(css).not.toContain('noto-sans-sc')
    expect(css).not.toContain('noto-serif-sc')
  })
})
