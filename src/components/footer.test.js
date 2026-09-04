import { describe, expect, it } from 'vitest'
import { renderFooter } from './footer.js'

describe('renderFooter', () => {
  it('renders a privacy policy link when provided', () => {
    const html = renderFooter({
      icpHtml: 'ICP',
      socialLinks: [],
      privacy: { href: '/privacy', label: '隐私政策' },
      modal: { title: 't', body: 'b', qrAlt: 'q', close: 'x' },
    })
    expect(html).toContain('href="/privacy"')
    expect(html).toContain('隐私政策')
  })
})
