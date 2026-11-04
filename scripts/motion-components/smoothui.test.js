import {expect,it} from 'vitest'
import {existsSync,readFileSync} from 'node:fs'
import vm from 'node:vm'
const file=new URL('./smoothui-catalog.mjs',import.meta.url)
const {smoothuiSamples=[],smoothuiSettings={}}=existsSync(file)?await import('./smoothui-catalog.mjs'):{}
const expected=['pinned-list','duration-picker','emoji-reaction','vector-editor-toolbar','wallet-card','dither-chart','contribution-graph','book','music-toggle','swap-panel']
const historicalSamples=smoothuiSamples.filter(e=>expected.includes(e.slug))
it('provides ten reviewed distinct functional SmoothUI entries',()=>{
 expect(historicalSamples.map(e=>e.slug)).toEqual(expected)
 const context={window:{}};vm.runInNewContext(readFileSync('public/motion-prompt/assets/taxonomy-data.js','utf8'),context)
 const tree=context.window.MP_TAXONOMY.tree
 for(const [i,s] of smoothuiSamples.entries()){
  expect(s.pack).toBe('smoothui');if(expected.includes(s.slug))expect(s.id).toBe('S'+String(expected.indexOf(s.slug)+1).padStart(3,'0'))
  expect(s.path).toBe('packages/smoothui/components/'+s.slug+'/index.tsx')
  expect(tree.find(e=>e.slug===s.taxonomy[0])?.children.some(e=>e.slug===s.taxonomy[1])).toBe(true)
  for(const field of ['name','meaning','use'])for(const lang of ['zh-CN','zh-TW','en'])expect(s[field][lang].length).toBeGreaterThan(7)
  expect(smoothuiSettings[s.slug]).toEqual(s.parameters)
  expect(JSON.stringify(s.parameters)).not.toMatch(/https?:\/\//)
 }
})
it('does not split graphical variants or use a source-only taxonomy',()=>{
 expect(smoothuiSamples.filter(e=>e.component==='DitherChart')).toHaveLength(1)
 expect(new Set(historicalSamples.map(e=>e.id)).size).toBe(10)
})

it('keeps the calendar date and supplied value at local midnight in Asia/Shanghai',async()=>{
 const {transformSync}=await import('esbuild')
 const source=readFileSync('scripts/vendor/motion-components/smoothui/packages/smoothui/components/contribution-graph/index.tsx','utf8')
 const js=transformSync(source,{loader:'tsx'}).code
 const body=js.match(/const createDayData = [\s\S]*?\n};/)[0]
 const level=js.match(/const LEVEL_0 = [^;]+;/)[0]
 const createDayData=Function(level+'\n'+body+';return createDayData')()
 const old=process.env.TZ
 try{process.env.TZ='Asia/Shanghai';expect(createDayData(new Date(2026,0,1),[{date:'2026-01-01',count:3,level:3}])).toEqual({date:'2026-01-01',count:3,level:3})}
 finally{if(old===undefined)delete process.env.TZ;else process.env.TZ=old}
})
