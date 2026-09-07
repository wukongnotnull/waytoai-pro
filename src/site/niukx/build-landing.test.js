import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { getNiukxMessages } from '../../i18n/get-niukx-messages.js'
import { buildNiukxLanding } from './build-landing.js'

const INSTALL = `docker run -d \\
  --name sns \\
  -p 80:80 \\
  -m 4g \\
  -v sns-data:/data \\
  -v /var/run/docker.sock:/var/run/docker.sock \\
  --restart unless-stopped \\
  wukongnotnull/sns:latest`

describe('getNiukxMessages', () => {
  it('returns complete localized NiukX catalogs', () => {
    const zh = getNiukxMessages('zh-CN').niukxLanding
    const tw = getNiukxMessages('zh-TW').niukxLanding
    const en = getNiukxMessages('en').niukxLanding

    expect(zh.hero.title).toBe('连接1000位牛人')
    expect(tw.hero.title).toBe('連接1000位牛人')
    expect(en.hero.title).toBe('Connect 1,000 capable people')
    expect(zh.hero.lead).toBe('让每个人拥有自己的社交网络')
    expect(zh.pain.items).toHaveLength(3)
    expect(zh.capabilities.items).toHaveLength(6)
    expect(zh.howto.steps).toHaveLength(3)
    expect(zh.faq.items).toHaveLength(7)
    expect(zh.installCommand).toBe(INSTALL)
    expect(tw.installCommand).toBe(INSTALL)
    expect(en.installCommand).toBe(INSTALL)
    expect(zh.links.community).toBe('https://niukx.waytoai.cn')
    expect(zh.links.github).toBe('https://github.com/wukongnotnull/NiukX')
    expect(zh.links.dockerHub).toBe('https://hub.docker.com/r/wukongnotnull/sns')
    expect(zh.links.latestJson).toBe(
      'https://raw.githubusercontent.com/wukongnotnull/NiukX/main/latest.json'
    )
    expect(zh.meta.title).toBe('NiukX — 让每个人拥有自己的社交网络')
    expect(zh.meta.description).toContain('愿景')
    expect(zh.meta.description).not.toMatch(/已有\s*1000|现已在线/)
  })

  it('falls back to zh-CN for an unknown locale', () => {
    const { niukxLanding } = getNiukxMessages('fr')
    expect(niukxLanding.hero.title).toBe('连接1000位牛人')
  })
})

describe('buildNiukxLanding', () => {
  it('renders semantic zh-CN content and dual CTAs', () => {
    const html = buildNiukxLanding('zh-CN')
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('class="ds-product nx-landing theme-light"')
    expect(html.match(/<h1>/g)).toHaveLength(1)
    expect(html).toContain('<h1>连接1000位牛人</h1>')
    expect(html).toContain('让每个人拥有自己的社交网络')
    expect(html).toContain('SELF-HOSTED SOCIAL')
    expect(html).toContain('id="install"')
    expect(html).toContain('href="https://niukx.waytoai.cn"')
    expect(html).toContain('rel="noopener noreferrer"')
    expect(html).toContain('target="_blank"')
    expect(html).toContain('href="#install"')
    expect(html).toContain('github.com/wukongnotnull/NiukX')
    expect(html).toContain('hub.docker.com/r/wukongnotnull/sns')
    expect(html).toContain('raw.githubusercontent.com/wukongnotnull/NiukX/main/latest.json')
    expect(html).toMatch(
      /<a href="https:\/\/raw\.githubusercontent\.com\/wukongnotnull\/NiukX\/main\/latest\.json" rel="noopener noreferrer" target="_blank">latest\.json<\/a>/
    )
    expect(html).toContain('data-copy="')
    expect(html).toContain('wukongnotnull/sns:latest')
    expect(html).toContain('src="/images/niukx/constellation.png"')
    expect(html).toContain('width="1106"')
    expect(html).toContain('height="348"')
    expect(html).toContain('alt=""')
    expect(html).toContain('aria-hidden="true"')
    expect(html).toContain('class="ds-faq"')
    expect(html).toContain('<details>')
    expect(html).toContain('SocialNetworkingApplication')
    expect(html).toContain('FAQPage')
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og/niukx.png"')
    expect(html).toContain('data-umami-event="cta-community-niukx"')
    expect(html).toContain('data-umami-event="cta-install-niukx"')
    expect(html).toContain('data-umami-event="cta-github-niukx"')
    expect(html).toContain('data-umami-event="cta-docker-niukx"')
    expect(html).toContain('navigator.clipboard')
    expect(html).toContain('AI之道')
    expect(html).not.toContain('AI之道官网')
    expect(html).toContain('返回首页')
    expect(html).not.toContain('btn-secondary')
    expect(html).toContain('btn-outline-light')
    expect(html).not.toContain('现已在线')
    expect(html).not.toContain('已有 1000')
    expect((html.match(/<h1>/g) || []).length).toBe(1)
  })

  it('places the trust line above the constellation', () => {
    const html = buildNiukxLanding('zh-CN')
    const trust = html.indexOf('class="nx-hero-trust"')
    const constellation = html.indexOf('class="nx-constellation"')
    expect(trust).toBeGreaterThan(-1)
    expect(constellation).toBeGreaterThan(-1)
    expect(trust).toBeLessThan(constellation)
  })

  it('renders locale-prefixed product links', () => {
    const en = buildNiukxLanding('en')
    const tw = buildNiukxLanding('zh-TW')
    expect(en).toContain('href="/en/niukx"')
    expect(en).toContain('Connect 1,000 capable people')
    expect(en).toContain('Back to WayToAI')
    expect(tw).toContain('href="/zh-TW/niukx"')
    expect(tw).toContain('連接1000位牛人')
  })

  it('ships a standalone constellation raster', () => {
    expect(existsSync(resolve(process.cwd(), 'public/images/niukx/constellation.png'))).toBe(true)
  })
})
