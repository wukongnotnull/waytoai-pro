import { defineConfig } from 'vite'
import { resolve } from 'path'
import { mkdirSync, writeFileSync } from 'fs'
import { buildHomeHtml } from './src/pages/build-home.js'
import { detectLocaleFromPath } from './src/i18n/paths.js'
import { DEFAULT_LOCALE, LOCALES } from './src/i18n/locales.js'
import { localePath } from './src/i18n/paths.js'
import {
  listEmittedPageInstances,
  redirectTargetFor,
  renderPage,
} from './src/pages/registry.js'
import { buildHomeSeo } from './src/seo/home-seo.js'
import { toSitemapXml } from './src/seo/sitemap.js'
import { FONT_CSS_NAMES } from './src/i18n/fonts.js'
import {
  PRODUCT_CSS_NAMES,
  rewriteProductCssHrefs,
} from './src/styles/product-css.js'

const PREFIXED_LOCALES = LOCALES.filter((locale) => locale !== DEFAULT_LOCALE)

/** Every request path Vite may use for a locale's home document. */
const HOME_REQUEST_PATHS = new Set([
  './index.html',
  ...LOCALES.flatMap((locale) => {
    const base = localePath(locale, '/')
    const dir = base === '/' ? '/' : `${base}/`
    return [base, dir, `${dir}index.html`]
  }),
])

function localeFromHtmlContext(ctx) {
  const file = ctx.filename?.replace(/\\/g, '/') ?? ''
  for (const locale of PREFIXED_LOCALES) {
    if (file.includes(`/${locale}/`)) return locale
  }
  const path = ctx.path || ''
  for (const locale of PREFIXED_LOCALES) {
    if (path.includes(`/${locale}`)) return locale
  }
  return detectLocaleFromPath(path || '/')
}

function normalizeRequestPath(urlPath) {
  let bare = (urlPath || '/').split('?')[0].split('#')[0] || '/'
  if (bare.endsWith('/index.html')) bare = bare.slice(0, -'/index.html'.length) || '/'
  else if (bare.endsWith('.html')) bare = bare.slice(0, -5)
  if (!bare.startsWith('/')) bare = `/${bare}`
  return bare === '/' ? '/' : bare.replace(/\/+$/, '')
}

function matchesEmittedPath(urlPath, pagePath) {
  return normalizeRequestPath(urlPath) === normalizeRequestPath(pagePath)
}

/**
 * Where this run may write files, and whether it may write at all.
 *
 * `closeBundle` also fires when a dev server or a Vitest run tears down, so
 * "emit the site" has to be conditional. Only `command === 'build'` is a real
 * build. Vitest resolves the config with `command: 'serve'` and points
 * `build.outDir` at a throwaway directory precisely to catch plugins that write
 * during a test run, so gating on the command keeps test runs clean while the
 * plugin stays ignorant of Vitest. Reading the resolved `outDir` also keeps
 * `vite build --outDir=X` writing everything to one place.
 */
function buildOutputTarget() {
  let dir = resolve(__dirname, 'dist')
  let enabled = false
  let failed = false
  return {
    isEnabled: () => enabled && !failed,
    dir: () => dir,
    configResolved(config) {
      enabled = config.command === 'build'
      failed = false
      dir = resolve(config.root, config.build.outDir)
    },
    // `closeBundle` still fires after a failed build. Writing pages then would
    // leave a half-built dist behind, and anything this hook throws replaces
    // the real error in the output.
    buildEnd(error) {
      if (error) failed = true
    },
  }
}

function writeToOutDir(outDir, relFile, contents) {
  const full = resolve(outDir, relFile)
  mkdirSync(resolve(full, '..'), { recursive: true })
  writeFileSync(full, contents, 'utf8')
}

const productCssEntry = (name) =>
  resolve(__dirname, `src/styles/product/${name}.css`)

const fontCssEntry = (name) =>
  resolve(__dirname, `src/styles/fonts/${name}.css`)

/** Rollup input entries for product and locale font stylesheets. */
export const productCssInputs = {
  ...Object.fromEntries(PRODUCT_CSS_NAMES.map((name) => [name, productCssEntry(name)])),
  ...Object.fromEntries(FONT_CSS_NAMES.map((name) => [name, fontCssEntry(name)])),
}

