export const QNOTO_PUBLIC_DMG_HREF = '/downloads/qnoto.dmg'
export const QNOTO_DOWNLOAD_FILENAME = 'Qnoto.dmg'
export const QNOTO_PUBLIC_DMG_REL = 'downloads/qnoto.dmg'
export const QNOTO_UPSTREAM_REPO = 'wukongnotnull/Qnoto'

/**
 * Pick the dmg out of a GitHub "latest release" payload.
 *
 * `size` and `digest` come straight from the release API and are the only
 * things that let the sync script tell a complete download from a truncated
 * one or from an error page delivered as bytes. The file ships as a
 * user-installable binary, so both are carried through rather than dropped.
 *
 * `size` is always present in the API response and is therefore required: an
 * asset object without it is not the shape we think it is. `digest` was added
 * later and is absent on older releases, so it stays optional and is only
 * enforced when the API supplies it.
 */
export function pickLatestDmgAsset(release) {
  const assets = Array.isArray(release?.assets) ? release.assets : []
  const dmg = assets.find((asset) => /\.dmg$/i.test(asset?.name ?? ''))
  if (!dmg?.id || !dmg.browser_download_url) {
    throw new Error('Latest Qnoto release has no dmg asset')
  }
  if (!Number.isInteger(dmg.size) || dmg.size <= 0) {
    throw new Error(
      `Latest Qnoto dmg asset has no usable size (got ${JSON.stringify(dmg.size)}); ` +
        'refusing to publish an installer that cannot be size-checked'
    )
  }
  return {
    id: dmg.id,
    name: dmg.name,
    tag: release.tag_name,
    url: dmg.browser_download_url,
    size: dmg.size,
    digest: typeof dmg.digest === 'string' && dmg.digest ? dmg.digest : null,
  }
}

/**
 * Split GitHub's `"sha256:<hex>"` digest into parts.
 *
 * Returns null for a missing digest, and throws for one that is present but
 * unusable — silently skipping verification because a string looked odd is how
 * an unverified installer gets published.
 */
export function parseAssetDigest(digest) {
  if (digest === null || digest === undefined || digest === '') return null
  if (typeof digest !== 'string') {
    throw new Error(`Unsupported asset digest: ${JSON.stringify(digest)}`)
  }
  const match = /^([a-z0-9-]+):([0-9a-f]+)$/i.exec(digest.trim())
  if (!match) {
    throw new Error(`Unsupported asset digest format: ${JSON.stringify(digest)}`)
  }
  const [, algorithm, hex] = match
  if (algorithm.toLowerCase() !== 'sha256') {
    throw new Error(`Unsupported asset digest algorithm: ${algorithm}`)
  }
  return { algorithm: 'sha256', hex: hex.toLowerCase() }
}

/**
 * Compare what we actually have on disk against what the release advertises.
 *
 * Returns null when the bytes match, or a list of human-readable problems.
 * Used twice: to reject a bad download before it is written to
 * public/downloads/, and to decide whether an already-synced file is current
 * enough to skip the download entirely.
 */
export function describeDmgMismatch(asset, actual) {
  const problems = []
  if (actual.size !== asset.size) {
    problems.push(`size is ${formatBytes(actual.size)} (${actual.size} B), release says ${formatBytes(asset.size)} (${asset.size} B)`)
  }
  const expected = parseAssetDigest(asset.digest)
  if (expected) {
    const got = typeof actual.digest === 'string' ? actual.digest.toLowerCase() : null
    if (!got) {
      problems.push(`release advertises ${expected.algorithm} ${expected.hex} but no digest was computed`)
    } else if (got !== expected.hex) {
      problems.push(`${expected.algorithm} is ${got}, release says ${expected.hex}`)
    }
  }
  return problems.length > 0 ? problems : null
}

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes)) return String(bytes)
  if (bytes < 1024) return `${bytes} B`
  const units = ['KB', 'MB', 'GB']
  let value = bytes / 1024
  let unit = 0
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024
    unit += 1
  }
  return `${value.toFixed(1)} ${units[unit]}`
}
