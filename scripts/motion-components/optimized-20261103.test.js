import {it,expect} from 'vitest'
import {readFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {samples} from './catalog.mjs'
import {createValidationPlan} from '../motion-automation/validation-plan.mjs'

const packs=['smoothui','animata']
const lock=()=>JSON.parse(readFileSync('scripts/motion-components/input-lock.json'))
it('adds at least twenty reviewed entries from the two independently reviewed sources',()=>{
 const entries=samples.filter(e=>packs.includes(e.pack))
 expect(entries.length).toBeGreaterThanOrEqual(20)
 expect(new Set(entries.map(e=>e.pack)).size).toBe(2)
 expect(new Set(samples.map(e=>e.id)).size).toBe(samples.length)
 for(const e of entries)for(const key of ['name','meaning','use'])for(const lang of ['zh-CN','zh-TW','en']){
  const minimumLength=key==='name'&&lang!=='en'?3:8
  expect(e[key]?.[lang]?.length,e.slug+' '+key+' '+lang).toBeGreaterThan(minimumLength)
 }
})
it('binds the new imported bytes and complete public engineering exports to immutable source scopes',()=>{
 for(const pack of packs){
  const source=lock().sources[pack];expect(source,pack).toBeTruthy()
  const manifest=JSON.parse(readFileSync('scripts/vendor/motion-components/'+pack+'/imported-files.json'))
  expect(manifest.ref).toBe(source.ref)
  for(const file of manifest.files){expect(source.paths).toContain(file.source);expect(file.originalSha256).toMatch(/^[a-f0-9]{64}$/);expect(createHash('sha256').update(readFileSync('scripts/vendor/motion-components/'+pack+'/'+file.target)).digest('hex')).toBe(file.sha256)}
 }
 const entries=JSON.parse(readFileSync('public/motion-prompt/components/catalog.json')).filter(e=>packs.includes(e.pack))
 expect(entries.length).toBeGreaterThanOrEqual(20)
 for(const e of entries){expect(existsSync('public'+e.previewUrl)).toBe(true);const code=readFileSync('public'+e.codeUrl,'utf8');for(const text of ['===== package.json =====','===== index.html =====','===== vite.config.js =====','===== preview.css =====','===== LICENSES.txt =====',e.source.upstreamRef,'SIL OPEN FONT LICENSE'])expect(code,e.ref).toContain(text);expect(readFileSync('public'+e.licenseUrl,'utf8')).toContain('Permission is hereby granted')}
})
it('plans complete daily checks for new source handlers without silently treating them as unsupported',()=>{
 const catalog=packs.map(pack=>({pack,slug:'fixture',ref:pack+'--fixture'}))
 const plan=createValidationPlan({before:[],after:catalog,changedPaths:[],base:'fixture'})
 expect(plan.dailyRefs).toEqual(catalog.map(e=>e.ref))
 expect(plan.additionalChecksRequired).toEqual([])
})
