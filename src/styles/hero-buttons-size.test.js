import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const componentsCss = readFileSync(resolve(root, 'styles/_components.css'), 'utf8')
const sectionsCss = readFileSync(resolve(root, 'styles/_sections.css'), 'utf8')
const html = readFileSync(resolve(root, 'index.html'), 'utf8')

describe('hero buttons equal size', () => {
  it('gives primary the same border width as outline so heights match', () => {
    const primaryBlock = componentsCss.match(/\.btn-primary\s*\{[^}]+\}/)?.[0] ?? ''
    expect(primaryBlock).toMatch(/border:\s*1\.5px\s+solid\s+transparent/)
  })

  it('stretches hero buttons equally without asymmetric Bootstrap margin', () => {
    expect(sectionsCss).toMatch(/\.hero-buttons\s+\.btn\s*\{[^}]*width:\s*100%/s)
    expect(html).not.toMatch(/class="btn btn-primary[^"]*\bme-3\b/)
  })
})
