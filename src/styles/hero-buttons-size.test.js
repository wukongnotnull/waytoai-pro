import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { renderHero } from '../components/hero.js'
import { buildHomeHtml } from '../site/build-home.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const componentsCss = readFileSync(resolve(root, 'styles/_components.css'), 'utf8')
const responsiveCss = readFileSync(resolve(root, 'styles/_responsive.css'), 'utf8')

const BUTTON_VARIANTS = ['.btn-primary', '.btn-outline-light', '.btn-tertiary']
const BOX_MODEL_PROPS = /(padding|border-width|border-radius|min-height|font-size)\s*:/

describe('button variants share one box model', () => {
  it('declares padding, border and radius only on the .btn base class', () => {
    const base = componentsCss.match(/^\.btn\s*\{[^}]+\}/m)?.[0] ?? ''
    expect(base).toMatch(/padding:\s*var\(--space-2\)\s+var\(--space-4\)/)
    expect(base).toMatch(/border:\s*var\(--border-w\)\s+solid\s+var\(--btn-border\)/)
    expect(base).toMatch(/border-radius:\s*var\(--radius-md\)/)
  })

  it('lets variants only repoint --btn-* variables, never restyle the box', () => {
    for (const selector of BUTTON_VARIANTS) {
      const escaped = selector.replace('.', '\\.')
      const block = componentsCss.match(new RegExp(`${escaped}\\s*\\{[^}]+\\}`))?.[0] ?? ''
      expect(block, `${selector} should exist`).not.toBe('')
      expect(block, `${selector} must not restyle the box model`).not.toMatch(BOX_MODEL_PROPS)
      // 6 个契约变量必须全部重指，否则会继承上一个变体的 hover 颜色
      expect(block).toMatch(/--btn-bg:/)
      expect(block).toMatch(/--btn-border:/)
      expect(block).toMatch(/--btn-text:/)
      expect(block).toMatch(/--btn-bg-hover:/)
      expect(block).toMatch(/--btn-border-hover:/)
      expect(block).toMatch(/--btn-text-hover:/)
    }
  })
})

describe('responsive layer does not override typography', () => {
  it('contains no font-size declarations (clamp handles scaling)', () => {
    expect(responsiveCss).not.toMatch(/font-size\s*:/)
  })

  it('stacks hero buttons on narrow viewports', () => {
    expect(responsiveCss).toMatch(/\.hero-buttons\s*\{[^}]*flex-direction:\s*column/s)
  })
})

describe('hero renders without decorative geometry', () => {
  it('emits only content, no floating decoration layers', () => {
    const hero = renderHero({
      titleHtml: '探索<span class="text-gradient">AI之道</span>',
      paragraphs: ['副标题'],
      actions: [
        {
          variant: 'primary',
          href: 'https://example.com',
          label: '飞书端知识库',
          size: 'lg',
          target: '_blank',
        },
        { variant: 'outline', href: '#contact', label: '成为会员', size: 'lg' },
      ],
    })
    expect(hero).toContain('hero-content')
    expect(hero).toContain('btn-primary')
    expect(hero).toContain('btn-outline-light')
    expect(hero).not.toMatch(/hero-decoration/)
    expect(hero).not.toMatch(/hero-dot/)
    expect(hero).not.toMatch(/class="[^"]*\bme-3\b/)
  })
})

describe('buildHomeHtml smoke', () => {
  it('includes core sections and card counts from live data', () => {
    const html = buildHomeHtml()
    expect(html).toContain('id="home"')
    expect(html).toContain('id="about"')
    expect(html).toMatch(/id="about"[^>]*class="[^"]*\btheme-dark\b/)
    expect(html).toContain('id="services"')
    expect(html).toContain('id="work"')
    expect(html).toContain('id="contact"')
    expect(html).toContain('id="wechatModal"')
    expect((html.match(/service-card/g) ?? []).length).toBe(6)
    expect((html.match(/product-card/g) ?? []).length).toBe(0)
    expect(html).toContain('product-spotlight-grid')
    expect((html.match(/chronobee-spotlight"/g) ?? []).length).toBe(13)
    expect(html).toContain('href="/chronobee"')
    expect(html).toContain('data-spotlight-story="vole"')
    expect(html).toContain('data-spotlight-story="wukong-code"')
    expect(html).toContain('data-spotlight-story="qnoto"')
    expect(html).toContain('data-spotlight-story="image-inspirer"')
    expect(html).toContain('href="/vole"')
    expect(html).not.toContain('href="/vole-macos"')
    expect(html).toContain('href="/wukong-code"')
    expect(html).toContain('href="/qnoto"')
    expect(html).toContain('href="/image-inspirer"')
    expect(html).toContain('href="/niukx"')
    expect(html).toContain('href="/pangu-distill"')
    expect(html).toContain('data-spotlight-story="niukx"')
    expect(html).toContain('data-spotlight-story="pangu"')
    expect(html).toContain('Chrono Bee')
    expect(html).toContain('Vole')
    expect(html).toContain('Qnoto')
    expect(html).not.toContain('Vole macOS App')
    expect(html).toContain('Wukong Code')
    expect(html).toContain('灵感绘')
    expect(html).toContain('盘古蒸馏')
    expect((html.match(/step-card/g) ?? []).length).toBe(4)
    expect(html).not.toMatch(/class="btn btn-primary[^"]*\bme-3\b/)
    expect(html).not.toContain('hero-description')
  })
})
