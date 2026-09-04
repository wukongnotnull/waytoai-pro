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
