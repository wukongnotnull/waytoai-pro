// Import only the public source needed by the approved nine previews.
import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync, readdirSync } from 'node:fs'
import { resolve, dirname, join } from 'node:path'
import { execFileSync } from 'node:child_process'
const dest = resolve('scripts/vendor/motion-components')
const inputs = {
  velora: { repo:'ColorlibHQ/velora-ui', ref:'a07bcc129b45eeed3fc070357a6a74b876d96159', dir:process.argv[2] },
  fluid: { repo:'mickadesign/fluid-functionalism', ref:'200b4534f18ab8ac25c8f623f552a2e6f1284646', dir:process.argv[3] },
  libraries: { repo:'Jakubantalik/Libraries.dev', ref:'bad63221ebafa08d830586aa1721ecbd4ea02fcb', dir:process.argv[4] },
}
function copy(from,to) { mkdirSync(dirname(to),{recursive:true});cpSync(from,to,{recursive:true}) }
for(const [id,s] of Object.entries(inputs)) {
  if(!s.dir || execFileSync('git',['rev-parse','HEAD'],{cwd:s.dir,encoding:'utf8'}).trim()!==s.ref) throw new Error('Expected pinned checkout for '+id)
  copy(join(s.dir,'LICENSE'),join(dest,id,'LICENSE'))
}
const v=inputs.velora.dir
for(const name of ['magnetic-button','text-reveal','aurora-background']) copy(join(v,'src/components/velora/'+name+'.tsx'),join(dest,'velora/components/'+name+'.tsx'))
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
for(const name of ['tabs','dropdown','slider','surfaces'])visit(name)
// Registry targets preserve the upstream @/ alias and shared dependency graph.
for(const [target,path] of files)copy(join(f,path),join(dest,'fluid',target))
writeFileSync(join(dest,'fluid/registry.json'),JSON.stringify([...seen].sort().map(n=>items.get(n)),null,2)+'\n')
copy(join(f,'public/fonts/InterVariable.ttf'),join(dest,'fluid/InterVariable.ttf'))
// Inter's official upstream license, distributed with the font by this importer.
const interLicense=await fetch('https://raw.githubusercontent.com/rsms/inter/master/LICENSE.txt')
if(!interLicense.ok)throw new Error('Inter license unavailable')
writeFileSync(join(dest,'fluid/Inter-LICENSE.txt'),await interLicense.text())
for(const name of ['border-beam','liquid-gooey','metal-fx']) {
  const from=join(inputs.libraries.dir,'packages',name),to=join(dest,'libraries',name)
  for(const path of ['src','LICENSE','NOTICE','package.json'])if(existsSync(join(from,path)))copy(join(from,path),join(to,path))
}
function sourceFiles(dir) { return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?sourceFiles(join(dir,e.name)):[join(dir,e.name)]) }
// Only rewrite module aliases; component algorithms and public source stay intact.
for(const id of ['velora','fluid'])for(const path of sourceFiles(join(dest,id)))if(/\.[tj]sx?$/.test(path))writeFileSync(path,readFileSync(path,'utf8').replaceAll('"@/','"@'+id+'/').replaceAll("'@/","'@"+id+'/'))
writeFileSync(join(dest,'sources.json'),JSON.stringify(Object.fromEntries(Object.entries(inputs).map(([id,{repo,ref}])=>[id,{repo,ref}])),null,2)+'\n')
console.log('Imported pinned public sources for three libraries')
