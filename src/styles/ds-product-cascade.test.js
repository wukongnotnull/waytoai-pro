import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '')
}

describe('ds-core section chrome', () => {
  it('does not zebra-stripe product landings with unscoped section:nth-child(even)', () => {
    const css = stripComments(readFileSync(resolve(here, '_components.css'), 'utf8'))
    expect(css).toMatch(/body:not\(\s*\.ds-product\s*\)/)
    expect(css).not.toMatch(/(?:^|\}|\n)\s*section:nth-child\(\s*even\s*\)\s*\{/)
  })
})
