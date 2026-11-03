import {it,expect} from 'vitest'
import {validatePaths,validateReport,extractProject} from './patch.mjs'
const old={id:'V001',ref:'velora--old',pack:'velora',slug:'old',source:{upstreamRef:'locked'},parameters:{speed:1}}
const added={id:'V005',ref:'velora--new',pack:'velora',slug:'new',source:{upstreamRef:'locked'},parameters:{speed:2}}
it('allows motion implementation but refuses automation, deployment and unrelated paths',()=>{
 expect(()=>validatePaths(['scripts/motion-components/catalog.mjs','public/motion-prompt/code/new.txt'])).not.toThrow()
 expect(()=>validatePaths(['scripts/motion-sorting/history.json'])).not.toThrow()
 for(const p of ['scripts/motion-sorting/build-chronology.mjs','scripts/motion-sorting/popularity.mjs'])expect(()=>validatePaths([p]),p).toThrow()
 for(const p of ['.github/workflows/ci-cd.yml','AGENTS.md','scripts/motion-automation/patch.mjs','src/pages/index.astro','../outside'])expect(()=>validatePaths([p]),p).toThrow()
})
it('requires new refs to match actual unique additions and preserve existing entries',()=>{
 const report={outcome:'integrated',newRefs:[added.ref],checks:[{ref:added.ref,steps:[]}]}
 expect(validateReport(report,[old],[old,added])).toEqual([added.ref])
 expect(()=>validateReport({...report,newRefs:['invented']},[old],[old,added])).toThrow()
 expect(()=>validateReport(report,[old],[{...old,parameters:{speed:99}},added])).toThrow()
 expect(()=>validateReport(report,[old],[old,added,{...added}])).toThrow()
})
it('does not publish no-candidate runs and caps daily additions',()=>{
 expect(validateReport({outcome:'no_candidates',newRefs:[]},[old],[old])).toEqual([])
 const six=Array.from({length:6},(_,i)=>({...added,id:'N'+i,ref:'new-'+i}))
 expect(()=>validateReport({outcome:'integrated',newRefs:six.map(e=>e.ref),checks:six.map(e=>({ref:e.ref,steps:[]}))},[old],[old,...six])).toThrow()
 expect(()=>validateReport({outcome:'no_candidates',newRefs:[]},[old],[old,added])).toThrow()
})
it('restores named exports and rejects duplicate or escaping filenames',()=>{
 expect(extractProject('Intro\n===== package.json =====\n{}\n\n===== index.html =====\n<html/>\n').get('package.json')).toBe('{}\n\n')
 for(const body of ['===== ../escape =====\nOops','===== /absolute =====\nOops','===== package.json =====\n{}\n===== package.json =====\n{}'])expect(()=>extractProject(body)).toThrow()
})

import{mkdtempSync,mkdirSync,writeFileSync,readFileSync,rmSync}from'node:fs'
import{tmpdir}from'node:os'
import{join,resolve}from'node:path'
import{execFileSync}from'node:child_process'
it.each(['valid','package-scripts','outside-scope'])('verifies a real isolated Git patch (%s)',kind=>{
 const dir=mkdtempSync(join(tmpdir(),'motion-cloud-patch-'))
 const git=(...args)=>execFileSync('git',args,{cwd:dir,encoding:'utf8'}).trim()
 const put=(name,value)=>{const p=join(dir,name);mkdirSync(resolve(p,'..'),{recursive:true});writeFileSync(p,typeof value==='string'?value:JSON.stringify(value))}
 try{
  put('public/motion-prompt/components/catalog.json',[old]);put('scripts/motion-components/input-lock.json',{sources:{velora:{repo:'example/velora',ref:'locked'}},files:{}})
  put('package.json',{scripts:{test:'safe'},dependencies:{react:'1.0.0'}});put('AGENTS.md','policy')
  git('init','-q');git('config','user.email','test@example.invalid');git('config','user.name','Fixture');git('add','.');git('commit','-qm','base')
  put('public/motion-prompt/components/catalog.json',[old,added])
  if(kind==='package-scripts')put('package.json',{scripts:{test:'bypass'},dependencies:{react:'1.0.0'}})
  if(kind==='outside-scope')put('AGENTS.md','changed policy')
  const patch=git('diff','--binary','HEAD');git('checkout','--','.')
  put('proposal/motion-daily.patch',patch+'\n');put('proposal/daily-report.json',{outcome:'integrated',newRefs:[added.ref],checks:[{ref:added.ref,steps:[]}]})
  const execute=()=>execFileSync(process.execPath,[resolve('scripts/motion-automation/patch.mjs'),join(dir,'proposal')],{cwd:dir,stdio:'pipe'})
  if(kind==='valid'){execute();const result=JSON.parse(readFileSync(join(dir,'.audit/verification.json'),'utf8'));expect(result.changed).toBe(true);expect(result.newRefs).toEqual([added.ref]);expect(result.digest).toMatch(/^[a-f0-9]{64}$/)}
  else expect(execute).toThrow()
 }finally{rmSync(dir,{recursive:true,force:true})}
})
it('creates a proposal with new files while leaving the protected original index untouched',()=>{
 const dir=mkdtempSync(join(tmpdir(),'motion-proposal-test-'))
 const git=(...args)=>execFileSync('git',args,{cwd:dir,encoding:'utf8'}).trim()
 try{
  writeFileSync(join(dir,'.gitignore'),'.audit/\n');writeFileSync(join(dir,'existing.txt'),'old')
  git('init','-q');git('config','user.name','Fixture');git('config','user.email','fixture@example.invalid');git('add','.');git('commit','-qm','base')
  const index=readFileSync(join(dir,'.git/index'))
  writeFileSync(join(dir,'existing.txt'),'changed');writeFileSync(join(dir,'new.txt'),'new')
  execFileSync(process.execPath,[resolve('scripts/motion-automation/proposal.mjs')],{cwd:dir})
  const patch=readFileSync(join(dir,'.audit/motion-daily.patch'),'utf8')
  expect(patch).toContain('existing.txt');expect(patch).toContain('new.txt')
  expect(readFileSync(join(dir,'.git/index')).equals(index)).toBe(true)
  expect(git('diff','--cached','--name-only')).toBe('')
 }finally{rmSync(dir,{recursive:true,force:true})}
})

it('rejects malformed browser action contracts before build or publication',()=>{
 const validate=steps=>validateReport({outcome:'integrated',newRefs:[added.ref],checks:[{ref:added.ref,steps}]},[old],[old,added])
 expect(()=>validate([{selector:'[data-folder="components"]',action:'press',value:'Enter',expect:{selector:'[data-folder="components"]',attribute:'aria-expanded',value:'true'}}])).not.toThrow()
 for(const step of [
  {selector:'button:has-text(components)',action:'click'},
  {selector:'button',action:'unsupported'},
  {selector:'button',action:'press'},
  {selector:'',action:'click'},
  {selector:'button',action:'click',expect:{selector:'button'}},
 ])expect(()=>validate([step])).toThrow(/browser check/i)
})
