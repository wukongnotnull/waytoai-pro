import { describe, expect, it } from 'vitest'
import { renderNavbar } from './navbar.js'
import { renderHero } from './hero.js'
import { renderSectionShell } from './section-shell.js'
import { renderFooter } from './footer.js'

describe('layout factories', () => {
  it('renderNavbar', () => {
    const html = renderNavbar({
      brand: 'AI之道',
      links: [{ href: '#home', label: '首页' }],
    })
    expect(html).toContain('navbar')
    expect(html).toContain('navbar-light')
    expect(html).not.toContain('navbar-dark')
    expect(html).toContain('AI之道')
    expect(html).not.toContain('AI之道官网')
    expect(html).toContain('src="/favicon.svg"')
    expect(html).toContain('navbar-brand-mark')
    expect(html).toContain('href="#home"')
    expect(html).toContain('首页')
    expect(html).toContain('navbarNav')
    expect(html).toContain('navbar-toggler-icon')
    expect(html).toContain('aria-controls="navbarNav"')
    expect(html).toContain('aria-expanded="false"')
    expect(html).toContain('aria-label="菜单"')
  })

  it('renderNavbar dropdown', () => {
    const html = renderNavbar({
      brand: 'AI之道',
      links: [
        {
          label: '产品',
          children: [
            {
              href: '/chronobee/',
              label: 'Chrono Bee',
              description: '时间记录与复盘',
              tone: 'chrono',
            },
          ],
        },
      ],
    })
    expect(html).toContain('dropdown')
    expect(html).toContain('dropdown-toggle')
    expect(html).toContain('nav-products-menu')
    expect(html).toContain('nav-product-item')
    expect(html).toContain('data-tone="chrono"')
    expect(html).toContain('产品')
    expect(html).toContain('href="/chronobee/"')
    expect(html).toContain('Chrono Bee')
    expect(html).toContain('时间记录与复盘')
    expect(html).toContain('nav-product-desc')
  })

  it('renderNavbar includes language switcher', () => {
    const html = renderNavbar({
      brand: 'WayToAI',
      links: [],
      langSwitcherHtml: `<div class="lang-switcher"><a href="/en/" aria-current="true">EN</a></div>`,
    })
    expect(html).toContain('lang-switcher')
    expect(html).toContain('href="/en/"')
  })

  it('renderHero uses buttons', () => {
    const html = renderHero({
      titleHtml: '探索<span class="text-gradient">AI之道</span>',
      paragraphs: ['副标题'],
      actions: [
        { variant: 'primary', href: 'https://example.com', label: '飞书端知识库', size: 'lg', target: '_blank' },
        { variant: 'outline', href: '#contact', label: '成为会员', size: 'lg' },
      ],
    })
    expect(html).toContain('hero-section')
    expect(html).toContain('text-gradient')
    expect(html).toContain('btn-primary')
    expect(html).toContain('成为会员')
    expect(html).not.toContain('hero-description')
  })

  it('renderSectionShell', () => {
    const html = renderSectionShell({ id: 'services', className: 'py-5', innerHtml: '<p>x</p>' })
    expect(html).toContain('id="services"')
    expect(html).toContain('class="py-5"')
    expect(html).toContain('<p>x</p>')
  })

  it('renderFooter', () => {
    const html = renderFooter({
      icpHtml: '<a href="https://beian.miit.gov.cn/#/Integrated/index">苏ICP备2021034291号-5</a>',
      socialLinks: [{ href: '#', icon: 'weixin', title: '微信公众号', modalTarget: '#wechatModal' }],
    })
    expect(html).toContain('<footer')
    expect(html).toContain('class="u-mt-3"')
    expect(html).not.toMatch(/<p style="margin-top:/)
    expect(html).toContain('苏ICP备')
    expect(html).toContain('data-bs-target="#wechatModal"')
  })

  it('names each icon-only social link for screen readers', () => {
    const html = renderFooter({
      socialLinks: [{ href: 'https://github.com/WuKongNotNull', icon: 'github', title: 'GitHub' }],
    })
    // The icon is the link's only content, so it — not the title attribute —
    // has to carry the name.
    const [link] = html.match(/<a href="https:\/\/github\.com[\s\S]*?<\/a>/)
    expect(link).toContain('role="img" aria-label="GitHub"')
    expect(link).not.toContain('aria-hidden')
  })

  it('refuses a social link with no title, which would be announced as just "link"', () => {
    expect(() =>
      renderFooter({ socialLinks: [{ href: 'https://x.com/wukongnotnull', icon: 'x-twitter' }] })
    ).toThrow(/no title/)
  })

  it('omitted raw-HTML params render empty, never a literal undefined', () => {
    const hero = renderHero({ paragraphs: ['副标题'] })
    expect(hero).not.toContain('undefined')
    expect(hero).toContain('<h1 class="hero-title"></h1>')

    const shell = renderSectionShell({ id: 'services' })
    expect(shell).not.toContain('undefined')
    expect(shell).toBe('<section id="services"></section>')

    const footer = renderFooter({})
    expect(footer).not.toContain('undefined')

    const navbar = renderNavbar({ brand: 'AI之道' })
    expect(navbar).not.toContain('undefined')
  })
})
