import { describe, expect, it } from 'vitest'
import { renderProductSpotlight } from './product-spotlight.js'

describe('renderProductSpotlight', () => {
  it('defaults to color tape visual', () => {
    const html = renderProductSpotlight({
      href: '/chronobee/',
      kicker: '新品',
      title: 'Chrono Bee',
      description: 'time',
      cta: '→',
    })
    expect(html).toContain('chronobee-spotlight-tape')
    expect(html).not.toContain('product-spotlight-plan')
  })

  it('renders plan → apply visual for Vole', () => {
    const html = renderProductSpotlight({
      href: '/vole',
      kicker: '新品',
      title: 'Vole',
      description: 'clean',
      cta: '→',
      visual: 'plan-apply',
    })
    expect(html).toContain('product-spotlight-plan')
    expect(html).toContain('clean.plan.json')
    expect(html).toContain('psp-stage-apply')
    expect(html).toContain('href="/vole"')
    expect(html).not.toContain('chronobee-spotlight-tape')
  })

  it('renders preview → select visual for Vole macOS App', () => {
    const html = renderProductSpotlight({
      href: '/vole/#app',
      kicker: '新品',
      title: 'Vole macOS App',
      description: 'gui',
      cta: '→',
      visual: 'preview-select',
    })
    expect(html).toContain('product-spotlight-preview')
    expect(html).toContain('psv-stage-trash')
    expect(html).toContain('href="/vole/#app"')
    expect(html).not.toContain('product-spotlight-plan')
    expect(html).not.toContain('chronobee-spotlight-tape')
  })

  it('renders an engineering pipeline visual for Wukong Code', () => {
    const html = renderProductSpotlight({
      href: '/wukong-code',
      kicker: '新品',
      title: 'Wukong Code',
      description: '工程工作流',
      cta: '了解Wukong Code →',
      visual: 'engineering-pipeline',
    })
    expect(html).toContain('product-spotlight-pipeline')
    expect(html).toContain('DISCOVER')
    expect(html).toContain('TDD')
    expect(html).toContain('REVIEW')
    expect(html).toContain('PASS')
    expect(html).toContain('href="/wukong-code"')
    expect(html).not.toContain('chronobee-spotlight-tape')
    expect(html).not.toContain('product-spotlight-plan')
    expect(html).not.toContain('product-spotlight-preview')
  })

  it('renders a notch-hover visual for Qnoto', () => {
    const html = renderProductSpotlight({
      href: '/qnoto',
      kicker: '新品',
      title: 'Qnoto',
      description: '随手记，快速记',
      cta: '了解 Qnoto →',
      visual: 'notch-hover',
    })
    expect(html).toContain('product-spotlight-notch')
    expect(html).toContain('Qnoto')
    expect(html).toContain('href="/qnoto"')
    expect(html).not.toContain('chronobee-spotlight-tape')
    expect(html).not.toContain('product-spotlight-plan')
    expect(html).not.toContain('product-spotlight-pipeline')
  })

  it('renders a prompt-board visual for Image Inspirer', () => {
    const html = renderProductSpotlight({
      href: '/image-inspirer',
      kicker: '新品',
      title: '灵感绘',
      description: '图片提示词灵感库',
      cta: '了解灵感绘 →',
      visual: 'prompt-board',
    })
    expect(html).toContain('product-spotlight-board')
    expect(html).toContain('POSTER')
    expect(html).toContain('344')
    expect(html).toContain('psb-cell-accent')
    expect(html).toContain('href="/image-inspirer"')
    expect(html).not.toContain('chronobee-spotlight-tape')
    expect(html).not.toContain('product-spotlight-pipeline')
  })

  it('renders a constellation visual for NiukX', () => {
    const html = renderProductSpotlight({
      href: '/niukx',
      kicker: '新品',
      title: 'NiukX',
      description: '连接 1000 位牛人',
      cta: '了解NiukX →',
      visual: 'constellation',
    })
    expect(html).toContain('product-spotlight-constellation')
    expect(html).toContain('href="/niukx"')
    expect(html).not.toContain('chronobee-spotlight-tape')
    expect(html).not.toContain('product-spotlight-board')
  })

  it('renders a distill-layers visual for Pangu Distill', () => {
    const html = renderProductSpotlight({
      href: '/pangu-distill',
      kicker: '新品',
      title: '盘古蒸馏',
      description: '从任意对象，提取可运行的思维框架',
      cta: '了解盘古蒸馏 →',
      visual: 'distill-layers',
    })
    expect(html).toContain('product-spotlight-distill')
    expect(html).toContain('BOUND')
    expect(html).toContain('href="/pangu-distill"')
    expect(html).not.toContain('chronobee-spotlight-tape')
    expect(html).not.toContain('product-spotlight-constellation')
  })

  it('tags the spotlight link with data-umami-event', () => {
    const html = renderProductSpotlight({
      href: '/qnoto/',
      kicker: '新品',
      title: 'Qnoto',
      description: 'note',
      cta: '→',
      visual: 'notch-hover',
      trackEvent: 'cta-product-qnoto',
    })
    expect(html).toContain('data-umami-event="cta-product-qnoto"')
  })
})

