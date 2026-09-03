import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))

describe('main site theme bundle', () => {
  it('loads tinted and clay themes through styles.css', () => {
    const styles = readFileSync(resolve(here, 'styles.css'), 'utf8')
    expect(styles).toMatch(/@import\s+['"]ds-themes\.css['"]\s*;/)
  })

  it('keeps product-base free of showcase-only themes', () => {
    const productBase = readFileSync(resolve(here, 'product/product-base.css'), 'utf8')
    expect(productBase).not.toMatch(/@import\s+['"].*ds-themes/)
    expect(productBase).not.toMatch(/\.theme-tinted\s*\{/)
    expect(productBase).not.toMatch(/\.theme-clay\s*\{/)
  })
})
