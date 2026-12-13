import { SITE_ORIGIN } from './site.js'

/**
 * The share cards in `public/og/`.
 *
 * Without one, `renderSeoHead` falls back to `twitter:card=summary` and the URL
 * renders as a bare text link on WeChat, X and Slack. Only Vole had a card, so
 * the other five pages — including the home page, the most-shared URL on the
 * site — shared as plain text.
 *
 * One card per product, not per locale: the artwork is a logo and a proper
 * noun, and three locales would mean fifteen files to keep in step.
 *
 * Regenerate with `node src/seo/og/build-og-images.mjs`.
 */
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630

export const OG_IMAGES = {
  'motion-prompt': '/og/motion-prompt.png',
  blockhoops: '/og/blockhoops.png',
  'spider-turret': '/og/spider-turret.png',
  'wukong-git-graph': '/og/wukong-git-graph.png',
  'wukong-animation': '/og/wukong-animation.png',
  home: '/og/home.png',
  chronobee: '/og/chronobee.png',
  qnoto: '/og/qnoto.png',
  vole: '/og/vole.png',
  'wukong-code': '/og/wukong-code.png',
  'image-inspirer': '/og/image-inspirer.png',
  niukx: '/og/niukx.png',
  'pangu-distill': '/og/pangu-distill.png',
}

/** Absolute URL, because relative og:image is unreliable across scrapers. */
export function ogImageUrl(key) {
  const path = OG_IMAGES[key]
  if (!path) throw new Error(`no Open Graph image registered for "${key}"`)
  return `${SITE_ORIGIN}${path}`
}
