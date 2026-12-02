import {expect,it} from 'vitest'
import {existsSync,readFileSync} from 'node:fs'
import vm from 'node:vm'

it('delivers ten independent reviewed Animata behaviors with reproducible parameters and three languages',async()=>{
 expect(existsSync(new URL('./animata-catalog.mjs',import.meta.url)),'The Animata delivery catalog must exist').toBe(true)
 const {animataSamples,animataSettings}=await import('./animata-catalog.mjs')
 const original=animataSamples.filter(x=>/^N00[1-9]$|^N010$/.test(x.id))
 expect(original.map(x=>x.slug)).toEqual(['water-tracker','survey-card','reminder-scheduler','calendar-widget','score-card','team-clock','gooey-tabs','sibling-focus-nav','ring-chart','boids-ecosystem'])
 expect(new Set(original.map(x=>x.id)).size).toBe(10)
 for(const [i,e] of animataSamples.entries()){
  expect(e.id).toBe('N'+String(i+1).padStart(3,'0'));expect(e.pack).toBe('animata')
  expect(e.path).toMatch(/^animata\/.+\.tsx$/);expect(e.taxonomy).toHaveLength(2)
  for(const key of ['name','meaning','use'])for(const lang of ['zh-CN','zh-TW','en']){
   const minimumLength=key==='name'&&lang!=='en'?3:8
   expect(e[key][lang].length).toBeGreaterThan(minimumLength)
  }
  expect(animataSettings[e.slug]).toEqual(e.parameters)
  expect(JSON.stringify(e.parameters)).not.toMatch(/https?:\/\//)
 }
 const source=readFileSync(new URL('./animata.tsx',import.meta.url),'utf8')
 for(const e of animataSamples){const module=e.export.startsWith('Fifty')?readFileSync(new URL('./fifty-animata.tsx',import.meta.url),'utf8'):source;expect(module).toContain('export function '+e.export+'(')}
})

it('uses actual paths in the current taxonomy tree rather than guessed category names',async()=>{
 const context={window:{}}
 vm.runInNewContext(readFileSync(new URL('../../public/motion-prompt/assets/taxonomy-data.js',import.meta.url),'utf8'),context)
 const {animataSamples}=await import('./animata-catalog.mjs')
 for(const sample of animataSamples){
  let nodes=context.window.MP_TAXONOMY.tree
  for(const slug of sample.taxonomy){
   const node=nodes.find(node=>node.slug===slug)
   expect(node,sample.id+' '+sample.taxonomy.join('/')).toBeTruthy()
   nodes=node?.children||[]
  }
 }
})

it('classifies the simultaneous goal progress rings by their delivered metrics purpose',async()=>{
 const {animataSamples}=await import('./animata-catalog.mjs')
 expect(animataSamples.find(sample=>sample.slug==='ring-chart').taxonomy).toEqual(['data','metrics'])
})
