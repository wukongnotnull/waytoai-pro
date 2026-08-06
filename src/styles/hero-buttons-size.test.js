import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { renderHero } from '../components/hero.js'
import { buildHomeHtml } from '../pages/build-home.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const componentsCss = readFileSync(resolve(root, 'styles/_components.css'), 'utf8')
const sectionsCss = readFileSync(resolve(root, 'styles/_sections.css'), 'utf8')

describe('hero buttons equal size', () => {
  it('gives primary the same border width as outline so heights match', () => {
    const primaryBlock = componentsCss.match(/\.btn-primary\s*\{[^}]+\}/)?.[0] ?? ''
    expect(primaryBlock).toMatch(/border:\s*1\.5px\s+solid\s+transparent/)
  })

  it('stretches hero buttons equally without asymmetric Bootstrap margin', () => {
    expect(sectionsCss).toMatch(/\.hero-buttons\s+\.btn\s*\{[^}]*width:\s*100%/s)
    const hero = renderHero({
      titleHtml: '探索<span class="text-gradient">AI之道</span>',
      subtitle: '副标题',
      descriptionHtml: '描述',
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
    expect(hero).not.toMatch(/class="[^"]*\bme-3\b/)
    expect(hero).toContain('btn-primary')
    expect(hero).toContain('btn-outline-light')
  })
})

describe('buildHomeHtml smoke', () => {
  it('includes core sections and card counts from live data', () => {
    const html = buildHomeHtml()
    expect(html).toContain('id="home"')
    expect(html).toContain('id="about"')
    expect(html).toContain('id="services"')
    expect(html).toContain('id="products"')
    expect(html).toContain('id="contact"')
    expect(html).toContain('id="wechatModal"')
    expect((html.match(/service-card/g) ?? []).length).toBe(6)
    expect((html.match(/product-card/g) ?? []).length).toBe(3)
    expect(html).toContain('chronobee-spotlight')
    expect(html).toContain('href="/chronobee/"')
    expect(html).toContain('Chrono Bee')
    expect((html.match(/step-card/g) ?? []).length).toBe(4)
    expect(html).not.toMatch(/class="btn btn-primary[^"]*\bme-3\b/)
  })
})
