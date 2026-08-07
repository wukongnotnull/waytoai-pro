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
    expect(html).toContain('先预览，再清理。Mac 空间，干干净净交回来。')
    expect(html).toContain('href="/vole/"')
    expect(html).toContain('brew install vole')
    expect(html).toContain('id="install"')
    expect(html).toContain('vl-plan-pane')
    expect(html).toContain('clean.plan.json')
    expect(html).toContain('vole.plan.v1')
  })

  it('EN landing uses locale-prefixed product home link', () => {
    const html = buildVoleLanding('en')
    expect(html).toContain('href="/en/vole/"')
    expect(html).toContain('href="/en/"')
  })

  it('includes canonical, hreflang, and Vole SoftwareApplication', () => {
    const html = buildVoleLanding('en')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/vole/"')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/vole/"')
    expect(html).toContain('"name":"Vole"')
    expect(html).toContain('"operatingSystem":"macOS"')
    expect(html).toContain('UtilitiesApplication')
    expect(html).not.toContain('"name":"Chrono Bee"')
  })

  it('install block exposes brew copy payload', () => {
    const html = buildVoleLanding('zh-CN')
    expect(html).toContain('id="install"')
    expect(html).toContain('data-copy=')
    expect(html).toContain('brew tap wukongnotnull/vole')
    expect(html).toContain('brew install vole')
  })
})
