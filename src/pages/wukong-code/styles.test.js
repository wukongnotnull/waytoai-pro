import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = readFileSync(
  resolve(process.cwd(), 'public/css/wukong-code-landing.css'),
  'utf8'
)

describe('Wukong Code landing CSS', () => {
  it('uses semantic tokens and avoids banned visual effects', () => {
    expect(css).not.toMatch(/--swatch-/)
    expect(css).not.toMatch(/box-shadow\s*:/)
    expect(css).not.toMatch(/(?:linear|radial)-gradient\(/)
    expect(css).toContain('var(--background)')
    expect(css).toContain('var(--accent)')
  })

  it('defines desktop pipeline, mobile timeline and reduced motion', () => {
    expect(css).toMatch(/\.wc-pipeline\s*\{[^}]*grid-template-columns/s)
    expect(css).toMatch(/@media\s*\(max-width:\s*760px\)/)
    expect(css).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)/)
    expect(css).toMatch(/\.wc-stage\[data-expanded="true"\]/)
  })

  it('uses the three approved font roles', () => {
    expect(css).toContain('var(--font-sans)')
    expect(css).toContain('var(--font-serif)')
    expect(css).toContain('var(--font-mono)')
    const declarations = [...css.matchAll(/font-family:\s*([^;]+);/g)].map(
      (match) => match[1].trim()
    )
    expect(declarations.every((value) => /^var\(--font-(sans|serif|mono)\)$/.test(value))).toBe(true)
  })
})
