import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from 'sass'
import { describe, expect, it } from 'vitest'

const srcDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (rel) => readFileSync(resolve(srcDir, rel), 'utf8')

/**
 * Public pages used to pull Bootstrap from cdn.bootcdn.net. Those bytes now
 * travel inside ds-core (bootstrap-used.scss first, then DS rules). Font
 * Awesome is gone entirely (see src/components/icon.js).
 */
const ASTRO_ENTRIES = [
  'layouts/HomeLayout.astro',
  'pages/design-system.html.astro',
]

describe('vendor CSS is bundled, not fetched from a CDN', () => {
  it('ships Bootstrap inside ds-core so site styles still win', () => {
    const core = read('styles/ds-core.css')
    expect(core).toMatch(/@import\s+['"]\.\.\/vendor\/bootstrap-used\.scss['"]/)
    expect(core.indexOf("bootstrap-used.scss")).toBeLessThan(core.indexOf('_variables.css'))
  })

  it.each(ASTRO_ENTRIES)('$file names no third-party script or style host', (file) => {
    const html = read(file)
    for (const host of ['cdn.bootcdn.net', 'cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'unpkg.com']) {
      expect(html).not.toContain(host)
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

  it('ships .list-unstyled so product card grids hide browser markers', () => {
    const { css: compiled } = compile(resolve(srcDir, 'vendor/bootstrap-used.scss'), {
      loadPaths: [resolve(srcDir, '../node_modules')],
    })
    expect(compiled).toMatch(/\.list-unstyled\s*\{[^}]*list-style:\s*none/)
    expect(compiled).toMatch(/\.list-unstyled\s*\{[^}]*padding-left:\s*0/)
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
