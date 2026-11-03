import {it,expect} from 'vitest'
import {execFileSync,spawnSync} from 'node:child_process'
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,rmSync,symlinkSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve,dirname} from 'node:path'

const script=resolve('scripts/motion-automation/validation-plan.mjs')
const entry=(pack,slug)=>({ref:pack+'--'+slug,pack,slug,parameters:{speed:1}})
const original=[entry('velora','file-drop'),entry('velora','magnetic-button'),entry('movin','domain'),entry('movin','calc'),entry('fancy','elastic-line')]
async function fixture(run){
 const cwd=mkdtempSync(join(tmpdir(),'motion-validation-plan-'))
 const git=(...args)=>execFileSync('git',args,{cwd,encoding:'utf8'}).trim()
 const put=(path,value)=>{mkdirSync(dirname(join(cwd,path)),{recursive:true});writeFileSync(join(cwd,path),typeof value==='string'?value:JSON.stringify(value))}
 try{
  put('.gitignore','.audit/\n');put('public/motion-prompt/components/catalog.json',original);put('package-lock.json',{lockfileVersion:3})
  put('scripts/motion-components/velora.tsx','original adapter');put('scripts/motion-components/movin.tsx','original adapter');put('src/site/motion-prompt/gallery.js','original shared renderer')
  git('init','-q');git('config','user.name','Fixture');git('config','user.email','fixture@example.invalid');git('add','.');git('commit','-qm','base')
  const execute=(extra=[])=>spawnSync(process.execPath,[script,'--base','HEAD','--output','.audit/plan.json',...extra],{cwd,encoding:'utf8'})
  return await run({cwd,git,put,execute,plan:()=>JSON.parse(readFileSync(join(cwd,'.audit/plan.json'),'utf8'))})
 }finally{rmSync(cwd,{recursive:true,force:true})}
}

it('plans every new and modified entry without expanding solely for generated catalog changes',()=>fixture(({put,execute,plan})=>{
 const next=structuredClone(original);next[2].parameters.speed=2;next.push(entry('new-source','new-control'))
 put('public/motion-prompt/components/catalog.json',next);put('public/motion-prompt/assets/components-catalog.js','regenerated');put('scripts/motion-components/catalog.mjs','new source metadata, already built into the current catalog')
 const r=execute();expect(r.status,r.stderr).toBe(0)
 const p=plan();expect(p.fullRegression).toBe(false);expect(p.newRefs).toEqual(['new-source--new-control']);expect(p.updatedRefs).toEqual(['movin--domain'])
 expect(p.browserRefs).toEqual(expect.arrayContaining(['movin--domain','new-source--new-control']));expect(p.dailyRefs).toContain('movin--domain')
 expect(p.additionalChecksRequired).toContain('new-source--new-control')
}))

it('includes staged, unstaged, renamed, deleted and untracked implementation changes',()=>fixture(({put,git,execute,plan})=>{
 put('scripts/motion-components/velora.tsx','staged change');git('add','scripts/motion-components/velora.tsx')
 put('scripts/motion-components/velora.tsx','unstaged change');git('mv','scripts/motion-components/movin.tsx','scripts/motion-components/movin-old.tsx')
 put('scripts/motion-components/new-untracked.tsx','new implementation')
 const r=execute();expect(r.status,r.stderr).toBe(0)
 const p=plan();expect(p.changedPaths).toEqual(expect.arrayContaining(['scripts/motion-components/velora.tsx','scripts/motion-components/movin.tsx','scripts/motion-components/movin-old.tsx','scripts/motion-components/new-untracked.tsx']))
 expect(p.fullRegression).toBe(true);expect(p.browserRefs).toEqual(original.map(x=>x.ref))
}))

it('expands a source adapter to its entire pack while shared changes select every entry',()=>fixture(({put,execute,plan})=>{
 put('scripts/motion-components/movin.tsx','changed pack adapter')
 expect(execute().status).toBe(0);let p=plan();expect(p.fullRegression).toBe(false)
 expect(p.browserRefs).toContain('movin--calc');expect(p.browserRefs).toContain('movin--domain');expect(p.browserRefs).not.toContain('velora--magnetic-button')
 put('src/site/motion-prompt/gallery.js','changed shared renderer')
 expect(execute().status).toBe(0);p=plan();expect(p.fullRegression).toBe(true);expect(p.browserRefs).toEqual(original.map(x=>x.ref))
}))

it('uses representative regressions for docs and rejects an invalid Git baseline',()=>fixture(({put,execute,plan})=>{
 put('docs/new-note.md','documentation only')
 expect(execute().status).toBe(0);expect(plan().fullRegression).toBe(false)
 expect(plan().browserRefs).toEqual(['velora--file-drop','movin--domain','fancy--elastic-line'])
 const invalid=execute(['--base','not-an-existing-ref']);expect(invalid.status).not.toBe(0)
}))

