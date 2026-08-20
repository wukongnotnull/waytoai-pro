export const QNOTO_PUBLIC_DMG_HREF = '/downloads/qnoto.dmg'
export const QNOTO_DOWNLOAD_FILENAME = 'Qnoto.dmg'
export const QNOTO_PUBLIC_DMG_REL = 'downloads/qnoto.dmg'
export const QNOTO_UPSTREAM_REPO = 'wukongnotnull/Qnoto'

export function pickLatestDmgAsset(release) {
  const assets = Array.isArray(release?.assets) ? release.assets : []
  const dmg = assets.find((asset) => /\.dmg$/i.test(asset?.name ?? ''))
  if (!dmg?.id || !dmg.browser_download_url) {
    throw new Error('Latest Qnoto release has no dmg asset')
  }
  return {
    id: dmg.id,
    name: dmg.name,
    tag: release.tag_name,
    url: dmg.browser_download_url,
  }
}
