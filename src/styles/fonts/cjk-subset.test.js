import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { openSync } from 'fontkit'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const srcRoot = resolve(here, '../..')
const repoRoot = resolve(srcRoot, '..')
const cjkDir = join(here, 'cjk')

const TEXT_SUFFIXES = new Set(['.js', '.mjs', '.astro', '.css', '.html', '.svg'])

/**
 * Same walk as scripts/subset-cjk-fonts.py: src/ text, skip tests and the
 * generated faces themselves.
 */
function collectCjkChars() {
  const chars = new Set()
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name)
      if (path === cjkDir) continue
      const stat = statSync(path)
      if (stat.isDirectory()) {
        walk(path)
        continue
      }
      const dot = name.lastIndexOf('.')
      const suffix = dot === -1 ? '' : name.slice(dot)
      if (!TEXT_SUFFIXES.has(suffix) || name.endsWith('.test.js')) continue
      const text = readFileSync(path, 'utf8')
      for (const ch of text) {
        const cp = ch.codePointAt(0)
        if (cp >= 0x2e80) chars.add(cp)
      }
    }
  }
  walk(srcRoot)
  return [...chars]
}

const FACES = [
  ['noto-sans-sc-400.woff2', '@fontsource/noto-sans-sc/files/noto-sans-sc-chinese-simplified-400-normal.woff2'],
  ['noto-sans-sc-500.woff2', '@fontsource/noto-sans-sc/files/noto-sans-sc-chinese-simplified-500-normal.woff2'],
  ['noto-sans-sc-700.woff2', '@fontsource/noto-sans-sc/files/noto-sans-sc-chinese-simplified-700-normal.woff2'],
  ['noto-serif-sc-400.woff2', '@fontsource/noto-serif-sc/files/noto-serif-sc-chinese-simplified-400-normal.woff2'],
  ['noto-serif-sc-600.woff2', '@fontsource/noto-serif-sc/files/noto-serif-sc-chinese-simplified-600-normal.woff2'],
  ['noto-sans-tc-400.woff2', '@fontsource/noto-sans-tc/files/noto-sans-tc-chinese-traditional-400-normal.woff2'],
  ['noto-sans-tc-500.woff2', '@fontsource/noto-sans-tc/files/noto-sans-tc-chinese-traditional-500-normal.woff2'],
  ['noto-sans-tc-700.woff2', '@fontsource/noto-sans-tc/files/noto-sans-tc-chinese-traditional-700-normal.woff2'],
  ['noto-serif-tc-400.woff2', '@fontsource/noto-serif-tc/files/noto-serif-tc-chinese-traditional-400-normal.woff2'],
  ['noto-serif-tc-600.woff2', '@fontsource/noto-serif-tc/files/noto-serif-tc-chinese-traditional-600-normal.woff2'],
]

const MAX_FACE_BYTES = 400_000

describe('CJK 子集覆盖页面用字，并且比整包小一个数量级', () => {
  const codePoints = collectCjkChars()

  it('收集到站内汉字，且每份子集都装得下', () => {
    expect(codePoints.length).toBeGreaterThan(800)
    for (const [file] of FACES) {
      const bytes = statSync(join(cjkDir, file)).size
      expect(bytes, file).toBeGreaterThan(20_000)
      expect(bytes, file).toBeLessThan(MAX_FACE_BYTES)
    }
  })

  it('原字库有的码位，子集也有', () => {
    const missing = []
    for (const [file, source] of FACES) {
      const subset = openSync(join(cjkDir, file))
      const full = openSync(resolve(repoRoot, 'node_modules', source))
      for (const cp of codePoints) {
        if (!full.hasGlyphForCodePoint(cp)) continue
        if (!subset.hasGlyphForCodePoint(cp)) {
          missing.push(`${file} U+${cp.toString(16)}`)
          if (missing.length > 12) break
        }
      }
      if (missing.length > 12) break
    }
    expect(missing, 'run npm run fonts:subset').toEqual([])
  })
})
