import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const read = (p) => readFileSync(resolve(root, p), 'utf8')

describe('homepage Bootstrap loads with the home island', () => {
  it('does not block first paint on bootcdn bootstrap JS', () => {
    expect(read('src/pages/index.astro')).not.toContain('bootstrap.bundle.min.js')
    expect(read('src/pages/[...slug].astro')).not.toContain('bootstrap.bundle.min.js')
  })

  it('imports only the Bootstrap plugins the homepage uses', () => {
    const home = read('src/site/home-client.js')
    expect(home).toMatch(
      /import Collapse from 'bootstrap\/js\/dist\/collapse'\nimport Dropdown from 'bootstrap\/js\/dist\/dropdown'\nimport Modal from 'bootstrap\/js\/dist\/modal'[\s\S]*void \[Collapse, Dropdown, Modal\]/,
    )
    expect(home).not.toMatch(/from ['"]bootstrap['"]/)
  })

  it('does not remount homepage HTML into #app', () => {
    const home = read('src/site/home-client.js')
    expect(home).not.toContain('mountIfNeeded')
    expect(home).not.toMatch(/mount\('#app'/)
    expect(home).not.toContain('buildHomeHtml')
  })

  it('renders locale homes through one HomePage module', () => {
    expect(read('src/pages/index.astro')).toContain("from '../layouts/HomePage.astro'")
    expect(read('src/pages/[...slug].astro')).toContain("from '../layouts/HomePage.astro'")
    expect(read('src/pages/index.astro')).not.toContain('id="home-root"')
    expect(read('src/pages/[...slug].astro')).not.toContain('id="home-root"')
    expect(read('src/layouts/HomePage.astro')).toContain('id="home-root"')
    expect(read('src/layouts/HomePage.astro')).toContain('data-back-to-top')
  })
})
