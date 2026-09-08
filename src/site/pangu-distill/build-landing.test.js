import { describe, expect, it } from 'vitest'
import { getPanguDistillMessages } from '../../i18n/get-pangu-distill-messages.js'
import { buildPanguDistillLanding } from './build-landing.js'

const FORBIDDEN = [
  'git clone',
  'install-host',
  'npx skills',
  '--project',
  '≥80',
  '>=80',
  '纳瓦尔',
  '芒格',
  '巴菲特',
]

describe('getPanguDistillMessages', () => {
  it('locks the zh-CN catalog to the landing copy source', () => {
    const { panguDistillLanding: zh } = getPanguDistillMessages('zh-CN')

    expect(zh.meta.title).toBe('盘古蒸馏 — 从任意对象，提取可运行的思维框架')
    expect(zh.meta.description).toBe(
      '给编程Agent用的蒸馏技能。从思想、自我或对话里抽出可运行的思维框架。按仓库说明安装。'
    )
    expect(zh.hero.title).toBe('从任意对象，提取可运行的思维框架')
    expect(zh.hero.lead).toBe('装到编程Agent里。蒸完是可激活的思维框架Skill，不是摘要。')
    expect(zh.hero.detail).toBe('思想、自我、一段对话，都可以蒸。')
    expect(zh.pain.title).toBe('金句和摘要不可运行')
    expect(zh.pain.lede).toBe('Agent会复述「坚持」，却不会在该判断时按框架走。')
    expect(zh.capabilities.lede).toBe('每一份Skill都要有这五层。缺诚实边界，等于没蒸完。')
    expect(zh.capabilities.items.map((item) => item.title)).toEqual([
      '身份卡',
      '心智模型',
      '表达DNA',
      '决策框架',
      '诚实边界',
    ])
    expect(zh.install.lede).toBe('步骤以GitHub仓库为准。装好后重启或重新扫描，再说下面任一句。')
    expect(zh.install.phrases).toEqual(['蒸馏「长期主义」', '蒸馏我自己', '蒸馏这段对话'])
    expect(zh.links.install).toBe('https://github.com/wukongnotnull/pangu-distill#快速安装')
    expect(zh.links.github).toBe('https://github.com/wukongnotnull/pangu-distill')
    expect(zh.faq.items).toHaveLength(9)
    expect(zh.close.lead).toBe('去仓库按说明安装。装完先蒸馏「长期主义」。')
  })
})

describe('buildPanguDistillLanding', () => {
  it('renders the locked zh-CN page with GitHub install and no commands', () => {
    const html = buildPanguDistillLanding('zh-CN')

    expect(html).toContain('class="ds-product pd-landing theme-light"')
    expect(html).toContain('/styles/pangu-distill-landing.css')
    expect(html).toContain('从任意对象，提取可运行的思维框架')
    expect(html).toContain('id="pain"')
    expect(html).toContain('id="demo"')
    expect(html).toContain('id="capabilities"')
    expect(html).toContain('id="install"')
    expect(html).toContain('id="trust"')
    expect(html).toContain('id="faq"')
    expect(html).toContain('蒸馏「长期主义」')
    expect(html).toContain('href="https://github.com/wukongnotnull/pangu-distill#快速安装"')
    expect(html).toContain('href="https://github.com/wukongnotnull/pangu-distill"')
    expect(html).toContain('data-umami-event="cta-install-pangu-distill"')
    expect(html).toContain('data-umami-event="cta-github-pangu-distill"')
    expect(html).toContain('FAQPage')
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og/pangu-distill.png"')

    for (const needle of FORBIDDEN) {
      expect(html, needle).not.toContain(needle)
    }
  })

  it('prefixes localized chrome links on the English page', () => {
    const html = buildPanguDistillLanding('en')
    expect(html).toContain('Extract runnable thinking frameworks from anything')
    expect(html).toContain('href="/en/pangu-distill"')
    expect(html).toContain('href="/en"')
    expect(html).not.toContain('git clone')
  })
})
