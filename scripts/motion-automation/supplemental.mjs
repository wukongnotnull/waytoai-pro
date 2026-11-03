// Independent acceptance evidence. No clipboard access, response interception or
// product policy changes. --mode http never launches a browser. Mobile emulation
// is labelled separately from native CDP touch, which needs explicit --cases.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,mkdirSync,existsSync,renameSync} from 'node:fs'
import {resolve,sep} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import vm from 'node:vm'
import {contentVersion} from '../../src/site/content-version.js'

const allModes=['mobile','footer','http','sort','touch'],locales=['','/en','/zh-TW']
export function normalizeTouchGesture({action,durationMs=0}){
 assert(['tap','drag','hold'].includes(action),'Unknown native touch action')
 assert(Number.isFinite(durationMs)&&durationMs>=0&&durationMs<=5000&&(action!=='hold'||durationMs>0),'Native hold durationMs must be explicit and between 1 and 5000ms')
 return {action,durationMs}
}
export async function dispatchNativeTouch(cdp,from,to,{action,durationMs},wait){
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[from]})
 // The parent page clock remains native; never alter a paused preview clock.
 if(durationMs)await wait(durationMs)
 if(action==='drag')for(let step=1;step<=8;step++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{...from,x:from.x+(to.x-from.x)*step/8,y:from.y+(to.y-from.y)*step/8}]})
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
}
export function parseOptions(args){
 const options={base:'https://waytoai.cn',output:'.audit/supplemental',modes:['mobile','footer','http'],dist:'dist',mobileLocales:['cn']}
 const names=new Set(['base','output','mode','refs','cases','dist','locales'])
 for(let i=0;i<args.length;i+=2){
  const name=args[i]?.replace(/^--/,'');assert(args[i]?.startsWith('--')&&names.has(name)&&args[i+1],'Unknown or empty supplemental option: '+args[i])
  const value=args[i+1]
  if(name==='mode')options.modes=value.split(',')
  else if(name==='locales')options.mobileLocales=value.split(',')
  else options[name]=value
 }
 const base=new URL(options.base);assert(['https:','http:'].includes(base.protocol)&&!base.username&&!base.password&&!base.search&&!base.hash,'Base must be an HTTP server URL')
 options.base=options.base.replace(/\/$/,'')
 assert(options.modes.every(x=>allModes.includes(x))&&new Set(options.modes).size===options.modes.length,'Unknown or duplicate supplemental mode')
 assert(options.mobileLocales.every(x=>['cn','en','zh-TW'].includes(x))&&new Set(options.mobileLocales).size===options.mobileLocales.length,'Unknown or duplicate mobile locale')
 assert(!options.modes.includes('touch')||options.cases,'Native touch requires explicit --cases JSON with meaningful expected results')
 return options
}
export function selectEntries(catalog,refs){
 assert(Array.isArray(catalog),'Catalog must be an array')
 const selected=refs===undefined?catalog.filter(e=>['smoothui','animata'].includes(e.pack)):refs.split(',').map(ref=>{
  const matches=catalog.filter(e=>e.ref===ref);assert(matches.length===1,'Unknown or ambiguous supplemental reference: '+ref);return matches[0]
 })
 assert(selected.length,'No selected entry; refusing an empty passing report')
 assert(new Set(selected.map(e=>e.ref)).size===selected.length,'Duplicate supplemental references')
 return selected
}
function artifactPath(path){
 assert(typeof path==='string'&&path.startsWith('/motion-prompt/')&&!/[#\0\\]/.test(path)&&!decodeURIComponent(path.split('?')[0]).split('/').some(x=>x==='..'),'Invalid motion artifact path: '+path)
 const url=new URL(path,'https://motion.local')
 let version
 if(url.search){
  assert(['/motion-prompt/lucian/clock.js','/motion-prompt/components/frame.js'].includes(url.pathname)&&/^\?v=[a-f0-9]{12}$/.test(url.search),'Unknown or malformed artifact version query: '+path)
  version=url.search.slice(3)
 }
 return {pathname:url.pathname,version}
}
function artifactFile(path,dist){
 const {pathname,version}=artifactPath(path),root=resolve(dist),file=resolve(root,'.'+pathname);assert(file.startsWith(root+sep),'Artifact path escapes dist')
 if(version)assert.equal(version,contentVersion(readFileSync(file)),'Stale artifact content version: '+path)
 return file
}
export function collectHttpPaths(entries,dist='dist'){
 const paths=new Set(),queue=[]
 const add=path=>{artifactFile(path,dist);if(!paths.has(path)){paths.add(path);queue.push(path)}}
 for(const entry of entries){
  for(const key of ['previewUrl','codeUrl','licenseUrl'])add(entry[key])
  const legal='/motion-prompt/components/'+entry.pack+'.js.LEGAL.txt'
  if(existsSync(artifactFile(legal,dist)))add(legal)
 }
 for(let index=0;index<queue.length;index++){
  const path=queue[index],source=readFileSync(artifactFile(path,dist))
  if(!/\.(?:html|css)$/.test(path))continue
  const text=source.toString('utf8'),references=path.endsWith('.html')?[...text.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)].map(m=>m[1]):[...text.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)|@import\s+["']([^"']+)["']/gi)].map(m=>m[1]||m[2])
  for(const reference of references){
   if(/^(?:data:|#)/i.test(reference))continue
   const url=new URL(reference,'https://motion.local'+path)
   assert(url.origin==='https://motion.local','External preview dependency: '+reference)
   assert(!reference.includes('#'),'Artifact dependency hashes are not supported: '+reference)
   add(url.pathname+url.search)
  }
 }
 return [...paths].sort()
}
export async function checkHttpBytes(base,path,expected){
 const {pathname,version}=artifactPath(path)
 if(version)assert.equal(version,contentVersion(expected),'HTTP request version must match the actual expected bytes')
 const response=await fetch(base+path,{redirect:'manual',signal:AbortSignal.timeout(20000)})
 assert.equal(response.status,200,path+' must return a direct HTTP 200')
 const actual=Buffer.from(await response.arrayBuffer());assert(actual.equals(expected),path+' differs from current dist bytes')
 const contentType=response.headers.get('content-type'),record={path,pathname,...(version?{version}:{}),status:'passed',httpStatus:response.status,bytes:actual.length,sha256:createHash('sha256').update(actual).digest('hex'),contentType}
 if(pathname.endsWith('.txt')){
  new TextDecoder('utf-8',{fatal:true}).decode(actual)
  record.text={utf8:true,bom:actual.subarray(0,3).equals(Buffer.from([0xef,0xbb,0xbf])),charset:contentType?.match(/charset\s*=\s*([^;\s]+)/i)?.[1]??null}
 }
 return record
}
function expectedRepositories(catalog){
 const lock=JSON.parse(readFileSync('scripts/motion-components/input-lock.json','utf8'))
 const repos=['showheyohtaki/motion-prompt','Seokwoooo/lucian-uxui-prompt']
 for(const entry of catalog){assert.equal(entry.source.repo,lock.sources[entry.pack]?.repo,'Catalog source must match input lock');if(!repos.includes(entry.source.repo))repos.push(entry.source.repo)}
 return repos
}
async function ready(page,entry){
 await page.locator('#detail[open]').waitFor();const frame=page.frameLocator('#detail iframe')
 await frame.locator('body[data-sample="'+entry.slug+'"] #root main').waitFor({timeout:15000})
 await frame.locator('html[data-preview-status=ready]').waitFor()
 assert.equal(await page.locator('#detail iframe').getAttribute('sandbox'),'allow-scripts')
 assert.equal(new URL(page.url()).hash,'#'+entry.ref)
 await page.locator('#detail iframe').scrollIntoViewIfNeeded();return frame
}
async function screenshot(page,output,name){await page.screenshot({path:resolve(output,name+'.png'),timeout:10000})}
async function mobile(browser,options,entries,record){
 const {checkDaily}=await import('./daily-checks.mjs')
 record.expectedCount=entries.length*options.mobileLocales.length*3
 for(const locale of options.mobileLocales)for(const mode of ['normal','initial','toggle']){
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:mode==='initial'?'reduce':'no-preference'}),page=await context.newPage()
  try{for(const entry of entries){
   const name=entry.ref+'-'+locale+'-'+mode,errors=[],foreign=[],onError=e=>errors.push(e.message),onRequest=r=>{if(r.frame().parentFrame()&&/^https?:/.test(r.url())&&new URL(r.url()).origin!==new URL(options.base).origin)foreign.push(r.url())}
   page.on('pageerror',onError);page.on('request',onRequest)
   try{
    await page.emulateMedia({reducedMotion:mode==='initial'?'reduce':'no-preference'})
    await page.goto(options.base+(locale==='cn'?'':'/'+locale)+'/motion-prompt#'+entry.ref,{waitUntil:'domcontentloaded'})
    const frame=await ready(page,entry),capabilities=await page.evaluate(()=>({touchPoints:navigator.maxTouchPoints,coarse:matchMedia('(pointer: coarse)').matches,hoverNone:matchMedia('(hover: none)').matches}))
    assert(capabilities.touchPoints>0&&capabilities.coarse&&capabilities.hoverNone,'Real mobile emulation must expose touch/coarse/hover-none')
    await frame.locator('html[data-static="'+(mode==='initial'?'true':'false')+'"]').waitFor()
    if(mode==='toggle'){await page.emulateMedia({reducedMotion:'reduce'});await frame.locator('html[data-static=true]').waitFor()}
    await checkDaily(page,frame,entry);assert.deepEqual(errors,[]);assert.deepEqual(foreign,[])
    await screenshot(page,options.output,'mobile-'+name)
    record.results.push({ref:entry.ref,locale,mode,status:'passed',capabilities,device:'Chromium mobile emulation; no physical device',nativeTouchClaim:false})
   }catch(error){record.results.push({ref:entry.ref,locale,mode,status:'failed',error:String(error),errors,foreign});await screenshot(page,options.output,'mobile-'+name+'-failed').catch(()=>{})}
   finally{page.off('pageerror',onError);page.off('request',onRequest)}
  }}finally{await context.close()}
 }
}
async function footer(browser,options,catalog,record){
 const repos=expectedRepositories(catalog);record.expectedCount=6
 for(const locale of locales)for(const width of [1280,390]){
  const page=await browser.newPage({viewport:{width,height:844}})
  try{
   await page.goto(options.base+locale+'/motion-prompt',{waitUntil:'domcontentloaded'})
   await page.locator('#mp-credit-links a').first().waitFor()
   const links=await page.locator('#mp-credit-links a').evaluateAll(els=>els.map(el=>({name:el.textContent.replace('↗','').trim(),href:el.getAttribute('href')})))
   assert.deepEqual(links,repos.map(repo=>({name:repo,href:'https://github.com/'+repo})))
   assert.equal(await page.locator('#source-filter,#pack-filter,select[name=source],select[name=pack],[data-filter=source],[data-filter=pack]').count(),0,'Retired source filters must remain absent')
   await page.locator('#mp-credit-links').scrollIntoViewIfNeeded();await screenshot(page,options.output,'footer-'+(locale.slice(1)||'cn')+'-'+width)
   record.results.push({locale:locale||'zh-CN',width,status:'passed',links})
  }catch(error){record.results.push({locale:locale||'zh-CN',width,status:'failed',error:String(error)});await screenshot(page,options.output,'footer-'+(locale.slice(1)||'cn')+'-'+width+'-failed').catch(()=>{})}
  finally{await page.close()}
 }
}
async function sort(browser,options,entries,record){
 const context=vm.createContext({window:{}});vm.runInContext(readFileSync('public/motion-prompt/assets/chronology.js','utf8'),context)
 const chronology=context.window.MP_CHRONOLOGY;record.expectedCount=12
 for(const locale of locales)for(const width of [1280,390]){
  const page=await browser.newPage({viewport:{width,height:844}})
  try{
   await page.goto(options.base+locale+'/motion-prompt',{waitUntil:'domcontentloaded'});await page.locator('#sort-trigger').waitFor()
   for(const mode of ['added-desc','updated-desc']){
    await page.locator('#sort-trigger').click();await page.locator('#sort-option-'+mode).click()
    await page.waitForFunction(mode=>document.querySelector('#sort').value===mode,mode)
    const actual=await page.locator('#tiles-all > [id^="card-"]:not([hidden])').evaluateAll(els=>els.map(el=>el.id.slice(5)))
    const field=mode==='added-desc'?'addedAt':'updatedAt',expected=entries.toSorted((a,b)=>{
     assert(chronology[a.ref]?.[field]&&chronology[b.ref]?.[field],'Every selected entry needs dated chronology evidence')
     return Date.parse(chronology[b.ref][field])-Date.parse(chronology[a.ref][field])||a.name.en.localeCompare(b.name.en,'en',{sensitivity:'base'})||a.ref.localeCompare(b.ref,'en')
    }).map(e=>e.ref)
    assert.deepEqual(actual.filter(ref=>entries.some(e=>e.ref===ref)),expected,'Real gallery order of selected entries must match local chronology')
    assert.equal(new URL(page.url()).searchParams.get('sort'),mode)
    await screenshot(page,options.output,'sort-'+(locale.slice(1)||'cn')+'-'+width+'-'+mode)
    record.results.push({locale:locale||'zh-CN',width,mode,status:'passed',selectedOrder:expected})
   }
  }catch(error){record.results.push({locale:locale||'zh-CN',width,status:'failed',error:String(error)});await screenshot(page,options.output,'sort-'+(locale.slice(1)||'cn')+'-'+width+'-failed').catch(()=>{})}
  finally{await page.close()}
 }
}
async function touch(browser,options,entries,record){
 const cases=JSON.parse(readFileSync(options.cases,'utf8'));assert(Array.isArray(cases)&&cases.length,'Native touch cases must be a nonempty array')
 record.expectedCount=cases.length
 for(const [index,item] of cases.entries()){
  const entry=entries.find(e=>e.ref===item.ref);assert(entry&&typeof item.selector==='string','Invalid selected native touch case');const gesture=normalizeTouchGesture(item)
  const expected=item.expect;assert(expected?.selector&&(expected.attribute||expected.textIncludes!==undefined||expected.textEquals!==undefined||expected.value!==undefined),'Touch cases need a meaningful state/text/value assertion')
  const locale=item.locale==='en'?'/en':item.locale==='zh-TW'?'/zh-TW':'',mode=item.mode||'normal';assert(['normal','initial','toggle'].includes(mode),'Invalid touch motion mode')
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:mode==='initial'?'reduce':'no-preference'}),page=await context.newPage()
  try{
   await page.goto(options.base+locale+'/motion-prompt#'+entry.ref,{waitUntil:'domcontentloaded'});const frame=await ready(page,entry)
   if(mode==='toggle'){await page.emulateMedia({reducedMotion:'reduce'});await frame.locator('html[data-static=true]').waitFor()}
   const target=frame.locator(item.selector);await target.scrollIntoViewIfNeeded();const box=await target.boundingBox();assert(box&&box.width>0&&box.height>0,'Touch target must have actual painted geometry')
   await frame.locator('html').evaluate(()=>{window.__supplementalTouch=[];for(const name of ['pointerdown','pointermove','pointerup'])document.addEventListener(name,e=>window.__supplementalTouch.push({type:e.type,pointerType:e.pointerType,isTrusted:e.isTrusted}),true)})
   const from=item.from||[.5,.5],to=item.to||[.8,.5];for(const point of [from,to])assert(Array.isArray(point)&&point.length===2&&point.every(n=>Number.isFinite(n)&&n>=0&&n<=1),'Touch coordinates must be target-relative fractions')
   const cdp=await context.newCDPSession(page),point=p=>({x:box.x+box.width*p[0],y:box.y+box.height*p[1],radiusX:1,radiusY:1,force:1,id:1})
   await dispatchNativeTouch(cdp,point(from),point(to),gesture,ms=>page.waitForTimeout(ms))
   const result=frame.locator(expected.selector),deadline=Date.now()+5000;let last
   do{try{
    if(expected.attribute)assert.equal(await result.getAttribute(expected.attribute),String(expected.value))
    else if(expected.value!==undefined)assert.equal(await result.inputValue(),String(expected.value))
    if(expected.textIncludes!==undefined)assert((await result.innerText()).includes(expected.textIncludes))
    if(expected.textEquals!==undefined)assert.equal(await result.innerText(),expected.textEquals)
    last=null;break
   }catch(error){last=error;await page.waitForTimeout(40)}}while(Date.now()<deadline)
   if(last)throw last
   const events=await frame.locator('html').evaluate(()=>window.__supplementalTouch);assert(events.some(e=>e.type==='pointerdown'&&e.pointerType==='touch'&&e.isTrusted),'CDP input must generate actual trusted touch pointer events')
   await screenshot(page,options.output,'touch-'+index+'-'+entry.ref+'-'+mode)
   record.results.push({ref:entry.ref,locale:locale||'zh-CN',mode,status:'passed',input:'native CDP touch',gesture,events,expected})
  }catch(error){record.results.push({ref:entry.ref,locale:locale||'zh-CN',mode,status:'failed',error:String(error)});await screenshot(page,options.output,'touch-'+index+'-'+entry.ref+'-failed').catch(()=>{})}
  finally{await context.close()}
 }
}
export async function runSupplemental(options){
 const startedAt=new Date().toISOString(),started=performance.now(),records={}
 let browser,failure,previousEvidenceDirectory,entries=[],report
 if(existsSync(resolve(options.output,'results.json'))){previousEvidenceDirectory=options.output+'-previous-'+Date.now();renameSync(options.output,previousEvidenceDirectory)}
 mkdirSync(options.output,{recursive:true})
 try{
  const catalog=JSON.parse(readFileSync('public/motion-prompt/components/catalog.json','utf8'));entries=selectEntries(catalog,options.refs)
  if(options.modes.some(mode=>mode!=='http')){const {chromium}=await import('playwright');browser=await chromium.launch()}
  for(const mode of options.modes){
   const record=records[mode]={expectedCount:0,results:[]},start=performance.now()
   if(mode==='http'){
    const paths=collectHttpPaths(entries,options.dist);record.expectedCount=paths.length
    for(const path of paths)try{record.results.push(await checkHttpBytes(options.base,path,readFileSync(artifactFile(path,options.dist))))}catch(error){record.results.push({path,status:'failed',error:String(error)})}
   }else await ({mobile,footer,sort,touch}[mode])(browser,options,mode==='footer'?catalog:entries,record)
   record.actualCount=record.results.length;record.failedCount=record.results.filter(r=>r.status==='failed').length;record.passedCount=record.results.length-record.failedCount;record.durationMs=Math.round(performance.now()-start)
   record.status=record.expectedCount>0&&record.actualCount===record.expectedCount&&!record.failedCount?'passed':'failed'
  }
 }catch(error){failure=String(error);console.error(error)}
 finally{
  try{await browser?.close()}catch(error){failure=(failure?failure+'; ':'')+'Browser cleanup failed: '+error}
  report={base:options.base,startedAt,checkedAt:new Date().toISOString(),durationMs:Math.round(performance.now()-started),status:!failure&&options.modes.every(mode=>records[mode]?.status==='passed')?'passed':'failed',selectedRefs:entries.map(e=>e.ref),modes:options.modes,workers:1,previousEvidenceDirectory,failure,records}
  writeFileSync(resolve(options.output,'results.json'),JSON.stringify(report,null,2)+'\n')
 }
 return report
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 try{const report=await runSupplemental(parseOptions(process.argv.slice(2)));console.log('Supplemental '+report.status+': '+report.modes.join(', '));if(report.status!=='passed')process.exitCode=1}
 catch(error){console.error(error);process.exitCode=1}
}
