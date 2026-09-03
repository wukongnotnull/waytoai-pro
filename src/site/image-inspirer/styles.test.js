import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = readFileSync(
  resolve(process.cwd(), 'src/styles/product/image-inspirer-landing.css'),
  'utf8'
)

describe('Image Inspirer landing CSS', () => {
  it('uses semantic tokens and avoids banned visual effects', () => {
    expect(css).not.toMatch(/--swatch-/)
    expect(css).not.toMatch(/box-shadow\s*:/)
    expect(css).not.toMatch(/(?:linear|radial)-gradient\(/)
    expect(css).toContain('var(--background)')
    expect(css).toContain('var(--accent)')
  })

  it('defines the category mosaic, dialogue card and reduced motion', () => {
    expect(css).toMatch(/\.ii-category-grid\s*\{[^}]*grid-template-columns/s)
    expect(css).toContain('.ii-demo')
    expect(css).toMatch(/@media\s*\(max-width:\s*760px\)/)
    expect(css).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)/)
  })

  it('uses the three approved font roles', () => {
    expect(css).toContain('var(--font-sans)')
    expect(css).toContain('var(--font-serif)')
    expect(css).toContain('var(--font-mono)')
    const declarations = [...css.matchAll(/font-family:\s*([^;]+);/g)].map(
      (match) => match[1].trim()
    )
    expect(declarations.every((value) => /^var\(--font-(sans|serif|mono)\)$/.test(value))).toBe(
      true
    )
  })

  it('gives the product name a clear display-level hierarchy', () => {
    expect(css).toMatch(/\.ii-hero-eyebrow\s*\{[^}]*font-family:\s*var\(--font-sans\)/s)
    expect(css).toMatch(/\.ii-hero-eyebrow\s*\{[^}]*font-size:\s*var\(--fs-display-xxl\)/s)
  })

  it('aligns shell, hero and footer with the Vole landing rhythm', () => {
    expect(css).toContain('--shell: 60rem')
    expect(css).toContain('padding: var(--section-sm) 0')
    expect(css).not.toMatch(/body\.ii-landing \.doc-topbar[\s\S]*position:\s*static/)
    expect(css).toMatch(/\.ii-hero-copy\s*\{[^}]*text-align:\s*center/s)
    expect(css).toMatch(/\.ii-hero-grid\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/s)
    expect(css).toMatch(/\.ii-footer a\s*\{[^}]*text-decoration:\s*none/s)
    expect(css).toMatch(/\.ii-footer a:hover[^}]*text-decoration:\s*underline/s)
  })
})
