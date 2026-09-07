import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = readFileSync(resolve(process.cwd(), 'src/styles/ds/skins/niukx-landing.css'), 'utf8')

describe('NiukX landing CSS', () => {
  it('uses semantic tokens and avoids banned visual effects', () => {
    expect(css).not.toMatch(/--swatch-/)
    expect(css).not.toMatch(/box-shadow\s*:/)
    expect(css).not.toMatch(/(?:linear|radial)-gradient\(/)
    expect(css).toContain('var(--background)')
    expect(css).toContain('var(--accent)')
  })

  it('uses the three approved font roles', () => {
    expect(css).toContain('var(--font-sans)')
    expect(css).toContain('var(--font-serif)')
    expect(css).toContain('var(--font-mono)')
    const declarations = [...css.matchAll(/font-family:\s*([^;]+);/g)].map((m) => m[1].trim())
    expect(declarations.every((value) => /^var\(--font-(sans|serif|mono)\)$/.test(value))).toBe(true)
  })

  it('keeps pain separators consistent in desktop 3-up', () => {
    expect(css).toMatch(/@media\s*\(min-width:\s*768px\)\s*\{[^}]*\.nx-pain ol li\s*\{[^}]*border-top:/s)
    expect(css).toMatch(/\.nx-pain ol li:last-child\s*\{[^}]*border-bottom:\s*0/s)
  })

  it('defines centered hero, capability track, install overflow, and reduced motion', () => {
    expect(css).toContain('--shell: var(--shell-landing)')
    expect(css).toMatch(/\.nx-hero-copy\s*\{[^}]*text-align:\s*center/s)
    expect(css).toMatch(/\.nx-constellation\s*\{/)
    expect(css).toMatch(/@media\s*\(max-width:\s*760px\)/)
    expect(css).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)/)
    expect(css).toContain('overflow-x: auto')
    expect(css).not.toMatch(/grid-template-columns\s*:\s*repeat\s*\(\s*[3-9]\s*,/)
  })
})
