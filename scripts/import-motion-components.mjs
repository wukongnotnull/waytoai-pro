// Import only the public source needed by the reviewed previews.
import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync, readdirSync } from 'node:fs'
import { resolve, dirname, join } from 'node:path'
import { createHash } from 'node:crypto'
import { withPinnedInputs } from './motion-components/input-lock.mjs'
import {adaptReviewedSource} from './motion-components/reviewed-adaptations.mjs'
const dest = resolve('scripts/vendor/motion-components')
const lock = JSON.parse(readFileSync('scripts/motion-components/input-lock.json','utf8'))
const auditedSources = ['magicui','primitives','movin','fancy','kokonut','affectui','smoothui','animata']
const args = process.argv.slice(2)
const scoped = args[0] === '--source'
let selectedLock = lock
let checkouts = Object.fromEntries(Object.keys(lock.sources).map((id, index) => [id, args[index]]))
if (scoped) {
  const [, id, checkout] = args
  const source = lock.sources[id]
  if (args.length !== 3 || !checkout || !source || !auditedSources.includes(id)) {
    throw new Error('Usage: import-motion-components.mjs --source <audited source> <checkout>')
  }
  const manifest = JSON.parse(readFileSync(join(dest, 'sources.json'), 'utf8'))
  if (manifest[id]?.repo !== source.repo || manifest[id]?.ref !== source.ref) {
    throw new Error('A new source or changed repository or pin requires a full import: ' + id)
  }
  selectedLock = { ...lock, sources: { [id]: source } }
  checkouts = { [id]: checkout }
}
function copy(from,to) { mkdirSync(dirname(to),{recursive:true});cpSync(from,to,{recursive:true}) }

