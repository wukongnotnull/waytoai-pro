import { expect, it } from 'vitest'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, existsSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'

const script = resolve('scripts/motion-automation/daily-lifecycle.mjs')
const entries = [
  ...Array.from({ length: 35 }, (_, i) => ({ pack: 'velora', slug: 'old-velora-' + i })),
  ...Array.from({ length: 18 }, (_, i) => ({ pack: 'movin', slug: 'old-movin-' + i })),
  ...Array.from({ length: 2 }, (_, i) => ({ pack: 'fancy', slug: 'old-fancy-' + i })),
  ...['kokonut', 'affectui'].flatMap(pack => Array.from({ length: 10 }, (_, i) => ({ pack, slug: 'new-' + pack + '-' + i }))),
].map(e => ({ ...e, ref: e.pack + '--' + e.slug }))

function fixture(run) {
  const cwd = mkdtempSync(join(tmpdir(), 'motion-lifecycle-scope-')), output = join(cwd, 'out')
  mkdirSync(join(cwd, 'public/motion-prompt/components'), { recursive: true })
  writeFileSync(join(cwd, 'public/motion-prompt/components/catalog.json'), JSON.stringify(entries))
  const execute = refs => spawnSync(process.execPath, [script], {
    cwd, encoding: 'utf8',
    env: { ...process.env, MOTION_LIVE_BASE: 'http://127.0.0.1:1', MOTION_LIFECYCLE_OUTPUT: output, PLAYWRIGHT_BROWSERS_PATH: join(cwd, 'absent-browsers'), ...(refs === undefined ? {} : { MOTION_DAILY_REFS: refs }) },
  })
  try { return run({ cwd, output, execute, report: () => JSON.parse(readFileSync(join(output, 'results.json'), 'utf8')) }) }
  finally { rmSync(cwd, { recursive: true, force: true }) }
}

it('records all 40 lifecycle entries and a real failure when a browser cannot start', () => fixture(({ output, execute, report }) => {
  const r = execute()
  expect(r.status).not.toBe(0)
  expect(existsSync(join(output, 'results.json'))).toBe(true)
  const result = report()
  expect(result.status).toBe('failed')
  expect(result.expectedCount).toBe(40)
  expect(result.selectedRefs).toEqual(entries.filter(e => e.pack !== 'velora').map(e => e.ref))
  expect(result.actualCount).toBe(0)
  expect(result.expectedCapabilityCount).toBe(1)
  expect(result.actualCapabilityCount).toBe(0)
  expect(result.failures).toHaveLength(1)
  expect(result.failures[0].error).toMatch(/launch|executable/i)
  expect(result.durationMs).toBeGreaterThanOrEqual(0)
}))

it('supports an exact mix of new-pack refs and unique slugs without silently selecting zero entries', () => fixture(({ execute, report }) => {
  const r = execute('kokonut--new-kokonut-0,new-affectui-1')
  expect(r.status).not.toBe(0)
  expect(report().expectedCount).toBe(2)
  expect(report().selectedRefs).toEqual(['kokonut--new-kokonut-0', 'affectui--new-affectui-1'])
}))

it.each(['unknown--effect', 'new-kokonut-0,new-kokonut-0', ''])('rejects invalid lifecycle selection %j before browser launch', refs => fixture(({ execute, report }) => {
  const r = execute(refs)
  expect(r.status).not.toBe(0)
  expect(r.stderr).toMatch(/unknown|duplicate|empty/i)
  expect(r.stderr).not.toMatch(/browserType.launch/)
  expect(report().status).toBe('failed')
  expect(report().actualCount).toBe(0)
}))

it('preserves an earlier passed report and screenshots while writing this failed run to the requested output', () => fixture(({ cwd, output, execute, report }) => {
  mkdirSync(output, { recursive: true })
  writeFileSync(join(output, 'results.json'), JSON.stringify({ status: 'passed', marker: 'previous-real-run' }))
  writeFileSync(join(output, 'previous.png'), 'previous-screenshot-bytes')
  const r = execute('new-kokonut-0')
  expect(r.status).not.toBe(0)
  expect(report().status).toBe('failed')
  const previous = readdirSync(cwd).filter(name => name.startsWith('out-previous-'))
  expect(previous).toHaveLength(1)
  expect(JSON.parse(readFileSync(join(cwd, previous[0], 'results.json'), 'utf8'))).toEqual({ status: 'passed', marker: 'previous-real-run' })
  expect(readFileSync(join(cwd, previous[0], 'previous.png'), 'utf8')).toBe('previous-screenshot-bytes')
}))
