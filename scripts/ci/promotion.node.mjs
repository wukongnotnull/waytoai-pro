import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, cpSync, rmSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { createHash } from 'node:crypto'
import { createManifest, verifyManifest, promote, extractArtifact } from './promotion.mjs'

const digest = 'sha256:' + 'a'.repeat(64)
function fixture() {
  const cwd = mkdtempSync(join(tmpdir(), 'promotion-'))
  const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
  git('init', '-q'); git('config', 'user.name', 'CI fixture'); git('config', 'user.email', 'ci@example.invalid')
  writeFileSync(join(cwd, '.nvmrc'), process.versions.node)
  writeFileSync(join(cwd, 'package-lock.json'), '{}')
  git('add', '.'); git('commit', '-qm', 'source')
  mkdirSync(join(cwd, 'dist/downloads'), { recursive: true })
  writeFileSync(join(cwd, 'dist/index.html'), '<html>verified</html>')
  writeFileSync(join(cwd, 'dist/downloads/qnoto.dmg'), 'frozen release')
  const sha = git('rev-parse', 'HEAD'), tree = git('rev-parse', 'HEAD^{tree}')
  const pr = { number: 7, merged_at: '2026-11-03T01:00:00Z', merge_commit_sha: sha,
    base: { ref: 'main', repo: { full_name: 'owner/site' } }, head: { sha, repo: { full_name: 'owner/site' } } }
  const event = { pull_request: pr, number: 7 }
  const eventPath = join(cwd, 'event.json'); writeFileSync(eventPath, JSON.stringify(event))
  const env = { GITHUB_REPOSITORY: 'owner/site', GITHUB_SHA: sha, GITHUB_RUN_ID: '123', GITHUB_RUN_ATTEMPT: '1',
    GITHUB_EVENT_NAME: 'pull_request', GITHUB_EVENT_PATH: eventPath, GITHUB_REF: 'refs/pull/7/merge', PUBLIC_UMAMI_WEBSITE_ID: 'analytics-id' }
  const run = { id: 123, run_attempt: 1, workflow_id: 10, path: '.github/workflows/ci-cd.yml', event: 'pull_request',
    head_sha: sha, status: 'completed', conclusion: 'success', head_repository: { full_name: 'owner/site' } }
  const artifact = { id: 456, name: 'dist', digest, expired: false }
  const context = { repository: 'owner/site', tree, node: process.versions.node, config: 'analytics-id', run, pr, artifact }
  return { cwd, env, git, event, pr, run, artifact, context, close: () => rmSync(cwd, { recursive: true, force: true }) }
}

test('manifest binds the tested merge tree, environment, run and exact dist files', async () => {
  const f = fixture()
  try {
    const m = await createManifest({ cwd: f.cwd, env: f.env, artifact: f.artifact })
    assert.equal(m.tree, f.context.tree)
    assert.equal(m.commit, f.env.GITHUB_SHA)
    assert.equal(m.runId, 123)
    assert.equal(m.pr, 7)
    assert.equal(m.files['downloads/qnoto.dmg'].sha256, createHash('sha256').update('frozen release').digest('hex'))
    assert.equal(await verifyManifest(m, f.context, join(f.cwd, 'dist')), true)
    assert.ok(!JSON.stringify(m).includes('analytics-id'), 'configuration is fingerprinted')
  } finally { f.close() }
})

test('verification rejects different trees/configuration/run attempts/PRs/artifacts and files', async () => {
  const f = fixture()
  try {
    const m = await createManifest({ cwd: f.cwd, env: f.env, artifact: f.artifact })
    for (const [key, value] of Object.entries({ tree: 'f'.repeat(40), node: '0.0.0', config: 'changed',
      repository: 'other/site', run: { ...f.run, run_attempt: 2 }, pr: { ...f.pr, number: 8 },
      artifact: { ...f.artifact, id: 999 } })) {
      await assert.rejects(verifyManifest(m, { ...f.context, [key]: value }, join(f.cwd, 'dist')), undefined, key)
    }
    writeFileSync(join(f.cwd, 'dist/index.html'), 'corrupted')
    await assert.rejects(verifyManifest(m, f.context, join(f.cwd, 'dist')))
    writeFileSync(join(f.cwd, 'dist/index.html'), '<html>verified</html>')
    writeFileSync(join(f.cwd, 'dist/extra.txt'), 'extra')
    await assert.rejects(verifyManifest(m, f.context, join(f.cwd, 'dist')))
    rmSync(join(f.cwd, 'dist/extra.txt'))
    rmSync(join(f.cwd, 'dist/downloads/qnoto.dmg'))
    await assert.rejects(verifyManifest(m, f.context, join(f.cwd, 'dist')))
    symlinkSync('../index.html', join(f.cwd, 'dist/downloads/qnoto.dmg'))
    await assert.rejects(createManifest({ cwd: f.cwd, env: f.env, artifact: f.artifact }))
  } finally { f.close() }
})

