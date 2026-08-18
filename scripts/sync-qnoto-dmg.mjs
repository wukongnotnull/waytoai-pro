import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { pickLatestDmgAsset, QNOTO_PUBLIC_DMG_REL } from '../src/qnoto/latest-dmg.js'

const UPSTREAM_RELEASES_API = 'repos/wukongnotnull/Qnote/releases/latest'

const dest = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public', QNOTO_PUBLIC_DMG_REL)

function ghApi(args, encoding) {
  return execFileSync('gh', ['api', ...args], {
    encoding,
    maxBuffer: 32 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe'],
  })
}

const release = JSON.parse(ghApi([UPSTREAM_RELEASES_API], 'utf8'))
const asset = pickLatestDmgAsset(release)
mkdirSync(dirname(dest), { recursive: true })
const bytes = ghApi(
  ['-H', 'Accept: application/octet-stream', `repos/wukongnotnull/Qnote/releases/assets/${asset.id}`],
  undefined
)
writeFileSync(dest, bytes)
console.log(`synced ${asset.name} (${asset.tag}) → public/${QNOTO_PUBLIC_DMG_REL}`)
