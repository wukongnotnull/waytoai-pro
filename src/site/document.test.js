import { describe, expect, it } from 'vitest'
import { renderDocument } from './document.js'

describe('renderDocument', () => {
  it('emits a full page with locale fonts and product CSS in order', () => {
    const html = renderDocument({
      locale: 'zh-CN',
      seo: '<title>T</title>',
      cssNames: ['product-base', 'product-buttons', 'product-chrome', 'qnoto-landing'],
      bodyClass: 'cb-landing qnoto-landing theme-light',
      body: '<main>body</main>',
    })
    expect(html.startsWith('<!DOCTYPE html>')).toBe(true)
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('<title>T</title>')
    expect(html).toContain('/styles/fonts/fonts-sc.css')
    expect(html).toContain('/styles/product/product-base.css')
    expect(html).toContain('/styles/product/qnoto-landing.css')
    expect(html).toContain('class="cb-landing qnoto-landing theme-light"')
    expect(html).toContain('<main>body</main>')
    expect(html).not.toContain('chronobee-landing')
  })

  it('zh-TW document links fonts-tc only', () => {
    const html = renderDocument({
      locale: 'zh-TW',
      seo: '<title>T</title>',
      cssNames: ['product-base'],
      bodyClass: 'cb-page theme-light',
      body: '<p>x</p>',
    })
    expect(html).toContain('/styles/fonts/fonts-tc.css')
    expect(html).not.toContain('fonts-sc.css')
  })
})
