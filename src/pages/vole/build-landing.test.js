import { describe, expect, it } from 'vitest'
import { getVoleMessages } from '../../i18n/get-vole-messages.js'
import { buildVoleLanding } from './build-landing.js'

describe('getVoleMessages', () => {
  it('zh-CN exposes combined Vole catalog shape', () => {
    const { voleLanding } = getVoleMessages('zh-CN')
    expect(voleLanding.productLabel).toBe('Vole')
    expect(voleLanding.meta.title).toBe('Vole — macOS 清理 CLI 与 App')
    expect(voleLanding.actions.installCli).toBe('安装 CLI')
    expect(voleLanding.actions.downloadApp).toBe('下载 App')
    expect(voleLanding.privacy.badges).toEqual(['本地运行', '开源透明', '无后台偷偷上传'])
    expect(voleLanding.audience.items).toHaveLength(6)
    expect(voleLanding.app.screenshot.src).toBe('/images/vole-macos/candidates.png')
    expect(voleLanding.links.appReleases).toBe(
      'https://github.com/wukongnotnull/vole-macos/releases'
    )
    expect(voleLanding.desktop).toBeUndefined()
    expect(voleLanding.actions.voleMacos).toBeUndefined()
    expect(voleLanding.faq.items).toHaveLength(9)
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
    expect(html).toContain('"name":"Vole"')
    expect(html).not.toContain('"name":"Vole CLI"')
    expect(html).not.toContain('"name":"Vole macOS App"')
    expect(html).toContain('"operatingSystem":"macOS"')
    expect(html).toContain('UtilitiesApplication')
  })

  it('exposes equal CLI and App entry points', () => {
    const html = buildVoleLanding('zh-CN')
    expect(html).toContain('id="vl-brand">Vole<')
    expect(html).toContain('href="#cli"')
    expect(html).toContain('href="#app"')
    expect(html).toContain('id="cli"')
    expect(html).toContain('id="app"')
    expect(html).toContain('id="install"')
    expect(html).toContain('/images/vole-macos/candidates.png')
    expect(html).toContain('/images/vole-macos/mascot.png')
    expect(html).toContain('github.com/wukongnotnull/vole-macos/releases')
    expect(html).not.toContain('id="desktop"')
    expect(html).not.toContain('href="/vole-macos/"')
    expect(html).not.toContain('href="/en/vole-macos/"')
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

})
