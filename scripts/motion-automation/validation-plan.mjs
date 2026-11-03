// Scope browser work from real inputs; static/catalog contracts still run globally.
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,mkdirSync,existsSync,lstatSync,readlinkSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {resolve,dirname} from 'node:path'
import {pathToFileURL} from 'node:url'

const catalogPath='public/motion-prompt/components/catalog.json',lockPath='scripts/motion-components/input-lock.json'
const dailyPacks=new Set(['movin','fancy','kokonut','affectui','smoothui','animata'])
const representatives=['velora--file-drop','fluid--dropdown','libraries--metal-fx','magicui--animated-subscribe-button','primitives--toolbar-dynamic','movin--domain','fancy--elastic-line']
const canonical=value=>JSON.stringify(value,(_,item)=>item&&typeof item==='object'&&!Array.isArray(item)?Object.fromEntries(Object.entries(item).sort(([a],[b])=>a.localeCompare(b))):item)
const digest=value=>createHash('sha256').update(value).digest('hex')
const git=(cwd,...args)=>execFileSync('git',args,{cwd,encoding:'utf8',maxBuffer:16*1024*1024})
const pathsFrom=value=>value.split('\0').filter(Boolean)
function validateCatalog(catalog){
 if(!Array.isArray(catalog))throw new Error('Catalog must be an array')
 const refs=new Set()
 for(const e of catalog){
  if(!e||!e.pack||!e.slug||e.ref!==e.pack+'--'+e.slug||!/^[a-z0-9-]+$/.test(e.pack+e.slug)||refs.has(e.ref))throw new Error('Invalid or duplicate catalog reference: '+e?.ref)
  refs.add(e.ref)
 }
 return catalog
}
const isPolicy=path=>/(^|\/)(AGENTS|CLAUDE)\.md$/.test(path)
const isDocument=path=>/\.(md|mdx)$/i.test(path)&&!isPolicy(path)
const runtimePath=path=>/^(?:\.audit|\.git|\.astro|dist)(?:\/|$)/.test(path)||/(^|\/)node_modules(?:\/|$)/.test(path)
// Match the conservative scope rule: a shared builder need not contain "motion"
// in its filename to affect the gallery. Runtime evidence/dev links are excluded.
const relevantInput=path=>isPolicy(path)||(!isDocument(path)&&!runtimePath(path)&&!path.startsWith('docs/'))

export function computeValidationFingerprint(cwd=process.cwd(),base=''){
 const paths=[...new Set(pathsFrom(git(cwd,'ls-files','--cached','--others','--exclude-standard','-z')))].filter(relevantInput).sort()
 const hash=createHash('sha256').update('motion-validation-plan-v1\0'+base+'\0')
 for(const path of paths){
  hash.update(path+'\0')
  const file=resolve(cwd,path)
  let state
  try{state=lstatSync(file)}catch(error){if(error.code!=='ENOENT')throw error}
  if(!state)hash.update('<deleted>')
  else if(state.isSymbolicLink())hash.update('symlink:'+readlinkSync(file))
  else if(state.isFile())hash.update(digest(readFileSync(file)))
  else throw new Error('Cannot fingerprint a non-file implementation input: '+path)
  hash.update('\0')
 }
 return hash.digest('hex')
}

