// Scoped browser verification: only this batch, in the real allow-scripts sandbox.
import fs from 'node:fs'
import {chromium} from 'playwright'
import {createHash} from 'node:crypto'
const manifest=JSON.parse(fs.readFileSync('scripts/motion-shotcraft/manifest.json'))
const base=process.env.MOTION_BASE_URL||'http://127.0.0.1:4330'
const output=process.env.SHOTCRAFT_OUTPUT||'.audit/shotcraft/browser'
fs.mkdirSync(output,{recursive:true})
const browser=await chromium.launch({headless:true})
const page=await browser.newPage({viewport:{width:960,height:576}})
page.setDefaultTimeout(5000)
const report=[]
const subset=process.env.SHOTCRAFT_REFS?.split(',')
// An empty same-origin harness avoids retaining gallery timers after replacing
// its DOM, and avoids Chromium private-network blocking from about:blank.
await page.route(base+'/__shotcraft-harness',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><html><body></body></html>'}))
await page.goto(base+'/__shotcraft-harness')
for(const entry of manifest.entries.filter(e=>!subset||subset.includes(e.slug))){
  const errors=[],requests=[],row={ref:entry.ref,frames:[],errors}
  const onError=e=>errors.push(e.message),onResponse=r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())},onRequest=r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))requests.push(r.url())}
  page.on('pageerror',onError);page.on('response',onResponse);page.on('request',onRequest)
  try {
    await page.setContent(`<style>body{margin:0}iframe{width:960px;height:576px;border:0}</style><iframe sandbox="allow-scripts" src="${base}/motion-prompt/components/previews/${entry.ref}.html?interactive=1"></iframe>`)
    const frame=await (await page.locator('iframe').elementHandle()).contentFrame()
    await frame.waitForFunction(()=>['ready','failed'].includes(document.documentElement.dataset.previewStatus),{},{timeout:15000})
    if(await frame.locator('html').getAttribute('data-preview-status')==='failed')throw Error('Preview render failed: '+await frame.locator('body').innerText())
    const send=async(playing,reducedMotion=false)=>page.locator('iframe').evaluate((el,s)=>el.contentWindow.postMessage({type:'mp-lucian-play',...s},'*'),{playing,reducedMotion})
    const state=()=>frame.locator('html').evaluate(e=>({...e.dataset}))
    await send(false)
    for(const ratio of [.12,.62,.95]){
      const target=Math.min(entry.durationInFrames-1,Math.round(entry.durationInFrames*ratio))
      await frame.getByRole('slider').fill(String(target))
      await frame.waitForFunction(f=>Number(document.documentElement.dataset.frame)===f,target)
      await frame.evaluate(()=>Promise.all([...document.images].map(img=>img.decode().catch(()=>{}))))
      await page.waitForTimeout(70)
      const body=await frame.locator('body').innerText()
      const compact=(await frame.locator('body').textContent()).replace(/\s+/g,'').toLowerCase()
      if(/video[- ]shotcraft|\bshotcraft\b|Vincentwei1021|Frame\s+motion\.|Craft\s+the\s+shot\./i.test(body))throw Error('Original branding remains: '+body)
      const phrase=await frame.locator('body').evaluate(root=>[...root.querySelectorAll('h1,h2,h3,p,div,span,text')].some(el=>el.textContent.replace(/\s+/g,'').toLowerCase()==='framemotion'))
      if(/video-shotcraft|framemotion\.|crafttheshot/.test(compact)||phrase)throw Error('Original branding remains across letter spans: '+compact.slice(0,500))
      const broken=await frame.locator('img').evaluateAll(imgs=>imgs.filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src))
      if(broken.length)throw Error('Broken images '+broken.join(','))
      const image=await page.screenshot({path:`${output}/${entry.id}-${Math.round(ratio*100)}.png`})
      row.frames.push({frame:target,sha256:createHash('sha256').update(image).digest('hex'),text:body.slice(0,220)})
    }
    if(new Set(row.frames.map(f=>f.sha256)).size<2)throw Error('Timeline produced no visible frame change')
    // The seek control intentionally pauses. Resume via the real button, then
    // verify offscreen parent state and native reduced-motion preference.
    await send(true)
    await frame.getByRole('button',{name:/^(Play|播放)$/}).click()
    const before=Number((await state()).frame)
    await frame.waitForFunction(f=>Number(document.documentElement.dataset.frame)!==f,before,{timeout:2000})
    await send(false);await page.waitForTimeout(70)
    const stopped=Number((await state()).frame);await page.waitForTimeout(150)
    if(Number((await state()).frame)!==stopped)throw Error('Parent pause did not hold frame')
    await page.emulateMedia({reducedMotion:'reduce'});await send(true);await page.waitForTimeout(70)
    const reduced=Number((await state()).frame);await page.waitForTimeout(150)
    if(Number((await state()).frame)!==reduced||(await state()).playing==='true')throw Error('Reduced motion did not pause')
    if(requests.length)throw Error('External resources '+requests.join(','))
    if(errors.length)throw Error(errors.join('\n'))
    row.pass=true
  } catch(error){row.pass=false;row.failure=error.message;await page.screenshot({path:`${output}/${entry.id}-failure.png`}).catch(()=>{})}
  finally {await page.emulateMedia({reducedMotion:'no-preference'});page.off('pageerror',onError);page.off('response',onResponse);page.off('request',onRequest)}
  report.push(row)
  fs.writeFileSync(output+'/report.json',JSON.stringify(report,null,2)+'\n')
  if(!row.pass||report.length%10===0)console.log(`${report.length}: ${entry.ref} ${row.pass?'PASS':row.failure}`)
}
await browser.close()
console.log(JSON.stringify({checked:report.length,passed:report.filter(r=>r.pass).length,failed:report.filter(r=>!r.pass).length}))
if(report.some(r=>!r.pass))process.exitCode=1
