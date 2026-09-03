import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { isExistingFile, requireHomeIslandFilename } from './dist-assert.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const assertSrc = readFileSync(resolve(root, 'scripts/assert-i18n-dist.mjs'), 'utf8')

describe('requireHomeIslandFilename', () => {
  it('throws when no home island JS is in the asset list', () => {
    expect(() => requireHomeIslandFilename(['vendor-abc.js', 'styles-def.css'])).toThrow(
      /home island/,
    )
  })

  it('accepts HomeLayout and home-client hashed names', () => {
    expect(
      requireHomeIslandFilename(['HomeLayout.astro_astro_type_script_index_0_lang.abc.js']),
    ).toBe('HomeLayout.astro_astro_type_script_index_0_lang.abc.js')
    expect(requireHomeIslandFilename(['home-client-xyz.js'])).toBe('home-client-xyz.js')
  })
})

describe('isExistingFile', () => {
  it('rejects a directory that exists at the artifact path', () => {
    const dir = mkdtempSync(join(tmpdir(), 'dist-assert-'))
    const artifact = join(dir, 'design-system.html')
    mkdirSync(artifact)
    try {
      expect(isExistingFile(artifact)).toBe(false)
    } finally {
      rmSync(dir, { recursive: true })
    }
  })

  it('accepts a regular file and rejects a missing path', () => {
    const dir = mkdtempSync(join(tmpdir(), 'dist-assert-'))
    const artifact = join(dir, 'design-system.html')
    writeFileSync(artifact, '<html></html>')
    try {
      expect(isExistingFile(artifact)).toBe(true)
      expect(isExistingFile(join(dir, 'missing.html'))).toBe(false)
    } finally {
      rmSync(dir, { recursive: true })
    }
  })
})

describe('scripts/assert-i18n-dist.mjs', () => {
  it('fails closed through dist-assert helpers', () => {
    expect(assertSrc).toContain("from '../src/site/dist-assert.js'")
    expect(assertSrc).toContain('requireHomeIslandFilename')
    expect(assertSrc).toContain('isExistingFile')
  })
})
