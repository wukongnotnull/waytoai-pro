// Usage: node scripts/motion-shotcraft/import.mjs <clean checkout at the pinned commit>
// Reads only Git blobs from the immutable commit, never runs upstream scripts.
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { Converter } from 'opencc-js'
import { adapt } from './adapt.mjs'
import { classify } from './classification.mjs'
const commit = '59f3e9b9e936ff2bce0e18446226d770a3f2f61f'
const repo = 'Vincentwei1021/video-shotcraft'
const checkout = path.resolve(process.argv[2] || '.audit/shotcraft/upstream')
const dest = 'scripts/vendor/motion-shotcraft'
const git = (...args) => execFileSync('git', ['-C', checkout, ...args], {maxBuffer: 20*1024*1024})
if (git('rev-parse', 'HEAD').toString().trim() !== commit) throw Error('Wrong upstream commit')
const read = p => git('show', commit + ':' + p)
const hash = b => createHash('sha256').update(b).digest('hex')
const write = (p, v) => {fs.mkdirSync(path.dirname(p), {recursive:true});fs.writeFileSync(p,v)}
const files = git('ls-tree','-r','--name-only',commit).toString().trim().split('\n')
const library = JSON.parse(read('gallery/api/library.json'))
const context = {window:{}}
vm.runInNewContext(read('gallery/translations.js').toString(), context, {timeout:1000})
const tr = context.window.GALLERY_I18N, tw = Converter({from:'cn',to:'tw'})
const locale = (zh,en) => ({'zh-CN':zh,'zh-TW':tw(zh).replaceAll('咔','喀'),en})
const names = {
  'panel-to-canvas':'PanelToCanvasMaterialize','diagram-cascade':'DiagramCascadeBuild',
  'oscilloscope-stream':'OscilloscopeStreamV2','unit-dot-swarm-regroup':'UnitDotSwarmRegroupV2','axis-rescale-shock':'AxisRescaleShockV2',
  'crash-zoom-punch':'CrashZoomReal','spotlight-sweep':'SpotlightSweepReveal','sheen-sweep':'SheenSweepRetry',
  'flash-cut':'FlashCut','whip-pan':'WhipBrakeReal','mask-wipe':'PortalWipeV2','drift-assembly':'LetterformDriftAssembly',
  'icon-flip-bloom':'IconFlipBloomLogo','input-morph-assemble':'InputMorphsIntoLogo', 'page-waterfall-wall':'PageWaterfallWall',
}
const durations = {DatavizLandscapeOpen:180, PillSlotCycle:200, BrakeReticleLock:150, FlashCut:120}
const imported = new Map()
function take(p) {
  if (imported.has(p)) return
  const original = read(p)
  let text = /\.tsx?$/.test(p) || p==='demos/_textures/live-layout.json' ? adapt(original.toString(),p) : original.toString()
  if(text!==original.toString()){
    const notice='Modified by Motion Prompt: demo copy/marks, local SVG assets, and required wordmark glyphs. Upstream '+commit+'.'
    if(/\.tsx?$/.test(p))text='// '+notice+'\n'+text
    else text=JSON.stringify({...JSON.parse(text),_motionPromptAdaptation:notice},null,2)+'\n'
  }
  write(dest+'/'+p,text)
  imported.set(p,{path:p,originalSha256:hash(original),adaptedSha256:hash(text)})
  if (/\.tsx?$/.test(p)) for(const m of text.matchAll(/from\s+['"](\.[^'"]+)['"]/g)) {
    const base = path.posix.normalize(path.posix.join(path.posix.dirname(p),m[1]))
    const resolved = [base,base+'.tsx',base+'.ts',base+'.json',base+'/index.tsx'].find(x=>files.includes(x))
    if(!resolved) throw Error('Unresolved local import '+p+': '+m[1])
    take(resolved)
  }
}
const paths = {typography:['text','headlines'],data:['data','charts'],camera:['media','products'],rhythm:['media','transitions'],effects:['graphics','atmosphere'],interaction:['pages','apps'],'ui-entrance':['layout','arrangement'],opening:['pages','hero'],outro:['pages','conversion'],transition:['media','transitions'],transitions:['media','transitions']}
const entries=[]
for (const card of library.cards) for (const style of card.styles) {
  const candidates=files.filter(p=>p.endsWith('.tsx')&&p.startsWith('demos/')&&path.posix.basename(path.posix.dirname(p))===card.name&&!p.includes('/_legacy/'))
  const target = names[style.key] || style.key.replace(/(^|-)(\w)/g,(_,a,b)=>b.toUpperCase())
  const file = style.key==='flash-cut' ? 'assets/lib/FlashCut.tsx' : candidates.find(p=>path.posix.basename(p,'.tsx')===target) || (candidates.length===1 ? candidates[0] : null)
  if (!file) throw Error('Unmapped '+style.key+': '+candidates)
  const component=path.posix.basename(file,'.tsx'), source=read(file).toString()
  const durationInFrames=durations[component] || Number(source.match(/export const \w+_(?:DURATION|DUR)\s*=\s*(\d+)/)?.[1])
  if(!durationInFrames)throw Error('Missing duration '+file)
  take(file);take(card.source)
  const zh=adapt(tr.stylesZh[style.key]||tr.cardsZh[card.name]||style.key,'metadata')
  const en=style.key.split('-').map(s=>s[0].toUpperCase()+s.slice(1)).join(' ')
  const meaning=adapt(style.description||card.summary,'metadata')
  const english=adapt(tr.stylesEn[style.key]||tr.cardsEn[card.name]||'','metadata')
  if(!english)throw Error('Missing English '+style.key)
  entries.push({id:'SC'+String(entries.length+1).padStart(3,'0'),ref:'shotcraft--'+style.key,slug:style.key,card:card.name,group:card.category,path:file,component,durationInFrames,fps:30,width:1920,height:1080,
    sourceUrl:`https://github.com/${repo}/blob/${commit}/${file}`,recipe:card.source,
    name:locale(zh+' · 时序演示',en+' · Timeline'),meaning:locale(meaning,english),
    use:locale(adapt(card.use,'metadata'),'A timed composition for '+en.toLowerCase()+'. Use the timeline to study the staging, spacing and transition timing.'),
    taxonomy:classify(style.key,paths[card.category]||['media','transitions']),
    distinction:locale('完整的逐帧场景编排；可定位、暂停和重播，区别于列表中只作用于单个元素的交互动效。','A complete frame-based scene with seek, pause and replay, distinct from an individual interactive element.'),
  })
}
for(const p of ['LICENSE','references/shots/ATTRIBUTION.md','gallery/api/library.json','gallery/translations.js','template/package.json'])take(p)
write(dest+'/imported-files.json',JSON.stringify({repo,commit,adaptation:'scripts/motion-shotcraft/adapt.mjs; original UI bitmaps are replaced by locally generated SVG fixtures, not imported.',files:[...imported.values()].sort((a,b)=>a.path.localeCompare(b.path))},null,2)+'\n')
write('scripts/motion-shotcraft/manifest.json',JSON.stringify({repo,commit,entries},null,2)+'\n')
console.log(`Imported ${entries.length} styles / ${library.cards.length} cards / ${imported.size} source files`)
