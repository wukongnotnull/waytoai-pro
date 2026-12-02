import {it,expect} from 'vitest'
import {JSDOM} from 'jsdom'
import {readFileSync,readdirSync,existsSync} from 'node:fs'
import vm from 'node:vm'
import {galleryData} from '../../src/site/motion-prompt/gallery-data.js'
const read=p=>readFileSync(p,'utf8')
const catalog=JSON.parse(read('public/motion-prompt/components/shotcraft/catalog.json'))
it('emits valid local SVG illustrations, including labels with XML metacharacters',()=>{
  const dom=new JSDOM(),parser=new dom.window.DOMParser()
  for(const name of readdirSync('public/motion-prompt/components/shotcraft/textures/live')){
    const source=read('public/motion-prompt/components/shotcraft/textures/live/'+name)
    expect(parser.parseFromString(source,'image/svg+xml').querySelector('parsererror'),name).toBeNull()
    expect(source).not.toMatch(/video-shotcraft|Vincentwei1021/i)
  }
  dom.window.close()
})
it('publishes every new item in all three lightweight indexes with a valid existing category and complete detail',()=>{
  const context={window:{}};vm.runInNewContext(read('public/motion-prompt/assets/taxonomy-data.js'),context)
  const paths=context.window.MP_TAXONOMY.tree.flatMap(p=>p.children.map(c=>p.slug+'/'+c.slug))
  for(const locale of ['zh-CN','zh-TW','en']){
    const data=galleryData(locale)
    expect(data.index.elements.filter(e=>e.pack==='shotcraft')).toHaveLength(150)
    for(const e of data.index.elements.filter(e=>e.pack==='shotcraft')){
      expect(paths).toContain(e.taxonomy.path.join('/'))
      const detail=JSON.parse(data.assets.find(a=>a.url===e.detailUrl).content)
      for(const field of ['name','meaning','use','ask','spec'])expect(detail[field][locale].length).toBeGreaterThan(0)
      expect(detail.source.upstreamRef).toBe('59f3e9b9e936ff2bce0e18446226d770a3f2f61f')
      expect(detail.provenance.license).toContain('Apache-2.0')
      expect(detail.provenance.license).toContain('Remotion License')
    }
  }
})
it('exports each exact composition and dependency closure, keeping attribution separate from demo copy',()=>{
  const licenses=read('public/motion-prompt/components/licenses/shotcraft.txt')
  expect(licenses).toContain('@remotion/motion-blur 4.0.484\n\nLicense declaration: MIT')
  expect(licenses).toContain('Template: https://github.com/spdx/license-list-data/blob/v3.26.0/text/MIT.txt')
  for(const e of catalog){
    expect(existsSync('public'+e.previewUrl)).toBe(true)
    const code=read('public'+e.codeUrl)
    expect(code).toContain('===== scripts/vendor/motion-shotcraft/'+e.path+' =====')
    expect(code).toContain('durationInFrames:'+e.durationInFrames)
    expect(code).toContain('===== package.json =====')
    expect(code).toContain('===== LICENSES.txt =====')
    expect(code).toContain('Copyright 2026 Wei Yihao')
    expect(code).toContain('Remotion License')
    expect(code).toContain('"4.0.484"')
    const source=read('scripts/vendor/motion-shotcraft/'+e.path)
    expect(source).not.toMatch(/\bvideo-shotcraft\b|\bshotcraft\b|Vincentwei1021/i)
  }
})