test('main promotes a successful same-repository PR artifact and freezes downloaded bytes', async () => {
  const f = fixture()
  try {
    const manifest = await createManifest({ cwd: f.cwd, env: f.env, artifact: f.artifact })
    const metadata = { id: 789, name: 'release-metadata', digest, expired: false }
    const api = async path => {
      if (path.includes('/commits/')) return [f.pr]
      if (path.includes('/workflows/')) return { workflow_runs: [f.run] }
      if (path.endsWith('/artifacts?per_page=100')) return { artifacts: [f.artifact, metadata] }
      throw new Error('Unexpected API: ' + path)
    }
    const download = async (artifact, dest) => {
      mkdirSync(dest, { recursive: true })
      if (artifact.name === 'release-metadata') writeFileSync(join(dest, 'release-manifest.json'), JSON.stringify(manifest))
      else cpSync(join(f.cwd, 'original-dist'), dest, { recursive: true })
    }
    cpSync(join(f.cwd, 'dist'), join(f.cwd, 'original-dist'), { recursive: true })
    rmSync(join(f.cwd, 'dist'), { recursive: true })
    // The final merge commit can differ from the tested commit while its tree is identical.
    f.git('commit', '--allow-empty', '-qm', 'final merge identity')
    f.pr.merge_commit_sha = f.git('rev-parse', 'HEAD')
    const publishEnv = { ...f.env, GITHUB_SHA: f.pr.merge_commit_sha, GITHUB_EVENT_NAME: 'push', GITHUB_REF: 'refs/heads/main' }
    const result = await promote({ cwd: f.cwd, env: publishEnv,
      event: {}, api, download, safety: () => {} })
    assert.equal(result.reuse, true, result.reason)
    assert.equal(result.runId, 123)
    assert.equal(readFileSync(join(f.cwd, 'dist/downloads/qnoto.dmg'), 'utf8'), 'frozen release')
    for (const patch of [{ FULL_VALIDATION: 'true' }, { GITHUB_EVENT_NAME: 'workflow_dispatch' }, { GITHUB_REF: 'refs/heads/other' }]) {
      const result = await promote({ cwd: f.cwd, env: { ...f.env, GITHUB_EVENT_NAME: 'push', GITHUB_REF: 'refs/heads/main', ...patch },
        event: {}, api: () => assert.fail('API must not run') })
      assert.equal(result.reuse, false)
    }
    rmSync(join(f.cwd, 'dist'), { recursive: true })
    const goodRun = structuredClone(f.run)
    for (const patch of [{ conclusion: 'failure' }, { status: 'in_progress' }, { head_sha: 'f'.repeat(40) },
      { head_repository: { full_name: 'fork/site' } }, { path: 'other.yml' }]) {
      Object.assign(f.run, goodRun, patch)
      const result = await promote({ cwd: f.cwd, env: publishEnv, api, download })
      assert.equal(result.reuse, false)
    }
    Object.assign(f.run, goodRun)
    for (const [name, alter, reset] of [
      ['expired', () => { metadata.expired = true }, () => { metadata.expired = false }],
      ['attempt', () => { f.run.run_attempt = 2 }, () => { f.run.run_attempt = 1 }],
      ['fork', () => { f.pr.head.repo.full_name = 'fork/site' }, () => { f.pr.head.repo.full_name = 'owner/site' }],
      ['tree', () => { manifest.tree = 'f'.repeat(40) }, () => { manifest.tree = f.context.tree }],
    ]) {
      alter()
      const result = await promote({ cwd: f.cwd, env: publishEnv, api, download })
      assert.equal(result.reuse, false, name)
      reset()
    }
    const brokenDownload = async (artifact, dest) => {
      await download(artifact, dest)
      if (artifact.name === 'dist') throw new Error('partial download')
    }
    assert.equal((await promote({ cwd: f.cwd, env: publishEnv, api, download: brokenDownload })).reuse, false)
    assert.equal((await promote({ cwd: f.cwd, env: publishEnv, api, download, safety: () => { throw new Error('unsafe') } })).reuse, false)
    assert.equal((await promote({ cwd: f.cwd, env: { ...publishEnv, PUBLIC_UMAMI_WEBSITE_ID: 'changed' }, api, download })).reuse, false)
    assert.throws(() => readFileSync(join(f.cwd, 'dist/index.html')))
    assert.equal((await promote({ cwd: f.cwd, env: publishEnv, api, download, safety: () => {} })).reuse, true)
  } finally { f.close() }
})

test('API/download failure conservatively falls back without placing a partial dist', async () => {
  const f = fixture()
  try {
    const result = await promote({ cwd: f.cwd, env: { ...f.env, GITHUB_EVENT_NAME: 'push', GITHUB_REF: 'refs/heads/main' },
      event: {}, api: async () => { throw new Error('network unavailable') } })
    assert.equal(result.reuse, false)
    assert.equal(readFileSync(join(f.cwd, 'dist/index.html'), 'utf8'), '<html>verified</html>')
  } finally { f.close() }
})

test('ZIP digest mismatch, traversal and symlinks fail before extraction', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'promotion-zip-'))
  try {
    for (const kind of ['valid', 'traversal', 'symlink', 'duplicate']) {
      const zip = join(dir, kind + '.zip')
      execFileSync('python3', ['-c', `import zipfile,sys
with zipfile.ZipFile(sys.argv[1],'w') as z:
 k=sys.argv[2]
 i=zipfile.ZipInfo('../escape' if k=='traversal' else 'index.html')
 i.external_attr=(0o120777 if k=='symlink' else 0o100644)<<16
 z.writestr(i,'content')
 if k=='duplicate': z.writestr('index.html','other')`, zip, kind], { stdio: 'pipe' })
      const goodDigest = 'sha256:' + createHash('sha256').update(readFileSync(zip)).digest('hex')
      await assert.rejects(extractArtifact(zip, join(dir, 'bad-' + kind), digest))
      if (kind === 'valid') {
        await extractArtifact(zip, join(dir, kind), goodDigest)
        assert.equal(readFileSync(join(dir, kind, 'index.html'), 'utf8'), 'content')
      } else await assert.rejects(extractArtifact(zip, join(dir, kind), goodDigest))
    }
  } finally { rmSync(dir, { recursive: true, force: true }) }
})
