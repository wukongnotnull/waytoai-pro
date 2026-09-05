import { describe, expect, it } from 'vitest'
import { getWukongCodeMessages } from '../../i18n/get-wukong-code-messages.js'
import { LOCALES } from '../../i18n/locales.js'
import { buildWukongCodeLanding } from './build-landing.js'

describe('getWukongCodeMessages', () => {
  it('returns complete localized Wukong Code catalogs', () => {
    const zh = getWukongCodeMessages('zh-CN').wukongCodeLanding
    const tw = getWukongCodeMessages('zh-TW').wukongCodeLanding
    const en = getWukongCodeMessages('en').wukongCodeLanding

    expect(zh.hero.title).toBe('让编程智能体像工程师一样工作')
    expect(tw.hero.title).toBe('讓程式設計智能體像工程師一樣工作')
    expect(en.hero.title).toBe('Make coding agents work like engineers')
    expect(zh.pipeline.stages).toHaveLength(7)
    expect(tw.pipeline.stages).toHaveLength(7)
    expect(en.pipeline.stages).toHaveLength(7)
    expect(zh.pain.items).toHaveLength(4)
    expect(zh.pain.items[3]).toBe('补上缺失的工程流程：设计、测试、验证。')
    expect(zh.pain).not.toHaveProperty('close')
    expect(zh.capabilities.items).toHaveLength(6)
    expect(zh.environments.items).toHaveLength(10)
    expect(zh.links.install).toBe(
      'https://github.com/wukongnotnull/wukong-code/blob/main/README.zh-CN.md#支持的智能体与安装方法'
    )
    expect(tw.links.install).toBe(
      'https://github.com/wukongnotnull/wukong-code/blob/main/README.zh-TW.md#支援的智慧體與安裝方式'
    )
    expect(en.links.install).toBe(
      'https://github.com/wukongnotnull/wukong-code#supported-agents--installation'
    )
  })

  it('falls back to zh-CN for an unknown locale', () => {
    const { wukongCodeLanding } = getWukongCodeMessages('fr')
    expect(wukongCodeLanding.hero.title).toBe('让编程智能体像工程师一样工作')
  })
})

