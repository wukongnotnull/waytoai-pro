import { describe, expect, it } from 'vitest'
import {
  QNOTO_DOWNLOAD_FILENAME,
  QNOTO_PUBLIC_DMG_HREF,
  pickLatestDmgAsset,
} from './latest-dmg.js'

describe('pickLatestDmgAsset', () => {
  it('selects the dmg from the latest GitHub release payload', () => {
    const asset = pickLatestDmgAsset({
      tag_name: 'v0.1.1',
      assets: [
        { id: 1, name: 'Source.zip', browser_download_url: 'https://example.com/src.zip' },
        {
          id: 519203599,
          name: 'Qnoto-0.1.1.dmg',
          browser_download_url:
            'https://github.com/wukongnotnull/Qnote/releases/download/v0.1.1/Qnoto-0.1.1.dmg',
        },
      ],
    })
    expect(asset).toEqual({
      id: 519203599,
      name: 'Qnoto-0.1.1.dmg',
      tag: 'v0.1.1',
      url: 'https://github.com/wukongnotnull/Qnote/releases/download/v0.1.1/Qnoto-0.1.1.dmg',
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
})
