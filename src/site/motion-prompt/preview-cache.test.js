import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const base = new URL('../../../public/motion-prompt/', import.meta.url)
const read = path => readFileSync(new URL(path, base), 'utf8')
const version = path => createHash('sha256').update(readFileSync(new URL(path, base))).digest('hex').slice(0, 12)
const componentPaths = JSON.parse(read('components/catalog.json')).map(entry => entry.previewUrl.replace('/motion-prompt/', ''))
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
