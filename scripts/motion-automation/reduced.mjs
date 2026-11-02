// Actual geometry/visible clipping and final styles, including paused clocks.
import {chromium} from 'playwright'
import {spawn} from 'node:child_process'
import {mkdirSync,writeFileSync} from 'node:fs'
import {checkReduced,readable} from './reduced-checks.mjs'
const local=process.argv.includes('--local'),base=local?'http://127.0.0.1:4334':(process.env.MOTION_LIVE_BASE||'https://waytoai.cn')
const out=process.env.MOTION_REDUCED_OUTPUT||'.audit/reduced-previews';mkdirSync(out,{recursive:true})
const locales=(process.env.MOTION_REDUCED_LOCALES||'cn,en,zh-TW').split(',').map(s=>s==='cn'?'':'/'+s),widths=(process.env.MOTION_REDUCED_WIDTHS||'1280,390').split(',').map(Number)
const slugs=['toolbar-dynamic','toolbar-expandable','progressive-blur'],results=[]
let server,browser
try{
 if(local){server=spawn(process.execPath,['node_modules/astro/astro.js','preview','--host','127.0.0.1','--port','4334'],{stdio:'ignore'});let ready=false;for(let i=0;i<100;i++){try{if((await fetch(base+'/motion-prompt')).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,200))}if(!ready)throw new Error('Local preview failed to start')}
 browser=await chromium.launch()
 for(const locale of locales)for(const width of widths)for(const mode of ['initial','toggle'])for(const slug of slugs){
  const context=await browser.newContext({viewport:{width,height:844},reducedMotion:mode==='initial'?'reduce':'no-preference'}),page=await context.newPage(),errors=[]
  page.on('pageerror',e=>errors.push(String(e)));const name=`${slug}-${locale.replace('/','')||'cn'}-${width}-${mode}`
  try{
   await page.goto(base+locale+'/motion-prompt#primitives--'+slug,{waitUntil:'domcontentloaded'})
   const frame=page.frameLocator('#detail iframe');await frame.locator('#root main').waitFor();await page.locator('#detail iframe').scrollIntoViewIfNeeded()
   if(mode==='toggle')await page.emulateMedia({reducedMotion:'reduce'})
   await frame.locator('html[data-static=true]').waitFor()
   await checkReduced(page,frame,slug)
   if(slug==='toolbar-dynamic'){await frame.getByRole('button',{name:'Search notes',exact:true}).click();await readable(frame.getByPlaceholder('Search notes'))}
   if(slug==='toolbar-expandable'){await frame.getByRole('button',{name:'Documents',exact:true}).click();await readable(frame.locator('.toolbar-stage .block'))}
   if(slug==='progressive-blur')await frame.getByRole('button',{name:'Reveal',exact:true}).click()
   await page.screenshot({path:out+'/'+name+'.png'})
   await page.emulateMedia({reducedMotion:'no-preference'});await frame.locator('html[data-static=false]').waitFor()
   if(errors.length)throw new Error(errors.join('\n'))
   results.push({slug,locale:locale||'zh-CN',width,mode,status:'passed'});console.log('Reduced passed: '+name)
  }catch(e){await page.screenshot({path:out+'/'+name+'-failed.png'}).catch(()=>{});results.push({slug,locale:locale||'zh-CN',width,mode,status:'failed',error:String(e)});console.error('Reduced FAILED: '+name+' '+e.message)}
  finally{await context.close()}
 }
 const failed=results.filter(r=>r.status==='failed');console.log(`Reduced cases: ${results.length}, passed ${results.length-failed.length}, failed ${failed.length}`)
 if(failed.length)process.exitCode=1
}finally{writeFileSync(out+'/results.json',JSON.stringify({base,checkedAt:new Date().toISOString(),results},null,2));await browser?.close();server?.kill('SIGTERM')}
