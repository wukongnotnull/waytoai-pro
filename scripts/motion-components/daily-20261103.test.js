import {it,expect} from 'vitest'
import {readFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {samples} from './catalog.mjs'
const expected={movin:['histogram','convert','natural-date','domain','strength','code-slots','date-range','dial-time','xy-pad','calc','scrub','angle','redact','chips','match','query','combination','haiku'],fancy:['elastic-line','screensaver']}
it('contains twenty distinct daily effects without changing historical identities',()=>{
 const added=samples.filter(e=>expected[e.pack]?.includes(e.slug));expect(added).toHaveLength(20)
 expect(new Set(samples.map(e=>e.id)).size).toBe(samples.length)
 expect(new Set(samples.map(e=>e.pack+'--'+e.slug)).size).toBe(samples.length)
})
it('locks new original Git inputs with complete licenses and per-file import identities',()=>{
 const lock=JSON.parse(readFileSync('scripts/motion-components/input-lock.json'))
 for(const pack of Object.keys(expected)){
  expect(lock.sources[pack]).toBeTruthy();if(!lock.sources[pack])continue
  const root='scripts/vendor/motion-components/'+pack
  expect(existsSync(root+'/imported-files.json')).toBe(true);if(!existsSync(root+'/imported-files.json'))continue
  const audit=JSON.parse(readFileSync(root+'/imported-files.json'))
  expect(audit.ref).toBe(lock.sources[pack].ref)
  for(const f of audit.files){expect(lock.sources[pack].paths).toContain(f.source);expect(f.originalSha256).toMatch(/^[a-f0-9]{64}$/);expect(createHash('sha256').update(readFileSync(root+'/'+f.target)).digest('hex')).toBe(f.sha256)}
  expect(readFileSync(root+'/LICENSE','utf8')).toContain('Permission is hereby granted')
 }
})
it('exports real localized components with the actual license type and complete projects',()=>{
 const entries=JSON.parse(readFileSync('public/motion-prompt/components/catalog.json'))
 for(const [pack,slugs]of Object.entries(expected))for(const slug of slugs){
  const e=entries.find(e=>e.ref===pack+'--'+slug);expect(e).toBeTruthy();if(!e)continue
  expect(e.license).toBe(pack==='movin'?'MIT-0':'MIT')
  for(const lang of ['zh-CN','zh-TW','en'])for(const key of ['name','meaning','use','spec'])expect(e[key][lang]).toBeTruthy()
  const code=readFileSync('public'+e.codeUrl,'utf8');expect(code).toContain(e.source.upstreamRef);expect(code).toContain('===== package.json =====');expect(code).toContain('===== LICENSES.txt =====');expect(code).toContain('SIL OPEN FONT LICENSE')
  expect(readFileSync('public'+e.previewUrl,'utf8')).not.toMatch(/(?:src|href)="https?:/)
 }
})
it('retains npm dependency license texts when node_modules is a shared installation',()=>{
 const text=readFileSync('public/motion-prompt/components/licenses/third-party.txt','utf8')
 expect(text).toContain('react@');expect(text).toContain('react-dom@');expect(text).toContain('Permission is hereby granted')
})
