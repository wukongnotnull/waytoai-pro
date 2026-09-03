import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const src = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => readFileSync(resolve(src, p), 'utf8')

const homePages = ['index.html', 'en/index.html', 'zh-TW/index.html']

describe('homepage Bootstrap loads with the app module', () => {
  it('does not block first paint on bootcdn bootstrap JS', () => {
    for (const page of homePages) {
      expect(read(page), page).not.toContain('bootstrap.bundle.min.js')
    }
  })

  it('imports only the Bootstrap plugins the homepage uses', () => {
    const home = read('site/home-client.js')
    expect(home).toMatch(
      /import Collapse from 'bootstrap\/js\/dist\/collapse'\nimport Dropdown from 'bootstrap\/js\/dist\/dropdown'\nimport Modal from 'bootstrap\/js\/dist\/modal'[\s\S]*void \[Collapse, Dropdown, Modal\]/
    )
    expect(home).not.toMatch(/from ['"]bootstrap['"]/)
  })

  it('does not remount a prerendered #app', () => {
    expect(read('site/home-client.js')).toContain('mountIfNeeded')
    expect(read('site/home-client.js')).not.toMatch(/mount\('#app'/)
  })
})
