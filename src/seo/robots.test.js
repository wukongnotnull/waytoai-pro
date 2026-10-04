import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const robots = readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '../../public/robots.txt'), 'utf8')

describe('robots.txt', () => {
  it('allows the site, blocks internal and redirect stubs, and points at the sitemap', () => {
    expect(robots).toContain('User-agent: *')
    expect(robots).toContain('Allow: /')
    expect(robots).toContain('Disallow: /design-system.html')
    expect(robots).toContain('Disallow: /vole-macos')
    expect(robots).toContain('Disallow: /en/vole-macos')
    expect(robots).toContain('Disallow: /zh-TW/vole-macos')
    expect(robots).toContain('Sitemap: https://waytoai.cn/sitemap.xml')
    expect(robots).not.toContain('Disallow: /404')
  })
})
