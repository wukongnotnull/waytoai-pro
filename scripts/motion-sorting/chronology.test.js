import { afterEach, expect, test } from 'vitest'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import vm from 'node:vm'
import { createChronology, readCatalog, renderChronology } from './build-chronology.mjs'

const root = resolve(import.meta.dirname, '../..')
const temporary = []
const history = JSON.parse(readFileSync(join(root, 'scripts/motion-sorting/history.json'), 'utf8'))
const entries = readCatalog(root)
const fixtureEntry = { pack: 'demo', slug: 'one' }
const fixtureRef = 'demo--one'
function event(at, refs = [fixtureRef]) {
  return { commit: 'a'.repeat(40), at, summary: 'Changed effect and matching reference code.', files: ['demo.js'], refs }
}
function fixtureHistory() {
  return { version: 1, additions: [event('2026-11-01T13:08:29.000Z')], updates: [] }
}
afterEach(() => temporary.splice(0).forEach(path => rmSync(path, { recursive: true, force: true })))

test('generates chronology for every catalog ref from checked-in records', () => {
  const result = spawnSync(process.execPath, ['scripts/motion-sorting/build-chronology.mjs', '--check'], { cwd: root, encoding: 'utf8' })
  expect(result.status, result.stderr).toBe(0)
  const context = { window: {} }
  vm.createContext(context)
  for (const name of ['catalog', 'lucian-catalog', 'components-catalog', 'chronology']) {
    vm.runInContext(readFileSync(join(root, `public/motion-prompt/assets/${name}.js`), 'utf8'), context)
  }
  const refs = context.window.MP_CATALOG.elements.map(entry => `${entry.pack}--${entry.slug}`).sort()
  expect(Object.keys(context.window.MP_CHRONOLOGY).sort()).toEqual(refs)
})

test('keeps the three historical inclusion batches and their real timestamps immutable', () => {
  expect(history.additions.slice(0, 3).map(({ commit, at, refs }) => [commit, at, refs.length])).toEqual([
    ['a325110222c6da38e870c3316011c8651756b79d', '2026-11-01T13:08:29.000Z', 392],
    ['702ed5a50879d47471b33b3d588db657000a0f29', '2026-11-02T08:23:35.000Z', 9],
    ['09ab640585b17451a75f42245d4da5fccba8c5a9', '2026-11-02T09:27:18.000Z', 5],
  ])
  // Locked identity of the original 392 collection; future additions append new records.
  expect(createHash('sha256').update(JSON.stringify(history.additions[0].refs)).digest('hex')).toBe('07a49bec05168332a600780f5169d5af0a06b7cd8ea22756707195c259c109dc')
  expect(history.additions[1].refs).toEqual([
    'fluid--dropdown', 'fluid--slider', 'fluid--tabs', 'libraries--border-beam', 'libraries--liquid-gooey', 'libraries--metal-fx',
    'velora--aurora-background', 'velora--magnetic-button', 'velora--text-reveal',
  ])
  expect(history.additions[2].refs).toEqual([
    'fluid--carousel-dots', 'fluid--thinking-indicator', 'libraries--thinking-orbs', 'libraries--voice-glow', 'velora--animated-beam',
  ])
  const result = createChronology(entries, history)
  for (const addition of history.additions) {
    for (const ref of addition.refs) expect(result[ref].addedAt).toBe(addition.at)
  }
})

test('uses reviewed substantive updates for only affected items', () => {
  const result = createChronology(entries, history)
  expect(result['motion--pop-in'].updatedAt).toBe('2026-11-02T03:52:56.000Z')
  expect(result['web-motion--underline-styles'].updatedAt).toBe('2026-11-02T03:52:56.000Z')
  for (const entry of entries.filter(entry => entry.pack === 'photo')) {
    expect(result[`photo--${entry.slug}`].updatedAt).toBe('2026-11-02T05:05:35.000Z')
  }
  expect(result['camera2--extreme-close-up'].updatedAt).toBe('2026-11-02T05:22:14.000Z')
  expect(result['camera2--deep-focus'].updatedAt).toBe('2026-11-02T03:52:56.000Z')
  for (const entry of entries.filter(entry => entry.source)) {
    expect(result[`${entry.pack}--${entry.slug}`].updatedAt).toBe('2026-11-02T09:27:18.000Z')
  }
})

test('requires a real inclusion record for a new catalog item', () => {
  expect(() => createChronology([fixtureEntry, { pack: 'demo', slug: 'new' }], fixtureHistory())).toThrow(/Missing chronology addition record for demo--new/)
})

test('rejects unknown and duplicate refs instead of silently drifting from the catalog', () => {
  expect(() => createChronology([fixtureEntry, fixtureEntry], fixtureHistory())).toThrow(/Duplicate catalog ref/)
  const record = fixtureHistory()
  record.additions[0].refs.push('demo--unknown')
  expect(() => createChronology([fixtureEntry], record)).toThrow(/unknown catalog ref: demo--unknown/)
  record.additions[0].refs = [fixtureRef, fixtureRef]
  expect(() => createChronology([fixtureEntry], record)).toThrow(/refs must be nonempty and unique/)
})

