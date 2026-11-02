import { it, expect, afterEach } from 'vitest'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { withPinnedInputs } from './input-lock.mjs'

const roots=[]
afterEach(()=>{for(const p of roots.splice(0))rmSync(p,{recursive:true,force:true})})
function fixture(){
  const root=mkdtempSync(join(tmpdir(),'motion-input-test-'));roots.push(root)
  const dir=join(root,'checkout');mkdirSync(join(dir,'src'),{recursive:true})
  const git=(...args)=>execFileSync('git',args,{cwd:dir,encoding:'utf8'}).trim()
  git('init','-q');git('config','user.email','fixture@example.invalid');git('config','user.name','Fixture')
  writeFileSync(join(dir,'src/code.ts'),'export const value = 1\n')
  writeFileSync(join(dir,'LICENSE'),'fixture source license\n')
  git('add','.');git('commit','-qm','fixture')
  const ref=git('rev-parse','HEAD')
  writeFileSync(join(root,'font-license.txt'),'fixture font license\n')
  const sha256=createHash('sha256').update(readFileSync(join(root,'font-license.txt'))).digest('hex')
  const lock={sources:{sample:{repo:'example/sample',ref,paths:['LICENSE','src']}},files:{fontLicense:{path:'font-license.txt',sha256}}}
  const invoke=run=>withPinnedInputs(lock,{sample:dir},run,{root})
  return {root,dir,git,lock,invoke}
}
it('uses committed snapshots and verified local bytes, then removes temporary snapshots',()=>{
  const f=fixture();let snapshot
  f.invoke((dirs,files)=>{
    snapshot=dirs.sample
    expect(snapshot).not.toBe(f.dir)
    expect(readFileSync(join(snapshot,'src/code.ts'),'utf8')).toBe('export const value = 1\n')
    expect(files.fontLicense.toString()).toBe('fixture font license\n')
  })
  expect(existsSync(snapshot)).toBe(false)
})
it.each(['modified','staged','deleted','untracked'])('rejects %s input before invoking the writer',kind=>{
  const f=fixture();let wrote=false
  if(kind==='deleted')rmSync(join(f.dir,'src/code.ts'))
  else if(kind==='untracked')writeFileSync(join(f.dir,'extra.txt'),'untracked')
  else {writeFileSync(join(f.dir,'src/code.ts'),'changed');if(kind==='staged')f.git('add','src/code.ts')}
  expect(()=>f.invoke(()=>{wrote=true})).toThrow(/sample.*dirty/i)
  expect(wrote).toBe(false)
})
it('rejects a different commit before invoking the writer',()=>{
  const f=fixture();f.git('commit','--allow-empty','-qm','different')
  expect(()=>f.invoke(()=>{})).toThrow(/sample.*commit/i)
})
it('imports committed bytes even when assume-unchanged hides worktree changes',()=>{
  const f=fixture();f.git('update-index','--assume-unchanged','src/code.ts')
  writeFileSync(join(f.dir,'src/code.ts'),'uncommitted bytes')
  f.invoke(dirs=>expect(readFileSync(join(dirs.sample,'src/code.ts'),'utf8')).toBe('export const value = 1\n'))
})
it('ignores export substitutions and ignored worktree files when reading raw blobs',()=>{
  const f=fixture()
  writeFileSync(join(f.dir,'.gitattributes'),'src/* export-subst\n')
  writeFileSync(join(f.dir,'.gitignore'),'src/ignored.ts\n')
  writeFileSync(join(f.dir,'src/code.ts'),'$Format:%H$\n')
  f.git('add','.');f.git('commit','-qm','attributes');f.lock.sources.sample.ref=f.git('rev-parse','HEAD')
  writeFileSync(join(f.dir,'src/ignored.ts'),'ignored bytes')
  f.invoke(dirs=>{
    expect(readFileSync(join(dirs.sample,'src/code.ts'),'utf8')).toBe('$Format:%H$\n')
    expect(existsSync(join(dirs.sample,'src/ignored.ts'))).toBe(false)
  })
})
it('reads locked objects without local Git replacement overrides',()=>{
  const f=fixture(),original=f.git('rev-parse','HEAD:src/code.ts')
  writeFileSync(join(f.root,'replacement'),'replacement bytes')
  const replacement=f.git('hash-object','-w',join(f.root,'replacement'))
  f.git('replace',original,replacement)
  f.invoke(dirs=>expect(readFileSync(join(dirs.sample,'src/code.ts'),'utf8')).toBe('export const value = 1\n'))
})
it.each(['changed','missing'])('rejects a %s local license before invoking the writer',kind=>{
  const f=fixture();let wrote=false
  if(kind==='missing')rmSync(join(f.root,'font-license.txt'))
  else writeFileSync(join(f.root,'font-license.txt'),'wrong license')
  expect(()=>f.invoke(()=>{wrote=true})).toThrow(/fontLicense/)
  expect(wrote).toBe(false)
})
it('preflights all sources before invoking the writer',()=>{
  const f=fixture();f.lock.sources.other={...f.lock.sources.sample,ref:'0'.repeat(40)}
  expect(()=>withPinnedInputs(f.lock,{sample:f.dir,other:f.dir},()=>{throw new Error('writer ran')},{root:f.root})).toThrow(/other.*commit/i)
})
it('rejects a missing locked source path before invoking the writer',()=>{
  const f=fixture();f.lock.sources.sample.paths.push('missing.ts')
  expect(()=>f.invoke(()=>{throw new Error('writer ran')})).toThrow(/sample.*missing.ts/)
})
it('rejects local inputs outside the project',()=>{
  const f=fixture();f.lock.files.fontLicense.path='../outside.txt'
  expect(()=>f.invoke(()=>{})).toThrow(/fontLicense/)
})
it('cleans snapshots when the writer fails',()=>{
  const f=fixture();let snapshot
  expect(()=>f.invoke(dirs=>{snapshot=dirs.sample;throw new Error('writer failed')})).toThrow('writer failed')
  expect(existsSync(snapshot)).toBe(false)
  expect(existsSync(f.dir)).toBe(true)
})
