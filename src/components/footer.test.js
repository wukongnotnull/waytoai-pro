import { describe, expect, it } from 'vitest'
import { renderFooter } from './footer.js'

describe('renderFooter', () => {
  it('renders ICP without a site privacy link', () => {
    const html = renderFooter({
      icpHtml: 'ICP',
      socialLinks: [],
      modal: { title: 't', body: 'b', qrAlt: 'q', close: 'x' },
    })
    expect(html).toContain('ICP')
    expect(html).not.toContain('href="/privacy"')
    expect(html).not.toContain('隐私政策')
  })
})
