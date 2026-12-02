import { day10Refs, checkDay10 } from './daily-20261110-checks.mjs'
import {daily07Slugs,checkDaily07} from './daily-20261107-checks.mjs'
import {daily06Slugs,checkDaily06} from './daily-20261106-checks.mjs'
import {daily05Slugs,checkDaily05} from './daily-20261105-checks.mjs'
import {fiftyRefs,checkFifty} from './fifty-checks.mjs'
import {nextSlugs,checkNext} from './daily-next-checks.mjs'
import {spawn} from 'node:child_process'
import {chromium} from 'playwright'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {checkDaily} from './daily-checks.mjs'
import {newDailySlugs} from './daily-20261104-checks.mjs'
import {checkNewMidAction} from './daily-20261104-mid.mjs'
import {selectValidationEntries} from './validation-plan.mjs'
import assert from 'node:assert/strict'

const local=process.argv.includes('--local'),strategy=process.env.MOTION_DAILY_NAVIGATION??(process.argv.includes('--cold')?'cold':'reuse')
assert(['cold','reuse'].includes(strategy),'Daily navigation must be cold or reuse')
const cold=strategy==='cold'
const base=(local?'http://127.0.0.1:4337':process.env.MOTION_LIVE_BASE||'https://waytoai.cn').replace(/\/$/,'')
const out=process.env.MOTION_DAILY_OUTPUT||'.audit/daily-browser'
const catalog=JSON.parse(readFileSync('public/motion-prompt/components/catalog.json'))
const entries=selectValidationEntries(catalog,{kind:'daily',refs:process.env.MOTION_DAILY_REFS,planPath:process.env.MOTION_VALIDATION_PLAN})
const workers=Number(process.env.MOTION_DAILY_WORKERS??2)
assert(Number.isInteger(workers)&&workers>=1&&workers<=3,'Daily workers must be an integer from 1 to 3')
function values(raw,fallback,allowed,name){
 const list=(raw??fallback).split(',')
 assert(list.length&&list.every(x=>allowed(x))&&new Set(list).size===list.length,'Invalid or duplicate daily '+name)
 return list
}
const locales=values(process.env.MOTION_DAILY_LOCALES,'cn,en,zh-TW',x=>['cn','en','zh-TW'].includes(x),'locales').map(x=>x==='cn'?'':'/'+x)
const widths=values(process.env.MOTION_DAILY_WIDTHS,'1280,390',x=>/^\d+$/.test(x)&&Number(x)>0,'widths').map(Number)
const modes=values(process.env.MOTION_DAILY_MODES,'normal,initial,toggle',x=>['normal','initial','toggle'].includes(x),'modes')
const groups=locales.flatMap(locale=>widths.flatMap(width=>modes.map(mode=>({locale,width,mode}))))
const expectedCount=groups.length*entries.length,startedAt=new Date().toISOString(),started=performance.now()
mkdirSync(out,{recursive:true})
let server,contextCount=0,nextGroup=0
let browser,status='failed',fatalError
const results=[]
async function runGroup({locale,width,mode}){
 let context,page,errors
 async function close(){await context?.close();context=null;page=null}
 async function open(){
  context=await browser.newContext({viewport:{width,height:844},reducedMotion:mode==='initial'?'reduce':'no-preference'})
  contextCount++;page=await context.newPage();errors=[]
  page.setDefaultNavigationTimeout(60000)
  page.on('pageerror',error=>errors.push(error.message))
 }
 try{for(const entry of entries){
  const caseStarted=performance.now(),name=entry.ref+'-'+(locale.replace('/','')||'cn')+'-'+width+'-'+mode
  let errorStart=0
  try{
   if(!context)await open()
   errorStart=errors.length
   await page.emulateMedia({reducedMotion:mode==='initial'?'reduce':'no-preference'})
   const previous=await page.$('#detail iframe')
   await page.goto(base+locale+'/motion-prompt#'+entry.ref,{waitUntil:'domcontentloaded'})
   await page.locator('#detail[open]').waitFor()
   const frame=page.frameLocator('#detail iframe')
   await frame.locator('body[data-sample="'+entry.slug+'"] #root main').waitFor()
   await frame.locator('html[data-preview-status=ready]').waitFor()
   assert.equal(new URL(page.url()).hash,'#'+entry.ref,'Detail deep link must match the current entry')
   if(previous){
    assert.equal(await previous.evaluate(el=>el.isConnected).catch(()=>false),false,'Each entry must mount a new isolated iframe')
    await previous.dispose()
   }
   await frame.locator('html[data-static="'+(mode==='initial'?'true':'false')+'"]').waitFor()
   await page.locator('#detail iframe').scrollIntoViewIfNeeded()
   let midAction
   if (day10Refs.has(entry.ref)) {
    await checkDay10(page, frame, entry.slug, mode)
   } else if(mode==='toggle'&&entry.pack==='kokonut'&&daily07Slugs.includes(entry.slug)){
    await checkDaily07(page,frame,entry,{mid:true});midAction={nativeReduced:true,actionStartedBeforePreference:true,actionDelayMs:60};
   }else if(mode==='toggle'&&entry.pack==='kokonut'&&daily06Slugs.includes(entry.slug)){
    await checkDaily06(page,frame,entry,{mid:true});midAction={nativeReduced:true,actionStartedBeforePreference:true,actionDelayMs:60};
   }else if(mode==='toggle'&&entry.pack==='kokonut'&&daily05Slugs.includes(entry.slug)){
    await checkDaily05(page,frame,entry,{mid:true});midAction={actionDelayMs:60,nativeReduced:true};
   }else if(mode==='toggle'&&fiftyRefs.has(entry.ref)){
    await checkFifty(page,frame,entry,{mid:true});midAction={nativeReduced:true};
   }else if(mode==='toggle'&&entry.pack==='smoothui'&&nextSlugs.has(entry.slug)){
    await checkNext(page,frame,entry,{mid:true});midAction={actionDelayMs:60,nativeReduced:true};
   }else if(mode==='toggle'&&newDailySlugs.has(entry.slug)){
    midAction=await checkNewMidAction(page,frame,entry)
   }else{
    if(mode==='toggle'){
     await page.emulateMedia({reducedMotion:'reduce'})
     await frame.locator('html[data-static=true]').waitFor()
    }
    await checkDaily(page,frame,entry)
   }
   await page.locator('#detail iframe').scrollIntoViewIfNeeded()
   if(entry.slug==='domain')await page.waitForTimeout(100)
   await page.screenshot({path:out+'/'+name+'.png'})
   assert.deepEqual(errors.slice(errorStart),[])
   results.push({ref:entry.ref,locale:locale||'zh-CN',width,mode,status:'passed',...(midAction?{midAction}:{}),durationMs:Math.round(performance.now()-caseStarted)})
   console.log('Daily passed '+name)
  }catch(error){
   results.push({ref:entry.ref,locale:locale||'zh-CN',width,mode,status:'failed',error:String(error),errors:errors?.slice(errorStart)??[],durationMs:Math.round(performance.now()-caseStarted)})
   console.error('Daily FAILED '+name+' '+error)
   await page?.screenshot({path:out+'/'+name+'-failed.png'}).catch(()=>{})
   // A failed page may retain focus, motion or navigation state. The next case
   // starts in a clean context rather than inheriting the failed environment.
   await close()
  }
  if(cold)await close()
 }}finally{await close()}
}
try{
 browser=await chromium.launch()
 if(local){
  server=spawn(process.execPath,['node_modules/astro/astro.js','preview','--host','127.0.0.1','--port','4337'],{stdio:'ignore'})
  let ready=false
  for(let i=0;i<100;i++){try{if((await fetch(base+'/motion-prompt')).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,200))}
  if(!ready)throw new Error('Local preview failed to start')
 }
 await Promise.all(Array.from({length:Math.min(workers,groups.length)},async()=>{
  while(nextGroup<groups.length)await runGroup(groups[nextGroup++])
 }))
 assert.equal(results.length,expectedCount,'Daily matrix must include every expected combination')
 assert.equal(new Set(results.map(x=>[x.ref,x.locale,x.width,x.mode].join(':'))).size,expectedCount,'Daily combinations must be unique')
 if(results.some(x=>x.status==='failed'))process.exitCode=1
 else status='passed'
}catch(error){
 fatalError=String(error);process.exitCode=1;throw error
}finally{
 writeFileSync(out+'/results.json',JSON.stringify({base,status,fatalError,startedAt,checkedAt:new Date().toISOString(),durationMs:Math.round(performance.now()-started),navigation:cold?'cold-context':'gallery-cache',workers,contextCount,expectedCount,actualCount:results.length,results},null,2))
 await browser?.close();server?.kill('SIGTERM')
}
