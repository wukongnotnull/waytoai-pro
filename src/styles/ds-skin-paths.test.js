import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

describe('design-system skin paths', () => {
  it('asset-urls imports skins from ds/skins', () => {
    const src = readFileSync(resolve(root, 'site/asset-urls.js'), 'utf8')
    expect(src).toMatch(/ds\/skins\/vole-landing\.css/)
    expect(src).not.toMatch(/styles\/product\/vole-landing/)
  })
})
