// Fault-injection regression: retain real response bytes/headers but delay code
// data beyond transient activation. Normal live.mjs never intercepts responses.
import {chromium} from 'playwright'
import {spawn} from 'node:child_process'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {observeClipboard} from './clipboard.mjs'
const local=process.argv.includes('--local'),base=local?'http://127.0.0.1:4335':(process.env.MOTION_LIVE_BASE||'https://waytoai.cn')
const out=process.env.MOTION_COPY_OUTPUT||'.audit/copy-slow';mkdirSync(out,{recursive:true})
const expected=readFileSync('public/motion-prompt/code/primitives--toolbar-dynamic.txt','utf8'),results=[]
let server,browser
try{
 if(local){server=spawn(process.execPath,['node_modules/astro/astro.js','preview','--host','127.0.0.1','--port','4335'],{stdio:'ignore'});let ready=false;for(let i=0;i<100;i++){try{if((await fetch(base+'/motion-prompt')).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,200))}assert(ready,'Preview server must start')}
 browser=await chromium.launch()
 for(const locale of['','/en','/zh-TW'])for(const width of[1280,390]){
  const context=await browser.newContext({viewport:{width,height:844},permissions:['clipboard-write']}),page=await context.newPage();await observeClipboard(context)
  await page.route('**/motion-prompt/code/primitives--toolbar-dynamic.txt',async route=>{const response=await route.fetch();assert.equal(response.status(),200);await new Promise(r=>setTimeout(r,6000));await route.fulfill({response})})
  try{
   await page.goto(base+locale+'/motion-prompt#primitives--toolbar-dynamic',{waitUntil:'domcontentloaded'});await page.locator('#detail iframe').waitFor()
   const start=Date.now();await page.locator('#d-copy-code').click();await page.waitForFunction(()=>typeof window.__writtenText==='string')
   const result=await page.evaluate(()=>({text:window.__writtenText,active:window.__copyWrite.active,error:window.__copyError}))
   assert.equal(result.text,expected);assert.equal(result.active,true,'Native write must begin in the click activation');assert(Date.now()-start>=6000)
   await page.screenshot({path:`${out}/${locale.replace('/','')||'cn'}-${width}.png`});results.push({locale:locale||'zh-CN',width,status:'passed',delayMs:6000});console.log('Slow code copy passed '+(locale||'zh-CN')+' '+width)
  }finally{await context.close()}
 }
}finally{writeFileSync(out+'/results.json',JSON.stringify({base,faultInjection:'6000ms response delay; bytes/headers unchanged',checkedAt:new Date().toISOString(),results},null,2));await browser?.close();server?.kill('SIGTERM')}
