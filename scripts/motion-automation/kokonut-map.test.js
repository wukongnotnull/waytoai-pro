// Real sandbox fixtures for map ink, transforms and native form restrictions.
import {afterAll,afterEach,beforeAll,expect,it} from 'vitest'
import {chromium} from 'playwright'
import {assertKokonutMapTerminal} from './kokonut-checks.mjs'
let browser,page
beforeAll(async()=>{browser=await chromium.launch()})
afterEach(async()=>{await page?.close()})
afterAll(async()=>{await browser?.close()})
async function fixture(bug=''){
 page=await browser.newPage({viewport:{width:800,height:600}})
 await page.setContent('<iframe sandbox="allow-scripts" style="width:600px;height:450px;border:0"></iframe>')
 await page.locator('iframe').evaluate((iframe,bug)=>{
  const shapes=Array.from({length:24},(_,i)=>`<rect x="${440+i*5}" y="${350+i*4}" width="8" height="10" fill="#b6bcc2"/>`).join('')
  iframe.srcdoc=`<!doctype html><style>main{padding:20px}</style><main><button aria-label="Pickup map" style="position:relative;display:block;width:300px;height:200px;overflow:hidden;border:0;padding:0"><svg width="744" height="669.6" viewBox="0 0 1200 1080" style="position:absolute;left:150px;top:100px;transform:translate(-310px,-248px)"><g>${shapes}</g><line x1="180" y1="0" x2="180" y2="1080" stroke="#555"/><line stroke-dasharray="0 7" x1="450" y1="390" x2="500" y2="400" stroke="#09f"/></svg></button></main><script>const bug=${JSON.stringify(bug)},svg=document.querySelector('svg');if(bug==='stale-transform')svg.style.transform='translate(-250px,-248px)';if(bug==='transparent')svg.style.opacity='0';if(bug==='hidden-ancestor')document.querySelector('main').style.visibility='hidden';if(bug==='missing-route')document.querySelector('line[stroke-dasharray=\"0 7\"]').style.opacity='0';if(bug==='route-transparent')document.querySelector('line[stroke-dasharray=\"0 7\"]').style.stroke='transparent';if(bug==='route-zero-width')document.querySelector('line[stroke-dasharray=\"0 7\"]').style.strokeWidth='0';if(bug==='no-ink')document.querySelectorAll('rect,line').forEach(el=>{el.style.fill='transparent';el.style.stroke='transparent'});</script>`
 },bug)
 const f=page.frameLocator('iframe');await f.locator('svg').waitFor({state:'attached'});return f.locator('button[aria-label="Pickup map"]')
}
it('accepts an actually painted curb centered under the fixed pin',async()=>{await assertKokonutMapTerminal(await fixture())})
it.each(['stale-transform','transparent','hidden-ancestor','missing-route','no-ink','route-transparent','route-zero-width'])('rejects a false map terminal: %s',async bug=>{await expect(assertKokonutMapTerminal(await fixture(bug))).rejects.toThrow()})

async function formFixture(adapted){
 page=await browser.newPage({viewport:{width:800,height:600}})
 const errors=[];page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.setContent('<iframe sandbox="allow-scripts" style="width:600px;height:450px;border:0"></iframe>')
 await page.locator('iframe').evaluate((iframe,adapted)=>{iframe.srcdoc=`<!doctype html><form><input aria-label="New collection"><button type="${adapted?'button':'submit'}">Create</button><output>0</output></form><script>let calls=0;const create=e=>{e.preventDefault();document.querySelector('output').textContent=String(++calls)};document.querySelector('form').onsubmit=create;if(${adapted}){document.querySelector('button').onclick=create;document.querySelector('input').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();create(e)}}}</script>`},adapted)
 const frame=page.frameLocator('iframe');await frame.getByRole('button',{name:'Create'}).waitFor();return {frame,errors}
}
it('proves sandbox blocks native form before the submit handler',async()=>{const {frame,errors}=await formFixture(false);await frame.getByRole('button',{name:'Create'}).press('Enter');expect(await frame.locator('output').innerText()).toBe('0');expect(errors.some(s=>/Blocked form submission|sandboxed.*allow-forms/i.test(s))).toBe(true)})
it('keeps the same sandbox while native button and input Enter call the local handler',async()=>{const {frame,errors}=await formFixture(true);await frame.getByRole('button',{name:'Create'}).press('Enter');expect(await frame.locator('output').innerText()).toBe('1');await frame.getByRole('textbox',{name:'New collection'}).press('Enter');expect(await frame.locator('output').innerText()).toBe('2');expect(errors).toEqual([])})