withPinnedInputs(selectedLock, checkouts, (directories, localFiles) => {
const inputs = Object.fromEntries(Object.entries(selectedLock.sources).map(([id,source])=>[id,{...source,dir:directories[id]}]))
for(const [id,s] of Object.entries(inputs)) {
  if(id==='mengto') {
    for(const path of s.paths)copy(join(s.dir,path),join(dest,id,path.split('/').at(-1)))
    continue
  }
  copy(join(s.dir,['magicui','animata'].includes(id)?'LICENSE.md':id==='primitives'?'LICENCE.md':'LICENSE'),join(dest,id,'LICENSE'))
}
if (!scoped) {
  const v=inputs.velora.dir
  for(const name of ['magnetic-button','text-reveal','aurora-background','animated-beam','file-drop']) copy(join(v,'src/components/velora/'+name+'.tsx'),join(dest,'velora/components/'+name+'.tsx'))
  copy(join(v,'src/lib/utils.ts'),join(dest,'velora/lib/utils.ts'))
  const vr=JSON.parse(readFileSync(join(v,'registry.json'),'utf8'))
  writeFileSync(join(dest,'velora/theme.json'),JSON.stringify(vr.items.find(x=>x.name==='aurora-background'),null,2)+'\n')
  const f=inputs.fluid.dir, registry=JSON.parse(readFileSync(join(f,'registry.json'),'utf8')), items=new Map(registry.items.map(x=>[x.name,x]))
  const seen=new Set(),files=new Map()
  function visit(name) {
    if(seen.has(name))return;seen.add(name)
    const item=items.get(name);if(!item)throw new Error('Missing Fluid dependency '+name)
    for(const dep of item.registryDependencies||[])visit(dep)
    for(const file of item.files||[]) {
      const stripped=file.path.replace(/^registry\/default\//,'')
      const target=file.target || (stripped.includes('/') ? stripped : 'components/ui/'+stripped)
      files.set(target,file.path)
    }
  }
  for(const name of ['tabs','dropdown','slider','surfaces','carousel-dots','thinking-indicator'])visit(name)
  // Registry targets preserve the upstream @/ alias and shared dependency graph.
  for(const [target,path] of files)copy(join(f,path),join(dest,'fluid',target))
  writeFileSync(join(dest,'fluid/registry.json'),JSON.stringify([...seen].sort().map(n=>items.get(n)),null,2)+'\n')
  copy(join(f,'public/fonts/InterVariable.ttf'),join(dest,'fluid/InterVariable.ttf'))
  // Bytes verified against the locked official Inter license before any output.
  writeFileSync(join(dest,'fluid/Inter-LICENSE.txt'),localFiles.interLicense)
  for(const name of ['border-beam','liquid-gooey','metal-fx','thinking-orbs','voice-glow']) {
    const from=join(inputs.libraries.dir,'packages',name),to=join(dest,'libraries',name)
    for(const path of ['src','LICENSE','NOTICE','package.json'])if(existsSync(join(from,path)))copy(join(from,path),join(to,path))
  }
}
// Additional reviewed MIT sources use the same preflight and raw Git snapshot.
// Preserve a per-file audit of original bytes and the explicit site adaptations.
for(const id of auditedSources.filter(id => inputs[id])) {
  const source=inputs[id],records=[]
  for(const path of source.paths) {
    const raw=readFileSync(join(source.dir,path)),originalSha256=createHash('sha256').update(raw).digest('hex')
    let target=path,bytes=raw,adaptation='unchanged'
    if(path==='LICENSE.md'||path==='LICENCE.md')target='LICENSE'
    if(/\.[tj]sx?$/.test(path)) {
      let text=raw.toString().replaceAll('"@/','"@'+id+'/').replaceAll("'@/","'@"+id+'/')
      adaptation='module alias only'
      if(path.endsWith('/lib/utils.ts')||path==='lib/utils.ts') {
        text="import { clsx, type ClassValue } from 'clsx'\nimport { twMerge } from 'tailwind-merge'\nexport function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)) }\n"
        adaptation='retain only upstream cn function; omit website/server helpers'
      }
      if(id==='movin'&&path.includes('/histogram/')) {
        text=text.replace('const step = () => {', "const step = () => {\n      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cur.current=target; setV(target); return; }")
        text=text.replace('    raf = requestAnimationFrame(step);\n    return', "    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cur.current=target; setV(target); return; }\n    raf = requestAnimationFrame(step);\n    return")
        adaptation+='; immediate reduced-motion filtered total'
      }
      if(id==='movin'&&path.includes('/chips/')) {
        text=text.replace("const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;", "const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;").replaceAll('if (reduce)', 'if (reduce())').replaceAll('if (!reduce)', 'if (!reduce())')
        adaptation+='; read current reduced preference at each edit instead of capturing at mount'
      }
      if(id==='movin'&&path.includes('/xy-pad/')) {
        text=text.replace('const drag = useRef(false);', 'const drag = useRef(false);\n  const [fallback,setFallback] = useState(false);')
        text=text.replace("const ctx = el.getContext('2d')!;", "const ctx = el.getContext('2d');\n    if (!ctx) { setFallback(true); return; }")
        text=text.replace('className="field-xy-pad__pad"', 'className="field-xy-pad__pad" data-fallback={fallback}')
        text=text.replace('<canvas ref={canvas} aria-hidden="true" />', '<canvas ref={canvas} aria-hidden="true" /><i data-static-puck="true" className="field-xy-pad__static-puck" style={{left:`${val.x*100}%`,top:`${(1-val.y)*100}%`}} aria-hidden="true"/>')
        adaptation+='; null-Canvas fallback and state-bound DOM puck for reduced motion/capability fallback'
      }
      const reviewed=adaptReviewedSource(id,path,text);text=reviewed.text
      if(reviewed.notes.length)adaptation+='; '+reviewed.notes.join('; ')
      bytes=Buffer.from(text)
    }
    if(id==='animata'&&path.endsWith('.css')) {const reviewed=adaptReviewedSource(id,path,raw.toString());bytes=Buffer.from(reviewed.text);adaptation=reviewed.notes.join('; ')||'unchanged CSS'}
    if(path==='apps/www/styles/globals.css') {
      const text=raw.toString(),names=['accordion-down','accordion-up','meteor','line-shadow']
      let css='/* Selected upstream animation definitions; no website reset or tokens. */\n@theme {\n'
      for(const name of names) {
        const variable=text.match(new RegExp('--animate-'+name+':[^;]+;'))
        if(!variable)throw new Error('Missing animation variable '+name)
        css+=variable[0]+'\n'
        const start=text.indexOf('@keyframes '+name+' {');if(start<0)throw new Error('Missing keyframes '+name)
        let end=text.indexOf('{',start)+1,depth=1
        for(;depth;end++){if(text[end]==='{')depth++;if(text[end]==='}')depth--}
        css+=text.slice(start,end)+'\n'
      }
      css+='}\n';bytes=Buffer.from(css);target='theme.css';adaptation='select four required animation variables and keyframes only'
    }
    const output=join(dest,id,target);mkdirSync(dirname(output),{recursive:true});writeFileSync(output,bytes)
    records.push({source:path,target,originalSha256,sha256:createHash('sha256').update(bytes).digest('hex'),adaptation})
  }
  writeFileSync(join(dest,id,'imported-files.json'),JSON.stringify({repo:source.repo,ref:source.ref,files:records},null,2)+'\n')
}
function sourceFiles(dir) { return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?sourceFiles(join(dir,e.name)):[join(dir,e.name)]) }
if (!scoped) {
  // Only rewrite module aliases; component algorithms and public source stay intact.
  for(const id of ['velora','fluid'])for(const path of sourceFiles(join(dest,id)))if(/\.[tj]sx?$/.test(path))writeFileSync(path,readFileSync(path,'utf8').replaceAll('"@/','"@'+id+'/').replaceAll("'@/","'@"+id+'/'))
  writeFileSync(join(dest,'sources.json'),JSON.stringify(Object.fromEntries(Object.entries(inputs).map(([id,{repo,ref}])=>[id,{repo,ref}])),null,2)+'\n')
}
console.log('Imported pinned public sources for '+Object.keys(inputs).length+' libraries')
})
