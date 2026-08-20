import { describe, expect, it } from 'vitest'
import {
  QNOTO_DOWNLOAD_FILENAME,
  QNOTO_PUBLIC_DMG_HREF,
  QNOTO_UPSTREAM_REPO,
  pickLatestDmgAsset,
} from './latest-dmg.js'

describe('pickLatestDmgAsset', () => {
  it('selects the dmg from the latest GitHub release payload', () => {
    const asset = pickLatestDmgAsset({
      tag_name: 'v0.1.4',
      assets: [
        { id: 1, name: 'appcast.xml', browser_download_url: 'https://example.com/appcast.xml' },
        {
          id: 522168353,
          name: 'Qnoto-0.1.4.dmg',
          browser_download_url:
            'https://github.com/wukongnotnull/Qnoto/releases/download/v0.1.4/Qnoto-0.1.4.dmg',
        },
      ],
    })
    expect(asset).toEqual({
      id: 522168353,
      name: 'Qnoto-0.1.4.dmg',
      tag: 'v0.1.4',
      url: 'https://github.com/wukongnotnull/Qnoto/releases/download/v0.1.4/Qnoto-0.1.4.dmg',
    })
  })

  it('throws when the latest release has no dmg', () => {
    expect(() => pickLatestDmgAsset({ tag_name: 'v1.0.0', assets: [] })).toThrow(/dmg/i)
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
