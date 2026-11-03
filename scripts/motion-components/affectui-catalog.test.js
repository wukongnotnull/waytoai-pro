import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {expect,it} from 'vitest'
import {affectuiSamples} from './affectui-catalog.mjs'

it('every affectUI purpose path resolves in the real gallery taxonomy before bootstrap',()=>{
 const context={window:{}}
 vm.runInNewContext(readFileSync('public/motion-prompt/assets/taxonomy-data.js','utf8'),context)
 for(const sample of affectuiSamples){
  let siblings=context.window.MP_TAXONOMY.tree
  for(const slug of sample.taxonomy){
   const node=siblings.find(node=>node.slug===slug)
   expect(node,`${sample.id}: unknown purpose path ${sample.taxonomy.join('/')}`).toBeTruthy()
   siblings=node?.children??[]
  }
 }
})
