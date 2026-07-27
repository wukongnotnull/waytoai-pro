import { describe, expect, it } from 'vitest'
import { renderButton } from './button.js'

describe('renderButton', () => {
  it('renders primary link button with label and optional target', () => {
    const html = renderButton({
      variant: 'primary',
      href: 'https://example.com',
      label: '飞书端知识库',
      size: 'lg',
      target: '_blank',
    })
    expect(html).toContain('btn btn-primary btn-lg')
    expect(html).toContain('href="https://example.com"')
    expect(html).toContain('target="_blank"')
    expect(html).toContain('rel="noopener noreferrer"')
    expect(html).toContain('飞书端知识库')
  })

  it('escapes untrusted label and href text', () => {
    const html = renderButton({
      variant: 'primary',
      href: `https://example.com/"onclick="alert(1)`,
      label: `<img src=x onerror="alert(1)">`,
    })
    expect(html).not.toContain('<img')
    expect(html).toContain('&lt;img')
    expect(html).toContain('&quot;')
  })

  it('renders outline variant', () => {
    const html = renderButton({
      variant: 'outline',
      href: '#contact',
      label: '成为会员',
      size: 'lg',
    })
    expect(html).toContain('btn btn-outline-light btn-lg')
    expect(html).toContain('成为会员')
    expect(html).not.toContain('target=')
  })
})
