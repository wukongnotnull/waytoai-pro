import{readFileSync,mkdirSync,writeFileSync,mkdtempSync,rmSync}from'node:fs'
import{join,dirname}from'node:path'
import{tmpdir}from'node:os'
import{execFileSync}from'node:child_process'
import{extractProject}from'./patch.mjs'
const {newRefs}=JSON.parse(readFileSync('.audit/verification.json','utf8'))
const catalog=JSON.parse(readFileSync('public/motion-prompt/components/catalog.json','utf8'))
const refs=[...new Set([...newRefs,...new Set(newRefs.map(ref=>catalog.find(e=>e.ref===ref).pack))].map(x=>catalog.some(e=>e.ref===x)?x:catalog.find(e=>e.pack===x).ref))]
for(const ref of refs){
 const dir=mkdtempSync(join(tmpdir(),'motion-export-'))
 try{
  for(const[path,text]of extractProject(readFileSync('public/motion-prompt/code/'+ref+'.txt','utf8'))){const dest=join(dir,path);mkdirSync(dirname(dest),{recursive:true});writeFileSync(dest,text)}
  execFileSync('npm',['install','--ignore-scripts','--no-audit','--no-fund'],{cwd:dir,stdio:'inherit',timeout:180000})
  execFileSync(process.execPath,['node_modules/vite/bin/vite.js','build'],{cwd:dir,stdio:'inherit',timeout:120000})
  console.log('Reference project rebuilt: '+ref)
 }finally{rmSync(dir,{recursive:true,force:true})}
}
