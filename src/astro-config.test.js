import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const src = readFileSync(new URL('../astro.config.mjs', import.meta.url), 'utf8')

describe('astro.config.mjs', () => {
  it('is a static slashless site that hashes into /assets/', () => {
    expect(src).toContain("output: 'static'")
    expect(src).toContain("trailingSlash: 'never'")
    expect(src).toContain("format: 'directory'")
    expect(src).toContain("assets: 'assets'")
    expect(src).toContain("site: 'https://waytoai.cn'")
    expect(src).not.toContain('i18n:')
    expect(src).not.toContain("assets: '_astro'")
  })
})