/**
 * Records where Vite wrote each product stylesheet, so the page builders can
 * link the hashed filename instead of a bare `/css/*.css` that never changes.
 *
 * Rollup hands back `originalFileNames` on each emitted asset, so the mapping
 * is read off the bundle rather than reconstructed from a naming convention.
 */
export function productCssManifestPlugin() {
  const manifest = new Map()
  return {
    manifest,
    plugin: {
      name: 'product-css-manifest',
      generateBundle(_options, bundle) {
        manifest.clear()
        for (const [fileName, output] of Object.entries(bundle)) {
          if (output.type !== 'asset' || !fileName.endsWith('.css')) continue
          for (const original of output.originalFileNames ?? []) {
            const name = original.match(/styles\/(?:product|fonts)\/([a-z0-9-]+)\.css$/)?.[1]
            if (name) manifest.set(name, `/${fileName}`)
          }
        }
      },
    },
  }
}

/**
 * Serves and emits every page the registry declares we own, replacing the
 * per-product plugins that each hand-repeated this logic.
 *
 * `productCss` is the manifest from `productCssManifestPlugin`. It is required
 * rather than optional: an empty one means the stylesheets did not make it into
 * the bundle, and the rewrite throwing is how that surfaces as a failed build
 * instead of 24 pages linking a stylesheet that is not there.
 */
export function emitRegistryPagesPlugin({ productCss }) {
  const out = buildOutputTarget()
  return {
    name: 'emit-registry-pages',
    configResolved: out.configResolved,
    buildEnd: out.buildEnd,
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url || '/'
        const hit = listEmittedPageInstances().find((entry) =>
          matchesEmittedPath(url, entry.path)
        )
        if (!hit) return next()
        if (hit.page.emit === 'redirect') {
          res.statusCode = 302
          res.setHeader('Location', redirectTargetFor(hit.page, hit.locale))
          res.end()
          return
        }
        res.statusCode = 200
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(renderPage(hit.page, hit.locale))
      })
    },
    closeBundle() {
      if (!out.isEnabled()) return
      for (const entry of listEmittedPageInstances()) {
        const html = renderPage(entry.page, entry.locale)
        writeToOutDir(out.dir(), entry.distFile, rewriteProductCssHrefs(html, productCss))
      }
    },
  }
}

/** Site-level artifact: owned by no single product page. */
export function emitSitemapPlugin() {
  const out = buildOutputTarget()
  return {
    name: 'emit-sitemap',
    configResolved: out.configResolved,
    buildEnd: out.buildEnd,
    closeBundle() {
      if (!out.isEnabled()) return
      writeToOutDir(out.dir(), 'sitemap.xml', toSitemapXml())
    },
  }
}

function prerenderHomePlugin() {
  return {
    name: 'prerender-home',
    transformIndexHtml(html, ctx) {
      const file = ctx.filename?.replace(/\\/g, '/') ?? ''
      const isHome = file.endsWith('/index.html') || HOME_REQUEST_PATHS.has(ctx.path)
      if (!isHome || !html.includes('id="app"')) return html
      if (file.includes('design-system')) return html
      const locale = localeFromHtmlContext(ctx)
      let next = html.replace(
        /<!--seo:start-->[\s\S]*?<!--seo:end-->/,
        `<!--seo:start-->\n${buildHomeSeo(locale)}\n<!--seo:end-->`
      )
      return next.replace(
        /<div id="app"><\/div>/,
        `<div id="app">${buildHomeHtml(locale)}</div>`
      )
    },
  }
}

const productCss = productCssManifestPlugin()

export default defineConfig({
  root: 'src',
  base: '/',
  publicDir: resolve(__dirname, 'public'),
  plugins: [
    prerenderHomePlugin(),
    productCss.plugin,
    emitRegistryPagesPlugin({ productCss: productCss.manifest }),
    emitSitemapPlugin(),
  ],
  build: {
    outDir: resolve(__dirname, 'dist'),
    assetsDir: 'assets',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html'),
        en: resolve(__dirname, 'src/en/index.html'),
        zhTW: resolve(__dirname, 'src/zh-TW/index.html'),
        designSystem: resolve(__dirname, 'src/design-system.html'),
        // Product stylesheets, so they get minified and content-hashed like
        // everything else instead of being copied out of publicDir verbatim.
        ...productCssInputs,
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
})
