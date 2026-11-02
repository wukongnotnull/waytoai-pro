// Import only the public source needed by the reviewed previews.
import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync, readdirSync } from 'node:fs'
import { resolve, dirname, join } from 'node:path'
import { withPinnedInputs } from './motion-components/input-lock.mjs'
const dest = resolve('scripts/vendor/motion-components')
const lock = JSON.parse(readFileSync('scripts/motion-components/input-lock.json','utf8'))
withPinnedInputs(lock, {velora:process.argv[2],fluid:process.argv[3],libraries:process.argv[4]}, (directories, localFiles) => {
const inputs = Object.fromEntries(Object.entries(lock.sources).map(([id,source])=>[id,{...source,dir:directories[id]}]))
function copy(from,to) { mkdirSync(dirname(to),{recursive:true});cpSync(from,to,{recursive:true}) }
for(const [id,s] of Object.entries(inputs)) {
  copy(join(s.dir,'LICENSE'),join(dest,id,'LICENSE'))
}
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
function sourceFiles(dir) { return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?sourceFiles(join(dir,e.name)):[join(dir,e.name)]) }
// Only rewrite module aliases; component algorithms and public source stay intact.
for(const id of ['velora','fluid'])for(const path of sourceFiles(join(dest,id)))if(/\.[tj]sx?$/.test(path))writeFileSync(path,readFileSync(path,'utf8').replaceAll('"@/','"@'+id+'/').replaceAll("'@/","'@"+id+'/'))
writeFileSync(join(dest,'sources.json'),JSON.stringify(Object.fromEntries(Object.entries(inputs).map(([id,{repo,ref}])=>[id,{repo,ref}])),null,2)+'\n')
console.log('Imported pinned public sources for three libraries')
})
