import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = readFileSync(
  resolve(process.cwd(), 'src/styles/ds/skins/wukong-code-landing.css'),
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
    expect(css).toMatch(/\.wc-pipeline\s*\{[^}]*display:\s*flex/s)
    expect(css).toMatch(/@media\s*\(max-width:\s*760px\)/)
    expect(css).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)/)
    expect(css).toMatch(/\.wc-stage\[data-expanded="true"\]/)
    expect(css).toContain('content: attr(data-header);')
    expect(css).not.toContain("content: 'Prompt';")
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

  it('keeps editorial sections compact and uses semantic preview content', () => {
    expect(css).toContain('--shell: var(--shell-landing)')
    expect(css).toContain('padding: var(--section-sm) 0')
    expect(css).not.toMatch(/body\.wc-landing \.doc-topbar[\s\S]*position:\s*static/)
    expect(css).toContain('.wc-design-metric')
    expect(css).toContain('.wc-design-activity')
    expect(css).not.toContain('.wc-design-row')
  })

  it('gives the product name a clear display-level hierarchy', () => {
    expect(css).toMatch(/\.wc-hero-eyebrow\s*\{[^}]*font-family:\s*var\(--font-sans\)/s)
    expect(css).toMatch(/\.wc-hero-eyebrow\s*\{[^}]*font-size:\s*var\(--fs-display-xxl\)/s)
  })

  it('boxes pain, capability, design-stage and environment items as cards', () => {
    expect(css).toMatch(
      /\.wc-pain-list li,\s*\n\.wc-capability-list li,\s*\n\.wc-design-stage,\s*\n\.wc-environment-list li\s*\{[^}]*background:\s*var\(--card\)[^}]*padding:\s*var\(--space-5\)/
    )
    expect(css).not.toMatch(/\.wc-pain-list li\s*\{[^}]*border-bottom:/)
    expect(css).not.toMatch(/\.wc-capability-list li\s*\{[^}]*border-bottom:/)
  })

  it('gives pain cards a tighter index column and inline padding', () => {
    expect(css).toMatch(
      /\.wc-pain-list li\s*\{[^}]*grid-template-columns:\s*2\.5rem minmax\(0,\s*1fr\)[^}]*column-gap:\s*var\(--space-3\)[^}]*padding-inline:\s*var\(--space-4\)/
    )
  })

  it('aligns shell, hero and footer with the Vole landing rhythm', () => {
    expect(css).toContain('--shell: var(--shell-landing)')
    expect(css).toMatch(/\.wc-footer a\s*\{[^}]*text-decoration:\s*none/s)
    expect(css).toMatch(/\.wc-footer a:hover[^}]*text-decoration:\s*underline/s)
  })
})
