import { describe, expect, it } from 'vitest'
import { renderServiceCard } from './service-card.js'
import { renderProductCard } from './product-card.js'
import { renderStepCard } from './step-card.js'
import { renderStatItem } from './stat-item.js'
import { renderTechItem } from './tech-item.js'

describe('card factories', () => {
  it('renderServiceCard', () => {
    const html = renderServiceCard({
      icon: 'fas fa-comments',
      title: '1v1 咨询答疑服务',
      description: '一对一交流',
    })
    expect(html).toContain('service-card')
    expect(html).toContain('fas fa-comments')
    expect(html).toContain('1v1 咨询答疑服务')
    expect(html).toContain('一对一交流')
  })

  it('renderProductCard lists features', () => {
    const html = renderProductCard({
      icon: 'fas fa-database fa-3x',
      title: 'AI之道知识库',
      description: '粉丝专享知识库。',
      features: ['游客专区', '会员专区'],
    })
    expect(html).toContain('product-card')
    expect(html).toContain('<li>游客专区</li>')
    expect(html).toContain('<li>会员专区</li>')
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

  it('renderStatItem and renderTechItem', () => {
    expect(renderStatItem({ value: '100+', label: '成功项目' })).toContain('stat-item')
    expect(renderTechItem({ label: 'RAG' })).toContain('tech-item')
    expect(renderTechItem({ label: 'RAG' })).toContain('RAG')
  })
})
