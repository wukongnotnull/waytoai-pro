/**
 * Design-system stylesheet registry: one core hub plus optional skins.
 *
 * `renderDocument` emits unhashed `/styles/*.css` paths so unit tests can
 * read builder HTML without an Astro build. Production pages hash them
 * through `assetUrl` (`?url` imports).
 */
export const DS_CORE_NAME = 'ds-core'

export const DS_SKIN_NAMES = [
  'motion-prompt-landing',
  'blockhoops-landing',
  'spider-turret-landing',
  'wukong-git-graph-landing',
  'wukong-animation-landing',
  'home',
  'showcase',
  'product-chrome',
  'chronobee-landing',
  'qnoto-landing',
  'vole-landing',
  'wukong-code-landing',
  'image-inspirer-landing',
  'niukx-landing',
  'pangu-distill-landing',
]

export const ALL_DS_CSS_NAMES = [DS_CORE_NAME, ...DS_SKIN_NAMES]

const DS_CSS_DIR = '/styles'

export function dsCssHref(name) {
  if (!ALL_DS_CSS_NAMES.includes(name)) {
    throw new Error(`unknown design-system stylesheet: ${name}`)
  }
  return `${DS_CSS_DIR}/${name}.css`
}

export function dsCssLinks(names) {
  return names
    .map((name) => `<link href="${dsCssHref(name)}" rel="stylesheet">`)
    .join('\n  ')
}

const SITE_CSS_HREF = /\/styles\/([a-z0-9-]+)\.css/g

/**
 * Swap every source href in `html` for its hashed build output.
 *
 * Only rewrites known core/skin names. Fonts stay on `/styles/fonts/` and
 * are hashed through `assetUrl` separately.
 */
export function rewriteDsCssHrefs(html, manifest) {
  return html.replace(SITE_CSS_HREF, (whole, name) => {
    if (!ALL_DS_CSS_NAMES.includes(name)) return whole
    const hashed = manifest.get(name)
    if (!hashed) {
      throw new Error(
        `no build output for ${whole}; stylesheets are emitted from ALL_DS_CSS_NAMES`
      )
    }
    return hashed
  })
}
