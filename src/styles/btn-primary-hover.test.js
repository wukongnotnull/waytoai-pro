import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const componentsCss = readFileSync(resolve(here, '_components.css'), 'utf8')
const variablesCss = readFileSync(resolve(here, '_variables.css'), 'utf8')

describe('btn hover text visibility', () => {
  it('has no overlay pseudo-element that could cover button text', () => {
    // 旧实现用 ::before 渐变遮罩做 hover，需要 z-index: -1 才不盖住文字。
    // 新实现直接换 background-color，遮罩层不应再存在。
    expect(componentsCss).not.toMatch(/\.btn[\w-]*::(before|after)\s*\{/)
  })

  it('drives hover purely through the --btn-* contract', () => {
    const hoverBlock = componentsCss.match(/\.btn:hover[^{]*\{[^}]+\}/)?.[0] ?? ''
    expect(hoverBlock).toMatch(/background:\s*var\(--btn-bg-hover\)/)
    expect(hoverBlock).toMatch(/border-color:\s*var\(--btn-border-hover\)/)
    expect(hoverBlock).toMatch(/color:\s*var\(--btn-text-hover\)/)
  })
})

describe('zero-shadow, zero-gradient invariants', () => {
  it('uses no box-shadow or gradient anywhere in the component layer', () => {
    expect(componentsCss).not.toMatch(/box-shadow/)
    expect(componentsCss).not.toMatch(/(linear|radial)-gradient/)
  })

  it('exposes no shadow or glow tokens', () => {
    expect(variablesCss).not.toMatch(/--shadow-/)
    expect(variablesCss).not.toMatch(/--glow-/)
  })
})
