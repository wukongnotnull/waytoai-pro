import { describe, expect, it } from 'vitest'
import { renderDocument } from './document.js'

describe('renderDocument', () => {
  it('emits a full page with locale fonts and product CSS in order', () => {
    const html = renderDocument({
      locale: 'zh-CN',
      seo: '<title>T</title>',
      cssNames: ['ds-core', 'product-chrome', 'qnoto-landing'],
      bodyClass: 'ds-product cb-landing qnoto-landing theme-light',
      body: '<main>body</main>',
    })
    expect(html.startsWith('<!DOCTYPE html>')).toBe(true)
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('<title>T</title>')
    expect(html).toContain('/styles/fonts/fonts-sc.css')
    expect(html).toContain('/styles/ds-core.css')
    expect(html).toContain('/styles/qnoto-landing.css')
    expect(html).toContain('class="ds-product cb-landing qnoto-landing theme-light"')
    expect(html).toContain('<main>body</main>')
    expect(html).not.toContain('chronobee-landing')
  })

  it('zh-TW document links fonts-tc only', () => {
    const html = renderDocument({
      locale: 'zh-TW',
      seo: '<title>T</title>',
      cssNames: ['ds-core'],
      bodyClass: 'ds-product cb-page theme-light',
      body: '<p>x</p>',
    })
    expect(html).toContain('/styles/fonts/fonts-tc.css')
    expect(html).not.toContain('fonts-sc.css')
  })
})