test('preserves addedAt when later update records arrive in any order', () => {
  const record = fixtureHistory()
  record.updates = [event('2026-11-03T02:00:00.000Z'), event('2026-11-02T01:00:00.000Z')]
  expect(createChronology([fixtureEntry], record)[fixtureRef]).toEqual({ addedAt: '2026-11-01T13:08:29.000Z', updatedAt: '2026-11-03T02:00:00.000Z' })
  record.additions.push(event('2026-11-03T02:00:00.000Z'))
  expect(() => createChronology([fixtureEntry], record)).toThrow(/Immutable addedAt/)
})

test('rejects updates earlier than inclusion or for unknown items', () => {
  const record = fixtureHistory()
  record.updates = [event('2026-10-01T00:00:00.000Z')]
  expect(() => createChronology([fixtureEntry], record)).toThrow(/update precedes addedAt/)
  record.updates = [event('2026-11-03T00:00:00.000Z', ['demo--unknown'])]
  expect(() => createChronology([fixtureEntry], record)).toThrow(/update contains unknown catalog ref/)
})

test('requires meaningful provenance and valid canonical UTC dates', () => {
  for (const field of ['commit', 'summary', 'files']) {
    const record = fixtureHistory()
    delete record.additions[0][field]
    expect(() => createChronology([fixtureEntry], record)).toThrow(/needs (a full Git commit|a summary)/)
  }
  for (const at of ['2026-11-01', '2026-11-01T21:08:29+08:00', '2026-02-31T00:00:00.000Z', '2026-14-01T00:00:00.000Z']) {
    const record = fixtureHistory()
    record.additions[0].at = at
    expect(() => createChronology([fixtureEntry], record)).toThrow(/invalid UTC ISO timestamp/)
  }
})

test('renders byte-identical output regardless of catalog input order', () => {
  expect(renderChronology(createChronology(entries, history))).toBe(renderChronology(createChronology([...entries].reverse(), history)))
})

test('records a new local inclusion with a dated spec before its first Git commit', () => {
  const directory = mkdtempSync(join(tmpdir(), 'motion-reviewed-inclusion-'))
  temporary.push(directory)
  const record = 'docs/wukong-code-project/specs/2026-11-03-motion-new-effect-design.md'
  mkdirSync(resolve(directory, record, '..'), { recursive: true })
  writeFileSync(join(directory, record), '# New effect\n\nStatus: Confirmed\nReviewed local inclusion: 2026-11-03T01:00:00.000Z\n')
  const source = fixtureHistory()
  source.additions.push({ ...event('2026-11-03T01:00:00.000Z', ['demo--new']), commit: null, basis: 'reviewed-local-record', record })
  const result = createChronology([fixtureEntry, { pack: 'demo', slug: 'new' }], source, { root: directory })
  expect(result['demo--new']).toEqual({ addedAt: '2026-11-03T01:00:00.000Z', updatedAt: '2026-11-03T01:00:00.000Z' })
  expect(result[fixtureRef].addedAt).toBe('2026-11-01T13:08:29.000Z')
})

test('rejects missing, bogus or empty reviewed local spec records', () => {
  const directory = mkdtempSync(join(tmpdir(), 'motion-reviewed-invalid-'))
  temporary.push(directory)
  const record = 'docs/wukong-code-project/specs/2026-11-03-motion-empty-design.md'
  mkdirSync(resolve(directory, record, '..'), { recursive: true })
  writeFileSync(join(directory, record), '  \n')
  for (const path of [undefined, 'docs/wukong-code-project/specs/2026-11-03-missing.md', '../outside.md', record]) {
    const source = fixtureHistory()
    source.additions[0] = { ...source.additions[0], commit: null, basis: 'reviewed-local-record', record: path }
    expect(() => createChronology([fixtureEntry], source, { root: directory })).toThrow(/existing nonempty dated repo spec record/)
  }
})

test('rebuilds from checked-in records without a Git repository or executable', () => {
  const directory = mkdtempSync(join(tmpdir(), 'motion-chronology-'))
  temporary.push(directory)
  for (const file of ['scripts/motion-sorting/history.json', ...['catalog', 'lucian-catalog', 'components-catalog'].map(name => `public/motion-prompt/assets/${name}.js`)]) {
    mkdirSync(resolve(directory, file, '..'), { recursive: true })
    cpSync(join(root, file), join(directory, file))
  }
  const run = args => spawnSync(process.execPath, [join(root, 'scripts/motion-sorting/build-chronology.mjs'), ...args], { cwd: directory, env: { ...process.env, PATH: directory }, encoding: 'utf8' })
  const generated = run([])
  expect(generated.status, generated.stderr).toBe(0)
  const output = join(directory, 'public/motion-prompt/assets/chronology.js')
  expect(readFileSync(output, 'utf8')).toBe(readFileSync(join(root, 'public/motion-prompt/assets/chronology.js'), 'utf8'))
  expect(run(['--check']).status).toBe(0)
  writeFileSync(output, 'stale')
  const stale = run(['--check'])
  expect(stale.status).toBe(1)
  expect(stale.stderr).toContain('is stale')
})
