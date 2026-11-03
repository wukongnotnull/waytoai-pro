import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { createReadStream, appendFileSync, cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync,
  openSync, closeSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const workflow = '.github/workflows/ci-cd.yml'
const hash = text => createHash('sha256').update(text).digest('hex')
const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
async function fileHash(file) {
  const digest = createHash('sha256')
  for await (const chunk of createReadStream(file)) digest.update(chunk)
  return digest.digest('hex')
}
async function fileList(root, prefix = '') {
  const files = {}
  for (const name of readdirSync(join(root, prefix)).sort()) {
    const rel = prefix ? `${prefix}/${name}` : name
    const stat = lstatSync(join(root, rel))
    if (stat.isDirectory()) Object.assign(files, await fileList(root, rel))
    else {
      assert(stat.isFile(), 'Artifact contains a non-regular file')
      files[rel] = { bytes: stat.size, sha256: await fileHash(join(root, rel)) }
    }
  }
  return files
}
function usableArtifact(a) {
  return Number.isSafeInteger(a?.id) && a.id > 0 && a.expired === false && /^sha256:[a-f0-9]{64}$/.test(a.digest)
}
export async function createManifest({ cwd = process.cwd(), env = process.env, artifact }) {
  assert(usableArtifact({ ...artifact, expired: false }), 'Missing uploaded artifact identity')
  const event = JSON.parse(readFileSync(env.GITHUB_EVENT_PATH, 'utf8'))
  const files = await fileList(join(cwd, 'dist'))
  assert(files['index.html'] && files['downloads/qnoto.dmg'], 'Incomplete build')
  assert.equal(process.versions.node, readFileSync(join(cwd, '.nvmrc'), 'utf8').trim(), 'Unexpected Node version')
  return { version: 1, repository: env.GITHUB_REPOSITORY, commit: git(cwd, 'rev-parse', 'HEAD'),
    tree: git(cwd, 'rev-parse', 'HEAD^{tree}'), runId: Number(env.GITHUB_RUN_ID), attempt: Number(env.GITHUB_RUN_ATTEMPT),
    pr: event.pull_request ? event.number : null, head: event.pull_request?.head.sha ?? env.GITHUB_SHA,
    node: process.versions.node, configHash: hash(env.PUBLIC_UMAMI_WEBSITE_ID ?? ''),
    artifact: { id: artifact.id, digest: artifact.digest }, files }
}
export async function verifyManifest(m, context, dist) {
  const { repository, tree, node, config, run, pr, artifact } = context
  assert.equal(m.version, 1, 'Unknown manifest protocol')
  assert(m.repository === repository && m.tree === tree && m.node === node && m.configHash === hash(config), 'Build inputs changed')
  assert(m.runId === run.id && m.attempt === run.run_attempt && m.pr === pr.number && m.head === pr.head.sha, 'Build provenance mismatch')
  assert(m.artifact.id === artifact.id && m.artifact.digest === artifact.digest, 'Artifact binding mismatch')
  assert(m.files['index.html'] && m.files['downloads/qnoto.dmg'], 'Incomplete manifest')
  assert.deepEqual(await fileList(dist), m.files, 'Artifact file content mismatch')
  return true
}

// download-artifact only warns on digest mismatch. Require it before extracting.
export async function extractArtifact(zip, destination, digest) {
  assert(/^sha256:[a-f0-9]{64}$/.test(digest), 'Missing artifact digest')
  assert.equal('sha256:' + await fileHash(zip), digest, 'ZIP digest mismatch')
  execFileSync('python3', ['-c', `import pathlib,stat,sys,zipfile
with zipfile.ZipFile(sys.argv[1]) as z:
 seen=set()
 for i in z.infolist():
  p=pathlib.PurePosixPath(i.filename)
  if p.is_absolute() or '..' in p.parts or '\\\\' in i.filename or ':' in i.filename or not p.parts or str(p) in seen: raise ValueError('Unsafe or duplicate ZIP path')
  seen.add(str(p))
  mode=i.external_attr>>16
  if stat.S_IFMT(mode) not in (0,stat.S_IFREG,stat.S_IFDIR): raise ValueError('Non-regular ZIP entry')
 z.extractall(sys.argv[2])`, zip, destination], { stdio: ['ignore', 'pipe', 'pipe'], timeout: 30_000 })
}
function ghJson(path) {
  return JSON.parse(execFileSync('gh', ['api', path], { encoding: 'utf8', timeout: 15_000,
    maxBuffer: 8 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] }))
}
async function downloadArtifact(repository, artifact, destination, scratch) {
  assert(usableArtifact(artifact), 'Unavailable artifact')
  const zip = join(scratch, `${artifact.id}.zip`), fd = openSync(zip, 'w')
  try {
    execFileSync('gh', ['api', `repos/${repository}/actions/artifacts/${artifact.id}/zip`],
      { stdio: ['ignore', fd, 'pipe'], timeout: 60_000 })
  } finally { closeSync(fd) }
  await extractArtifact(zip, destination, artifact.digest)
}

