import { describe, expect, it } from 'vitest'
import { renderSeoHead } from './head.js'
import { notFoundCopy } from './not-found.js'

describe('not-found copy', () => {
  it('is a noindex page that names the site and links every locale home', () => {
    const html = renderSeoHead({
      locale: 'zh-CN',
      path: '/404.html',
      title: notFoundCopy.title,
      description: notFoundCopy.description,
      robots: 'noindex, follow',
      includeHreflang: false,
    })
    expect(notFoundCopy.title).toContain('AI之道')
    expect(notFoundCopy.heading).toBe('页面不存在')
    expect(notFoundCopy.homes.map((home) => home.href)).toEqual(['/', '/en', '/zh-TW'])
    expect(html).toContain('noindex, follow')
    expect(html).not.toContain('hreflang=')
  })
})
