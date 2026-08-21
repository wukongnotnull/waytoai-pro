import { describe, expect, it } from 'vitest'
import { readdirSync } from 'fs'
import { resolve } from 'path'
import { DEFAULT_LOCALE, LOCALES } from './locales.js'

// Eager glob so every catalog is bundled by Vite; dynamic import() of a computed
// path would not be statically analyzable here.
const CATALOG_MODULES = import.meta.glob(['./zh-CN/*.js', './zh-TW/*.js', './en/*.js'], {
  eager: true,
})

const OTHER_LOCALES = LOCALES.filter((locale) => locale !== DEFAULT_LOCALE)

function catalogFilesFor(locale) {
  return readdirSync(resolve(__dirname, locale))
    .filter((name) => name.endsWith('.js'))
    .sort()
}

const CATALOG_FILES = catalogFilesFor(DEFAULT_LOCALE)

function loadCatalog(locale, file) {
  const key = `./${locale}/${file}`
  const module = CATALOG_MODULES[key]
  if (!module) throw new Error(`Catalog module not found for ${key}`)
  const names = Object.keys(module).filter((name) => name !== 'default')
  if (names.length !== 1) {
    throw new Error(`Expected exactly one named export in ${key}, got: ${names.join(', ') || '(none)'}`)
  }
  return { exportName: names[0], value: module[names[0]] }
}

function describeShape(value) {
  if (Array.isArray(value)) return `array(${value.length})`
  if (value === null) return 'null'
  return typeof value
}

function flatten(value, path, out) {
  out.set(path, describeShape(value))
  if (Array.isArray(value)) {
    value.forEach((item, index) => flatten(item, `${path}[${index}]`, out))
    return
  }
  if (value !== null && typeof value === 'object') {
    for (const key of Object.keys(value)) flatten(value[key], `${path}.${key}`, out)
  }
}

function flattenCatalog(value, rootPath) {
  const out = new Map()
  flatten(value, rootPath, out)
  return out
}

function parentPath(path) {
  const cut = Math.max(path.lastIndexOf('.'), path.lastIndexOf('['))
  return cut === -1 ? null : path.slice(0, cut)
}

// A missing subtree would otherwise report every descendant; only the topmost
// path is actionable.
function topmost(paths) {
  const set = new Set(paths)
  return paths.filter((path) => {
    let parent = parentPath(path)
    while (parent) {
      if (set.has(parent)) return false
      parent = parentPath(parent)
    }
    return true
  })
}

function diffShapes(source, target) {
  const missing = topmost([...source.keys()].filter((path) => !target.has(path)))
  const extra = topmost([...target.keys()].filter((path) => !source.has(path)))
  const mismatched = [...source.keys()]
    .filter((path) => target.has(path) && target.get(path) !== source.get(path))
    .map((path) => ({ path, source: source.get(path), target: target.get(path) }))
  return { missing, extra, mismatched }
}

function formatReport(locale, file, { missing, extra, mismatched }) {
  const lines = []
  if (missing.length) {
    lines.push(
      `Missing in ${locale}/${file} (present in ${DEFAULT_LOCALE}/${file}):`,
      ...missing.map((path) => `  - ${path}`)
    )
  }
  if (extra.length) {
    lines.push(
      `Extra in ${locale}/${file} (absent from ${DEFAULT_LOCALE}/${file}):`,
      ...extra.map((path) => `  + ${path}`)
    )
  }
  if (mismatched.length) {
    lines.push(
      `Shape/length mismatch between ${DEFAULT_LOCALE}/${file} and ${locale}/${file}:`,
      ...mismatched.map((m) => `  ~ ${m.path}: ${DEFAULT_LOCALE}=${m.source}, ${locale}=${m.target}`)
    )
  }
  return lines.join('\n')
}

describe('locale catalogs expose the same files', () => {
  for (const locale of OTHER_LOCALES) {
    it(`${locale} has the same catalog files as ${DEFAULT_LOCALE}`, () => {
      const files = catalogFilesFor(locale)
      const missing = CATALOG_FILES.filter((file) => !files.includes(file))
      const extra = files.filter((file) => !CATALOG_FILES.includes(file))
      expect(
        { missing, extra },
        `Catalog file set differs for ${locale}. Missing: ${missing.join(', ') || 'none'}. Extra: ${extra.join(', ') || 'none'}`
      ).toEqual({ missing: [], extra: [] })
    })
  }
})

describe('locale catalogs are structurally identical', () => {
  it('discovers catalog files from the filesystem', () => {
    expect(CATALOG_FILES.length).toBeGreaterThan(0)
  })

  for (const file of CATALOG_FILES) {
    for (const locale of OTHER_LOCALES) {
      it(`${locale}/${file} matches ${DEFAULT_LOCALE}/${file}`, () => {
        const source = loadCatalog(DEFAULT_LOCALE, file)
        const target = loadCatalog(locale, file)

        expect(
          target.exportName,
          `Export name differs: ${DEFAULT_LOCALE}/${file} exports "${source.exportName}" but ${locale}/${file} exports "${target.exportName}"`
        ).toBe(source.exportName)

        const diff = diffShapes(
          flattenCatalog(source.value, source.exportName),
          flattenCatalog(target.value, target.exportName)
        )

        expect(diff, `\n${formatReport(locale, file, diff)}\n`).toEqual({
          missing: [],
          extra: [],
          mismatched: [],
        })
      })
    }
  }
})
