import {readFileSync,mkdirSync,writeFileSync}from'node:fs'
import{tmpdir}from'node:os'
import{join}from'node:path'
import{execFileSync}from'node:child_process'
const lock=JSON.parse(readFileSync('scripts/motion-components/input-lock.json','utf8')),dirs={}
for(const[id,source]of Object.entries(lock.sources)){
 const dir=join(process.env.RUNNER_TEMP||tmpdir(),'motion-source-'+id);mkdirSync(dir,{recursive:true})
 for(const args of [['init','-q'],['remote','add','origin','https://github.com/'+source.repo+'.git'],['fetch','--depth','1','origin',source.ref],['checkout','--detach','FETCH_HEAD']])execFileSync('git',args,{cwd:dir,stdio:'inherit'})
 dirs[id]=dir
}
mkdirSync('.audit',{recursive:true});writeFileSync('.audit/locked-checkouts.json',JSON.stringify(dirs,null,2)+'\n')
