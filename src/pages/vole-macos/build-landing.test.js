import { describe, expect, it } from 'vitest'
import { getVoleMacosMessages } from '../../i18n/get-vole-macos-messages.js'
import { buildVoleMacosLanding } from './build-landing.js'

describe('getVoleMacosMessages', () => {
  it('zh-CN exposes heroH1 from landing copy', () => {
    const { voleMacosLanding } = getVoleMacosMessages('zh-CN')
    expect(voleMacosLanding.heroH1.join('')).toContain('让 Mac 轻一点')
    expect(voleMacosLanding.meta.title).toContain('Vole for macOS')
  })
})

describe('buildVoleMacosLanding', () => {
  it('zh-CN landing keeps unprefixed paths, mascot, and candidates screenshot', () => {
    const html = buildVoleMacosLanding('zh-CN')
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('让 Mac 轻一点')
    expect(html).toContain('让每一次删除都放心一点')
    expect(html).toMatch(
      /vm-hero-line">让 Mac 轻一点，<\/span><br>\s*<span class="vm-hero-line">让每一次删除都放心一点/
    )
    expect(html).toContain('href="/vole-macos/"')
    expect(html).toContain('/images/vole-macos/mascot.png')
    expect(html).toContain('/images/vole-macos/candidates.png')
    expect(html).toContain('vm-hero-shot')
    expect(html).not.toContain('id="howto"')
    expect(html).toContain('id="download"')
    expect(html).toContain('github.com/wukongnotnull/vole-macos')
    expect(html).not.toContain('vm-gui-pane')
    expect(html).toContain('下一步')
    expect(html).not.toContain('>next<')
  })

  it('EN/zh-TW use locale-prefixed product links and localized copy', () => {
    const en = buildVoleMacosLanding('en')
    expect(en).toContain('lang="en"')
    expect(en).toContain('href="/en/vole-macos/"')
    expect(en).toContain('Lighten your Mac')
    expect(en).toContain('Download free')
    expect(en).toContain('>next<')
    expect(en).toMatch(/junk\. Preview/)
    expect(en).not.toContain('让 Mac 轻一点')
    expect(en).not.toContain('讓 Mac 輕一點')

    const tw = buildVoleMacosLanding('zh-TW')
    expect(tw).toContain('lang="zh-TW"')
    expect(tw).toContain('href="/zh-TW/vole-macos/"')
    expect(tw).toContain('讓 Mac 輕一點')
    expect(tw).toContain('免費下載')
    expect(tw).toContain('下一步')
    expect(tw).not.toContain('让 Mac 轻一点')
    expect(tw).not.toContain('废纸篓')
  })

  it('includes canonical, hreflang, and SoftwareApplication', () => {
    const html = buildVoleMacosLanding('en')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/vole-macos/"')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/vole-macos/"')
    expect(html).toContain('"name":"Vole for macOS"')
    expect(html).toContain('"operatingSystem":"macOS"')
  })
})
