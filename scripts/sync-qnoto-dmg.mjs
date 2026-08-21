/**
 * Sync the latest Qnoto dmg from GitHub Releases into public/downloads/.
 *
 * Two callers with different needs:
 *
 *   prebuild (strict, the default)  Any failure stops the build. Shipping a
 *     site whose download button 404s is worse than not shipping, and
 *     scripts/assert-i18n-dist.mjs requires downloads/qnoto.dmg anyway.
 *
 *   predev (--optional)  Never blocks the dev server. A contributor without an
 *     authenticated gh CLI should still be able to work on the site; the
 *     download button is not what they are editing.
 *
 * The file ships as a user-installable binary, so it is verified against the
 * size and sha256 digest the release API reports, streamed to a temp file, and
 * only moved into place once it checks out. A truncated transfer or an error
 * payload delivered as bytes never reaches public/downloads/.
 */
import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { createReadStream, createWriteStream, existsSync, mkdirSync, renameSync, rmSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { pipeline } from 'node:stream/promises'
import { fileURLToPath } from 'node:url'
import {
  classifyGhFailure,
  formatSyncFailure,
  noDmgAssetFailure,
} from '../src/qnoto/gh-diagnostics.js'
import {
  describeDmgMismatch,
  formatBytes,
  pickLatestDmgAsset,
  QNOTO_PUBLIC_DMG_REL,
  QNOTO_UPSTREAM_REPO,
} from '../src/qnoto/latest-dmg.js'

const OPTIONAL = process.argv.includes('--optional')
const dest = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public', QNOTO_PUBLIC_DMG_REL)
const tmp = `${dest}.download`

/** Run `gh api …`, collecting stdout as text. Rejects with a classified failure. */
function ghApiText(args) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn('gh', ['api', ...args], { stdio: ['ignore', 'pipe', 'pipe'] })
    let stdout = ''
    let stderr = ''
    child.stdout.setEncoding('utf8')
    child.stderr.setEncoding('utf8')
    child.stdout.on('data', (c) => { stdout += c })
    child.stderr.on('data', (c) => { stderr += c })
    child.on('error', (spawnError) => reject(asFailure(classifyGhFailure({ spawnError }))))
    child.on('close', (exitCode, signal) => {
      if (exitCode === 0) return resolvePromise(stdout)
      // gh prints API error bodies to stdout, so feed both to the classifier.
      reject(asFailure(classifyGhFailure({ exitCode, signal, stderr: `${stderr}\n${stdout}` })))
    })
  })
}

/**
 * Stream `gh api …` straight to `tmp`, hashing as the bytes go past.
 *
 * The previous implementation buffered the whole asset in memory through
 * execFileSync's `maxBuffer: 32 * 1024 * 1024`, which was both a memory spike
 * and a silent ceiling: at 32MB it would have started throwing ENOBUFS with no
 * hint that a size limit was the cause. Streaming removes the ceiling and
 * gives us the digest for free.
 */
async function ghApiToFile(args, file) {
  const child = spawn('gh', ['api', ...args], { stdio: ['ignore', 'pipe', 'pipe'] })
  const hash = createHash('sha256')
  let size = 0
  let stderr = ''
  child.stderr.setEncoding('utf8')
  child.stderr.on('data', (c) => { stderr += c })
  child.stdout.on('data', (chunk) => {
    size += chunk.length
    hash.update(chunk)
  })

  const spawned = new Promise((resolvePromise, reject) => {
    child.on('error', (spawnError) => reject(asFailure(classifyGhFailure({ spawnError }))))
    child.on('close', (exitCode, signal) => {
      if (exitCode === 0) return resolvePromise()
      reject(asFailure(classifyGhFailure({ exitCode, signal, stderr })))
    })
  })

  try {
    await Promise.all([pipeline(child.stdout, createWriteStream(file)), spawned])
  } catch (error) {
    rmSync(file, { force: true })
    throw error
  }
  return { size, digest: hash.digest('hex') }
}

function asFailure(failure) {
  const error = new Error(failure.summary)
  error.syncFailure = failure
  return error
}

/** Size and sha256 of a file already on disk, or null if it is not there. */
async function inspectLocal(file) {
  if (!existsSync(file)) return null
  const hash = createHash('sha256')
  await pipeline(createReadStream(file), hash)
  return { size: statSync(file).size, digest: hash.digest('hex') }
}

function describeLocal(local) {
  return local ? `${formatBytes(local.size)}, synced earlier` : null
}

async function main() {
  const local = await inspectLocal(dest)

  let asset
  try {
    const release = JSON.parse(await ghApiText([`repos/${QNOTO_UPSTREAM_REPO}/releases/latest`]))
    asset = pickLatestDmgAsset(release)
  } catch (error) {
    throw error.syncFailure ? error : asFailure(noDmgAssetFailure(error))
  }

  // Already current: same bytes as the release advertises, so nothing to fetch.
  if (local && !describeDmgMismatch(asset, local)) {
    console.log(
      `qnoto dmg already current: ${asset.name} (${asset.tag}), ` +
        `${formatBytes(local.size)} — skipped download`
    )
    return
  }

  mkdirSync(dirname(dest), { recursive: true })
  const actual = await ghApiToFile(
    ['-H', 'Accept: application/octet-stream', `repos/${QNOTO_UPSTREAM_REPO}/releases/assets/${asset.id}`],
    tmp
  )

  const problems = describeDmgMismatch(asset, actual)
  if (problems) {
    rmSync(tmp, { force: true })
    throw asFailure({
      kind: 'dmg-mismatch',
      summary: `downloaded ${asset.name} does not match the release:\n      ${problems.join('\n      ')}`,
      hint: [
        'The transfer was truncated, or GitHub returned something that is not the asset.',
        'Nothing was written to public/downloads/. Re-run:  npm run sync:qnoto-dmg',
      ],
    })
  }

  renameSync(tmp, dest)
  const verified = asset.digest ? `sha256 ${asset.digest.replace(/^sha256:/, '').slice(0, 12)}… verified` : 'size verified'
  console.log(
    `synced ${asset.name} (${asset.tag}) → public/${QNOTO_PUBLIC_DMG_REL} ` +
      `— ${formatBytes(actual.size)}, ${verified}`
  )
}

main().catch(async (error) => {
  rmSync(tmp, { force: true })
  const failure = error.syncFailure ?? {
    kind: 'unexpected',
    summary: error?.message ?? String(error),
    hint: ['This is not a failure mode the sync script knows about.'],
  }
  const local = await inspectLocal(dest).catch(() => null)
  console.error(
    formatSyncFailure(failure, {
      strict: !OPTIONAL,
      existingFile: local ? { path: `public/${QNOTO_PUBLIC_DMG_REL}`, description: describeLocal(local) } : null,
    })
  )
  // Only unrecognised failures still warrant a stack trace; the classified
  // ones have already said everything the trace would have.
  if (!error.syncFailure) console.error(`\n${error?.stack ?? ''}`)
  process.exit(OPTIONAL ? 0 : 1)
})
