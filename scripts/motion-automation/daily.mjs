import {spawn} from 'node:child_process'
import {chromium} from 'playwright'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {checkDaily} from './daily-checks.mjs'
import assert from 'node:assert/strict'
const local=process.argv.includes('--local'),base=local?'http://127.0.0.1:4337':process.env.MOTION_LIVE_BASE||'https://waytoai.cn',out=process.env.MOTION_DAILY_OUTPUT||'.audit/daily-browser'
const entries=JSON.parse(readFileSync('public/motion-prompt/components/catalog.json')).filter(e=>['movin','fancy'].includes(e.pack)&&(!process.env.MOTION_DAILY_REFS||process.env.MOTION_DAILY_REFS.split(',').includes(e.slug)))
const locales=(process.env.MOTION_DAILY_LOCALES||'cn,en,zh-TW').split(',').map(x=>x==='cn'?'':'/'+x),widths=(process.env.MOTION_DAILY_WIDTHS||'1280,390').split(',').map(Number),modes=(process.env.MOTION_DAILY_MODES||'normal,initial,toggle').split(',')
mkdirSync(out,{recursive:true});let server;const browser=await chromium.launch(),results=[]
try{if(local){server=spawn(process.execPath,['node_modules/astro/astro.js','preview','--host','127.0.0.1','--port','4337'],{stdio:'ignore'});let ready=false;for(let i=0;i<100;i++){try{if((await fetch(base+'/motion-prompt')).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,200))}if(!ready)throw new Error('Local preview failed to start')}
for(const locale of locales)for(const width of widths)for(const mode of modes)for(const e of entries){
 const context=await browser.newContext({viewport:{width,height:844},reducedMotion:mode==='initial'?'reduce':'no-preference'}),page=await context.newPage(),errors=[];page.on('pageerror',x=>errors.push(x.message));const name=e.ref+'-'+(locale.replace('/','')||'cn')+'-'+width+'-'+mode
 try{
  await page.goto(base+locale+'/motion-prompt#'+e.ref,{waitUntil:'domcontentloaded'});const f=page.frameLocator('#detail iframe');await f.locator('html[data-preview-status=ready]').waitFor();await page.locator('#detail iframe').scrollIntoViewIfNeeded()
  if(mode==='toggle')await page.emulateMedia({reducedMotion:'reduce'})
  if(mode!=='normal')await f.locator('html[data-static=true]').waitFor()
  await checkDaily(page,f,e);assert.deepEqual(errors,[])
  await page.locator('#detail iframe').scrollIntoViewIfNeeded();if(e.slug==='domain')await page.waitForTimeout(100);await page.screenshot({path:out+'/'+name+'.png'});results.push({ref:e.ref,locale:locale||'zh-CN',width,mode,status:'passed'});console.log('Daily passed '+name)
 }catch(err){results.push({ref:e.ref,locale:locale||'zh-CN',width,mode,status:'failed',error:String(err),errors});console.error('Daily FAILED '+name+' '+err);await page.screenshot({path:out+'/'+name+'-failed.png'}).catch(()=>{})}
 finally{await context.close()}
}
if(results.some(x=>x.status==='failed'))process.exitCode=1
}finally{writeFileSync(out+'/results.json',JSON.stringify({base,checkedAt:new Date().toISOString(),results},null,2));await browser.close();server?.kill('SIGTERM')}
