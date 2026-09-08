import { readFileSync, readdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const site = resolve(dirname(fileURLToPath(import.meta.url)), '../site')

describe('product builders use ds buttons', () => {
  it('emits no product-btn classes', () => {
    const files = []
    for (const dir of ['chronobee', 'qnoto', 'vole', 'wukong-code', 'image-inspirer', 'niukx', 'pangu-distill']) {
      for (const f of readdirSync(resolve(site, dir))) {
        if (f.endsWith('.js') && !f.endsWith('.test.js')) files.push(resolve(site, dir, f))
      }
    }
    for (const file of files) {
      const src = readFileSync(file, 'utf8')
      expect(src, file).not.toMatch(/product-btn/)
      expect(src, file).not.toMatch(/btn-secondary/)
    }
  })

  it('maps secondary product CTAs to btn-outline-light', () => {
    for (const rel of [
      'chronobee/build-landing.js',
      'qnoto/build-landing.js',
      'vole/build-landing.js',
      'wukong-code/build-landing.js',
      'image-inspirer/build-landing.js',
      'niukx/build-landing.js',
      'pangu-distill/build-landing.js',
    ]) {
      const src = readFileSync(resolve(site, rel), 'utf8')
      expect(src, rel).toMatch(/btn-outline-light/)
    }
  })
})
