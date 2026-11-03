import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {resolve,isAbsolute} from 'node:path'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {isDeepStrictEqual} from 'node:util'

const allowed=[/^public\/motion-prompt\//,/^src\/site\/motion-prompt\//,/^scripts\/vendor\/motion-components\//,/^scripts\/motion-components\/(?!input-lock\.(?:mjs|test\.js)$)/,/^scripts\/motion-sorting\/history\.json$/,/^docs\/wukong-code-project\/(specs|plans)\/[^/]*motion[^/]*\.md$/,/^scripts\/(build-motion-components\.mjs|import-motion-components\.mjs|build-motion-detail-fonts\.py)$/,/^src\/styles\/ds\/skins\/motion-prompt-landing\.css$/,/^package(?:-lock)?\.json$/]
export function validatePaths(paths){
 for(const path of paths)if(isAbsolute(path)||path.split(/[\\/]/).includes('..')||!allowed.some(re=>re.test(path)))throw new Error('Patch outside motion scope: '+path)
}
export function validateReport(report,before,after){
 const old=new Map(before.map(e=>[e.id,e])),next=new Map(after.map(e=>[e.id,e]))
 if(next.size!==after.length||new Set(after.map(e=>e.ref)).size!==after.length)throw new Error('Duplicate catalog identity')
 for(const entry of before){const current=next.get(entry.id);for(const key of ['id','ref','pack','slug','source','parameters'])if(!current||!isDeepStrictEqual(entry[key],current[key]))throw new Error('Existing entry changed: '+entry.id+' '+key)}
 const refs=after.filter(e=>!old.has(e.id)).map(e=>e.ref)
 if(refs.length>5||!Array.isArray(report.newRefs)||!isDeepStrictEqual([...refs].sort(),[...report.newRefs].sort()))throw new Error('Report additions differ from catalog')
 if(report.outcome==='no_candidates'&&refs.length===0)return []
 if(report.outcome!=='integrated'||!refs.length)throw new Error('Invalid integration outcome')
 if(!Array.isArray(report.checks)||!isDeepStrictEqual(report.checks.map(c=>c.ref).sort(),[...refs].sort())||report.checks.some(c=>!Array.isArray(c.steps)))throw new Error('Missing per-effect browser checks')
 const selector=s=>typeof s==='string'&&s.trim().length>0&&!/:(?:has-text|text(?:-is|-matches)?|visible)\b|>>/.test(s)
 for(const check of report.checks)for(const step of check.steps){
  if(!step||!selector(step.selector)||!['click','fill','press','hover'].includes(step.action)||(['fill','press'].includes(step.action)&&typeof step.value!=='string'))throw new Error('Invalid browser check action')
  const e=step.expect
  if(e&&(!selector(e.selector)||!(typeof e.textIncludes==='string'||(typeof e.attribute==='string'&&typeof e.value==='string'))))throw new Error('Invalid browser check expectation')
 }
 return refs
}
export function extractProject(text){
 const parts=text.split(/^===== (.+?) =====\s*\n/m),files=new Map()
 for(let i=1;i<parts.length;i+=2){const name=parts[i];if(isAbsolute(name)||name.split(/[\\/]/).some(p=>p==='..'||p==='.git')||files.has(name))throw new Error('Unsafe or duplicate exported path: '+name);files.set(name,parts[i+1])}
 if(!files.has('package.json')||!files.has('index.html'))throw new Error('Missing project entry files')
 return files
}
export const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:128*1024*1024}).trim()
export function verifyPatch(artifactDir){
 const patch=readFileSync(resolve(artifactDir,'motion-daily.patch')),report=JSON.parse(readFileSync(resolve(artifactDir,'daily-report.json'),'utf8'))
 const before=JSON.parse(git('show','HEAD:public/motion-prompt/components/catalog.json'))
 const locks=JSON.parse(git('show','HEAD:scripts/motion-components/input-lock.json'))
 const pkg=JSON.parse(git('show','HEAD:package.json'))
 if(patch.length)git('apply','--index','--binary',resolve(artifactDir,'motion-daily.patch'))
 const names=git('diff','--cached','--name-only','-z').split('\0').filter(Boolean);validatePaths(names)
 const after=JSON.parse(readFileSync('public/motion-prompt/components/catalog.json','utf8'))
 const currentLocks=JSON.parse(readFileSync('scripts/motion-components/input-lock.json','utf8'))
 for(const [id,s] of Object.entries(locks.sources))if(currentLocks.sources[id]?.ref!==s.ref||currentLocks.sources[id]?.repo!==s.repo)throw new Error('Unapproved source upgrade: '+id)
 for(const [id,input]of Object.entries(locks.files))if(!isDeepStrictEqual(currentLocks.files[id],input))throw new Error('Existing external input lock changed: '+id)
 const currentPkg=JSON.parse(readFileSync('package.json','utf8'))
 for(const key of ['scripts','engines','overrides'])if(!isDeepStrictEqual(pkg[key],currentPkg[key]))throw new Error('Protected package configuration changed: '+key)
 for(const group of ['dependencies','devDependencies'])for(const [name,version]of Object.entries(pkg[group]||{}))if(currentPkg[group]?.[name]!==version)throw new Error('Existing dependency changed: '+name)
 const newRefs=validateReport(report,before,after)
 return {changed:newRefs.length>0,newRefs,digest:createHash('sha256').update(patch).digest('hex'),report}
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const result=verifyPatch(process.argv[2]);mkdirSync('.audit',{recursive:true});writeFileSync('.audit/verification.json',JSON.stringify(result,null,2)+'\n')
 if(process.env.GITHUB_OUTPUT)writeFileSync(process.env.GITHUB_OUTPUT,`changed=${result.changed}\ndigest=${result.digest}\n`,{flag:'a'})
 console.log(JSON.stringify({changed:result.changed,newRefs:result.newRefs,digest:result.digest}))
}
