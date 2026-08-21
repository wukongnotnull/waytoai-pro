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

  it('imports bootstrap so the product dropdown works after local compile', () => {
    expect(read('pages/home.js')).toMatch(/import ['"]bootstrap['"]/)
  })

  it('does not remount a prerendered #app', () => {
    expect(read('pages/home.js')).toContain('mountIfNeeded')
    expect(read('pages/home.js')).not.toMatch(/mount\('#app'/)
  })
})