it('binds plans to implementation inputs and rejects stale evidence after a source change',async()=>fixture(async({cwd,put,execute,plan})=>{
 expect(execute().status).toBe(0);expect(plan().inputDigest).toMatch(/^[a-f0-9]{64}$/)
 const {selectValidationEntries}=await import('./validation-plan.mjs')
 expect(selectValidationEntries(original,{kind:'live',planPath:join(cwd,'.audit/plan.json'),cwd})).toHaveLength(3)
 put('scripts/motion-components/velora.tsx','changed after the plan')
 expect(()=>selectValidationEntries(original,{kind:'live',planPath:join(cwd,'.audit/plan.json'),cwd})).toThrow(/stale|input/i)
}))

it('keeps historical defaults, validates exact explicit refs and refuses empty/unknown/conflicting selections',async()=>{
 const {selectValidationEntries}=await import('./validation-plan.mjs')
 expect(selectValidationEntries(original,{kind:'daily'}).map(x=>x.ref)).toEqual(original.filter(x=>['movin','fancy'].includes(x.pack)).map(x=>x.ref))
 expect(selectValidationEntries(original,{kind:'live'})).toEqual(original)
 expect(selectValidationEntries(original,{kind:'daily',refs:'domain'}).map(x=>x.ref)).toEqual(['movin--domain'])
 expect(selectValidationEntries(original,{kind:'daily',refs:'movin--domain'}).map(x=>x.ref)).toEqual(['movin--domain'])
 for(const refs of ['',',','unknown','domain,unknown','domain,domain'])expect(()=>selectValidationEntries(original,{kind:'daily',refs})).toThrow()
 expect(()=>selectValidationEntries(original,{kind:'live',refs:'domain'})).toThrow()
 await fixture(async({cwd,execute})=>{
  expect(execute().status).toBe(0)
  expect(()=>selectValidationEntries(original,{kind:'live',refs:'movin--domain',planPath:join(cwd,'.audit/plan.json'),cwd})).toThrow(/conflict|plan/i)
 })
})

it('treats policy changes as shared inputs, while unchanged-catalog source changes are conservative',()=>fixture(({cwd,put,execute,plan})=>{
 put('AGENTS.md','new validation policy')
 expect(execute().status).toBe(0);expect(plan().fullRegression).toBe(true)
 const priorDigest=plan().inputDigest;put('AGENTS.md','changed policy again')
 expect(execute().status).toBe(0);expect(plan().inputDigest).not.toBe(priorDigest)
 rmSync(join(cwd,'AGENTS.md'));put('scripts/motion-components/catalog.mjs','metadata not yet rebuilt')
 expect(execute().status).toBe(0);expect(plan().fullRegression).toBe(true)
}))

it('expands only changed locked source packs, but shared locked files require full regression',()=>fixture(({put,git,execute,plan})=>{
 const lock={sources:{movin:{ref:'locked-movin'},velora:{ref:'locked-velora'}}}
 put('scripts/motion-components/input-lock.json',lock);git('add','scripts/motion-components/input-lock.json');git('commit','-qm','source lock')
 lock.sources.movin.ref='new-locked-movin';put('scripts/motion-components/input-lock.json',lock);put('scripts/vendor/motion-components/sources.json',lock.sources)
 expect(execute().status).toBe(0);expect(plan().fullRegression).toBe(false)
 expect(plan().browserRefs).toContain('movin--calc');expect(plan().browserRefs).not.toContain('velora--magnetic-button')
 lock.files={font:{sha256:'new-font-bytes'}};put('scripts/motion-components/input-lock.json',lock)
 expect(execute().status).toBe(0);expect(plan().fullRegression).toBe(true)
}))

it('refuses a plan whose immutable Git base or selected refs were replaced',async()=>fixture(async({cwd,put,execute,plan})=>{
 const {selectValidationEntries}=await import('./validation-plan.mjs')
 expect(execute().status).toBe(0);const p=plan();put('.audit/plan.json',{...p,base:'HEAD'})
 expect(()=>selectValidationEntries(original,{kind:'live',planPath:join(cwd,'.audit/plan.json'),cwd})).toThrow(/base|input|stale/i)
 put('.audit/plan.json',{...p,browserRefs:[]});expect(()=>selectValidationEntries(original,{kind:'live',planPath:join(cwd,'.audit/plan.json'),cwd})).toThrow(/empty/i)
 put('.audit/plan.json',{...p,browserRefs:['invented--entry']});expect(()=>selectValidationEntries(original,{kind:'live',planPath:join(cwd,'.audit/plan.json'),cwd})).toThrow(/invalid/i)
}))

it('invalidates scoped plans for shared builders outside motion-named paths',async()=>fixture(async({cwd,put,execute,plan})=>{
 const {selectValidationEntries}=await import('./validation-plan.mjs')
 expect(execute().status).toBe(0);expect(plan().fullRegression).toBe(false)
 expect(selectValidationEntries(original,{kind:'live',planPath:join(cwd,'.audit/plan.json'),cwd})).toHaveLength(3)
 put('scripts/build-landing.js','changed shared builder')
 expect(()=>selectValidationEntries(original,{kind:'live',planPath:join(cwd,'.audit/plan.json'),cwd})).toThrow(/stale|input|scope/i)
 expect(execute().status).toBe(0);expect(plan().fullRegression).toBe(true)
}))

