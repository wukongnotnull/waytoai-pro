import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))

describe('main site theme bundle', () => {
  it('loads tinted and clay themes through ds-core', () => {
    const core = readFileSync(resolve(here, 'ds-core.css'), 'utf8')
    expect(core).toMatch(/@import\s+['"]ds-themes\.css['"]\s*;/)
  })

  it('keeps product-shell free of theme class bodies', () => {
    const shell = readFileSync(resolve(here, 'ds/product-shell.css'), 'utf8')
    expect(shell).not.toMatch(/@import\s+['"].*ds-themes/)
    expect(shell).not.toMatch(/\.theme-tinted\s*\{/)
    expect(shell).not.toMatch(/\.theme-clay\s*\{/)
  })
})
