import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const shell = readFileSync(resolve(here, 'ds/product-shell.css'), 'utf8')
const chrome = readFileSync(resolve(here, 'ds/skins/product-chrome.css'), 'utf8')
const vole = readFileSync(resolve(here, 'ds/skins/vole-landing.css'), 'utf8')
const imageInspirer = readFileSync(resolve(here, 'ds/skins/image-inspirer-landing.css'), 'utf8')
const wukongCode = readFileSync(resolve(here, 'ds/skins/wukong-code-landing.css'), 'utf8')

describe('ds landing primitives — kicker', () => {
  it('defines shared .ds-kicker type', () => {
    expect(shell).toMatch(
      /\.ds-kicker\s*\{[^}]*font-family:\s*var\(--font-mono\)[^}]*text-transform:\s*uppercase/
    )
  })

  it('does not leave base product-skin kicker rules after consolidation', () => {
    expect(chrome).not.toMatch(/^\.cb-kicker\s*\{/m)
    expect(vole).not.toMatch(/^\.vl-kicker\s*\{/m)
    expect(imageInspirer).not.toMatch(/^\.ii-kicker\s*\{/m)
    expect(wukongCode).not.toMatch(/^\.wc-kicker\s*\{/m)
  })
})

describe('ds landing primitives — shell', () => {
  it('defines shared .ds-shell width helper', () => {
    expect(shell).toMatch(
      /\.ds-shell\s*\{[^}]*max-width:\s*var\(--shell\)[^}]*padding-left:\s*var\(--space-5\)/
    )
    expect(shell).toMatch(
      /\.doc-topbar-inner\.ds-shell\s*\{[^}]*max-width:\s*calc\(var\(--shell\) \+ 2\.5rem\)/
    )
  })

  it('does not leave base product-skin shell rules after consolidation', () => {
    expect(chrome).not.toMatch(/^\.cb-shell\s*\{/m)
    expect(vole).not.toMatch(/^\.vl-shell\s*\{/m)
    expect(imageInspirer).not.toMatch(/^\.ii-shell\s*\{/m)
    expect(wukongCode).not.toMatch(/^\.wc-shell\s*\{/m)
    expect(chrome).not.toMatch(/\.doc-topbar-inner\.cb-shell/)
    expect(vole).not.toMatch(/\.doc-topbar-inner\.vl-shell/)
    expect(imageInspirer).not.toMatch(/\.doc-topbar-inner\.ii-shell/)
    expect(wukongCode).not.toMatch(/\.doc-topbar-inner\.wc-shell/)
  })

  it('preserves landing --shell token assignments on Vole / II / WC', () => {
    expect(vole).toMatch(/body\.vl-landing\s*\{[^}]*--shell:\s*var\(--shell-landing\)/)
    expect(imageInspirer).toMatch(/body\.ii-landing\s*\{[^}]*--shell:\s*var\(--shell-landing\)/)
    expect(wukongCode).toMatch(/body\.wc-landing\s*\{[^}]*--shell:\s*var\(--shell-landing\)/)
  })
})

describe('ds landing primitives — lede', () => {
  it('defines shared .ds-lede type base without forcing max-width', () => {
    expect(shell).toMatch(
      /\.ds-lede\s*\{[^}]*font-family:\s*var\(--font-serif\)[^}]*color:\s*var\(--text-muted\)/
    )
    const ledeBlock = shell.match(/\.ds-lede\s*\{[^}]*\}/)?.[0] ?? ''
    expect(ledeBlock).not.toMatch(/max-width/)
    expect(ledeBlock).not.toMatch(/font-size/)
  })

  it('keeps Chrono Bee lede width delta in product-chrome', () => {
    expect(chrome).toMatch(/\.cb-lede\s*\{[^}]*max-width:\s*28em/)
    expect(chrome).not.toMatch(/\.cb-section\s*>\s*p/)
  })

  it('keeps Vole / II / WC lede size or margin deltas in skins', () => {
    expect(vole).toMatch(/\.vl-lede[\s\S]*?margin:\s*0 0 var\(--space-6\)/)
    expect(imageInspirer).toMatch(/\.ii-section-lead[\s\S]*?font-size:\s*var\(--fs-para-s\)/)
    expect(wukongCode).toMatch(/\.wc-section-lead[\s\S]*?font-size:\s*var\(--fs-para-xs\)/)
  })
})

describe('ds landing primitives — card grid', () => {
  it('defines shared .ds-card-grid list chrome', () => {
    expect(shell).toMatch(/\.ds-card-grid\s*\{[^}]*list-style:\s*none/)
    expect(shell).toMatch(/\.ds-card-grid\s*>\s*li\s*\{[^}]*background:\s*var\(--card\)/)
  })

  it('does not leave base .cb-card-grid rules in product-chrome', () => {
    expect(chrome).not.toMatch(/^\.cb-card-grid\s*\{/m)
    expect(chrome).not.toMatch(/^\.cb-card-grid\s*>\s*li\s*\{/m)
  })

  it('styles card indexes under both product and ds class names', () => {
    expect(shell).toMatch(/\.ds-card-grid time,\s*\n\.ds-card-idx,\s*\n\.cb-card-idx\s*\{/)
  })

  it('keeps boxed card chrome and a visible column gap on .ds-card-grid.row', () => {
    expect(shell).toMatch(/\.ds-card-grid\s*>\s*li\s*\{[^}]*background:\s*var\(--card\)[^}]*padding:\s*var\(--space-5\)/)
    expect(shell).toMatch(
      /\.ds-card-grid\.row,\s*\n\.ds-boxed-row\.row\s*\{[^}]*column-gap:\s*var\(--gap-xs\)[^}]*row-gap:\s*var\(--gap-xs\)[^}]*align-items:\s*start/
    )
    expect(shell).not.toMatch(
      /\.ds-card-grid\.row\s*>\s*\[class\*='col-'\],\s*\n\.ds-boxed-row\.row\s*>\s*\[class\*='col-'\]\s*\{[^}]*padding:\s*0/
    )
  })

  it('stacks card copy as a log entry with room between label, title, and body', () => {
    expect(shell).toMatch(
      /\.ds-card-grid\s*>\s*li\s*\{[^}]*display:\s*flex[^}]*flex-direction:\s*column/
    )
    expect(shell).toMatch(
      /\.ds-card-grid time,\s*\n\.ds-card-idx,\s*\n\.cb-card-idx\s*\{[^}]*margin-bottom:\s*var\(--space-4\)/
    )
    expect(shell).toMatch(
      /\.ds-card-grid h3\s*\{[^}]*margin:\s*0 0 var\(--space-3\)[^}]*line-height:\s*var\(--lh-snug\)/
    )
    expect(shell).toMatch(/\.ds-card-grid p\s*\{[^}]*text-wrap:\s*pretty/)
  })
})

describe('ds landing primitives — vole pipeline', () => {
  it('does not draw arrows between howto cards', () => {
    expect(vole).not.toMatch(/\.vl-pipeline li:not\(:last-child\)::after/)
  })
})
