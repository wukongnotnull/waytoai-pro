// Name-based reference code for the Motion Prompt page; original vendor assets remain intact.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import vm from 'node:vm'
const base='public/motion-prompt/'
const context=vm.createContext({window:{}})
for(const name of ['catalog','lucian-catalog']) vm.runInContext(readFileSync(base+'assets/'+name+'.js','utf8'),context)
mkdirSync(base+'code',{recursive:true})
const refs=new Set()
for(const e of context.window.MP_CATALOG.elements){
  const ref=e.pack+'--'+e.slug
  if(refs.has(ref)) throw new Error('Duplicate sample name: '+ref)
  refs.add(ref)
  const path=e.renderer==='dom'?'lucian/code/'+e.no+'.txt':'api/v1/en/e/'+e.id+'.txt'
  const code=readFileSync(base+path,'utf8')
    .replace(/Motion Prompt #\d+/g,'Motion Prompt — '+e.name.en)
    .replace(/Lucian UX\/UI Prompt #\d+/g,'Web Motion — '+e.name.en)
    .replace(/ · element \d+/g,'')
    .replace(/ID: \d+ · /g,'')
    .replace(/^\/\/ @element \d+\s*$/gm,'')
    .replace(/https:\/\/showheyohtaki.github.io\/motion-prompt\/#\d+/g,'https://waytoai.cn/motion-prompt#'+ref)
    .replace(/https:\/\/lucianlabs.dev\/uxui-prompt\/#\d+/g,'https://waytoai.cn/motion-prompt#'+ref)
  const displayed = code.replace(/lucian(?:labs| labs|-labs)?/gi, word => word === word.toUpperCase() ? 'EXAMPLE' : word[0] === word[0].toUpperCase() ? 'Example' : 'example')
  writeFileSync(base+'code/'+ref+'.txt',displayed)
}
console.log('Built '+refs.size+' named reference files')
