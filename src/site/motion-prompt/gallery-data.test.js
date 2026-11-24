import { describe, expect, it } from 'vitest'
import { JSDOM } from 'jsdom'
import { renderMotionPromptBody } from './build-landing.js'
import { readFileSync } from 'node:fs'
import { galleryData, galleryAssetPaths } from './gallery-data.js'
import { contentVersion } from '../content-version.js'
import { legacyGalleryHtml } from './gallery-test-helpers.js'

describe('lightweight gallery entry', () => {
  it.each(['zh-CN', 'zh-TW', 'en'])('loads a versioned index without eager detail catalogs in %s', locale => {
    const dom = new JSDOM(renderMotionPromptBody(locale).html)
    try {
      const d = dom.window.document
      const scripts = [...d.querySelectorAll('script[src]')].map(s => s.getAttribute('src'))
      expect(scripts.some(src => /^\/motion-prompt\/data\/[^/]+\/index\.[a-f0-9]{12}\.js$/.test(src))).toBe(true)
      expect(scripts.some(src => /\/(catalog|lucian-catalog|components-catalog|shotcraft-catalog|chronology|taxonomy-data)\.js/.test(src))).toBe(false)
      expect(d.querySelector('#mp-detail-messages')).toBeNull()
      expect(d.querySelector('#mp-detail-guides')).toBeNull()
    } finally { dom.window.close() }
  })
})

it.each(['zh-CN', 'zh-TW', 'en'])('preserves original cross-language search and representative complete prompts (%s)', locale => {
  const old = new JSDOM(`<html lang="${locale}">${legacyGalleryHtml(locale)}</html>`, { url: 'https://waytoai.cn/motion-prompt', runScripts: 'outside-only' })
  const current = new JSDOM(`<html lang="${locale}">${renderMotionPromptBody(locale).html}</html>`, { url: 'https://waytoai.cn/motion-prompt', runScripts: 'outside-only' })
  const read = name => readFileSync(new URL('../../../public/motion-prompt/assets/' + name + '.js', import.meta.url), 'utf8')
  try {
    for (const name of ['catalog', 'lucian-catalog', 'components-catalog', 'shotcraft-catalog', 'adapter', 'taxonomy-data', 'taxonomy']) old.window.eval(read(name))
    const data = galleryData(locale)
    current.window.eval(data.entry.content)
    for (const name of ['adapter', 'taxonomy']) current.window.eval(read(name))
    const result = (w, q) => w.MP_CATALOG.elements.filter(e => w.MP_FILTER.matches(e, { q, path: [] })).map(e => e.ref)
    for (const query of ['', 'button', '背景', '背景色', '波浪', 'background-color', '3D', 'ドラッグ', 'desplazamiento', 'hover card', 'country', '状态', 'shift+enter']) expect(result(current.window, query), query).toEqual(result(old.window, query))
    for (const id of ['001', '097', '121', 'L201', 'L373', 'V001', 'K001', 'S001']) {
      const legacy = old.window.MP_CATALOG.elements.find(e => e.id === id)
      const index = data.index.elements.find(e => e.id === id)
      const detail = JSON.parse(data.assets.find(a => a.url === index.detailUrl).content)
      expect(index.summary).toBeUndefined()
      expect(index.usage).toBeUndefined()
      expect(detail.provenance).toEqual(legacy.provenance)
      expect(current.window.MP_PROMPT(detail, 'Examples', locale)).toBe(old.window.MP_PROMPT(legacy, 'Examples', locale))
    }
  } finally { old.window.close(); current.window.close() }
})

it('emits addressable immutable assets derived from their exact content', () => {
  const paths = galleryAssetPaths()
  expect(new Set(paths.map(p => p.params.asset)).size).toBe(paths.length)
  for (const locale of ['zh-CN', 'zh-TW', 'en']) {
    const data = galleryData(locale)
    expect(data.assets).toHaveLength(data.index.elements.length + 1)
    for (const asset of data.assets) expect(asset.path).toContain('.' + contentVersion(asset.content) + '.')
    expect(data.index.elements.every(e => data.assets.some(a => a.url === e.detailUrl))).toBe(true)
  }
})
