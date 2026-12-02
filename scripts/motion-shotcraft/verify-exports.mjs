// Reconstruct the exact user-visible named-file export, then install and build it.
import fs from 'node:fs'
import path from 'node:path'
import {spawnSync} from 'node:child_process'
const slugs=(process.env.SHOTCRAFT_EXPORTS||'blur-slide,fracture,crash-zoom-punch,flash-cut').split(',')
const report=[]
for(const slug of slugs){
  const text=fs.readFileSync('public/motion-prompt/code/shotcraft--'+slug+'.txt','utf8')
  const root=path.resolve('.audit/shotcraft/exports/'+slug)
  fs.mkdirSync(root,{recursive:true})
  const sections=[...text.matchAll(/^===== ([^\n]+) =====\n/gm)]
  for(let i=0;i<sections.length;i++){
    const relative=sections[i][1],file=path.resolve(root,relative)
    if(!file.startsWith(root+path.sep))throw Error('Unsafe export path '+relative)
    const content=text.slice(sections[i].index+sections[i][0].length,sections[i+1]?.index).replace(/\n\n$/,'\n')
    fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,content)
  }
  const log=[]
  for(const args of [['ci','--ignore-scripts','--no-audit','--no-fund'],['run','build']]){
    const result=spawnSync('npm',args,{cwd:root,encoding:'utf8',timeout:180000})
    log.push('$ npm '+args.join(' ')+'\n'+result.stdout+result.stderr)
    fs.writeFileSync(root+'/verification.log',log.join('\n'))
    if(result.status!==0)throw Error(slug+': npm '+args.join(' ')+' failed; see '+root+'/verification.log')
  }
  report.push({slug,files:sections.length,install:true,build:true})
  console.log(slug+': restored '+sections.length+' files; install/build passed')
}
fs.writeFileSync('.audit/shotcraft/exports/report.json',JSON.stringify(report,null,2)+'\n')
