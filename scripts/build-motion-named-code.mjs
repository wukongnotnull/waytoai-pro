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
  let displayed = code.replace(/lucian(?:labs| labs|-labs)?/gi, word => word === word.toUpperCase() ? 'EXAMPLE' : word[0] === word[0].toUpperCase() ? 'Example' : 'example')
  if (/^(camera|camera2)$/.test(e.pack)) {
    displayed = '// Anime scene: load /motion-prompt/assets/scene.js and await MP_SCENE.ready.\n// Sky image: /motion-prompt/scenes/anime-sky.webp. Buildings and upright trees are drawn by the scene helper. Frame: 640x360 (16:9).\n' + '// Site character layer: load /motion-prompt/assets/character.js and await MP_CHARACTER.ready.\n// Transparent six-view asset: /motion-prompt/characters/young-man-six-views.webp (owner-supplied, separate from code MIT).\n' + displayed
      .replace(/539x208|539×208/g,'640x360')
      .replace('person: { x, z: 7.5, walk: u * 7 }','person: { x, z: 7.5, walk: u * 7, heading: Math.PI / 2 }')
      .replace('person: { x: px, z: pz, walk: p * 30 }','person: { x: px, z: pz, walk: p * 30, heading: Math.PI }')
      .replace('    person(kk, 1);','    if (person(kk, 1)) return;')
  }
  writeFileSync(base+'code/'+ref+'.txt',displayed.replace(/[ \t]+$/gm,''))
}
console.log('Built '+refs.size+' named reference files')
