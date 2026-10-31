import { describe, expect, it } from 'vitest'
import { renderServiceCard } from './service-card.js'
import { renderProductCard } from './product-card.js'
import { renderStepCard } from './step-card.js'
import { renderStatItem } from './stat-item.js'
import { renderTechItem } from './tech-item.js'
import { ICONS } from './icon.js'

describe('card factories', () => {
  it('renderServiceCard', () => {
    const html = renderServiceCard({
      icon: 'comments',
      title: '1v1 咨询答疑服务',
      description: '一对一交流',
    })
    expect(html).toContain('service-card')
    expect(html).toContain(ICONS.comments.path)
    // Decorative: the <h4> beside it already says what the card is about.
    expect(html).toContain('aria-hidden="true"')
    expect(html).toContain('1v1 咨询答疑服务')
    expect(html).toContain('一对一交流')
  })

  it('turns the whole service card into a link when href is set', () => {
    const html = renderServiceCard({
      icon: 'users',
      title: '私域飞书群服务',
      description: '进群交流，和同好一起学',
      href: 'https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=17fu40ee-44f2-4bf1-bddd-cc76cce37296',
    })
    expect(html).toContain('<a class="service-card" href="https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=17fu40ee-44f2-4bf1-bddd-cc76cce37296"')
    expect(html).toContain('target="_blank" rel="noopener noreferrer"')
    expect(html).toContain('私域飞书群服务')
  })

  it('opens a modal when modalTarget is set', () => {
    const html = renderServiceCard({
      icon: 'comments',
      title: '1v1咨询答疑服务',
      description: '学习和落地卡住，直接问专家',
      modalTarget: '#qywxModal',
    })
    expect(html).toContain('data-bs-toggle="modal" data-bs-target="#qywxModal"')
    expect(html).toContain('1v1咨询答疑服务')
  })

  it('renderProductCard reuses the spotlight layout with readable feature labels', () => {
    const html = renderProductCard({
      icon: 'database',
      title: 'AI之道知识库',
      description: '粉丝专享知识库。',
      features: ['游客专区', '会员专区'],
    })
    expect(html).toContain('chronobee-spotlight')
    expect(html).not.toContain('product-spine')
    expect(html).toContain('product-spotlight-features')
    expect(html).not.toContain('product-folio-leader')
    expect(html).toContain('游客专区')
    expect(html).toContain('会员专区')
    expect(html).not.toContain('product-image')
  })

  it('turns the whole card into a link when href is set', () => {
    const html = renderProductCard({
      icon: 'book',
      title: '知识库',
      description: '说明',
      href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
    })
    expect(html).toContain('<a class="chronobee-spotlight" href="https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf"')
    expect(html).toContain('target="_blank" rel="noopener noreferrer"')
    expect(html).toContain('知识库')
    expect(html).not.toContain('<article class="product-card">')
  })

  it('renderStepCard uses mono index + trusted contentHtml', () => {
    const html = renderStepCard({
      step: 1,
      contentHtml: '<p>点击<a href="#">购买链接</a></p>',
    })
    expect(html).toContain('step-card')
    expect(html).toContain('step-index')
    expect(html).toContain('>01<')
    expect(html).not.toContain('step-rail')
    expect(html).not.toContain('step-title')
    expect(html).toContain('购买链接')
  })

  it('renderStepCard renders empty content when contentHtml is omitted', () => {
    const html = renderStepCard({ step: 2 })
    expect(html).not.toContain('undefined')
    expect(html).toContain('<div class="step-content"></div>')
  })

  it('renderStatItem and renderTechItem', () => {
    expect(renderStatItem({ value: '100+', label: '成功项目' })).toContain('stat-item')
    expect(renderTechItem({ label: 'RAG' })).toContain('tech-item')
    expect(renderTechItem({ label: 'RAG' })).toContain('RAG')
  })

  it('tags a service card with data-umami-event', () => {
    const html = renderServiceCard({
      icon: 'comments',
      title: '1v1咨询答疑服务',
      description: '学习和落地卡住，直接问专家',
      modalTarget: '#qywxModal',
      trackEvent: 'cta-consult',
    })
    expect(html).toContain('data-umami-event="cta-consult"')
    expect(html).not.toMatch(
      /<a class="service-card"[^>]*data-umami-event="cta-consult"/
    )
    expect(html).toMatch(
      /<a class="service-card" href="#"[^>]*><span class="cta-hit" aria-hidden="true" data-umami-event="cta-consult"><\/span>/
    )
  })

  it('tags a product card with data-umami-event', () => {
    const html = renderProductCard({
      icon: 'book',
      title: '知识库',
      description: '说明',
      href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
      trackEvent: 'cta-feishu-wiki',
    })
    expect(html).toContain('data-umami-event="cta-feishu-wiki"')
  })
})
