// Build a complete proposal without writing the checkout's protected .git tree.
import{mkdtempSync,mkdirSync,writeFileSync,rmSync}from'node:fs'
import{tmpdir}from'node:os'
import{join}from'node:path'
import{execFileSync}from'node:child_process'
const run=(args,env)=>execFileSync('git',args,{env,maxBuffer:128*1024*1024})
const temp=mkdtempSync(join(tmpdir(),'motion-proposal-'))
try{
 const objects=join(temp,'objects');mkdirSync(objects)
 const original=run(['rev-parse','--path-format=absolute','--git-path','objects'],process.env).toString().trim()
 const env={...process.env,GIT_INDEX_FILE:join(temp,'index'),GIT_OBJECT_DIRECTORY:objects,GIT_ALTERNATE_OBJECT_DIRECTORIES:original}
 run(['read-tree','HEAD'],env);run(['add','-A'],env)
 const patch=run(['diff','--cached','--binary','HEAD'],env)
 mkdirSync('.audit',{recursive:true});writeFileSync('.audit/motion-daily.patch',patch)
 console.log('Proposal patch bytes: '+patch.length)
}finally{rmSync(temp,{recursive:true,force:true})}
