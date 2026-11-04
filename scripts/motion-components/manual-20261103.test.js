import {it,expect} from 'vitest'
import {readFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import vm from 'node:vm'
import {samples} from './catalog.mjs'
const expected={kokonut:['amount-pad','tip-selector','seat-map','spending-ring','save-button','ai-token-alternatives','ai-diff-review','ai-branches','slot-picker','location-picker'],affectui:['decision-inbox','email-draft','smart-recommendation','comment-thread','tool-call-card','message-actions','filter-menu','notification-stack','tips-panel','layer-stack']}
const refs=Object.entries(expected).flatMap(([p,slugs])=>slugs.map(s=>p+'--'+s))
const lock=JSON.parse(readFileSync('scripts/motion-components/input-lock.json'))
it('locks both reviewed public MIT source scopes and byte-audited import adaptations',()=>{
 for(const [pack,slugs] of Object.entries(expected)){
  expect(lock.sources[pack],pack).toBeTruthy()
  const audit=JSON.parse(readFileSync('scripts/vendor/motion-components/'+pack+'/imported-files.json'))
  expect(audit.ref).toBe(lock.sources[pack].ref)
  expect(audit.files.length).toBeGreaterThanOrEqual(slugs.length+1)
  for(const file of audit.files){expect(lock.sources[pack].paths).toContain(file.source);expect(file.originalSha256).toMatch(/^[a-f0-9]{64}$/);expect(createHash('sha256').update(readFileSync('scripts/vendor/motion-components/'+pack+'/'+file.target)).digest('hex')).toBe(file.sha256)}
 }
})
it('adds precisely the twenty reviewed distinct entries with real three-language contracts',()=>{
 const actual=samples.filter(e=>refs.includes(e.pack+'--'+e.slug))
 expect(actual.map(e=>e.pack+'--'+e.slug).sort()).toEqual(refs.toSorted())
 expect(new Set(samples.map(e=>e.id)).size).toBe(samples.length)
 for(const e of actual){expect(e.triggers.length).toBeGreaterThan(0);expect(e.taxonomy.length).toBeGreaterThanOrEqual(2);expect(e.parameters).toBeTypeOf('object');for(const field of ['name','meaning','use'])for(const lang of ['zh-CN','zh-TW','en'])expect(e[field][lang].length).toBeGreaterThan(8)}
})
it('delivers real local previews, complete named engineering exports and exact source provenance',()=>{
 const catalog=JSON.parse(readFileSync('public/motion-prompt/components/catalog.json'))
 expect(catalog.filter(e=>refs.includes(e.ref))).toHaveLength(20)
 for(const e of catalog.filter(e=>refs.includes(e.ref))){expect(e.source.upstreamRef).toBe(lock.sources[e.pack].ref);expect(e.license).toBe('MIT');expect(e.attribution).toMatch(/202[56]/);expect(existsSync('public'+e.previewUrl)).toBe(true);const code=readFileSync('public'+e.codeUrl,'utf8');for(const text of ['===== package.json =====','===== index.html =====','===== vite.config.js =====','===== preview.css =====','===== LICENSES.txt =====',e.source.upstreamRef,'Inter Variable','SIL OPEN FONT LICENSE'])expect(code).toContain(text);expect(readFileSync('public'+e.licenseUrl,'utf8')).toMatch(/Permission is hereby granted/)}
})
it('keeps all seven previous immutable source commits unchanged',()=>{
 const old={velora:'a07bcc129b45eeed3fc070357a6a74b876d96159',fluid:'200b4534f18ab8ac25c8f623f552a2e6f1284646',libraries:'bad63221ebafa08d830586aa1721ecbd4ea02fcb',magicui:'cb679056c9a8dd92598fee0299ba1af14ec1482f',primitives:'120f64f6ca60348e251f929e9c81f11ccbe45eda',movin:'1f39ba4f4debacdbede03d66897f5b11fe241ce9',fancy:'f9f62c61207b2dd3210476dd98af3c9a5be24094'}
 for(const [pack,ref] of Object.entries(old))expect(lock.sources[pack].ref).toBe(ref)
})

it('uses only real legal taxonomy paths so the parent gallery can initialize',()=>{
 const w={};w.window=w;vm.runInNewContext(readFileSync('public/motion-prompt/assets/taxonomy-data.js','utf8'),w)
 for(const e of samples){let siblings=w.MP_TAXONOMY.tree;for(const slug of e.taxonomy){const n=siblings.find(n=>n.slug===slug);expect(n,e.id+' '+e.taxonomy.join('/')).toBeTruthy();siblings=n.children||[]}}
})

it('declares the actual shared MotionConfig dependency in standalone engineering exports',()=>{
 const entries=JSON.parse(readFileSync('public/motion-prompt/components/catalog.json'));
 for(const e of entries.filter(e=>refs.includes(e.ref))){const code=readFileSync('public'+e.codeUrl,'utf8');const json=code.split('===== package.json =====\n')[1].split('===== index.html =====')[0].trim();const pkg=JSON.parse(json);expect(code).toContain('MotionConfig');expect(pkg.dependencies.motion,e.ref+' shared mount.tsx runtime').toMatch(/^\d+\.\d+\.\d+/)}
})
