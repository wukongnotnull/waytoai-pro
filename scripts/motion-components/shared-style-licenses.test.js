import {it,expect} from 'vitest'
import {readFileSync} from 'node:fs'
it('preserves every upstream shared stylesheet license in all complete exports and local license links',()=>{
 const entries=JSON.parse(readFileSync('public/motion-prompt/components/catalog.json','utf8'))
 const notices=['velora','fluid','magicui','animata'].map(pack=>({pack,text:readFileSync('scripts/vendor/motion-components/'+pack+'/LICENSE','utf8').trim()}))
 notices.push({pack:'tailwindcss',text:readFileSync('node_modules/tailwindcss/LICENSE','utf8').trim()})
 const sharedStylePacks=new Set(['velora','fluid','libraries','magicui','primitives','movin','fancy','kokonut','affectui','smoothui','animata'])
 const missing=[]
 for(const e of entries){
  const code=readFileSync('public'+e.codeUrl,'utf8').split('===== LICENSES.txt =====\n')[1]||''
  const local=readFileSync('public'+e.licenseUrl,'utf8').trim()
  if(!code.includes(local))missing.push(e.ref+':export:primary-license')
  if(!sharedStylePacks.has(e.pack))continue
  for(const n of notices){if(!code.includes(n.text))missing.push(e.ref+':export:'+n.pack);if(!local.includes(n.text))missing.push(e.ref+':local-license:'+n.pack)}
 }
 expect(missing,'The complete shared CSS is included in every export, so its actual upstream notices must accompany each copy').toEqual([])
})
