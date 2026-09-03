/**
 * Stylesheets for the six builder-rendered product pages.
 *
 * These used to live in `public/css/` and were copied to `dist/` verbatim:
 * unminified, and — the reason this module exists — unhashed. A CSS-only
 * change kept the same URL, so returning visitors could hold a stale copy
 * while the deploy (`rsync -avz --delete`) served new HTML against it.
 *
 * They now live inside `src/`. Production pages hash them through
 * `assetUrl` (`?url` imports). `renderDocument` still emits the unhashed
 * `/styles/product/*.css` paths so unit tests can read builder HTML without
 * an Astro build; `rewriteProductCssHrefs` is test-only.
 *
 * `/assets/` also happens to be the only prefix `deploy/nginx/waytoai-pro.conf`
 * gives a `Cache-Control`, so hashing is what makes that 7-day cache safe.
 */
export const PRODUCT_CSS_DIR = '/styles/product'

/** Every product stylesheet, keyed by the name a builder asks for. */
export const PRODUCT_CSS_NAMES = [
  'product-base',
  'product-buttons',
  'product-chrome',
  'chronobee-landing',
  'qnoto-landing',
  'vole-landing',
  'wukong-code-landing',
  'image-inspirer-landing',
]

/** The URL a builder emits. Real in dev; rewritten to a hashed one in a build. */
export function productCssHref(name) {
  if (!PRODUCT_CSS_NAMES.includes(name)) {
    throw new Error(`unknown product stylesheet: ${name}`)
  }
  return `${PRODUCT_CSS_DIR}/${name}.css`
}

/** `<link>` tags, in cascade order — later files override earlier ones. */
export function productCssLinks(names) {
  return names
    .map((name) => `<link href="${productCssHref(name)}" rel="stylesheet">`)
    .join('\n  ')
}

/**
 * Swap every source href in `html` for its hashed build output.
 *
 * Throws on a miss rather than shipping a URL that 404s: a stylesheet that
 * silently fails to load takes a whole page's styling with it, and the only
 * symptom is unstyled HTML in production.
 */
const SITE_CSS_HREF = /\/styles\/(?:product|fonts)\/([a-z0-9-]+)\.css/g

/**
 * Swap every source href in `html` for its hashed build output.
 *
 * Covers product stylesheets and locale font stylesheets. Throws on a miss
 * rather than shipping a URL that 404s: a stylesheet that silently fails to
 * load takes a whole page's styling (or type) with it.
 */
export function rewriteProductCssHrefs(html, manifest) {
  return html.replace(SITE_CSS_HREF, (whole, name) => {
    const hashed = manifest.get(name)
    if (!hashed) {
      throw new Error(
        `no build output for ${whole}; stylesheets are emitted from ` +
          `PRODUCT_CSS_NAMES / FONT_CSS_NAMES`
      )
    }
    return hashed
  })
}
