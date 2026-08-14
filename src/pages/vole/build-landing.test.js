import { describe, expect, it } from 'vitest'
import { getVoleMessages } from '../../i18n/get-vole-messages.js'
import { buildVoleLanding } from './build-landing.js'

describe('getVoleMessages', () => {
  it('zh-CN exposes heroH1 from landing copy', () => {
    const { voleLanding } = getVoleMessages('zh-CN')
    expect(voleLanding.heroH1).toContain('先预览，再清理')
  })
})

describe('buildVoleLanding', () => {
  it('zh-CN landing keeps unprefixed vole paths and copy', () => {
    const html = buildVoleLanding('zh-CN')
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('先预览，再清理')
    expect(html).toContain('href="/vole/"')
    expect(html).toContain('brew install vole')
    expect(html).toContain('id="install"')
    expect(html).toContain('vl-plan-pane')
    expect(html).toContain('clean.plan.json')
    expect(html).toContain('vole.plan.v1')
  })

  it('EN landing uses localized copy and locale-prefixed links', () => {
    const html = buildVoleLanding('en')
    expect(html).toContain('lang="en"')
    expect(html).toContain('Preview first, then clean')
    expect(html).toContain('href="/en/vole/"')
    expect(html).toContain('href="/en/"')
    expect(html).not.toContain('先预览，再清理')
  })

  it('zh-TW landing uses Traditional copy and locale-prefixed links', () => {
    const html = buildVoleLanding('zh-TW')
    expect(html).toContain('lang="zh-TW"')
    expect(html).toContain('先預覽，再清理')
    expect(html).toContain('href="/zh-TW/vole/"')
    expect(html).toContain('href="/zh-TW/"')
    expect(html).not.toContain('先预览，再清理')
  })

  it('includes canonical, hreflang, and Vole SoftwareApplication', () => {
    const html = buildVoleLanding('en')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/vole/"')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/vole/"')
    expect(html).toContain('"name":"Vole CLI"')
    expect(html).toContain('"operatingSystem":"macOS"')
    expect(html).toContain('UtilitiesApplication')
    expect(html).not.toContain('"name":"Chrono Bee"')
  })

  it('includes Vole Open Graph image for social cards', () => {
    const html = buildVoleLanding('zh-CN')
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og/vole.png"')
    expect(html).toContain('name="twitter:image" content="https://waytoai.cn/og/vole.png"')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
  })

  it('install block exposes brew copy payload', () => {
    const html = buildVoleLanding('zh-CN')
    expect(html).toContain('id="install"')
    expect(html).toContain('data-copy=')
    expect(html).toContain('brew tap wukongnotnull/vole')
    expect(html).toContain('brew install vole')
  })

  it('desktop CTA links to in-site vole-macos landing', () => {
    expect(buildVoleLanding('zh-CN')).toContain('href="/vole-macos/"')
    expect(buildVoleLanding('en')).toContain('href="/en/vole-macos/"')
    expect(buildVoleLanding('zh-TW')).toContain('href="/zh-TW/vole-macos/"')
  })
})