it('excludes an untracked node_modules directory symlink from implementation scope and file hashing',()=>fixture(({cwd,execute,plan})=>{
 symlinkSync(tmpdir(),join(cwd,'node_modules'),'dir')
 expect(execute().status).toBe(0);expect(plan().fullRegression).toBe(false)
}))

it('recomputes required scope instead of trusting a nonempty subset of legitimate refs',async()=>fixture(async({cwd,put,execute,plan})=>{
 const {selectValidationEntries}=await import('./validation-plan.mjs')
 put('public/motion-prompt/components/catalog.json',[...original,entry('movin','new-control')])
 expect(execute().status).toBe(0);const p=plan(),catalog=[...original,entry('movin','new-control')]
 put('.audit/plan.json',{...p,browserRefs:['movin--domain'],dailyRefs:['movin--domain'],newRefs:[]})
 expect(()=>selectValidationEntries(catalog,{kind:'live',planPath:join(cwd,'.audit/plan.json'),cwd})).toThrow(/scope|required|plan/i)
 put('src/site/motion-prompt/gallery.js','changed shared renderer');expect(execute().status).toBe(0)
 put('.audit/plan.json',{...plan(),browserRefs:['movin--domain'],dailyRefs:['movin--domain'],fullRegression:false})
 expect(()=>selectValidationEntries(catalog,{kind:'daily',planPath:join(cwd,'.audit/plan.json'),cwd})).toThrow(/scope|required|plan/i)
}))

it('includes both new supported packs in planned and default daily coverage',async()=>fixture(async({cwd,put,execute,plan})=>{
 const {selectValidationEntries}=await import('./validation-plan.mjs')
 const added=[entry('kokonut','command-search'),entry('affectui','segmented-control')],next=[...original,...added]
 put('public/motion-prompt/components/catalog.json',next)
 expect(execute().status).toBe(0)
 const p=plan(),addedRefs=added.map(e=>e.ref)
 expect(p.newRefs).toEqual(addedRefs)
 expect(p.dailyRefs).toEqual(expect.arrayContaining(addedRefs))
 expect(p.additionalChecksRequired).toEqual([])
 expect(selectValidationEntries(next,{kind:'daily'}).map(e=>e.ref)).toEqual([...original.filter(e=>['movin','fancy'].includes(e.pack)),...added].map(e=>e.ref))
 expect(selectValidationEntries(next,{kind:'daily',planPath:join(cwd,'.audit/plan.json'),cwd}).map(e=>e.ref)).toEqual(p.dailyRefs)
}))

it('plans all 75 live entries and 40 daily entries for a shared change without accepting a trimmed new-pack scope',async()=>fixture(async({cwd,put,git,execute,plan})=>{
 const {selectValidationEntries}=await import('./validation-plan.mjs')
 const old=[...Array.from({length:35},(_,i)=>entry('velora','old-'+i)),...Array.from({length:18},(_,i)=>entry('movin','old-'+i)),...Array.from({length:2},(_,i)=>entry('fancy','old-'+i))]
 put('public/motion-prompt/components/catalog.json',old);git('add','public/motion-prompt/components/catalog.json');git('commit','-qm','55 accepted entries')
 const added=['kokonut','affectui'].flatMap(pack=>Array.from({length:10},(_,i)=>entry(pack,'new-'+i))),next=[...old,...added]
 put('public/motion-prompt/components/catalog.json',next);put('src/site/motion-prompt/gallery.js','changed shared renderer')
 expect(execute().status).toBe(0)
 const p=plan();expect(p.fullRegression).toBe(true);expect(p.browserRefs).toHaveLength(75);expect(p.dailyRefs).toHaveLength(40)
 expect(p.newRefs).toEqual(added.map(e=>e.ref));expect(p.additionalChecksRequired).toEqual([])
 expect(p.dailyRefs.length*3*2*3).toBe(720);expect(p.browserRefs.length*3*2).toBe(450);expect(p.legacyRefs.length*3*2).toBe(12)
 put('.audit/plan.json',{...p,dailyRefs:p.dailyRefs.filter(ref=>!ref.startsWith('kokonut--'))})
 expect(()=>selectValidationEntries(next,{kind:'daily',planPath:join(cwd,'.audit/plan.json'),cwd})).toThrow(/scope|required|plan/i)
}))

it('keeps unsupported future packs flagged and refuses selecting them as supported daily checks',async()=>fixture(async({put,execute,plan})=>{
 const {selectValidationEntries}=await import('./validation-plan.mjs')
 const next=[...original,entry('not-supported','strength')]
 put('public/motion-prompt/components/catalog.json',next);expect(execute().status).toBe(0)
 expect(plan().additionalChecksRequired).toEqual(['not-supported--strength'])
 expect(()=>selectValidationEntries(next,{kind:'daily',refs:'not-supported--strength'})).toThrow(/unknown/i)
}))
