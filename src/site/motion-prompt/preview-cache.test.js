import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const base = new URL('../../../public/motion-prompt/', import.meta.url)
const read = path => readFileSync(new URL(path, base), 'utf8')
const version = path => createHash('sha256').update(readFileSync(new URL(path, base))).digest('hex').slice(0, 12)
const componentEntries = JSON.parse(read('components/catalog.json'))
const componentPaths = componentEntries.filter(entry => !['mengto', 'web-studies'].includes(entry.pack)).map(entry => entry.previewUrl.replace('/motion-prompt/', ''))
const standalonePaths = componentEntries.filter(entry => ['mengto', 'web-studies'].includes(entry.pack)).map(entry => entry.previewUrl.replace('/motion-prompt/', ''))
const lucianPaths = JSON.parse(read('lucian/catalog.json')).elements.map(entry => 'lucian/previews/' + entry.no + '.html')

describe('preview protocol cache compatibility', () => {
  it.each([
    ['components', componentPaths, 'components/frame.js'],
    ['lucian', lucianPaths, 'lucian/frame.js'],
  ])('binds every %s preview clock and player URL to the generated script bytes', (_family, paths, player) => {
    for (const path of paths) {
      const html = read(path)
      const urls = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map(match => new URL(match[1], 'https://waytoai.cn/motion-prompt/' + path))
      for (const asset of ['lucian/clock.js', player]) {
        const matches = urls.filter(url => url.pathname === '/motion-prompt/' + asset)
        expect(matches, path + ' protocol script').toHaveLength(1)
        expect(matches[0].searchParams.get('v'), path + ' must bypass incompatible cached ' + asset).toBe(version(asset))
        expect([...matches[0].searchParams.keys()]).toEqual(['v'])
      }
      const clockOffset = html.indexOf('clock.js')
      expect(clockOffset).toBeGreaterThan(0)
      expect(clockOffset).toBeLessThan(html.indexOf('<link rel="stylesheet"'))
    }
  })
})

it('keeps standalone HTML and Canvas studies on the shared clock without loading the iframe player', () => {
  for (const path of standalonePaths) {
    const html = read(path)
    const urls = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map(match => new URL(match[1], 'https://waytoai.cn/motion-prompt/' + path))
    const clocks = urls.filter(url => url.pathname === '/motion-prompt/lucian/clock.js')
    expect(clocks, path + ' shared clock').toHaveLength(1)
    expect(clocks[0].searchParams.get('v')).toBe(version('lucian/clock.js'))
    expect(urls.some(url => url.pathname === '/motion-prompt/components/frame.js')).toBe(false)
    expect(html.indexOf('clock.js')).toBeLessThan(html.indexOf('<style'))
  }
})
