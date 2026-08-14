import { describe, expect, it } from 'vitest'
import { buildHomeHtml } from './build-home.js'

describe('buildHomeHtml i18n', () => {
  it('renders Simplified Chinese by default', () => {
    const html = buildHomeHtml('zh-CN')
    expect(html).toContain('成为会员')
    expect(html).toContain('关于')
    expect(html).toContain('href="/chronobee/"')
    expect(html).toContain('href="/vole/"')
    expect(html).toContain('macOS清理：CLI与App')
    expect(html).toContain('了解Vole →')
    expect(html).toContain('先看清再清理。命令行与图形界面，默认可恢复。')
    expect(html).not.toContain('href="/vole-macos/"')
    expect(html).not.toContain('Vole macOS App')
    expect(html).toContain('href="/wukong-code/"')
  })

  it('renders English', () => {
    const html = buildHomeHtml('en')
    expect(html).toContain('Become a Member')
    expect(html).toContain('About')
    expect(html).toContain('href="/en/chronobee/"')
    expect(html).toContain('href="/en/vole/"')
    expect(html).toContain('macOS cleanup: CLI and App')
    expect(html).toContain('Learn about Vole →')
    expect(html).not.toContain('href="/en/vole-macos/"')
    expect(html).not.toContain('Vole macOS App')
    expect(html).toContain('href="/en/wukong-code/"')
    expect(html).not.toContain('成为会员')
  })

  it('renders Traditional Chinese', () => {
    const html = buildHomeHtml('zh-TW')
    expect(html).toContain('成為會員')
    expect(html).toContain('href="/zh-TW/chronobee/"')
    expect(html).toContain('href="/zh-TW/vole/"')
    expect(html).toContain('macOS清理：CLI與App')
    expect(html).not.toContain('href="/zh-TW/vole-macos/"')
    expect(html).not.toContain('Vole macOS App')
    expect(html).toContain('href="/zh-TW/wukong-code/"')
  })
})
