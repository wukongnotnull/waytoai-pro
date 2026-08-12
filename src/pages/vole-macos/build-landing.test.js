import { describe, expect, it } from 'vitest'
import { getVoleMacosMessages } from '../../i18n/get-vole-macos-messages.js'
import { buildVoleMacosLanding } from './build-landing.js'

describe('getVoleMacosMessages', () => {
  it('zh-CN exposes heroH1 from landing copy', () => {
    const { voleMacosLanding } = getVoleMacosMessages('zh-CN')
    expect(voleMacosLanding.heroH1).toContain('让 Mac 轻一点')
    expect(voleMacosLanding.meta.title).toContain('Vole for macOS')
  })
})

describe('buildVoleMacosLanding', () => {
  it('zh-CN landing keeps unprefixed paths, mascot, and GUI preview', () => {
    const html = buildVoleMacosLanding('zh-CN')
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('让 Mac 轻一点')
    expect(html).toContain('href="/vole-macos/"')
    expect(html).toContain('/images/vole-macos/mascot.png')
    expect(html).toContain('vm-gui-pane')
    expect(html).toContain('id="download"')
    expect(html).toContain('github.com/wukongnotnull/vole-macos')
  })

  it('EN/zh-TW use locale-prefixed product links', () => {
    expect(buildVoleMacosLanding('en')).toContain('href="/en/vole-macos/"')
    expect(buildVoleMacosLanding('zh-TW')).toContain('href="/zh-TW/vole-macos/"')
  })

  it('includes canonical, hreflang, and SoftwareApplication', () => {
    const html = buildVoleMacosLanding('en')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/vole-macos/"')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/vole-macos/"')
    expect(html).toContain('"name":"Vole for macOS"')
    expect(html).toContain('"operatingSystem":"macOS"')
  })
})
