import { describe, expect, it } from 'vitest'
import { getVoleMessages } from '../../i18n/get-vole-messages.js'
import { LOCALES } from '../../i18n/locales.js'
import { buildVoleLanding } from './build-landing.js'

describe('getVoleMessages', () => {
  it('zh-CN exposes tightened Vole catalog shape', () => {
    const { voleLanding } = getVoleMessages('zh-CN')
    expect(voleLanding.heroShots.cli.src).toBe('/images/vole/tui-home.webp')
    expect(voleLanding.heroShots.app.src).toBe('/images/vole-macos/clean-idle.webp')
    expect(voleLanding.app.items.map((i) => i.title)).toEqual(['清理', '卸载', '分析', '历史'])
    expect(voleLanding.safety.items).toHaveLength(9)
    expect(voleLanding.safety.items.map((i) => i.strong)).toEqual([
      '路径校验',
      'plan → apply',
      '默认可恢复',
      '口径诚实',
      '操作日志',
      '先展示再删',
      '勾选后执行',
      '单一Rust二进制',
      '协议可编排',
    ])
    expect(voleLanding.faq.items).toHaveLength(13)
    expect(voleLanding.faq.items.at(-4).q).toBe('App的「优化」做什么？')
  })
})

describe('buildVoleLanding', () => {
  it('zh-CN landing keeps unprefixed vole paths and copy', () => {
    const html = buildVoleLanding('zh-CN')
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('先预览，再清理')
    expect(html).toContain('href="/vole"')
    expect(html).toContain('brew install vole')
    expect(html).toContain('id="install"')
    expect(html).not.toContain('vl-plan-pane')
    expect(html).not.toContain('clean.plan.json')
    expect(html).toContain('AI之道')
    expect(html).not.toContain('AI之道官网')
    expect(html).toContain('返回首页')
    expect(html).not.toContain('返回官网')
  })

  it('EN landing uses localized copy and locale-prefixed links', () => {
    const html = buildVoleLanding('en')
    expect(html).toContain('lang="en"')
    expect(html).toContain('Preview first, then clean')
    expect(html).toContain('href="/en/vole"')
    expect(html).toContain('href="/en"')
    expect(html).not.toContain('先预览，再清理')
  })

  it('zh-TW landing uses Traditional copy and locale-prefixed links', () => {
    const html = buildVoleLanding('zh-TW')
    expect(html).toContain('lang="zh-TW"')
    expect(html).toContain('先預覽，再清理')
    expect(html).toContain('href="/zh-TW/vole"')
    expect(html).toContain('href="/zh-TW"')
    expect(html).not.toContain('先预览，再清理')
    expect(html).toContain('AI之道')
    expect(html).not.toContain('AI之道官網')
    expect(html).toContain('返回首頁')
    expect(html).not.toContain('返回官網')
  })

  it('includes canonical, hreflang, and Vole SoftwareApplication', () => {
    const html = buildVoleLanding('en')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/vole"')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/vole"')
    expect(html).toContain('"name":"Vole"')
    expect(html).not.toContain('"name":"Vole CLI"')
    expect(html).not.toContain('"name":"Vole macOS App"')
    expect(html).toContain('"operatingSystem":"macOS"')
    expect(html).toContain('UtilitiesApplication')
    expect(html).toContain('FAQPage')
  })

  it('exposes equal CLI and App entry points', () => {
    const html = buildVoleLanding('zh-CN')
    expect(html).toContain('id="vl-brand">Vole<')
    expect(html).toContain('href="#install"')
    expect(html).toContain('href="#app"')
    expect(html).toContain('id="cli"')
    expect(html).toContain('id="app"')
    expect(html).toContain('id="install"')
    expect(html).toContain('/images/vole-macos/candidates.webp')
    expect(html).toContain('/images/vole-macos/mascot.webp')
    expect(html).toContain('github.com/wukongnotnull/vole-macos/releases')
    expect(html).not.toContain('id="desktop"')
    expect(html).not.toContain('href="/vole-macos"')
    expect(html).not.toContain('href="/en/vole-macos"')
  })

  it('includes Vole Open Graph image for social cards', () => {
    const html = buildVoleLanding('zh-CN')
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og/vole.png"')
    expect(html).toContain('name="twitter:image" content="https://waytoai.cn/og/vole.png"')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
  })

  it('orders shared story before CLI and App with unique shots', () => {
    const html = buildVoleLanding('zh-CN')
    const idx = (id) => html.indexOf(`id="${id}"`)
    expect(idx('pain')).toBeGreaterThan(-1)
    expect(idx('pain')).toBeLessThan(idx('safety'))
    expect(idx('safety')).toBeLessThan(idx('cli'))
    expect(idx('cli')).toBeLessThan(idx('install'))
    expect(idx('install')).toBeLessThan(idx('app'))
    expect(idx('app')).toBeLessThan(idx('compare'))
    expect(idx('compare')).toBeLessThan(idx('privacy'))
    expect(idx('privacy')).toBeLessThan(idx('audience'))
    expect(idx('audience')).toBeLessThan(idx('faq'))
    expect(html).not.toContain('id="value"')
    expect(html).not.toContain('单一Rust二进制</h3>')

    const countSrc = (src) => html.split(`src="${src}"`).length - 1
    expect(countSrc('/images/vole/tui-home.webp')).toBe(1)
    expect(countSrc('/images/vole-macos/clean-idle.webp')).toBe(1)
    expect(countSrc('/images/vole-macos/candidates.webp')).toBe(1)
    expect(countSrc('/images/vole-macos/mascot.webp')).toBe(1)
    expect(html).not.toContain('aria-label="product traits"')
    expect(html).not.toContain('macOS 12+ · GPL-3.0 · Developer ID公证 · Homebrew')
  })

  it('hero shots are a timed carousel of the two product frames', () => {
    const html = buildVoleLanding('zh-CN')
    const hero = html.match(/<section class="vl-hero"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(hero).toContain('class="col-12 vl-hero-shots"')
    expect(hero).toContain('data-hero-carousel')
    expect((hero.match(/data-hero-slide/g) || []).length).toBe(2)
    expect((hero.match(/data-hero-dot/g) || []).length).toBe(2)
    expect(hero).toContain('/images/vole/tui-home.webp')
    expect(hero).toContain('/images/vole-macos/clean-idle.webp')
    expect((hero.match(/width="1024" height="768"/g) || []).length).toBe(2)
    expect(hero).toContain('fetchpriority="high"')
    expect(hero).toContain('fetchpriority="low"')
    expect(html).toContain('4000')
    expect(html).toContain('prefers-reduced-motion')
    expect(html).not.toContain('class="vl-plan-pane"')
  })

  it('keeps the App column as a short index beside the screenshot', () => {
    const html = buildVoleLanding('zh-CN')
    const app = html.match(/<section[^>]*id="app"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(app).toContain('class="col-12 col-lg-4 vl-app-copy"')
    expect(app).toContain('class="vl-app-nav"')
    expect(app).toContain('先预览、再勾选、再清理')
    expect(app).not.toContain('class="vl-app-grid"')
    expect(app).not.toContain('找出缓存、日志与常见残留')
    expect(app).not.toContain('截图里的候选列表')
    expect(app).not.toContain('<h3>')
  })

  it('app secondary action opens the App repo as GitHub source', () => {
    const html = buildVoleLanding('zh-CN')
    const app = html.match(/<section[^>]*id="app"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(app).toContain('GitHub源码')
    expect(app).toContain('href="https://github.com/wukongnotnull/vole-macos"')
    expect(app).not.toContain('查看 App 源码')
  })

  it('places the brand mascot in the hero, not the app shot', () => {
    const html = buildVoleLanding('zh-CN')
    const hero = html.match(/<section class="vl-hero"[\s\S]*?<\/section>/)?.[0] ?? ''
    const app = html.match(/<section[^>]*id="app"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(hero).toContain('class="vl-hero-mascot"')
    expect(hero).toContain('/images/vole-macos/mascot.webp')
    expect(app).not.toContain('/images/vole-macos/mascot.webp')
    expect(html).not.toContain('class="vl-app-mascot"')
  })

  it('install CLI actions jump to the install block', () => {
    const html = buildVoleLanding('zh-CN')
    const hero = html.match(/<section class="vl-hero"[\s\S]*?<\/section>/)?.[0] ?? ''
    const close = html.match(/<section[^>]*id="cta"[\s\S]*?<\/section>/)?.[0]
      ?? html.match(/<section class="vl-close[\s\S]*?<\/section>/)?.[0]
      ?? ''
    expect(hero).toContain('href="#install"')
    expect(hero).toContain('安装CLI')
    expect(hero).not.toContain('href="#cli"')
    expect(close).toContain('href="#install"')
    expect(close).not.toContain('href="#cli"')
  })

  it('compare details omit close line and view-app action', () => {
    const html = buildVoleLanding('zh-CN')
    const compare = html.match(/<section[^>]*id="compare"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(compare).not.toContain('要可控可脚本')
    expect(compare).not.toContain('查看 App')
    expect(compare).not.toContain('class="vl-actions"')
  })

  it('compare table opens on Vole advantages', () => {
    const html = buildVoleLanding('zh-CN')
    const compare = html.match(/<section[^>]*id="compare"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(compare).toContain('同源安全基因，Vole更克制')
    expect(compare).toContain('Vole更适合先看再删')
    expect(compare).toContain('<details class="vl-compare" open>')
    expect(compare).toMatch(/<th scope="col"[^>]*>Vole<\/th>/)
    expect(compare).not.toContain('>Vole CLI<')
    expect(compare).not.toContain('不同侧重')
    expect(compare).not.toContain('成熟全家桶更全')
    expect(compare).toContain('class="vl-compare-win"')
    expect(compare).toContain('CLI / App / 脚本同一套')
    expect(compare).toContain('交互式全家桶，脚本更重')
  })

  it('install block exposes brew copy payload', () => {
    const html = buildVoleLanding('zh-CN')
    expect(html).toContain('id="install"')
    expect(html).toContain('data-copy=')
    expect(html).toContain('brew tap wukongnotnull/vole')
    expect(html).toContain('brew install vole')
  })

  it('install secondary action opens the CLI repo', () => {
    const html = buildVoleLanding('zh-CN')
    const install = html.match(/<section[^>]*id="install"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(install).toContain('GitHub源码')
    expect(install).toContain('href="https://github.com/wukongnotnull/vole"')
    expect(install).not.toContain('打开 Releases')
    expect(install).not.toContain('/vole/releases')
  })

  it('omits pain close, safety close, howto note, and install protocol action', () => {
    const html = buildVoleLanding('zh-CN')
    const pain = html.match(/<section[^>]*id="pain"[\s\S]*?<\/section>/)?.[0] ?? ''
    const safety = html.match(/<section[^>]*id="safety"[\s\S]*?<\/section>/)?.[0] ?? ''
    const howto = html.match(/<section[^>]*id="howto"[\s\S]*?<\/section>/)?.[0] ?? ''
    const install = html.match(/<section[^>]*id="install"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(pain).not.toContain('先出候选，你确认再执行')
    expect(pain).not.toContain('class="vl-close-line"')
    expect(safety).not.toContain('不确定时宁可不删，也不扩大范围')
    expect(safety).not.toContain('class="vl-close-line"')
    expect(howto).not.toContain('也可以直接运行 vole，进交互菜单')
    expect(howto).not.toContain('class="vl-close-line"')
    expect(install).not.toContain('docs/protocol.md')
    expect(install).not.toContain('阅读协议文档')
    expect(html).not.toContain('class="vl-close-line"')
  })

  it('uses Bootstrap columns for page grids', () => {
    const html = buildVoleLanding('zh-CN')
    expect(html).toContain('class="row g-4 list-unstyled vl-pain-grid ds-boxed-row"')
    expect(html).toContain('class="row g-4 list-unstyled vl-cmd-grid ds-boxed-row"')
    expect(html).toContain('class="row g-4 list-unstyled vl-pipeline ds-boxed-row"')
    expect(html).toContain('class="col-12 col-md-4 vl-pain-card vl-pain-card-1"')
    expect(html).toContain('<li class="col-12 col-md-6">')
    expect(html).toContain('class="vl-shell ds-shell"')
    expect(html).toContain('class="row g-4 vl-hero-grid"')
    expect(html).toContain('class="col-12 vl-hero-copy"')
    expect(html).toContain('class="col-12 vl-hero-shots"')
    expect(html).toContain('class="row g-4 vl-safety-layout"')
    expect(html).toContain('class="col-12 col-lg-4"')
    expect(html).toContain('class="col-12 col-lg-8"')
    expect(html).toContain('class="row g-4 vl-app-split"')
    expect(html).toContain('class="col-12 col-lg-4 vl-app-copy"')
    expect(html).toContain('class="col-12 col-lg-8 vl-app-shot"')
    expect(html).not.toContain('class="vl-shell vl-hero-grid"')
    expect(html).not.toContain('class="vl-shell vl-safety-layout"')
    expect(html).not.toContain('class="vl-shell vl-app-split"')
  })

  it('uses ds-faq for the FAQ accordion list', () => {
    const html = buildVoleLanding('zh-CN')
    expect(html).toContain('class="ds-faq"')
    expect(html).not.toContain('vl-faq-list')
  })

  it('never renders a literal undefined in any locale', () => {
    for (const locale of LOCALES) {
      expect(buildVoleLanding(locale), locale).not.toContain('undefined')
    }
  })

  it('tags install, GitHub, and App download CTAs', () => {
    const html = buildVoleLanding('zh-CN')
    expect(html).toContain('data-umami-event="cta-install-vole"')
    expect(html).toContain('data-umami-event="cta-github-vole"')
    expect(html).toContain('data-umami-event="cta-download-vole-app"')
    expect(html).toContain('data-umami-event="cta-github-vole-app"')
    expect(html).not.toMatch(/href="#install"[^>]*data-umami-event/)
    expect(html).not.toMatch(/href="#app"[^>]*data-umami-event/)
  })
})
