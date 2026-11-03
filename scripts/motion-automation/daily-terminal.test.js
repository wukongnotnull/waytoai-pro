import {afterAll,afterEach,beforeAll,expect,it} from 'vitest'
import {chromium} from 'playwright'
import {checkDaily} from './daily-checks.mjs'

let browser,page
beforeAll(async()=>{browser=await chromium.launch()})
afterEach(async()=>{await page?.close()})
afterAll(async()=>{await browser?.close()})

async function fixture(slug,bug='',reducedMotion='no-preference'){
 page=await browser.newPage({viewport:{width:800,height:600},reducedMotion})
 await page.setContent('<iframe sandbox="allow-scripts" style="width:600px;height:450px;border:0"></iframe>')
 const angle=`<div role="slider" tabindex="0" aria-valuenow="135" class="field-angle__dial"><span class="field-angle__hand"></span></div><input type="number" value="135"><div class="field-angle__swatch" style="background:linear-gradient(135deg,#373a40,#ebedf0)"></div>`
 const redact=`<div class="field-redact"><button>Reveal</button><textarea class="field-redact__area">Call 415 555 0199 or sam@studio.io.</textarea><div class="field-redact__mirror"><span class="field-redact__bar">415 555 0199</span><span class="field-redact__bar">sam@studio.io</span></div></div>`
 await page.locator('iframe').evaluate((iframe,html)=>{iframe.srcdoc=html},`<!doctype html><style>
 .daily-stage{width:300px;padding:10px}.field-angle__dial{width:100px;height:100px;position:relative}.field-angle__hand{position:absolute;width:2px;height:35px;left:50px;top:50px;transform:rotate(135deg);background:#111}.field-angle__swatch{width:110px;height:42px}
 .field-redact__area{display:block;width:256px;height:82px;color:#111;background:#fff}.field-redact__bar{background:linear-gradient(#111,#111) no-repeat 0 0 / 100% 100%;transition:background-size .04s}.field-redact[data-reveal] .field-redact__bar{background-size:0% 100%}
 </style><main class="daily-stage">${slug==='angle'?angle:redact}</main><script>
 const bug=${JSON.stringify(bug)};
 if(${JSON.stringify(slug)}==='angle'){
  const dial=document.querySelector('[role=slider]'),swatch=document.querySelector('.field-angle__swatch');
  if(bug==='hidden')swatch.style.visibility='hidden';
  if(bug==='transparent')swatch.style.opacity='0';
  if(bug==='missing-gradient')document.head.insertAdjacentHTML('beforeend','<style>.field-angle__swatch{background-image:none!important}</style>');
  dial.onkeydown=()=>{dial.setAttribute('aria-valuenow','136');document.querySelector('input').value=bug==='stale-value'?'135':'136';swatch.style.background='linear-gradient('+(bug==='stale-gradient'?135:136)+'deg,#373a40,#ebedf0)';document.querySelector('.field-angle__hand').style.transform='rotate('+(bug==='stale-hand'?135:136)+'deg)'};
 }else{
  const field=document.querySelector('.field-redact'),area=document.querySelector('textarea'),button=document.querySelector('button');
  if(bug==='hidden')area.style.visibility='hidden';
  if(bug==='transparent')area.style.opacity='0';
  if(bug==='transparent-text')area.style.color='transparent';
  if(bug==='covered')document.querySelectorAll('.field-redact__bar').forEach(el=>el.style.backgroundSize='100% 100%');
  if(bug==='not-hidden')document.querySelectorAll('.field-redact__bar').forEach(el=>el.style.backgroundSize='0% 100%');
  button.onclick=()=>{const reveal=field.toggleAttribute('data-reveal');button.textContent=reveal?'Hide':'Reveal'};
 }
 </script>`)
 const frame=page.frameLocator('iframe');await frame.locator('.daily-stage').waitFor()
 return frame
}

it.each(['no-preference','reduce'])('accepts visible matching angle terminal state (%s)',async reduced=>{
 const frame=await fixture('angle','',reduced)
 await checkDaily(page,frame,{slug:'angle'})
})
it.each(['hidden','transparent','missing-gradient','stale-gradient','stale-value','stale-hand'])('rejects angle terminal defect: %s',async bug=>{
 const frame=await fixture('angle',bug)
 await expect(checkDaily(page,frame,{slug:'angle'})).rejects.toThrow()
})
it.each(['no-preference','reduce'])('accepts actual reveal and hide terminal states (%s)',async reduced=>{
 const frame=await fixture('redact','',reduced)
 await checkDaily(page,frame,{slug:'redact'})
 expect(await frame.locator('.field-redact[data-reveal]').count()).toBe(0)
 expect(await frame.locator('.field-redact__bar').evaluateAll(els=>els.map(el=>getComputedStyle(el).backgroundSize))).toEqual(['100% 100%','100% 100%'])
})
it.each(['hidden','transparent','transparent-text','covered','not-hidden'])('rejects redact terminal defect: %s',async bug=>{
 const frame=await fixture('redact',bug)
 await expect(checkDaily(page,frame,{slug:'redact'})).rejects.toThrow()
})
