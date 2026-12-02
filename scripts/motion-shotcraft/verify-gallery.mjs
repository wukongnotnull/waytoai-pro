import {chromium} from 'playwright'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const base=process.env.MOTION_BASE_URL||'http://127.0.0.1:4330'
const out='.audit/shotcraft/gallery';fs.mkdirSync(out,{recursive:true})
const browser=await chromium.launch({headless:true}),report=[]
for(const locale of ['zh-CN','zh-TW','en'])for(const [device,viewport] of Object.entries({desktop:{width:1365,height:900},mobile:{width:390,height:844}})){
  const context=await browser.newContext({viewport,permissions:['clipboard-read','clipboard-write']})
  const page=await context.newPage(),errors=[],requests=[]
  if(device==='mobile')await page.emulateMedia({reducedMotion:'reduce'})
  page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()))
  const route=(locale==='zh-CN'?'':'/'+locale)+'/motion-prompt',ref='shotcraft--letterspace-materialize'
  try{
    await page.goto(base+route+'#'+ref)
    await page.waitForFunction(()=>document.querySelector('#detail').open&&!document.querySelector('#d-copy-prompt').disabled)
    const frame=await (await page.locator('#d-preview iframe').elementHandle()).contentFrame()
    await frame.waitForFunction(()=>document.documentElement.dataset.previewStatus==='ready')
    assert.match(await page.locator('#d-name').innerText(),locale==='en'?/Letterspace Materialize/:/字距/)
    assert.equal(await page.locator('#d-source a').last().getAttribute('href'),'/motion-prompt/components/licenses/shotcraft.txt')
    assert.match(await page.locator('#d-source').innerText(),/Apache-2.0/)
    const prompt=await page.locator('#d-prompt').innerText();await page.locator('#d-copy-prompt').click()
    await page.waitForFunction(s=>navigator.clipboard.readText().then(x=>x===s),prompt)
    const expected=fs.readFileSync('public/motion-prompt/code/'+ref+'.txt','utf8')
    await page.locator('#d-copy-code').click();await page.waitForFunction(s=>navigator.clipboard.readText().then(x=>x===s),expected)
    const slider=frame.getByRole('slider');await slider.focus();await slider.press('ArrowRight')
    assert.equal(await slider.evaluate(e=>e===document.activeElement),true)
    await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(200)
    const at=await frame.locator('html').getAttribute('data-frame');await page.waitForTimeout(180)
    assert.equal(await frame.locator('html').getAttribute('data-frame'),at)
    await page.screenshot({path:`${out}/${locale}-${device}-detail.png`})
    await page.locator('#d-close').click();await page.locator('#q').fill('')
    await page.waitForFunction(()=>document.querySelector('#count').textContent.includes('767'))
    assert.equal(await page.locator('.tile-box:not([hidden]) .tile').count(),24)
    await page.locator('#q').fill('letterspace-materialize')
    await page.waitForSelector('#card-'+ref+':not([hidden])')
    assert.equal(await page.locator('.tile-box:not([hidden]) .tile').count(),1)
    await page.locator('#q').fill('');await page.locator('.tile-box:not([hidden]) .tile').last().scrollIntoViewIfNeeded()
    await page.waitForFunction(()=>document.querySelectorAll('.tile-box:not([hidden]) .tile').length>=48)
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
    assert.equal(requests.some(url=>/\/assets\/(?:shotcraft|components|lucian)-catalog\.js/.test(url)),false)
    await page.screenshot({path:`${out}/${locale}-${device}-list.png`})
    assert.deepEqual(errors,[])
    report.push({locale,device,pass:true})
  }catch(error){report.push({locale,device,pass:false,error:error.message});await page.screenshot({path:`${out}/${locale}-${device}-failure.png`})}
  await context.close();console.log(report.at(-1));fs.writeFileSync(out+'/report.json',JSON.stringify(report,null,2)+'\n')
}
await browser.close();if(report.some(r=>!r.pass))process.exitCode=1
