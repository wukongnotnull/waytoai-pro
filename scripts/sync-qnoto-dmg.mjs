import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  pickLatestDmgAsset,
  QNOTO_PUBLIC_DMG_REL,
  QNOTO_UPSTREAM_REPO,
} from '../src/qnoto/latest-dmg.js'

const dest = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public', QNOTO_PUBLIC_DMG_REL)

function ghApi(args, encoding) {
  return execFileSync('gh', ['api', ...args], {
    encoding,
    maxBuffer: 32 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe'],
  })
}

const release = JSON.parse(ghApi([`repos/${QNOTO_UPSTREAM_REPO}/releases/latest`], 'utf8'))
const asset = pickLatestDmgAsset(release)
mkdirSync(dirname(dest), { recursive: true })
const bytes = ghApi(
  ['-H', 'Accept: application/octet-stream', `repos/${QNOTO_UPSTREAM_REPO}/releases/assets/${asset.id}`],
  undefined
)
writeFileSync(dest, bytes)
console.log(`synced ${asset.name} (${asset.tag}) → public/${QNOTO_PUBLIC_DMG_REL}`)