export function createValidationPlan({before,after,changedPaths,base,beforeLock,afterLock}){
 validateCatalog(before);validateCatalog(after)
 if(!after.length)throw new Error('Cannot validate an empty catalog')
 const old=new Map(before.map(e=>[e.ref,e])),current=new Map(after.map(e=>[e.ref,e])),packs=new Set(after.map(e=>e.pack))
 const newRefs=after.filter(e=>!old.has(e.ref)).map(e=>e.ref)
 const updatedRefs=after.filter(e=>old.has(e.ref)&&canonical(old.get(e.ref))!==canonical(e)).map(e=>e.ref)
 const removedRefs=before.filter(e=>!current.has(e.ref)).map(e=>e.ref)
 const chosen=new Set([...newRefs,...updatedRefs]),reasons=[],changedPacks=new Set()
 let fullRegression=removedRefs.length>0
 if(removedRefs.length)reasons.push('Removed entries affect navigation: '+removedRefs.join(','))
 if(newRefs.length||updatedRefs.length)reasons.push('New or changed catalog entries')
 const addPack=(pack,path)=>{
  if(!packs.has(pack)){fullRegression=true;reasons.push('Unknown source scope: '+path);return}
  changedPacks.add(pack);reasons.push('Source pack '+pack+': '+path)
 }
 const metadataChanged=newRefs.length+updatedRefs.length+removedRefs.length>0
 const lockChangedPacks=beforeLock&&afterLock?[...new Set([...Object.keys(beforeLock.sources||{}),...Object.keys(afterLock.sources||{})])].filter(pack=>canonical(beforeLock.sources?.[pack])!==canonical(afterLock.sources?.[pack])):null
 for(const path of [...new Set(changedPaths)].sort()){
  if(!relevantInput(path))continue
  if([catalogPath,'public/motion-prompt/assets/components-catalog.js','scripts/motion-components/catalog.mjs','scripts/motion-components/extra-catalog.mjs','scripts/motion-components/daily-catalog.mjs','scripts/motion-components/settings.mjs'].includes(path)){
   // Build before planning: the generated catalog is the metadata source of truth.
   // An input change without any generated entry diff is conservatively global.
   if(!metadataChanged){fullRegression=true;reasons.push('Catalog input/artifact changed without an entry diff: '+path)}
   continue
  }
  if([lockPath,'public/motion-prompt/components/sources.json','scripts/vendor/motion-components/sources.json'].includes(path)){
   if(lockChangedPacks?.length){for(const pack of lockChangedPacks)addPack(pack,path)}
   else {fullRegression=true;reasons.push('Unscoped source manifest change: '+path)}
   if(beforeLock&&afterLock&&canonical(beforeLock.files)!==canonical(afterLock.files)){fullRegression=true;reasons.push('Shared locked files changed')}
   continue
  }
  const artifact=path.match(/^public\/motion-prompt\/(?:components\/previews\/([^/]+)\.html|code\/([^/]+)\.txt)$/)
  if(artifact){const ref=artifact[1]||artifact[2];if(current.has(ref))chosen.add(ref);else {fullRegression=true;reasons.push('Unknown or removed generated entry: '+path)}continue}
  const packPath=path.match(/^scripts\/motion-components\/([a-z0-9-]+)\.tsx$/)||path.match(/^scripts\/vendor\/motion-components\/([^/]+)\//)||path.match(/^public\/motion-prompt\/components\/(?:licenses\/)?([a-z0-9-]+)\.(?:js(?:\.LEGAL\.txt)?|txt)$/)
  if(packPath){addPack(packPath[1],path);continue}
  fullRegression=true;reasons.push('Shared or unknown implementation: '+path)
 }
 for(const e of after)if(changedPacks.has(e.pack))chosen.add(e.ref)
 // Old representative regressions accompany every scoped integration.
 for(const pack of packs){const representative=after.find(e=>e.pack===pack&&representatives.includes(e.ref))||after.find(e=>e.pack===pack);chosen.add(representative.ref)}
 const browserRefs=after.filter(e=>fullRegression||chosen.has(e.ref)).map(e=>e.ref)
 if(!reasons.length)reasons.push('No implementation change; representative browser regressions')
 return {version:1,base,fullRegression,reasons,changedPaths:[...new Set(changedPaths)].sort(),newRefs,updatedRefs,removedRefs,browserRefs,dailyRefs:after.filter(e=>browserRefs.includes(e.ref)&&dailyPacks.has(e.pack)).map(e=>e.ref),legacyRefs:['lp--magnetic-button','web-motion--blur-up-gallery'],additionalChecksRequired:newRefs.filter(ref=>!['velora','fluid','libraries','magicui','primitives','movin','fancy','kokonut','affectui','smoothui','animata'].includes(current.get(ref).pack)),staticChecks:'full',catalogDigest:digest(canonical(after))}
}

export function planValidation({cwd=process.cwd(),base}){
 if(!base)throw new Error('Pass an explicit --base Git reference')
 const commit=git(cwd,'rev-parse','--verify','--end-of-options',base+'^{commit}').trim()
 const inputDigest=computeValidationFingerprint(cwd,commit)
 const before=JSON.parse(git(cwd,'show',commit+':'+catalogPath)),after=JSON.parse(readFileSync(resolve(cwd,catalogPath),'utf8'))
 const changedPaths=[...pathsFrom(git(cwd,'diff','--name-only','--no-renames','-z',commit,'--')),...pathsFrom(git(cwd,'ls-files','--others','--exclude-standard','-z'))]
 let beforeLock,afterLock
 if(existsSync(resolve(cwd,lockPath))){
  afterLock=JSON.parse(readFileSync(resolve(cwd,lockPath),'utf8'))
  if(pathsFrom(git(cwd,'ls-tree','-r','--name-only','-z',commit,'--',lockPath)).length)beforeLock=JSON.parse(git(cwd,'show',commit+':'+lockPath))
 }
 const plan=createValidationPlan({before,after,changedPaths,base:commit,beforeLock,afterLock})
 if(inputDigest!==computeValidationFingerprint(cwd,commit))throw new Error('Implementation inputs changed while planning; generate the plan again')
 return {...plan,inputDigest}
}

export function selectValidationEntries(catalog,{kind,refs,planPath,cwd=process.cwd()}={}){
 validateCatalog(catalog)
 if(!['daily','live'].includes(kind))throw new Error('Unknown validation kind: '+kind)
 const available=catalog.filter(e=>kind!=='daily'||dailyPacks.has(e.pack))
 let explicit
 if(refs!==undefined){
  if(typeof refs!=='string')throw new Error('Explicit references must be a comma-separated string')
  const names=refs.split(',').map(x=>x.trim())
  if(names.some(x=>!x)||new Set(names).size!==names.length)throw new Error('Empty or duplicate explicit reference')
  explicit=names.map(name=>{const match=available.filter(e=>e.ref===name||(kind==='daily'&&e.slug===name));if(match.length!==1)throw new Error('Unknown or ambiguous reference: '+name);return match[0].ref})
  if(new Set(explicit).size!==explicit.length)throw new Error('Duplicate explicit reference')
 }
 let planned
 if(planPath!==undefined){
  if(!planPath)throw new Error('Validation plan path must not be empty')
  const plan=JSON.parse(readFileSync(resolve(cwd,planPath),'utf8'))
  planned=kind==='daily'?plan.dailyRefs:plan.browserRefs
  if(plan.version!==1||!Array.isArray(planned)||!planned.length||planned.some(ref=>!available.some(e=>e.ref===ref))||new Set(planned).size!==planned.length)throw new Error('Invalid or empty '+kind+' validation plan')
  if(typeof plan.base!=='string'||git(cwd,'rev-parse','--verify','--end-of-options',plan.base+'^{commit}').trim()!==plan.base)throw new Error('Validation plan base must be an immutable Git commit')
  const required=planValidation({cwd,base:plan.base})
  if(plan.catalogDigest!==digest(canonical(catalog))||!plan.inputDigest||plan.inputDigest!==required.inputDigest)throw new Error('Stale validation plan: implementation inputs changed; generate the plan again')
  for(const key of ['fullRegression','newRefs','updatedRefs','removedRefs','browserRefs','dailyRefs','legacyRefs','additionalChecksRequired','staticChecks','catalogDigest'])if(canonical(plan[key])!==canonical(required[key]))throw new Error('Validation plan scope differs from the required current scope: '+key)
  if(explicit&&(explicit.length!==planned.length||explicit.some(ref=>!planned.includes(ref))))throw new Error('Explicit references conflict with the complete validation plan; omit the plan for a diagnostic rerun')
 }
 const selected=available.filter(e=>(!planned||planned.includes(e.ref))&&(!explicit||explicit.includes(e.ref)))
 if(!selected.length)throw new Error('No '+kind+' validation entries selected; record not-applicable explicitly instead of reporting a passing matrix')
 return selected
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 try{
  const options={}
  for(let i=2;i<process.argv.length;i+=2){const name=process.argv[i];if(!['--base','--output'].includes(name)||!process.argv[i+1])throw new Error('Usage: validation-plan.mjs --base <git-ref> --output <json>');options[name.slice(2)]=process.argv[i+1]}
  if(!options.output)throw new Error('Pass --output <json>')
  const plan=planValidation({base:options.base}),output=resolve(options.output);mkdirSync(dirname(output),{recursive:true});writeFileSync(output,JSON.stringify(plan,null,2)+'\n')
  console.log('Validation plan: '+plan.browserRefs.length+' browser refs, '+plan.dailyRefs.length+' daily refs; '+(plan.fullRegression?'full':'scoped')+' regression; '+output)
 }catch(error){console.error(String(error));process.exitCode=1}
}
