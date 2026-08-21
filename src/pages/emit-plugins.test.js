import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'fs'
import { tmpdir } from 'os'
import { join, resolve } from 'path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { emitRegistryPagesPlugin, emitSitemapPlugin } from '../../vite.config.js'
import { listEmittedPageInstances } from './registry.js'

/**
 * `closeBundle` fires on dev-server and Vitest teardown too, not just on a real
 * build. These tests drive the lifecycle hooks with hand-built configs so the
 * emit gate is checked without running Vite. Both directions matter: writing
 * during a test run litters the source tree, and skipping during a build ships
 * a site with 21 missing pages.
 */
let root

function fakeConfig(command, outDir) {
  return { command, root, build: { outDir } }
}

function runLifecycle(plugin, command, outDir) {
  plugin.configResolved(fakeConfig(command, outDir))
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
      const pagesOut = runLifecycle(emitRegistryPagesPlugin(), command, 'dummy-out')
      const sitemapOut = runLifecycle(emitSitemapPlugin(), command, 'dummy-out')
      expect(existsSync(pagesOut)).toBe(false)
      expect(existsSync(sitemapOut)).toBe(false)
      expect(readdirSync(root)).toEqual([])
    })
  }

  it('emits every registered page on a real build', () => {
    const out = runLifecycle(emitRegistryPagesPlugin(), 'build', 'out')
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
    const out = runLifecycle(emitRegistryPagesPlugin(), 'build', 'custom-dir')
    expect(out).toBe(resolve(root, 'custom-dir'))
    expect(existsSync(join(out, 'qnoto/index.html'))).toBe(true)
    expect(existsSync(resolve(root, 'dist'))).toBe(false)
  })
})
