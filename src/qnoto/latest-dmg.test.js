import { describe, expect, it } from 'vitest'
import {
  QNOTO_DOWNLOAD_FILENAME,
  QNOTO_PUBLIC_DMG_HREF,
  QNOTO_UPSTREAM_REPO,
  describeDmgMismatch,
  formatBytes,
  parseAssetDigest,
  pickLatestDmgAsset,
} from './latest-dmg.js'

/** Shape of a real asset in the wukongnotnull/Qnoto v0.1.7 release payload. */
const DMG_ASSET = {
  id: 523400325,
  name: 'Qnoto-0.1.7.dmg',
  size: 2775577,
  digest: 'sha256:753a6c5040350262f89c285bc702542984777e77b8f8db0c128a5ac5b66df131',
  browser_download_url:
    'https://github.com/wukongnotnull/Qnoto/releases/download/v0.1.7/Qnoto-0.1.7.dmg',
}

const RELEASE = {
  tag_name: 'v0.1.7',
  assets: [
    { id: 523400320, name: 'appcast.xml', size: 791, digest: 'sha256:459b90e0', browser_download_url: 'https://example.com/appcast.xml' },
    DMG_ASSET,
  ],
}

describe('pickLatestDmgAsset', () => {
  it('selects the dmg from the latest GitHub release payload', () => {
    expect(pickLatestDmgAsset(RELEASE)).toEqual({
      id: 523400325,
      name: 'Qnoto-0.1.7.dmg',
      tag: 'v0.1.7',
      url: 'https://github.com/wukongnotnull/Qnoto/releases/download/v0.1.7/Qnoto-0.1.7.dmg',
      size: 2775577,
      digest: 'sha256:753a6c5040350262f89c285bc702542984777e77b8f8db0c128a5ac5b66df131',
    })
  })

  it('carries size and digest through so the download can be verified', () => {
    const asset = pickLatestDmgAsset(RELEASE)
    expect(asset.size).toBe(DMG_ASSET.size)
    expect(asset.digest).toBe(DMG_ASSET.digest)
  })

  it('throws when the latest release has no dmg', () => {
    expect(() => pickLatestDmgAsset({ tag_name: 'v1.0.0', assets: [] })).toThrow(/dmg/i)
  })

  it('refuses an asset with no usable size rather than shipping an unverifiable installer', () => {
    for (const size of [undefined, null, 0, -1, '2775577', 1.5]) {
      expect(() =>
        pickLatestDmgAsset({ tag_name: 'v0.1.7', assets: [{ ...DMG_ASSET, size }] })
      ).toThrow(/size/i)
    }
  })

  it('tolerates a release published before the API reported digests', () => {
    const { digest, ...noDigest } = DMG_ASSET
    const asset = pickLatestDmgAsset({ tag_name: 'v0.1.0', assets: [noDigest] })
    expect(asset.digest).toBeNull()
    expect(asset.size).toBe(DMG_ASSET.size)
  })
})

describe('parseAssetDigest', () => {
  it('splits the algorithm from the hex digest', () => {
    expect(parseAssetDigest(DMG_ASSET.digest)).toEqual({
      algorithm: 'sha256',
      hex: '753a6c5040350262f89c285bc702542984777e77b8f8db0c128a5ac5b66df131',
    })
  })

  it('treats an absent digest as "nothing to check"', () => {
    expect(parseAssetDigest(null)).toBeNull()
    expect(parseAssetDigest(undefined)).toBeNull()
    expect(parseAssetDigest('')).toBeNull()
  })

  it('throws rather than silently skipping a digest it cannot read', () => {
    expect(() => parseAssetDigest('md5:abc123')).toThrow(/algorithm/i)
    expect(() => parseAssetDigest('not-a-digest')).toThrow(/format/i)
    expect(() => parseAssetDigest(12345)).toThrow(/digest/i)
  })
})

describe('describeDmgMismatch', () => {
  const asset = pickLatestDmgAsset(RELEASE)
  const good = { size: DMG_ASSET.size, digest: '753a6c5040350262f89c285bc702542984777e77b8f8db0c128a5ac5b66df131' }

  it('passes bytes that match the release exactly', () => {
    expect(describeDmgMismatch(asset, good)).toBeNull()
  })

  it('catches a truncated transfer', () => {
    const problems = describeDmgMismatch(asset, { ...good, size: 1024 })
    expect(problems).toHaveLength(1)
    expect(problems[0]).toMatch(/size is .*1024 B.*release says/)
  })

  it('catches bytes of the right length but the wrong content', () => {
    const problems = describeDmgMismatch(asset, { ...good, digest: 'f'.repeat(64) })
    expect(problems).toHaveLength(1)
    expect(problems[0]).toMatch(/sha256 is f{64}, release says 753a6c50/)
  })

  it('reports size and digest problems together', () => {
    expect(describeDmgMismatch(asset, { size: 12, digest: 'a'.repeat(64) })).toHaveLength(2)
  })

  it('still enforces size when the release advertises no digest', () => {
    const noDigest = { ...asset, digest: null }
    expect(describeDmgMismatch(noDigest, { size: DMG_ASSET.size, digest: null })).toBeNull()
    expect(describeDmgMismatch(noDigest, { size: 5, digest: null })).toHaveLength(1)
  })

  it('fails closed when a digest is advertised but none was computed', () => {
    expect(describeDmgMismatch(asset, { size: DMG_ASSET.size, digest: null })).toEqual([
      expect.stringMatching(/no digest was computed/),
    ])
  })
})

describe('formatBytes', () => {
  it('renders sizes the way the sync log reports them', () => {
    expect(formatBytes(791)).toBe('791 B')
    expect(formatBytes(2775577)).toBe('2.6 MB')
  })
})

describe('Qnoto public download target', () => {
  it('uses a stable on-site path and Qnoto filename', () => {
    expect(QNOTO_PUBLIC_DMG_HREF).toBe('/downloads/qnoto.dmg')
    expect(QNOTO_DOWNLOAD_FILENAME).toBe('Qnoto.dmg')
  })

  it('pulls releases from the public Qnoto repo', () => {
    expect(QNOTO_UPSTREAM_REPO).toBe('wukongnotnull/Qnoto')
  })
})
