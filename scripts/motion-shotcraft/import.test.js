import { it, expect } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
const path = 'scripts/motion-shotcraft/manifest.json'
const read = p => JSON.parse(readFileSync(p, 'utf8'))
const manifest = () => existsSync(path) ? read(path) : { entries: [] }

it('covers each of the 150 published motion styles once with a real source component', () => {
  const m = manifest()
  expect(m.entries).toHaveLength(150)
  expect(new Set(m.entries.map(e => e.slug)).size).toBe(150)
  expect(new Set(m.entries.map(e => e.card)).size).toBe(124)
  for (const e of m.entries) {
    expect(e.ref).toBe('shotcraft--' + e.slug)
    expect(e.id).toMatch(/^SC\d{3}$/)
    expect(e.durationInFrames).toBeGreaterThan(10)
    expect(readFileSync('scripts/vendor/motion-shotcraft/' + e.path, 'utf8')).toContain('export const ' + e.component)
  }
})

it('binds imported files to the immutable source and preserves the actual license', () => {
  expect(existsSync('scripts/vendor/motion-shotcraft/imported-files.json')).toBe(true)
  if (!existsSync('scripts/vendor/motion-shotcraft/imported-files.json')) return
  const lock = read('scripts/vendor/motion-shotcraft/imported-files.json')
  expect(lock.commit).toBe('59f3e9b9e936ff2bce0e18446226d770a3f2f61f')
  for (const f of lock.files) {
    expect(f.originalSha256).toMatch(/^[a-f0-9]{64}$/)
    expect(createHash('sha256').update(readFileSync('scripts/vendor/motion-shotcraft/' + f.path)).digest('hex')).toBe(f.adaptedSha256)
  }
  expect(readFileSync('scripts/vendor/motion-shotcraft/LICENSE', 'utf8')).toContain('Copyright 2026 Wei Yihao')
})

it('keeps brand-free preview content separate from accurate source attribution', () => {
  const file = 'scripts/vendor/motion-shotcraft/demos/_fixtures/Brand.tsx'
  expect(existsSync(file)).toBe(true)
  if (!existsSync(file)) return
  const text = readFileSync(file, 'utf8')
  expect(text).toContain("name: 'motion-prompt'")
  expect(text).not.toContain('M16 16h96v26H42v44h70v26H16V16Z')
  expect(text).not.toContain('Frame motion. Craft the shot.')
  const m = manifest()
  expect(m.entries.every(e => e.sourceUrl.includes('/59f3e9b9e936ff2bce0e18446226d770a3f2f61f/'))).toBe(true)
  const morph=readFileSync('scripts/vendor/motion-shotcraft/demos/outro/ui-to-brand-morph/InputMorphsIntoLogo.tsx','utf8')
  expect(morph).not.toContain('M92 48h28L84 84H56l36-36Z')
  expect(morph).toContain('M20 16h18v96H20Z')
  const glyphs=readFileSync('scripts/vendor/motion-shotcraft/demos/opening/letterspace-materialize/LetterspaceMaterialize.tsx','utf8')
  for(const letter of new Set('motion-prompt'.replace('-','')))expect(glyphs).toMatch(new RegExp('\\b'+letter+': \\{ w:'))
})
