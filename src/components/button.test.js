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

  it('renders tertiary variant', () => {
    const html = renderButton({ variant: 'tertiary', href: '#buttons', label: 'Tertiary' })
    expect(html).toContain('btn btn-tertiary')
    expect(html).not.toContain('btn-primary')
    expect(html).toContain('Tertiary')
  })

  it('defaults to primary when no variant is given', () => {
    expect(renderButton({ href: '#x', label: 'Primary' })).toContain('btn btn-primary')
  })

  it('throws on an unknown variant instead of silently falling back', () => {
    expect(() => renderButton({ variant: 'tertairy', href: '#x', label: 'Typo' })).toThrow(
      /unknown variant "tertairy"/
    )
  })

  it('emits data-umami-event when trackEvent is set', () => {
    const html = renderButton({
      href: '#contact',
      label: '成为会员',
      trackEvent: 'cta-membership',
    })
    expect(html).toContain('data-umami-event="cta-membership"')
  })

  it('omits data-umami-event when trackEvent is absent', () => {
    expect(renderButton({ href: '#x', label: 'Primary' })).not.toContain('data-umami-event')
  })
})
