import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { PRODUCT } from '../site/product-pages.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (rel) => readFileSync(resolve(root, rel), 'utf8')

describe('ds-core hub load', () => {
  it('HomeLayout loads ds-core + home only (no vendor/styles)', () => {
    const html = read('layouts/HomeLayout.astro')
    expect(html).toContain("assetUrl('ds-core')")
    expect(html).toContain("assetUrl('home')")
    expect(html).not.toContain("assetUrl('vendor')")
    expect(html).not.toContain("assetUrl('styles')")
  })

  it('design-system page loads ds-core + showcase', () => {
    const html = read('pages/design-system.html.astro')
    expect(html).toContain("assetUrl('ds-core')")
    expect(html).toContain("assetUrl('showcase')")
    expect(html).not.toContain("assetUrl('vendor')")
    expect(html).not.toContain("assetUrl('styles')")
  })
})

describe('public asset table', () => {
  it('does not expose vendor or styles as stylesheet keys', () => {
    const src = read('site/asset-urls.js')
    expect(src).not.toMatch(/\bvendorCss\b/)
    expect(src).not.toMatch(/\bstylesCss\b/)
    expect(src).not.toMatch(/^\s*vendor:/m)
    expect(src).not.toMatch(/^\s*styles:/m)
  })
})

describe('product pages use ds-core hub', () => {
  it('every product cssNames starts with ds-core and never lists product-base/buttons', () => {
    for (const [id, page] of Object.entries(PRODUCT)) {
      expect(page.cssNames[0], id).toBe('ds-core')
      expect(page.cssNames, id).not.toContain('product-base')
      expect(page.cssNames, id).not.toContain('product-buttons')
      expect(page.cssNames, id).not.toContain('styles')
      expect(page.cssNames, id).not.toContain('vendor')
    }
  })
})
