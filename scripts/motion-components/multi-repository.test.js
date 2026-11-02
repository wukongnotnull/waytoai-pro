import {it,expect} from 'vitest'
import {readFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {samples} from './catalog.mjs'
const read=p=>readFileSync(p,'utf8'),lock=JSON.parse(read('scripts/motion-components/input-lock.json'))
const expected={magicui:['glyph-matrix','flickering-grid','light-rays','warp-background','meteors','line-shadow-text','interactive-hover-button','animated-circular-progress-bar','file-tree','animated-subscribe-button','cool-mode','sparkles-text','retro-grid'],primitives:['text-morph','sliding-number','toolbar-dynamic','toolbar-expandable','morphing-popover','progressive-blur','text-shimmer-wave']}
it('adds twenty distinct reviewed effects from two additional pinned repositories',()=>{
  // This historical batch remains twenty; later effects in these packs are allowed.
  const entries=samples.filter(e=>expected[e.pack]?.includes(e.slug))
  expect(entries).toHaveLength(20)
  for(const [pack,slugs] of Object.entries(expected)){
    expect(lock.sources[pack]?.ref).toMatch(/^[a-f0-9]{40}$/)
    expect(entries.filter(e=>e.pack===pack).map(e=>e.slug).sort()).toEqual([...slugs].sort())
  }
  expect(new Set(samples.map(e=>e.id)).size).toBe(samples.length)
  expect(new Set(samples.map(e=>e.pack+'--'+e.slug)).size).toBe(samples.length)
})
it('preserves raw Git import records, adapted file digests, selected dependency closure and licenses',()=>{
  for(const pack of Object.keys(expected)){
    const base='scripts/vendor/motion-components/'+pack
    expect(existsSync(base+'/imported-files.json')).toBe(true)
    if(!existsSync(base+'/imported-files.json'))continue
    const audit=JSON.parse(read(base+'/imported-files.json'))
    expect(audit.ref).toBe(lock.sources[pack].ref)
    expect(audit.files.length).toBeGreaterThan(expected[pack].length)
    for(const file of audit.files){
      expect(file.originalSha256).toMatch(/^[a-f0-9]{64}$/)
      expect(lock.sources[pack].paths).toContain(file.source)
      expect(createHash('sha256').update(readFileSync(base+'/'+file.target)).digest('hex')).toBe(file.sha256)
      expect(file.adaptation).toBeTruthy()
    }
    expect(read(base+'/LICENSE')).toContain('Permission is hereby granted')
  }
})
it('generates parameter-matched multilingual prompts, isolated local previews and complete rebuilds',()=>{
  const generated=JSON.parse(read('public/motion-prompt/components/catalog.json'))
  for(const [pack,slugs] of Object.entries(expected))for(const slug of slugs){
    const entry=generated.find(e=>e.ref===pack+'--'+slug)
    expect(entry,pack+'--'+slug).toBeTruthy();if(!entry)continue
    expect(entry.parameters).toBeTruthy()
    for(const lang of ['zh-CN','zh-TW','en'])for(const field of ['name','meaning','use'])expect(entry[field][lang]).toBeTruthy()
    const html=read('public'+entry.previewUrl),code=read('public'+entry.codeUrl)
    expect(html).not.toMatch(/(?:src|href)="https?:/)
    expect(code).toContain(entry.source.upstreamRef)
    expect(code).toContain('===== LICENSES.txt =====')
    expect(code).toContain('===== scripts/motion-components/'+pack+'.tsx =====')
    expect(code).toContain(pack==='primitives'?'"react-use-measure"':'"@radix-ui/react-accordion"')
    expect(code).toContain(JSON.stringify(entry.parameters))
  }
})
it('includes the embedded Inter font permission in every new reference project',()=>{
  for(const pack of Object.keys(expected))for(const slug of expected[pack]){
    const path='public/motion-prompt/code/'+pack+'--'+slug+'.txt'
    expect(read(path)).toContain('SIL OPEN FONT LICENSE')
  }
})
