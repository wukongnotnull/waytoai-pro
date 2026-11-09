import { execFileSync, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, it } from 'vitest'

const importer = fileURLToPath(new URL('../import-motion-components.mjs', import.meta.url))

it('imports a pinned source without accessing an unavailable unrelated checkout', () => {
  const root = mkdtempSync(join(tmpdir(), 'motion-scoped-'))
  const checkout = join(root, 'checkout')
  const lockDir = join(root, 'scripts/motion-components')
  const vendor = join(root, 'scripts/vendor/motion-components')
  const bytes = 'export const approved = true\n'
  const hash = createHash('sha256').update(bytes).digest('hex')
  try {
    mkdirSync(checkout)
    mkdirSync(lockDir, { recursive: true })
    mkdirSync(join(vendor, 'movin'), { recursive: true })
    const git = (...args) => execFileSync('git', args, { cwd: checkout, encoding: 'utf8' }).trim()
    git('init', '-q')
    git('config', 'user.name', 'Fixture')
    git('config', 'user.email', 'fixture@example.invalid')
    writeFileSync(join(checkout, 'sample.ts'), bytes)
    writeFileSync(join(checkout, 'LICENSE.md'), 'Test license\n')
    git('add', '.')
    git('commit', '-qm', 'pinned source')
    const animata = { repo: 'example/animata', ref: git('rev-parse', 'HEAD') }
    const movin = { repo: 'example/movin', ref: 'unavailable' }
    const manifest = JSON.stringify({ animata, movin })
    const lock = { sources: {
      animata: { ...animata, paths: ['LICENSE.md', 'sample.ts'] },
      movin: { ...movin, paths: ['LICENSE'] },
    }, files: {} }
    const lockPath = join(lockDir, 'input-lock.json')
    writeFileSync(lockPath, JSON.stringify(lock))
    writeFileSync(join(vendor, 'sources.json'), manifest)
    writeFileSync(join(vendor, 'movin/LICENSE'), 'Leave these bytes alone')
    const run = () => spawnSync(process.execPath, [importer, '--source', 'animata', checkout], { cwd: root, encoding: 'utf8' })

    const result = run()
    expect(result.status, result.stderr).toBe(0)
    expect(readFileSync(join(vendor, 'animata/sample.ts'), 'utf8')).toBe(bytes)
    const audit = JSON.parse(readFileSync(join(vendor, 'animata/imported-files.json'), 'utf8'))
    expect(audit.files.find(file => file.target === 'sample.ts').originalSha256).toBe(hash)
    expect(readFileSync(join(vendor, 'movin/LICENSE'), 'utf8')).toBe('Leave these bytes alone')
    expect(readFileSync(join(vendor, 'sources.json'), 'utf8')).toBe(manifest)

    git('commit', '--allow-empty', '-qm', 'different commit')
    lock.sources.animata.ref = git('rev-parse', 'HEAD')
    writeFileSync(lockPath, JSON.stringify(lock))
    const changed = run()
    expect(changed.status).not.toBe(0)
    expect(changed.stderr).toMatch(/full import/)
    expect(readFileSync(join(vendor, 'animata/imported-files.json'), 'utf8')).toContain(animata.ref)
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})
