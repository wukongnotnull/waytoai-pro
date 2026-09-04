import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))

const componentCssFiles = [
  '_components.css',
  '_sections.css',
  'ds/skins/chronobee-landing.css',
  'ds/skins/product-chrome.css',
]

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '')
}

describe('component CSS swatch guard', () => {
  it('defines brand tape tokens on :root', () => {
    const variables = readFileSync(resolve(here, '_variables.css'), 'utf8')
    expect(variables).toMatch(/--tape-kraft:\s*var\(--swatch-kraft\)/)
    expect(variables).toMatch(/--tape-clay:\s*var\(--swatch-clay\)/)
    expect(variables).toMatch(/--tape-ink:\s*var\(--swatch-slate-dark\)/)
  })

  it('keeps --swatch-* out of component stylesheets', () => {
    for (const file of componentCssFiles) {
      const css = stripComments(readFileSync(resolve(here, file), 'utf8'))
      expect(css, file).not.toMatch(/--swatch-/)
    }
  })
})

describe('Chrono Bee Pro band', () => {
  it('uses theme-dark on the section instead of redefining semantic tokens', () => {
    const landing = readFileSync(
      resolve(here, '../site/chronobee/build-landing.js'),
      'utf8'
    )
    const css = stripComments(
      readFileSync(resolve(here, 'ds/skins/chronobee-landing.css'), 'utf8')
    )
    expect(landing).toContain('class="cb-pro theme-dark"')
    expect(css).not.toMatch(/\.cb-pro\s*\{[^}]*--background:\s*var\(/s)
  })
})
