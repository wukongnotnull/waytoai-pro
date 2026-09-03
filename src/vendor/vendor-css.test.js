import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from 'sass'
import { describe, expect, it } from 'vitest'

const srcDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (rel) => readFileSync(resolve(srcDir, rel), 'utf8')

/**
 * Astro pages that still pull Bootstrap through src/vendor/vendor.css. Each one
 * used to pull Bootstrap and Font Awesome from cdn.bootcdn.net with no integrity
 * attribute; Bootstrap now goes through src/vendor/vendor.css so the bytes come
 * from the locked npm package instead of a third-party host, and Font Awesome is
 * gone entirely (see src/components/icon.js).
 */
const ASTRO_ENTRIES = [
  { file: 'layouts/HomeLayout.astro', vendorToken: "assetUrl('vendor')", stylesToken: "assetUrl('styles')" },
  { file: 'pages/design-system.html.astro', vendorToken: "assetUrl('vendor')", stylesToken: "assetUrl('styles')" },
]

describe('vendor CSS is bundled, not fetched from a CDN', () => {
  it.each(ASTRO_ENTRIES)('$file links the bundled vendor stylesheet', ({ file, vendorToken }) => {
    expect(read(file)).toContain(vendorToken)
  })

  it.each(ASTRO_ENTRIES)('$file names no third-party script or style host', ({ file }) => {
    const html = read(file)
    // Fonts are self-hosted first-party CSS. These are the hosts this change
    // removed.
    for (const host of ['cdn.bootcdn.net', 'cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'unpkg.com']) {
      expect(html).not.toContain(host)
    }
  })

  it('loads vendor CSS before the site stylesheet so site styles still win', () => {
    for (const { file, vendorToken, stylesToken } of ASTRO_ENTRIES) {
      const html = read(file)
      expect(html.indexOf(vendorToken)).toBeLessThan(html.indexOf(stylesToken))
    }
  })
})

describe('vendor.css', () => {
  const css = read('vendor/vendor.css')

  it('imports a slim Bootstrap entry, not the full min bundle', () => {
    expect(css).toContain("@import './bootstrap-used.scss'")
    expect(css).not.toContain('bootstrap.min.css')
    expect(css).not.toContain('bootstrap/dist/css/bootstrap')
  })

  it('resolves Bootstrap from package.json rather than a URL', () => {
    expect(JSON.parse(read('../package.json')).dependencies).toHaveProperty('bootstrap')
    expect(css).not.toMatch(/https?:\/\//)
  })

  it('compiles collapse hide rules so the hamburger can close the menu', () => {
    const { css: compiled } = compile(resolve(srcDir, 'vendor/bootstrap-used.scss'), {
      loadPaths: [resolve(srcDir, '../node_modules')],
    })
    expect(compiled).toMatch(/\.collapse:not\(\.show\)\s*\{\s*display:\s*none/)
    expect(compiled).toContain('.navbar-expand-lg')
    expect(compiled).toContain('.navbar-toggler')
  })
})

/**
 * Font Awesome shipped ~270 kB of woff2 and 53 kB gzip of icon-class CSS to
 * draw the handful of icons now inlined by src/components/icon.js. Removing it
 * is only worth anything while it stays removed, and the way it would come back
 * is a stray `fa-` class followed by "the icon is missing, re-add the package".
 * The stray class is guarded in src/components/icon.test.js; these two are the
 * other end.
 */
describe('Font Awesome is gone, not merely unused', () => {
  it('is not imported by vendor.css', () => {
    expect(read('vendor/vendor.css')).not.toContain('fontawesome')
  })

  it('is not a dependency', () => {
    const pkg = JSON.parse(read('../package.json'))
    for (const field of ['dependencies', 'devDependencies']) {
      expect(Object.keys(pkg[field] ?? {})).not.toContain('@fortawesome/fontawesome-free')
    }
  })
})

describe('design-system page gets Bootstrap JS from npm', () => {
  const html = read('pages/design-system.html.astro')

  it('loads the bundled Bootstrap entry instead of a CDN <script>', () => {
    expect(html).toContain("import '../vendor/bootstrap-bundle.js'")
    expect(html).not.toMatch(/<script[^>]+bootstrap\.bundle\.min\.js/)
  })

  it('imports only the plugins the design-system page uses', () => {
    const bundle = read('vendor/bootstrap-bundle.js')
    expect(bundle).toContain("from 'bootstrap/js/dist/collapse'")
    expect(bundle).toContain("from 'bootstrap/js/dist/dropdown'")
    expect(bundle).toContain("from 'bootstrap/js/dist/modal'")
    expect(bundle).not.toMatch(/from ['"]bootstrap['"]/)
  })

  it('still renders components that need Bootstrap behaviour', () => {
    // The page mounts the real navbar and footer, which carry data-bs-* hooks.
    expect(read('components/navbar.js')).toContain('data-bs-toggle')
    expect(read('components/footer.js')).toContain('data-bs-toggle')
  })
})

describe('the repo does not pin a third-party npm registry', () => {
  it('keeps every lockfile resolution on registry.npmjs.org', () => {
    const lock = read('../package-lock.json')
    expect(lock).not.toContain('registry.npmmirror.com')
    expect(lock).toContain('registry.npmjs.org')
  })
})
