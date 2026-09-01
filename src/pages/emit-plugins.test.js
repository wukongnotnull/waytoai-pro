import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'fs'
import { tmpdir } from 'os'
import { join, resolve } from 'path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { emitRegistryPagesPlugin, emitSitemapPlugin } from '../../vite.config.js'
import { FONT_CSS_NAMES } from '../i18n/fonts.js'
import { PRODUCT_CSS_NAMES } from '../styles/product-css.js'
import { listEmittedPageInstances } from './registry.js'

// Stands in for what productCssManifestPlugin collects from a real bundle.
const productCss = new Map(
  [...PRODUCT_CSS_NAMES, ...FONT_CSS_NAMES].map((name) => [name, `/assets/${name}-deadbeef.css`])
)

const pagesPlugin = () => emitRegistryPagesPlugin({ productCss })

/**
 * `closeBundle` fires on dev-server and Vitest teardown too, not just on a real
 * build. These tests drive the lifecycle hooks with hand-built configs so the
 * emit gate is checked without running Vite. Both directions matter: writing
 * during a test run litters the source tree, and skipping during a build ships
 * a site with 24 missing pages.
 */
let root

function fakeConfig(command, outDir) {
  return { command, root, build: { outDir } }
}

function runLifecycle(plugin, command, outDir, buildError) {
  plugin.configResolved(fakeConfig(command, outDir))
  plugin.buildEnd?.(buildError)
  plugin.closeBundle()
  return resolve(root, outDir)
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'waytoai-emit-'))
})

afterEach(() => {
  rmSync(root, { recursive: true, force: true })
})

describe('emit gate', () => {
  // Mirrors how Vitest resolves this config: command 'serve', outDir pointed at
  // a throwaway directory so stray plugin writes are visible.
  for (const command of ['serve', 'preview', undefined]) {
    it(`writes nothing when command is ${command ?? 'unset'}`, () => {
      const pagesOut = runLifecycle(pagesPlugin(), command, 'dummy-out')
      const sitemapOut = runLifecycle(emitSitemapPlugin(), command, 'dummy-out')
      expect(existsSync(pagesOut)).toBe(false)
      expect(existsSync(sitemapOut)).toBe(false)
      expect(readdirSync(root)).toEqual([])
    })
  }

  it('writes nothing when the build itself failed', () => {
    // closeBundle runs after a failed build too. Emitting then leaves a
    // half-built dist, and anything this hook throws buries the real error.
    const error = new Error('transform failed')
    const pagesOut = runLifecycle(pagesPlugin(), 'build', 'dummy-out', error)
    const sitemapOut = runLifecycle(emitSitemapPlugin(), 'build', 'dummy-out', error)
    expect(existsSync(pagesOut)).toBe(false)
    expect(existsSync(sitemapOut)).toBe(false)
    expect(readdirSync(root)).toEqual([])
  })

  it('links the hashed stylesheet URLs the bundle actually produced', () => {
    const out = runLifecycle(pagesPlugin(), 'build', 'out')
    const html = readFileSync(join(out, 'qnoto/index.html'), 'utf8')
    expect(html).toContain('href="/assets/product-base-deadbeef.css"')
    expect(html).toContain('href="/assets/product-chrome-deadbeef.css"')
    expect(html).toContain('href="/assets/qnoto-landing-deadbeef.css"')
    expect(html).toContain('href="/assets/fonts-sc-deadbeef.css"')
    expect(html).not.toContain('chronobee-landing')
    expect(html).not.toContain('/styles/product/')
    expect(html).not.toContain('/styles/fonts/')
    const tw = readFileSync(join(out, 'zh-TW/qnoto/index.html'), 'utf8')
    expect(tw).toContain('href="/assets/fonts-tc-deadbeef.css"')
    expect(tw).not.toContain('fonts-sc-')
    expect(tw).not.toContain('/styles/fonts/')
  })

  it('emits every registered page on a real build', () => {
    const out = runLifecycle(pagesPlugin(), 'build', 'out')
    for (const entry of listEmittedPageInstances()) {
      expect(existsSync(join(out, entry.distFile)), entry.distFile).toBe(true)
    }
    expect(listEmittedPageInstances().length).toBeGreaterThan(0)
  })

  it('emits the sitemap on a real build', () => {
    const out = runLifecycle(emitSitemapPlugin(), 'build', 'out')
    const xml = readFileSync(join(out, 'sitemap.xml'), 'utf8')
    expect(xml).toContain('<loc>https://waytoai.cn/</loc>')
  })

  it('honours the resolved outDir rather than a hardcoded dist', () => {
    const out = runLifecycle(pagesPlugin(), 'build', 'custom-dir')
    expect(out).toBe(resolve(root, 'custom-dir'))
    expect(existsSync(join(out, 'qnoto/index.html'))).toBe(true)
    expect(existsSync(resolve(root, 'dist'))).toBe(false)
  })
})
