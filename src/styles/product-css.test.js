import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import {
  PRODUCT_CSS_DIR,
  PRODUCT_CSS_NAMES,
  productCssHref,
  productCssLinks,
  rewriteProductCssHrefs,
} from './product-css.js'

const here = dirname(fileURLToPath(import.meta.url))

const hashed = new Map(
  PRODUCT_CSS_NAMES.map((name) => [name, `/assets/${name}-abc12345.css`])
)

describe('product stylesheet hrefs', () => {
  it('every declared name is a file that exists', () => {
    for (const name of PRODUCT_CSS_NAMES) {
      expect(existsSync(resolve(here, `product/${name}.css`)), name).toBe(true)
    }
  })

  it('emits the source path, which is what Vite serves in dev', () => {
    expect(productCssHref('vole-landing')).toBe(`${PRODUCT_CSS_DIR}/vole-landing.css`)
  })

  it('refuses a name that has no stylesheet', () => {
    expect(() => productCssHref('chronobee-doc')).toThrow(/unknown product stylesheet/)
  })

  it('keeps link order, because later files override earlier ones', () => {
    const html = productCssLinks(['product-base', 'product-chrome', 'qnoto-landing'])
    expect(html.indexOf('product-base')).toBeLessThan(html.indexOf('product-chrome'))
    expect(html.indexOf('product-chrome')).toBeLessThan(html.indexOf('qnoto-landing'))
  })
})

describe('build-time rewrite to hashed URLs', () => {
  it('swaps every source href for its hashed build output', () => {
    const html = `<head>${productCssLinks(['product-base', 'vole-landing'])}</head>`
    const out = rewriteProductCssHrefs(html, hashed)
    expect(out).toContain('href="/assets/product-base-abc12345.css"')
    expect(out).toContain('href="/assets/vole-landing-abc12345.css"')
    expect(out).not.toContain(PRODUCT_CSS_DIR)
  })

  it('leaves everything else alone', () => {
    const html = '<img src="/images/qnoto/logo.webp"><link href="/favicon.svg">'
    expect(rewriteProductCssHrefs(html, hashed)).toBe(html)
  })

  it('throws rather than shipping an href with no build output behind it', () => {
    // An unrewritten href 404s in production and the page renders unstyled,
    // which is a lot harder to notice than a failed build.
    const html = productCssLinks(['product-base'])
    expect(() => rewriteProductCssHrefs(html, new Map())).toThrow(/no build output/)
  })

  it('rewrites locale font stylesheet hrefs the same way', () => {
    const html =
      '<link href="/styles/fonts/fonts-sc.css" rel="stylesheet">' +
      '<link href="/styles/fonts/fonts-tc.css" rel="stylesheet">'
    const fontHashed = new Map([
      ['fonts-sc', '/assets/fonts-sc-abc12345.css'],
      ['fonts-tc', '/assets/fonts-tc-abc12345.css'],
    ])
    const out = rewriteProductCssHrefs(html, fontHashed)
    expect(out).toContain('href="/assets/fonts-sc-abc12345.css"')
    expect(out).toContain('href="/assets/fonts-tc-abc12345.css"')
    expect(out).not.toContain('/styles/fonts/')
  })
})
