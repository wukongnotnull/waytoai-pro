import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { galleryData, galleryLocales } from '../../src/site/motion-prompt/gallery-data.js'
const dist = resolve('.audit/motion-loading/scoped-build/dist')
const results = []
for (const locale of galleryLocales) {
  const data = galleryData(locale)
  const path = (locale === 'zh-CN' ? '' : locale + '/') + 'motion-prompt/index.html'
  const html = await readFile(resolve(dist, path), 'utf8')
  assert.ok(html.includes('src="' + data.entry.url + '"'))
  assert.ok(!html.includes('id="mp-detail-messages"'))
  for (const asset of data.assets) assert.equal(await readFile(resolve(dist, 'motion-prompt/data', asset.path), 'utf8'), asset.content)
  results.push({ locale, path, entries: data.index.elements.length, assets: data.assets.length, htmlBytes: Buffer.byteLength(html), indexBytes: Buffer.byteLength(data.entry.content) })
}
await writeFile(resolve(dist, '../validation.json'), JSON.stringify({ results }, null, 2))
console.log(JSON.stringify({ pages: results.length, assets: results.reduce((n, r) => n + r.assets, 0), status: 'passed' }))
