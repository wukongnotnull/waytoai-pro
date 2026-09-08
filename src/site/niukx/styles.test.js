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

  it('styles paper cards with token fill and border, not separators', () => {
    expect(css).toMatch(/\.nx-card\s*\{[^}]*background(?:-color)?:\s*var\(--card\)/s)
    expect(css).toMatch(/\.nx-card\s*\{[^}]*border:\s*var\(--border-w\)\s+solid\s+var\(--border\)/s)
    expect(css).not.toMatch(/\.nx-pain ol li:last-child\s*\{[^}]*border-bottom:\s*0/s)
  })

  it('keeps the first screen compact so cards can enter the fold', () => {
    expect(css).toMatch(/\.nx-hero\s*\{[^}]*padding:\s*var\(--space-7\)\s+0\s+var\(--space-8\)/s)
    expect(css).toMatch(/\.nx-hero-copy\s*\{[^}]*gap:\s*var\(--space-4\)/s)
    expect(css).toMatch(/\.nx-constellation\s*\{[^}]*max-width:\s*min\(\s*60rem/s)
  })

  it('nudges the constellation down with extra space above', () => {
    expect(css).toMatch(/\.nx-constellation\s*\{[^}]*margin-block-start:\s*var\(--space-5\)/s)
  })

  it('tightens section and card rhythm without adding shadows', () => {
    expect(css).toMatch(/\.nx-section,\s*\.nx-install\s*\{[^}]*padding:\s*var\(--space-8\)\s+0/s)
    expect(css).toMatch(/\.nx-lede\s*\{[^}]*margin:\s*0\s+0\s+var\(--space-4\)/s)
    expect(css).toMatch(/\.nx-card\s*\{[^}]*padding:\s*var\(--space-4\)/s)
    expect(css).toMatch(/\.nx-card h3\s*\{[^}]*margin:\s*0/s)
    expect(css).not.toMatch(/box-shadow\s*:/)
  })

  it('defines centered hero, capability track, install overflow, and reduced motion', () => {
    expect(css).toContain('--shell: var(--shell-landing)')
    expect(css).toMatch(/\.nx-hero-copy\s*\{[^}]*align-items:\s*center/s)
    expect(css).toMatch(/\.nx-hero-copy\s*\{[^}]*text-align:\s*center/s)
    expect(css).not.toMatch(/\.nx-hero-brand-row\s*\{/)
    expect(css).not.toMatch(/\.nx-hero-logo\s*\{/)
    expect(css).toMatch(/\.nx-hero-brand\s*\{[^}]*text-align:\s*center/s)
    expect(css).toMatch(/\.nx-hero-brand\s*\{[^}]*font-family:\s*var\(--font-sans\)/s)
    expect(css).toMatch(/\.nx-hero-brand\s*\{[^}]*font-size:\s*var\(--fs-display-xxl\)/s)
    expect(css).not.toMatch(/\.nx-hero-eyebrow\s*\{/)
    expect(css).toMatch(/\.nx-constellation\s*\{/)
    expect(css).toMatch(/\.nx-official,\s*\.nx-pain\s*\{[^}]*background:\s*var\(--surface\)/s)
    expect(css).toMatch(/@media\s*\(max-width:\s*760px\)/)
    expect(css).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)/)
    expect(css).toContain('overflow-x: auto')
    expect(css).toMatch(/\.nx-install-caption\s*\{[^}]*font-family:\s*var\(--font-sans\)/s)
    expect(css).toMatch(/\.nx-install-block \+ \.nx-install-block\s*\{[^}]*margin-block-start:\s*var\(--space-6\)/s)
    expect(css).toMatch(/\.nx-code-frame\s*\{[^}]*position:\s*relative/s)
    expect(css).toMatch(/\.nx-code-copy\s*\{[^}]*position:\s*absolute/s)
    expect(css).toMatch(/\.nx-code-copy\s*\{[^}]*top:/s)
    expect(css).toMatch(/\.nx-code-copy\s*\{[^}]*right:/s)
    expect(css).not.toMatch(/\.nx-install-hint/)
    expect(css).not.toMatch(/grid-template-columns\s*:\s*repeat\s*\(\s*[3-9]\s*,/)
  })
})
