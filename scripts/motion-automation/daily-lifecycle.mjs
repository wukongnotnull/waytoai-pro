// Actual frozen pixels, raw clock and real iframe/frame unmounts.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFileSync,mkdirSync,writeFileSync,existsSync,renameSync} from 'node:fs'
import {selectValidationEntries} from './validation-plan.mjs'

const base=(process.env.MOTION_LIVE_BASE||'https://waytoai.cn').replace(/\/$/,''),out=process.env.MOTION_LIFECYCLE_OUTPUT||'.audit/daily-lifecycle'
const startedAt=new Date().toISOString(),started=performance.now(),results=[],capabilityResults=[],failures=[],pageErrors=[],cspErrors=[],failedRequests=[]
let browser,context,page,currentCase={phase:'selection'},entries=[],expectedCount=0,previousEvidenceDirectory
if(existsSync(out+'/results.json')){previousEvidenceDirectory=out+'-previous-'+Date.now();renameSync(out,previousEvidenceDirectory)}
mkdirSync(out,{recursive:true})
const safeText=value=>String(value).replace(/data:[^\s"')]+/g,'data:[omitted]').slice(0,3000)
function observe(p){
 p.on('pageerror',error=>pageErrors.push(safeText(error)))
 p.on('console',message=>{if(message.type()==='error'&&/content security policy|refused to .*?(?:load|frame|connect)|violates .*?(?:directive|policy)/i.test(message.text()))cspErrors.push(safeText(message.text()))})
 p.on('requestfailed',request=>failedRequests.push({url:request.url(),failure:request.failure()?.errorText??null}))
}
async function until(check,message,timeout=15000){
 const end=Date.now()+timeout;let last
 do{try{return await check()}catch(error){last=error}await page.waitForTimeout(40)}while(Date.now()<end)
 throw new Error(message+': '+String(last))
}
async function visiblePreview(){
 const iframe=page.locator('#detail iframe');await iframe.scrollIntoViewIfNeeded();await page.waitForTimeout(200)
 const rect=await iframe.boundingBox(),viewport=page.viewportSize()
 assert(rect&&rect.x>=0&&rect.y>=0&&rect.x+rect.width<=viewport.width&&rect.y+rect.height<=viewport.height,'Pause measurements require the real preview fully onscreen: '+JSON.stringify(rect))
 return rect
}
async function mounted(iframe,e,handles){
 await iframe.waitFor({state:'visible'});assert.equal(await iframe.getAttribute('sandbox'),'allow-scripts')
 const handle=await iframe.elementHandle();assert(handle);handles.push(handle)
 const frame=await handle.contentFrame();assert(frame&&!frame.isDetached())
 await frame.locator('body[data-sample="'+e.slug+'"] #root main').waitFor();await frame.locator('html[data-preview-status=ready]').waitFor()
 assert.equal(await handle.evaluate(el=>el.isConnected),true)
 return {handle,frame,url:frame.url()}
}
async function detached(iframe,previous,label){
 await iframe.waitFor({state:'detached'})
 await until(async()=>{assert.equal(await previous.handle.evaluate(el=>el.isConnected),false,label+' removes the actual iframe');assert.equal(previous.frame.isDetached(),true,label+' detaches its browsing frame')},label+' retained the previous frame')
 return {previousUrl:previous.url,previousElementConnected:false,previousFrameDetached:true}
}
async function cardState(ref){
 return page.evaluate(ref=>{const card=document.getElementById('card-'+ref),r=card?.getBoundingClientRect();return {scrollY,viewportHeight:innerHeight,documentHeight:document.documentElement.scrollHeight,card:card?{hidden:card.hidden,rect:r.toJSON(),documentY:r.top+scrollY,frameCount:card.querySelectorAll('iframe').length,outsideObserverMargin:r.bottom< -160||r.top>innerHeight+160}:null}},ref)
}
async function diagnostics(){
 const frames=await Promise.all(page.frames().map(async frame=>{const result={url:frame.url(),detached:frame.isDetached()};try{result.document=await frame.locator('html').evaluate(el=>({ready:el.dataset.previewStatus,sample:document.body?.dataset.sample,static:el.dataset.static,classes:el.className,hidden:document.hidden,clock:performance.now(),text:document.body?.innerText.slice(0,1000)}),undefined,{timeout:2000})}catch(error){result.error=safeText(error)}return result}))
 return {currentCase,url:page.url(),card:currentCase.ref?await cardState(currentCase.ref):null,frames,pageErrors,cspErrors,failedRequests}
}

try{
 entries=selectValidationEntries(JSON.parse(readFileSync('public/motion-prompt/components/catalog.json')),{kind:'daily',refs:process.env.MOTION_DAILY_REFS});expectedCount=entries.length
 currentCase={phase:'browser-launch'};browser=await chromium.launch();context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'no-preference'});page=await context.newPage();page.setDefaultNavigationTimeout(60000);observe(page)
 for(const e of entries){
  const caseStarted=performance.now(),handles=[];currentCase={ref:e.ref,phase:'detail-ready',started:caseStarted}
  try{
   await page.goto(base+'/motion-prompt#'+e.ref,{waitUntil:'domcontentloaded'});await page.locator('#detail[open]').waitFor()
   const detailIframe=page.locator('#detail iframe'),detail=await mounted(detailIframe,e,handles),f=detail.frame
   await visiblePreview();await f.locator('body').evaluate(async()=>{await document.fonts.ready;await document.fonts.load('12px Inter')});await page.waitForTimeout(700)
   if(await page.locator('#d-play').getAttribute('aria-pressed')!=='true')await page.locator('#d-play').click()
   await f.locator('html:not(.paused)').waitFor();const visibleBeforePause=await visiblePreview(),runningStart=await f.locator('html').evaluate(()=>performance.now())
   const runningEnd=await until(async()=>{const now=await f.locator('html').evaluate(()=>performance.now());assert(now>runningStart,'Visible normal preview clock must advance before pause');return now},'Visible normal clock did not advance')
   currentCase.phase='pause';await page.locator('#d-play').click();await f.locator('html.paused').waitFor();assert.equal(await page.locator('#d-play').getAttribute('aria-pressed'),'false')
   const visibleWhilePaused=await visiblePreview();await page.waitForTimeout(150)
   const sample=()=>f.locator('html').evaluate(()=>({className:document.documentElement.className,static:document.documentElement.dataset.static,time:performance.now(),fonts:document.fonts.status,pills:[...document.querySelectorAll('.field-query__pill')].map(el=>({rect:el.getBoundingClientRect().toJSON(),shadow:getComputedStyle(el).boxShadow,background:getComputedStyle(el).backgroundColor})),animations:document.getAnimations().map(a=>({name:a.animationName,playState:a.playState,currentTime:a.currentTime}))}))
   const initial=await sample(),time=await f.locator('html').evaluate(()=>performance.now()),before=await detailIframe.screenshot();await page.waitForTimeout(250)
   assert.equal(await f.locator('html').evaluate(()=>performance.now()),time,'Real paused child JS clock must remain frozen')
   const middle=await sample(),after=await detailIframe.screenshot(),final=await sample();assert.equal(final.time,time,'Screenshot must not resume the paused clock')
   writeFileSync(out+'/'+e.ref+'-before.png',before);writeFileSync(out+'/'+e.ref+'-after.png',after)
   let pixelDifference={max:0,pixels:0}
   if(!before.equals(after)){
    writeFileSync(out+'/'+e.ref+'-paused-state.json',JSON.stringify(await f.locator('html').evaluate(()=>({animations:document.getAnimations().map(a=>({playState:a.playState,currentTime:a.currentTime,target:a.effect?.target?.outerHTML})),body:document.body.innerHTML})),null,2))
    pixelDifference=await page.evaluate(async data=>{const read=async b64=>{const blob=new Blob([Uint8Array.from(atob(b64),c=>c.charCodeAt(0))],{type:'image/png'}),image=await createImageBitmap(blob),canvas=new OffscreenCanvas(image.width,image.height),ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);return ctx.getImageData(0,0,image.width,image.height).data},a=await read(data[0]),b=await read(data[1]);let max=0,pixels=0;for(let i=0;i<a.length;i+=4){let changed=false;for(let c=0;c<4;c++){const d=Math.abs(a[i+c]-b[i+c]);max=Math.max(max,d);if(d)changed=true}if(changed)pixels++}return {max,pixels}},[before.toString('base64'),after.toString('base64')])
    writeFileSync(out+'/'+e.ref+'-pixel-diff.json',JSON.stringify(pixelDifference));assert(e.pack==='movin'&&e.slug==='query'&&pixelDifference.max<=1&&pixelDifference.pixels<=16,e.ref+' paused image difference '+JSON.stringify(pixelDifference));assert.deepEqual(initial,middle);assert.deepEqual(initial,final)
   }
   await page.screenshot({path:out+'/'+e.ref+'-paused.png'})
   currentCase.phase='resume';await page.locator('#d-play').click();await f.locator('html:not(.paused)').waitFor();const visibleAfterResume=await visiblePreview()
   const resumed=await until(async()=>{const now=await f.locator('html').evaluate(()=>performance.now());assert(now>time,'Real visible child clock must resume');return now},'Visible normal clock did not resume')
   const pause={visibleBeforePause,visibleWhilePaused,visibleAfterResume,runningStart,runningEnd,frozen:time,resumed,pixelDifference,initial,middle,final}
   writeFileSync(out+'/'+e.ref+'-timing.json',JSON.stringify(pause,null,2))
   currentCase.phase='detail-close';await page.locator('#d-close').click();await page.locator('#detail').waitFor({state:'hidden'});const detailClose=await detached(detailIframe,detail,'Detail close')
   currentCase.phase='filter-mount';const search=page.locator('#q'),card=page.locator('#card-'+e.ref);await search.fill(e.name?.en||e.slug);await card.scrollIntoViewIfNeeded();const filtered=await mounted(card.locator('iframe'),e,handles)
   currentCase.phase='filter-unmount';await search.fill('no-matching-motion-entry-xyz');assert.equal(await card.isVisible(),false);const filter=await detached(card.locator('iframe'),filtered,'No-match filter')
   currentCase.phase='restore-mount';await search.fill('');await card.scrollIntoViewIfNeeded();const restored=await mounted(card.locator('iframe'),e,handles);assert.notEqual(restored.frame,filtered.frame,'Restoring results must create a new browsing frame')
   const beforeScroll=await cardState(e.ref);currentCase.phase='offscreen-unmount'
   const scroll=await page.evaluate(ref=>{const card=document.getElementById('card-'+ref),y=card.getBoundingClientRect().top+scrollY,target=y<innerHeight*3?document.documentElement.scrollHeight:0,before=scrollY;window.scrollTo({left:0,top:target,behavior:'instant'});return {before,requested:target,cardDocumentY:y}},e.ref)
   await until(async()=>{const s=await cardState(e.ref);assert(Math.abs(s.scrollY-scroll.before)>s.viewportHeight,'Scroll must actually move beyond one viewport');assert.equal(s.card?.hidden,false);assert.equal(s.card?.outsideObserverMargin,true)},'Card did not leave the real viewport and preload margin')
   const offscreen=await detached(card.locator('iframe'),restored,'Real offscreen scroll'),afterScroll=await cardState(e.ref)
   assert.deepEqual(pageErrors,[]);assert.deepEqual(cspErrors,[])
   const record={ref:e.ref,status:'passed',durationMs:Math.round(performance.now()-caseStarted),pause,detailClose,filter,restoredNewFrame:restored.frame!==filtered.frame,offscreen:{...offscreen,scroll,beforeScroll,afterScroll}}
   results.push(record);writeFileSync(out+'/'+e.ref+'-lifecycle.json',JSON.stringify(record,null,2));console.log('Daily lifecycle passed '+e.ref)
  }finally{await Promise.allSettled(handles.map(handle=>handle.dispose()))}
 }
 await context.close();context=null;page=null
 // Canvas capability absence and actual touchscreen remain a separate, labelled check.
 currentCase={capability:'no-2d-canvas',phase:'capability-touch'};context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});await context.addInitScript(()=>{const native=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='2d'?null:native.call(this,type,...args)}})
 page=await context.newPage();page.setDefaultNavigationTimeout(60000);observe(page);await page.goto(base+'/motion-prompt#movin--xy-pad',{waitUntil:'domcontentloaded'});const f=page.frameLocator('#detail iframe');await f.locator('[data-fallback=true]').waitFor();await page.locator('#detail iframe').scrollIntoViewIfNeeded()
 const d=f.getByRole('slider'),b=await d.boundingBox(),before=await d.getAttribute('aria-valuenow');assert(b);await page.touchscreen.tap(b.x+b.width*.8,b.y+b.height*.3);assert.notEqual(await d.getAttribute('aria-valuenow'),before);assert(await f.locator('[data-static-puck]').evaluate(el=>el.getBoundingClientRect().width>0));await page.screenshot({path:out+'/xy-pad-null-canvas-touch.png'})
 capabilityResults.push({capability:'no-2d-canvas',touch:'actual touchscreen passed',status:'passed'});assert.deepEqual(pageErrors,[]);assert.deepEqual(cspErrors,[])
 assert.equal(results.length,expectedCount);assert.equal(new Set(results.map(row=>row.ref)).size,expectedCount);assert.equal(capabilityResults.length,1)
}catch(error){
 const record={...currentCase,error:safeText(error?.stack??error)};delete record.started;failures.push(record);process.exitCode=1;console.error('Daily lifecycle FAILED '+JSON.stringify(record))
 if(currentCase.ref)results.push({ref:currentCase.ref,status:'failed',phase:currentCase.phase,error:safeText(error),durationMs:Math.round(performance.now()-(currentCase.started??started))})
 if(page){await page.screenshot({path:out+'/'+(currentCase.ref||currentCase.capability||'run')+'-failed.png'}).catch(()=>{});writeFileSync(out+'/failure.json',JSON.stringify(await diagnostics().catch(error=>({error:safeText(error)})),null,2))}
}finally{
 try{await context?.close();await browser?.close()}catch(error){failures.push({phase:'cleanup',error:safeText(error)});process.exitCode=1}
 writeFileSync(out+'/results.json',JSON.stringify({base,startedAt,checkedAt:new Date().toISOString(),durationMs:Math.round(performance.now()-started),status:!failures.length&&results.length===expectedCount&&capabilityResults.length===1?'passed':'failed',expectedCount,actualCount:results.length,passedCount:results.filter(row=>row.status==='passed').length,failedCount:results.filter(row=>row.status==='failed').length,expectedCapabilityCount:1,actualCapabilityCount:capabilityResults.length,selectedRefs:entries.map(e=>e.ref),previousEvidenceDirectory,results,capabilityResults,failures,pageErrors,cspErrors,failedRequests},null,2))
}
