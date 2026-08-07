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
      href: '/vole/',
      kicker: '新品',
      title: 'Vole',
      description: 'clean',
      cta: '→',
      visual: 'plan-apply',
    })
    expect(html).toContain('product-spotlight-plan')
    expect(html).toContain('clean.plan.json')
    expect(html).toContain('psp-stage-apply')
    expect(html).toContain('href="/vole/"')
    expect(html).not.toContain('chronobee-spotlight-tape')
  })
})
