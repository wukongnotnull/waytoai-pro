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
  for (const name of ['catalog', 'lucian-catalog', 'components-catalog', 'shotcraft-catalog', 'chronology']) {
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
  for (const addition of history.additions.slice(1, 3)) {
    for (const ref of addition.refs) expect(result[ref].updatedAt).toBe('2026-11-02T15:25:40.000Z')
  }
})

test('appends the three merged inclusion batches without changing prior inclusion times', () => {
  expect(history.reviewedThrough).toBe('e19ad5a5a32cf6108d672df3c1b6b3b2c0ea5ccb')
  expect(history.additions.slice(3, 6).map(({ commit, at, refs }) => [commit, at, refs.length])).toEqual([
    ['cd48014928c3f98e27b6ae51cd191082a5b4d93a', '2026-11-02T13:57:40.000Z', 1],
    ['7b6147584997b557b1e49ca93a146cee5e48c0c8', '2026-11-02T15:25:40.000Z', 20],
    ['a5614b47d7456f825c229fa1b709b5f2ea3fdd6f', '2026-11-02T23:27:14.000Z', 20],
  ])
  expect(history.additions[3].refs).toEqual(['velora--file-drop'])
  expect(new Set(history.additions[4].refs.map(ref => ref.split('--')[0]))).toEqual(new Set(['magicui', 'primitives']))
  expect(new Set(history.additions[5].refs.map(ref => ref.split('--')[0]))).toEqual(new Set(['fancy', 'movin']))
  const result = createChronology(entries, history)
  for (const addition of history.additions) {
    for (const ref of addition.refs) expect(result[ref].addedAt).toBe(addition.at)
  }
})

test('limits merged substantive updates to affected complete projects and domain repair', () => {
  const result = createChronology(entries, history)
  expect(result['velora--file-drop']).toEqual({ addedAt: '2026-11-02T13:57:40.000Z', updatedAt: '2026-11-02T15:25:40.000Z' })
  for (const entry of entries.filter(entry => entry.pack === 'primitives')) {
    expect(result[`primitives--${entry.slug}`].updatedAt).toBe('2026-11-02T16:34:37.000Z')
  }
  for (const entry of entries.filter(entry => entry.pack === 'magicui')) {
    expect(result[`magicui--${entry.slug}`].updatedAt).toBe('2026-11-02T15:25:40.000Z')
  }
  for (const entry of entries.filter(entry => ['movin', 'fancy'].includes(entry.pack))) {
    const ref = `${entry.pack}--${entry.slug}`
    expect(result[ref].updatedAt).toBe(ref === 'movin--domain' ? '2026-11-03T00:43:57.000Z' : '2026-11-02T23:27:14.000Z')
  }
  const repair = history.updates.find(event => event.commit === 'e21d2fd2ae074144ffce4f949c58f8c387cce530')
  expect(repair.refs).toEqual(['movin--domain'])
})

test('preserves the original integration CI repair snapshot without refreshing its other new items', () => {
  // Later, separately reviewed repairs must not rewrite this historical batch.
  const snapshot = { ...history, updates: history.updates.filter(event => event.at <= '2026-11-03T06:32:13.000Z') }
  const result = createChronology(entries, snapshot)
  const repaired = new Map([['kokonut--ai-branches', '2026-11-03T05:53:22.000Z'], ['kokonut--location-picker', '2026-11-03T05:53:22.000Z'], ['affectui--email-draft', '2026-11-03T06:32:13.000Z']])
  for (const ref of history.additions.find(event => event.refs.includes('kokonut--ai-branches')).refs) {
    expect(result[ref].addedAt).toBe('2026-11-03T03:18:13.000Z')
    expect(result[ref].updatedAt).toBe(repaired.get(ref) || result[ref].addedAt)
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

test.each([false, true])('rebuilds without Git, including reviewed local records: %s', reviewedLocalRecord => {
  const directory = mkdtempSync(join(tmpdir(), 'motion-chronology-'))
  temporary.push(directory)
  const source = structuredClone(history)
  const catalog = [...entries]
  for (const file of [...['catalog', 'lucian-catalog', 'components-catalog', 'shotcraft-catalog'].map(name => `public/motion-prompt/assets/${name}.js`), ...new Set([...source.additions, ...source.updates].filter(event => event.basis === 'reviewed-local-record').map(event => event.record))]) {
    mkdirSync(resolve(directory, file, '..'), { recursive: true })
    cpSync(join(root, file), join(directory, file))
  }
  if (reviewedLocalRecord) {
    const record = 'docs/wukong-code-project/specs/2026-11-03-motion-gitless-inclusion-design.md'
    mkdirSync(resolve(directory, record, '..'), { recursive: true })
    writeFileSync(join(directory, record), '# Confirmed local inclusion\n\nReviewed before its first commit.\n')
    source.additions.push({ ...event('2026-11-03T01:00:00.000Z', ['demo--new']), commit: null, basis: 'reviewed-local-record', record })
    catalog.push({ pack: 'demo', slug: 'new' })
    const file = join(directory, 'public/motion-prompt/assets/components-catalog.js')
    writeFileSync(file, readFileSync(file, 'utf8') + '\nwindow.MP_CATALOG.elements.push({pack:"demo",slug:"new"});\n')
  }
  mkdirSync(join(directory, 'scripts/motion-sorting'), { recursive: true })
  writeFileSync(join(directory, 'scripts/motion-sorting/history.json'), JSON.stringify(source))
  const run = args => spawnSync(process.execPath, [join(root, 'scripts/motion-sorting/build-chronology.mjs'), ...args], { cwd: directory, env: { ...process.env, PATH: directory }, encoding: 'utf8' })
  const generated = run([])
  expect(generated.status, generated.stderr).toBe(0)
  const output = join(directory, 'public/motion-prompt/assets/chronology.js')
  expect(readFileSync(output, 'utf8')).toBe(renderChronology(createChronology(catalog, source, { root: directory })))
  if (!reviewedLocalRecord) expect(readFileSync(output, 'utf8')).toBe(readFileSync(join(root, 'public/motion-prompt/assets/chronology.js'), 'utf8'))
  expect(run(['--check']).status).toBe(0)
  writeFileSync(output, 'stale')
  const stale = run(['--check'])
  expect(stale.status).toBe(1)
  expect(stale.stderr).toContain('is stale')
})
