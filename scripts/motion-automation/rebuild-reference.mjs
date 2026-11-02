// Restore actual public exports outside the repository, install their own deps,
// and build with their local Vite. Keep evidence paths for a browser follow-up.
import {readFileSync,mkdtempSync,mkdirSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,dirname,resolve,sep} from 'node:path'
import {execFileSync} from 'node:child_process'
const refs=process.argv.slice(2)
if(!refs.length)throw new Error('Pass component refs to restore and build')
const root=mkdtempSync(join(tmpdir(),'motion-reference-'))
for(const ref of refs){
 if(!/^[a-z0-9-]+$/.test(ref))throw new Error('Invalid reference')
 const source=readFileSync('public/motion-prompt/code/'+ref+'.txt','utf8'),dir=join(root,ref)
 mkdirSync(dir)
 const sections=[...source.matchAll(/^===== (.+) =====\n/gm)]
 if(!sections.length)throw new Error('No named files in '+ref)
 for(let i=0;i<sections.length;i++){
  const section=sections[i],path=resolve(dir,section[1])
  if(!path.startsWith(dir+sep))throw new Error('Unsafe exported path')
  mkdirSync(dirname(path),{recursive:true})
  const start=section.index+section[0].length,end=sections[i+1]?.index??source.length
  writeFileSync(path,source.slice(start,end).replace(/\n\n$/,'\n'))
 }
 execFileSync('npm',['install','--ignore-scripts','--no-audit','--no-fund'],{cwd:dir,stdio:'inherit'})
 execFileSync(process.execPath,['node_modules/vite/bin/vite.js','build'],{cwd:dir,stdio:'inherit'})
 console.log('Reference rebuilt: '+ref+' '+dir)
}
console.log('Restored references: '+root)
