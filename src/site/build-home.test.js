import { describe, expect, it } from 'vitest'
import { LOCALES } from '../i18n/locales.js'
import { buildHomeHtml } from './build-home.js'

describe('buildHomeHtml i18n', () => {
  it('renders Simplified Chinese by default', () => {
    const html = buildHomeHtml('zh-CN')
    expect(html).toContain('成为会员')
    expect(html).toContain('aria-label="打开菜单"')
    expect(html).toContain('membership-steps')
    expect(html).not.toContain('membership-contacts')
    expect(html).toContain('关于')
    expect(html).not.toContain('AI之道小助手')
    expect(html).toContain('我的作品')
    expect(html).toContain('用 AI 把想法做出来')
    expect(html).toContain('href="/chronobee"')
    expect(html).toContain('href="/vole"')
    expect(html).toContain('了解Vole →')
    expect(html).toContain('先看清，再动手，macOS CLI与App哪里都能用')
    expect(html).not.toContain('href="/vole-macos"')
    expect(html).not.toContain('Vole macOS App')
    expect(html).toContain('href="/wukong-code"')
    expect(html).toContain('href="/qnoto"')
    expect(html).toContain('href="/image-inspirer"')
    expect(html).toContain('href="/niukx"')
    expect(html).toContain('href="https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf"')
    expect(html).toContain('id="qywxModal"')
    expect(html).toContain('data-bs-target="#qywxModal"')
    expect(html).toContain('src="/image/qywx.webp"')
    expect(html).toContain('product-spotlight-grid')
    expect(html).toContain('Qnoto')
    expect(html).not.toMatch(/qnote/i)
    expect(html).toContain('AI之道')
    expect(html).not.toContain('AI之道官网')
    expect(html).not.toContain('href="/privacy"')
    expect(html).not.toContain('隐私政策')
  })

  it('renders English', () => {
    const html = buildHomeHtml('en')
    expect(html).toContain('Become a Member')
    expect(html).toContain('aria-label="Open menu"')
    expect(html).toContain('About')
    expect(html).not.toContain('WayToAI Assistant')
    expect(html).toContain('My Work')
    expect(html).toContain('Bringing ideas to life with AI')
    expect(html).toContain('<a class="nav-link" href="#work">Work</a>')
    expect(html).not.toContain('dropdown-toggle')
    expect(html).toContain('href="/en/chronobee"')
    expect(html).toContain('href="/en/vole"')
    expect(html).toContain('Learn about Vole →')
    expect(html).toContain('See first, then act, macOS CLI and App, wherever you work')
    expect(html).not.toContain('href="/en/vole-macos"')
    expect(html).not.toContain('Vole macOS App')
    expect(html).toContain('href="/en/wukong-code"')
    expect(html).toContain('href="/en/qnoto"')
    expect(html).toContain('href="/en/image-inspirer"')
    expect(html).toContain('href="/en/niukx"')
    expect(html).toContain('Qnoto')
    expect(html).toContain('Image Inspirer')
    expect(html).not.toContain('成为会员')
  })

  it('renders Traditional Chinese', () => {
    const html = buildHomeHtml('zh-TW')
    expect(html).toContain('成為會員')
    expect(html).not.toContain('AI之道小助手')
    expect(html).toContain('我的作品')
    expect(html).toContain('用 AI 把想法做出來')
    expect(html).toContain('aria-label="打開選單"')
    expect(html).toContain('<a class="nav-link" href="#work">作品</a>')
    expect(html).not.toContain('dropdown-toggle')
    expect(html).toContain('href="/zh-TW/chronobee"')
    expect(html).toContain('href="/zh-TW/vole"')
    expect(html).toContain('先看清，再動手，macOS CLI與App哪裡都能用')
    expect(html).not.toContain('href="/zh-TW/vole-macos"')
    expect(html).not.toContain('Vole macOS App')
    expect(html).toContain('href="/zh-TW/wukong-code"')
    expect(html).toContain('href="/zh-TW/qnoto"')
    expect(html).toContain('href="/zh-TW/image-inspirer"')
    expect(html).toContain('href="/zh-TW/niukx"')
    expect(html).toContain('Qnoto')
    expect(html).toContain('靈感繪')
    expect(html).toContain('AI之道')
    expect(html).not.toContain('AI之道官網')
  })

  it('places products before services in nav and page', () => {
    const html = buildHomeHtml('zh-CN')
    const navProducts = html.indexOf('href="#work"')
    const navServices = html.indexOf('href="#services"')
    expect(html).toContain('<a class="nav-link" href="#work">作品</a>')
    expect(html).not.toContain('dropdown-toggle')
    expect(navProducts).toBeGreaterThan(-1)
    expect(navServices).toBeGreaterThan(-1)
    expect(navProducts).toBeLessThan(navServices)
    expect(html).toContain('about-pillars')
    expect(html.indexOf('id="about"')).toBeLessThan(html.indexOf('id="work"'))
    expect(html.indexOf('id="work"')).toBeLessThan(html.indexOf('id="services"'))
    expect(html.indexOf('id="services"')).toBeLessThan(html.indexOf('id="contact"'))
  })

  it('places community after membership in the primary nav', () => {
    const html = buildHomeHtml('zh-CN')
    const membership = html.indexOf('href="#contact"')
    const community = html.indexOf('href="https://niukx.waytoai.cn/waytoai"')
    expect(html).toContain('<a class="nav-link" href="https://niukx.waytoai.cn/waytoai">社区</a>')
    expect(membership).toBeGreaterThan(-1)
    expect(community).toBeGreaterThan(membership)
  })

  it('labels the community nav link in Traditional Chinese and English', () => {
    expect(buildHomeHtml('zh-TW')).toContain(
      '<a class="nav-link" href="https://niukx.waytoai.cn/waytoai">社區</a>'
    )
    expect(buildHomeHtml('en')).toContain(
      '<a class="nav-link" href="https://niukx.waytoai.cn/waytoai">Community</a>'
    )
  })

  it('never renders a literal undefined in any locale', () => {
    for (const locale of LOCALES) {
      expect(buildHomeHtml(locale), locale).not.toContain('undefined')
    }
  })

  it('tags homepage conversion CTAs with Umami event names', () => {
    const html = buildHomeHtml('zh-CN')
    expect(html).toContain('data-umami-event="cta-products"')
    expect(html).toContain('data-umami-event="cta-feishu-wiki"')
    expect(html).toContain('data-umami-event="cta-feishu-community"')
    expect(html).toContain('data-umami-event="cta-consult"')
    expect(html).toContain('data-umami-event="cta-membership-terms"')
    expect(html).toContain('data-umami-event="cta-product-qnoto"')
    expect(html).toContain('data-umami-event="cta-product-chronobee"')
    expect(html).toContain('data-umami-event="cta-product-vole"')
    expect(html).toContain('data-umami-event="cta-product-wukong-code"')
    expect(html).toContain('data-umami-event="cta-product-image-inspirer"')
    expect(html).toContain('data-umami-event="cta-product-niukx"')
    expect((html.match(/data-umami-event="cta-feishu-wiki"/g) || []).length).toBe(3)
    expect((html.match(/data-umami-event="cta-feishu-community"/g) || []).length).toBe(2)
  })

  it('keeps the same event names on English home', () => {
    const html = buildHomeHtml('en')
    expect(html).toContain('data-umami-event="cta-products"')
    expect(html).toContain('data-umami-event="cta-product-image-inspirer"')
    expect(html).toContain('data-umami-event="cta-membership-terms"')
  })
})

for (const locale of LOCALES) {
  it(`uses only the work anchor in ${locale}`, () => {
    const html = buildHomeHtml(locale)
    expect(html).toContain('id="work"')
    expect(html).toContain('href="#work"')
    expect(html).not.toContain('#products')
    expect(html).not.toContain('id="products"')
  })
}