describe('buildWukongCodeLanding', () => {
  it('renders semantic zh-CN content and external CTAs', () => {
    const html = buildWukongCodeLanding('zh-CN')
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('<h1>让编程智能体像工程师一样工作</h1>')
    expect(html).toContain('<ol class="wc-pipeline"')
    expect(html).toContain('data-stage="tdd"')
    expect(html).toContain('aria-expanded="false"')
    expect(html).toContain('data-expanded="false"')
    expect(html).not.toContain('data-expanded="true"')
    expect(html).toContain('disabled aria-controls=')
    expect(html).toContain('aria-label="TDD状态"')
    expect(html).toContain('aria-label="验证清单"')
    expect(html).not.toContain('aria-label="verification checklist"')
    expect(html).toContain('<table class="wc-compare-table">')
    expect(html).toContain('data-header="普通提示词"')
    expect(html).toContain('data-header="Wukong Code"')
    expect(html).toContain('项目看板')
    expect(html).toContain('需求审查')
    expect(html).toContain('已验证')
    expect(html).not.toContain('9,204')
    expect(html).not.toContain('+12.6%')
    expect(html).not.toContain('class="wc-design-row')
    expect(html).toContain('github.com/wukongnotnull/wukong-code')
    expect(html).toContain('rel="noopener noreferrer"')
    expect(html).toContain('AI之道')
    expect(html).not.toContain('AI之道官网')
    expect(html).toContain('返回首页')
    expect(html).not.toContain('返回官网')
  })

  it('renders locale-prefixed product links and localized copy', () => {
    const en = buildWukongCodeLanding('en')
    const tw = buildWukongCodeLanding('zh-TW')
    expect(en).toContain('href="/en/wukong-code"')
    expect(en).toContain('Make coding agents work like engineers')
    expect(en).toContain('Back to WayToAI')
    expect(en).not.toContain('AI Way')
    expect(en).toContain('data-header="Ordinary prompt"')
    expect(tw).toContain('href="/zh-TW/wukong-code"')
    expect(tw).toContain('讓程式設計智能體像工程師一樣工作')
    expect(tw).toContain('AI之道')
    expect(tw).not.toContain('AI之道官網')
    expect(tw).toContain('返回首頁')
    expect(tw).not.toContain('返回官網')
  })

  it('includes canonical, hreflang and DeveloperApplication JSON-LD', () => {
    const html = buildWukongCodeLanding('en')
    expect(html).toContain(
      'rel="canonical" href="https://waytoai.cn/en/wukong-code"'
    )
    expect(html).toContain(
      'hreflang="x-default" href="https://waytoai.cn/wukong-code"'
    )
    expect(html).toContain('"name":"Wukong Code"')
    expect(html).toContain('"applicationCategory":"DeveloperApplication"')
    expect(html).toContain('"operatingSystem":"Cross-platform"')
    expect(html).not.toContain('FAQPage')
  })

  it('keeps all core information readable before JavaScript runs', () => {
    const html = buildWukongCodeLanding('zh-CN')
    const head = html.slice(0, html.indexOf('</head>'))
    expect(html).toContain('需求探索')
    expect(html).toContain('RED → GREEN → REFACTOR')
    expect(html).toContain('视觉稿')
    expect(html).toContain('真实渲染')
    expect(html).toContain('class="wc-compare-toggle" aria-pressed="false" disabled')
    expect(head).toContain("document.documentElement.classList.add('wc-js')")
    expect(html).not.toContain('src="/pages/wukong-code/interactions.js"')
  })

  it('uses Bootstrap columns for page grids', () => {
    const html = buildWukongCodeLanding('zh-CN')
    expect(html).toContain('<section class="wc-section wc-pain" id="pain"')
    expect(html).toMatch(
      /<section class="wc-section wc-pain"[\s\S]*?<div class="wc-shell ds-shell">/
    )
    expect(html).not.toContain('wc-editorial')
    expect(html).toContain('class="row g-4 list-unstyled wc-pain-list ds-boxed-row"')
    expect((html.match(/<section class="wc-section wc-pain"[\s\S]*?<\/section>/)?.[0].match(/<li class="col-12 col-md-6">/g) || []).length).toBe(4)
    expect(html).not.toContain('class="wc-section-close"')
    expect(html).toContain('class="row g-4 list-unstyled wc-capability-list ds-boxed-row"')
    expect(html).toContain('class="row g-4 wc-evidence-grid"')
    expect(html).toContain('class="col-12 col-lg-3 wc-evidence-copy"')
    expect(html).toContain('class="col-12 col-lg-6 wc-terminal"')
    expect(html).toContain('class="col-12 col-lg-3 wc-verification"')
    expect(html).toContain('class="row g-4 wc-design-layout"')
    expect(html).toContain('class="row g-3 list-unstyled wc-design-stages ds-boxed-row"')
    expect(html).toContain('class="col-12 wc-design-stage"')
    expect((html.match(/<li class="col-12 wc-design-stage">/g) || []).length).toBe(3)
    expect(html).not.toContain('col-md-4 wc-design-stage')
    expect(html).toContain('class="row g-3 wc-design-compare"')
    expect(html).toContain('class="col-12 col-md-6 wc-design-panel"')
    expect(html).toContain('class="row g-4 list-unstyled wc-environment-list ds-boxed-row"')
    expect(html).toContain('<li class="col-12 col-md-6 col-lg-3">')
    expect(html).toContain('class="row g-4 wc-close-grid"')
    expect(html).toContain('class="col-12 col-lg-7"')
    expect(html).toContain('class="col-12 col-lg-5 wc-close-statement"')
    expect(html).not.toContain('class="wc-shell wc-capability-layout"')
    expect(html).not.toContain('class="wc-shell wc-evidence-grid"')
    expect(html).not.toContain('class="wc-shell wc-design-layout"')
    expect(html).not.toContain('class="wc-shell wc-close-grid"')
  })

  it('never renders a literal undefined in any locale', () => {
    for (const locale of LOCALES) {
      expect(buildWukongCodeLanding(locale), locale).not.toContain('undefined')
    }
  })

  it('tags install and GitHub CTAs', () => {
    const html = buildWukongCodeLanding('zh-CN')
    expect((html.match(/data-umami-event="cta-install-wukong-code"/g) || []).length).toBe(2)
    expect((html.match(/data-umami-event="cta-github-wukong-code"/g) || []).length).toBe(2)
  })
})
