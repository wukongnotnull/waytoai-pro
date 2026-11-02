// Name-based reference code for the Motion Prompt page; original vendor assets remain intact.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import vm from 'node:vm'
const base='public/motion-prompt/'
const context=vm.createContext({window:{}})
for(const name of ['catalog','lucian-catalog']) vm.runInContext(readFileSync(base+'assets/'+name+'.js','utf8'),context)
mkdirSync(base+'code',{recursive:true})
const localeContext = vm.createContext({window:{}, document:{documentElement:{lang:'en'}}})
vm.runInContext(readFileSync(base+'assets/canvas-i18n.js','utf8'), localeContext)
const canvasTextSources = localeContext.window.MP_CANVAS_I18N.sources
const photoRuntime = readFileSync(base + 'packs/photo/pack.js', 'utf8')
const photoKitPath = base + 'api/v1/kit/photo.js'
const photoHeader = readFileSync(photoKitPath, 'utf8').split('// @kit')[0].replace(/^\s*const mp(?:Text|Font).*\n/gm, '')
const photoHelpers = photoRuntime.split('  // @kit\n')[1].split('  const CELLS = [];')[0].replace(/^  /gm, '')
writeFileSync(photoKitPath, photoHeader + '// @kit\n' + photoHelpers + 'const CELLS = [];\n')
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
  if (e.pack === 'photo') {
    const runtime = readFileSync(base + 'packs/photo/pack.js', 'utf8')
    const cell = runtime.match(new RegExp('CELLS\\[' + (+e.no - 1) + '\\] = cell\\([\\s\\S]*?(?=\\n  // @(?:element|end))'))[0].trim()
    displayed = '// Site photo subject: load /motion-prompt/assets/character.js and await MP_CHARACTER.ready.\n// Character: /motion-prompt/characters/young-man-six-views.webp (owner-supplied; separate from code MIT).\n// The site uses this character with the selected photo look; original geometry specifications describe the source pictogram.\n' + displayed.replace(/CELLS\[\d+\] = cell\([\s\S]*$/, () => cell + '\n')
  }
  if (/^(camera|camera2)$/.test(e.pack)) {
    displayed = '// Anime scene: load /motion-prompt/assets/scene.js and await MP_SCENE.ready.\n// Sky image: /motion-prompt/scenes/anime-sky.webp. Buildings and upright trees are drawn by the scene helper. Frame: 640x360 (16:9).\n' + '// Site character layer: load /motion-prompt/assets/character.js and await MP_CHARACTER.ready.\n// Transparent six-view asset: /motion-prompt/characters/young-man-six-views.webp (owner-supplied, separate from code MIT).\n' + displayed
      .replace(/539x208|539×208/g,'640x360')
      .replace('person: { x, z: 7.5, walk: u * 7 }','person: { x, z: 7.5, walk: u * 7, heading: Math.PI / 2 }')
      .replace('person: { x: px, z: pz, walk: p * 30 }','person: { x: px, z: pz, walk: p * 30, heading: Math.PI }')
      .replace('    person(kk, 1);','    if (person(kk, 1)) return;')
  }
  // The close-up subject is foreground; only the background receives blurBg.
  if (e.id === '184') displayed = displayed.replace('    }]]', '    }, true]]')
  if (e.renderer !== 'dom' && !/^(camera|camera2)$/.test(e.pack)) displayed = displayed.replace(/539x208|539×208|542x191|542×191/g, '576x324')
  if ((e.pack === 'motion' && (+e.no <= 15 || +e.no >= 21)) || (e.pack === 'motion2' && (+e.no <= 16 || +e.no === 23))) displayed += '\n// Center the object layout in the expanded 16:9 canvas.\nCELLS[' + (+e.no - 1) + '] = centerGraphic(CELLS[' + (+e.no - 1) + ']);\n'
  if (e.renderer !== 'dom') {
    for (const source of canvasTextSources) {
      const single = "'" + source.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"
      for (const quoted of [single, JSON.stringify(source)]) displayed = displayed.split(quoted).join('mpText(' + quoted + ')')
    }
    displayed = displayed.replace(/(\w+\.font\s*=\s*)([^;]+);/g, '$1mpFont($2);').replaceAll('https://showheyohtaki.github.io/motion-prompt/api/v1/kit/', '/motion-prompt/api/v1/kit/')
    displayed = '// Canvas localization: load /motion-prompt/assets/canvas-i18n.js before the kit; language follows document.documentElement.lang.\n' + displayed
  }
  writeFileSync(base+'code/'+ref+'.txt' ,displayed.replace(/[ \t]+$/gm,''))
}
console.log('Built '+refs.size+' named reference files')
