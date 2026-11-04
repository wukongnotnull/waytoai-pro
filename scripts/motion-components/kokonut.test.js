import {expect,it} from 'vitest'
import {kokonutSamples,kokonutSettings} from './kokonut-catalog.mjs'
const expected=['amount-pad','tip-selector','seat-map','spending-ring','save-button','ai-token-alternatives','ai-diff-review','ai-branches','slot-picker','location-picker']
it('delivers ten reviewed independent Kokonut interfaces with existing classification and complete content',()=>{
 const historical=kokonutSamples.filter(sample=>expected.includes(sample.slug))
 expect(historical.map(x=>x.slug)).toEqual(expected)
 expect(new Set(historical.map(x=>x.id)).size).toBe(10)
 for(const [i,s] of historical.entries()){
  expect(s.pack).toBe('kokonut');expect(s.id).toBe('K'+String(i+1).padStart(3,'0'))
  expect(s.path).toBe('components/kokonutui/'+s.slug+'.tsx');expect(s.export).toMatch(/Demo$/)
  expect(s.taxonomy).toHaveLength(2)
  for(const field of ['name','meaning','use'])for(const lang of ['zh-CN','zh-TW','en'])expect(s[field][lang].length).toBeGreaterThan(8)
  expect(kokonutSettings[s.slug]).toEqual(s.parameters)
  expect(JSON.stringify(s.parameters)).not.toMatch(/https?:\/\//)
 }
})
