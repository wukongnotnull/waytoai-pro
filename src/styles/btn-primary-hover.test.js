import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const cssPath = resolve(dirname(fileURLToPath(import.meta.url)), '_components.css')
const css = readFileSync(cssPath, 'utf8')

describe('btn-primary hover text visibility', () => {
  it('keeps the ::before hover overlay behind button text', () => {
    const beforeBlock = css.match(/\.btn-primary::before\s*\{[^}]+\}/)?.[0] ?? ''
    expect(beforeBlock).toMatch(/z-index:\s*-1/)
  })
})
