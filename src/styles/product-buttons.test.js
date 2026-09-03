import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const productDir = resolve(here, 'product')
const buttonsCss = resolve(productDir, 'product-buttons.css')

const landingFiles = [
  'product-chrome.css',
  'vole-landing.css',
  'wukong-code-landing.css',
  'image-inspirer-landing.css',
]

const retiredButtonSelectors =
  /\.(cb-btn|vl-btn|wc-button|ii-button)(?:-|$|\s|\{|:)/

describe('product-buttons.css', () => {
  it('exists and defines the shared product CTA contract', () => {
    expect(existsSync(buttonsCss)).toBe(true)
    const css = readFileSync(buttonsCss, 'utf8')
    expect(css).toMatch(/\.product-btn\s*\{/)
    expect(css).toContain('--btn-bg: var(--button-primary-bg)')
    expect(css).toMatch(/\.product-btn-primary\s*\{/)
    expect(css).toMatch(/\.product-btn-secondary\s*\{/)
    expect(css).toMatch(/\.product-btn-lg\s*\{/)
    expect(css).not.toMatch(/box-shadow\s*:/)
    expect(css).not.toMatch(/--swatch-/)
  })

  it('removes per-product button implementations from landing stylesheets', () => {
    for (const file of landingFiles) {
      const css = readFileSync(resolve(productDir, file), 'utf8')
      expect(css, file).not.toMatch(retiredButtonSelectors)
    }
  })
})

describe('qnoto demo tokens', () => {
  const css = readFileSync(resolve(productDir, 'qnoto-landing.css'), 'utf8')

  it('scopes macOS demo chrome under L2 demo tokens', () => {
    expect(css).toMatch(/\.qn-demo-mac\s*\{[^}]*--demo-/s)
    expect(css).toContain('background: var(--demo-osbar-bg)')
    expect(css).toContain('background: var(--demo-hw-bg)')
    expect(css).toContain('background: var(--demo-panel-bg)')
    expect(css).not.toMatch(/--swatch-/)
  })

  it('keeps hardcoded demo colors out of rule bodies', () => {
    const demoBlock = css.match(/\.qn-demo-mac\s*\{[\s\S]*?\n\}/)?.[0] ?? ''
    expect(demoBlock).toMatch(/--demo-hw-bg:/)
    expect(css.replace(demoBlock, ''), 'demo colors live in token block').not.toMatch(
      /#050506|#121214|#161616/
    )
  })
})

describe('vole landing flat-paper rules', () => {
  it('does not use box-shadow', () => {
    const css = readFileSync(resolve(productDir, 'vole-landing.css'), 'utf8')
    expect(css).not.toMatch(/box-shadow\s*:/)
  })
})
