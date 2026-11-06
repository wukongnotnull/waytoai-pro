import { galleryAssetPaths } from '../../../site/motion-prompt/gallery-data.js'

export const getStaticPaths = galleryAssetPaths

export function GET({ props }) {
  return new Response(props.asset.content, { headers: { 'Content-Type': props.asset.type, 'Cache-Control': 'public, max-age=31536000, immutable' } })
}
