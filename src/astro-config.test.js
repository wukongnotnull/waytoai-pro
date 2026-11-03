import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const require = createRequire(import.meta.url)
const semver = require('semver')

const MIN_NODE = '20.19.0'
const src = readFileSync(new URL('../astro.config.mjs', import.meta.url), 'utf8')
const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url), 'utf8'))

function undiciLockEntries() {
  return Object.entries(lock.packages ?? {}).filter(
    ([key]) => key === 'node_modules/undici' || key.endsWith('/node_modules/undici'),
  )
}

describe('astro.config.mjs', () => {
  it('is a static slashless site that hashes into /assets/', () => {
    expect(src).toContain("output: 'static'")
    expect(src).toContain("trailingSlash: 'never'")
    expect(src).toContain("format: 'directory'")
    expect(src).toContain("assets: 'assets'")
    expect(src).toContain("site: 'https://waytoai.cn'")
    expect(src).not.toContain('i18n:')
    expect(src).not.toContain("assets: '_astro'")
  })

  it('no longer ships a Vite MPA config', () => {
    expect(existsSync(resolve(process.cwd(), 'vite.config.js'))).toBe(false)
  })

  it('checks production artifacts and explicitly disables source maps', () => {
    expect(src).toContain('integrations: [motionTextEncoding(), buildSafety()]')
    expect(src).toContain('sourcemap: false')
  })

  it('locks every undici package to a Node 20.19.0-compatible engines range', () => {
    const entries = undiciLockEntries()
    expect(entries.length).toBeGreaterThan(0)

    for (const [key, pkg] of entries) {
      const range = pkg.engines?.node
      if (range) {
        expect(semver.satisfies(MIN_NODE, range), `${key} requires node ${range}`).toBe(true)
      }
    }
  })
})