export async function promote({ cwd = process.cwd(), env = process.env, api = ghJson, download, safety } = {}) {
  if (env.GITHUB_EVENT_NAME !== 'push' || env.GITHUB_REF !== 'refs/heads/main' || env.FULL_VALIDATION === 'true'
    || env.BUILD_REQUIRED === 'false') return { reuse: false, reason: 'Normal validation requested' }
  const scratch = mkdtempSync(join(tmpdir(), 'release-promotion-'))
  let phase = 'lookup_pr'
  try {
    const repository = env.GITHUB_REPOSITORY, sha = env.GITHUB_SHA
    assert(/^[\w.-]+\/[\w.-]+$/.test(repository) && /^[a-f0-9]{40,64}$/.test(sha), 'Invalid publication identity')
    const prs = await api(`repos/${repository}/commits/${sha}/pulls`)
    const pr = prs.find(p => p.merged_at && p.merge_commit_sha === sha && p.base.ref === 'main'
      && p.base.repo.full_name === repository && p.head.repo?.full_name === repository)
    if (!pr) return { reuse: false, reason: 'No matching merged same-repository PR' }
    phase = 'lookup_run'
    const listing = await api(`repos/${repository}/actions/workflows/ci-cd.yml/runs?event=pull_request&head_sha=${pr.head.sha}&status=success&per_page=10`)
    const run = listing.workflow_runs.find(r => r.event === 'pull_request' && r.status === 'completed'
      && r.conclusion === 'success' && r.head_sha === pr.head.sha && r.head_repository?.full_name === repository && r.path === workflow)
    if (!run) return { reuse: false, reason: 'No successful matching PR validation' }
    phase = 'lookup_artifacts'
    const { artifacts } = await api(`repos/${repository}/actions/runs/${run.id}/artifacts?per_page=100`)
    const dist = artifacts.filter(a => a.name === 'dist'), metadata = artifacts.filter(a => a.name === 'release-metadata')
    assert(dist.length === 1 && metadata.length === 1 && usableArtifact(dist[0]) && usableArtifact(metadata[0]), 'Missing, expired or ambiguous artifacts')
    const fetchArtifact = download ?? ((artifact, destination) => downloadArtifact(repository, artifact, destination, scratch))
    const metaDir = join(scratch, 'metadata'), distDir = join(scratch, 'dist')
    phase = 'download_metadata'
    await fetchArtifact(metadata[0], metaDir)
    assert.deepEqual(readdirSync(metaDir), ['release-manifest.json'], 'Unexpected metadata payload')
    const manifest = JSON.parse(readFileSync(join(metaDir, 'release-manifest.json'), 'utf8'))
    phase = 'verify_inputs'
    // Reject input/provenance mismatch before downloading the larger dist ZIP.
    const context = { repository, tree: git(cwd, 'rev-parse', 'HEAD^{tree}'),
      node: readFileSync(join(cwd, '.nvmrc'), 'utf8').trim(), config: env.PUBLIC_UMAMI_WEBSITE_ID ?? '', run, pr, artifact: dist[0] }
    assert(manifest.version === 1 && manifest.repository === repository && manifest.tree === context.tree
      && manifest.node === context.node && manifest.configHash === hash(context.config)
      && manifest.runId === run.id && manifest.attempt === run.run_attempt && manifest.pr === pr.number
      && manifest.head === pr.head.sha && manifest.artifact.id === dist[0].id && manifest.artifact.digest === dist[0].digest,
    'Candidate inputs or provenance changed')
    phase = 'download_dist'
    await fetchArtifact(dist[0], distDir)
    phase = 'verify_files'
    await verifyManifest(manifest, context, distDir)
    phase = 'artifact_safety'
    if (safety) safety(distDir)
    else execFileSync(process.execPath, [join(cwd, 'scripts/check-artifact-safety.mjs'), distDir], { stdio: ['ignore', 'pipe', 'pipe'], timeout: 30_000 })
    phase = 'prepare_dist'
    assert(!existsSync(join(cwd, 'dist')), 'Refusing to overwrite an existing build')
    try { cpSync(distDir, join(cwd, 'dist'), { recursive: true }) }
    catch (error) { rmSync(join(cwd, 'dist'), { recursive: true, force: true }); throw error }
    return { reuse: true, runId: run.id, reason: 'Verified PR artifact promoted', artifactId: dist[0].id }
  } catch {
    // Do not expose API responses, environment values or gh stderr in logs.
    return { reuse: false, reason: `Promotion unavailable at ${phase}; running normal validation` }
  } finally { rmSync(scratch, { recursive: true, force: true }) }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  if (process.argv[2] === 'manifest') {
    mkdirSync('.audit', { recursive: true })
    const manifest = await createManifest({ artifact: { id: Number(process.env.DIST_ARTIFACT_ID),
      digest: 'sha256:' + (process.env.DIST_ARTIFACT_DIGEST ?? '').replace(/^sha256:/, '') } })
    writeFileSync('.audit/release-manifest.json', JSON.stringify(manifest, null, 2) + '\n')
  } else if (process.argv[2] === 'select') {
    const result = await promote()
    console.log(JSON.stringify(result))
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT,
      `reuse=${result.reuse}\nartifact_run_id=${result.runId ?? ''}\n`)
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY,
      `## Artifact promotion\n\n${result.reason}${result.runId ? ` (run ${result.runId})` : ''}.\n`)
  } else throw new Error('Use manifest or select')
}