// These contracts cover every real homepage entry, including the two resource cards.
import { JSDOM } from 'jsdom'
import { buildHomeHtml } from '../site/build-home.js'
import { getHomeMessages } from '../i18n/get-home-messages.js'

for (const locale of ['zh-CN', 'zh-TW', 'en']) {
  it(`gives all 13 ${locale} work cards an animatable visual without changing navigation`, () => {
    const document = new JSDOM(buildHomeHtml(locale)).window.document
    const cards = [...document.querySelectorAll('#work .chronobee-spotlight')]
    expect(cards).toHaveLength(13)
    const { home } = getHomeMessages(locale)
    const entries = [...home.products.spotlights, ...home.products.items]
    cards.forEach((card, index) => {
      const visual = card.querySelector(':scope > [data-spotlight-visual]')
      expect(visual, entries[index].title).not.toBeNull()
      expect(visual.querySelector('[data-motion], [data-story-part]'), entries[index].title).not.toBeNull()
      expect(visual.querySelector('a, button, [tabindex]')).toBeNull()
      expect(card.querySelector('h3').textContent).toBe(entries[index].title)
      expect(card.querySelector('.chronobee-spotlight-copy p:last-of-type').textContent).toBe(entries[index].description)
      expect(card.hasAttribute('data-umami-event')).toBe(true)
      if (entries[index].href) {
        expect(card.getAttribute('href')).toBe(entries[index].href)
        expect(card.getAttribute('target')).toBe('_blank')
        expect(card.getAttribute('rel')).toBe('noopener noreferrer')
      }
      // Narrative copy replaces the old visual badges; component callers without
      // localized story copy retain the original accessible feature labels.
      for (const feature of visual.querySelector('[data-spotlight-story]') ? [] : entries[index].features || []) {
        const label = [...visual.querySelectorAll('span')].find(node => node.textContent === feature)
        expect(label, feature).toBeTruthy()
        expect(label.closest('[aria-hidden="true"]')).toBeNull()
      }
    })
    expect(cards[11].querySelector('[data-spotlight-visual]').dataset.spotlightVisual).toBe('knowledge')
    expect(cards[12].querySelector('[data-spotlight-visual]').dataset.spotlightVisual).toBe('community')
  })
}

it('keeps feature text escaped while adding an ornamental motion graphic', () => {
  const document = new JSDOM(renderProductSpotlight({
    title: 'Motion', description: 'Demo', visual: 'features', features: ['<img src=x onerror=alert(1)>'],
  })).window.document
  expect(document.querySelector('.product-spotlight-features').textContent).toContain('<img src=x onerror=alert(1)>')
  expect(document.querySelector('img')).toBeNull()
  expect(document.querySelector('.product-spotlight-features svg')).not.toBeNull()
  expect(document.querySelector('.product-spotlight-features svg')?.getAttribute('aria-hidden')).toBe('true')
})

it.each([
  ['zh-CN', '暂停动画', '播放动画'],
  ['zh-TW', '暫停動畫', '播放動畫'],
  ['en', 'Pause animations', 'Play animations'],
])('renders one localized animation control outside the card links in %s', (locale, pause, play) => {
  const document = new JSDOM(buildHomeHtml(locale)).window.document
  const toggles = document.querySelectorAll('#work [data-spotlight-toggle]')
  expect(toggles).toHaveLength(1)
  const toggle = toggles[0]
  expect(toggle.tagName).toBe('BUTTON')
  expect(toggle.type).toBe('button')
  expect(toggle.hidden).toBe(true)
  expect(toggle.dataset.pauseLabel).toBe(pause)
  expect(toggle.dataset.playLabel).toBe(play)
  expect(toggle.querySelector('[data-spotlight-toggle-label]').textContent).toBe(pause)
  expect(toggle.closest('a')).toBeNull()
  expect(document.querySelectorAll('#work .chronobee-spotlight')).toHaveLength(13)
})
