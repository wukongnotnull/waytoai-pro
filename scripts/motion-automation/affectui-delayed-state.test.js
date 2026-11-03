import {readFileSync} from 'node:fs'
import {afterAll,afterEach,beforeAll,expect,it} from 'vitest'
import {transform} from 'esbuild'
import {chromium} from 'playwright'

let browser,page
beforeAll(async()=>{browser=await chromium.launch()})
afterEach(async()=>{await page?.close()})
afterAll(async()=>{await browser?.close()})

it.each(['decision-inbox','email-draft','notification-stack'].flatMap(slug=>[[slug,false],[slug,true]]))('handles a pending local state when motion is reduced: %s (canceled=%s)',async(slug,canceled)=>{
 const source=readFileSync(`scripts/vendor/motion-components/affectui/components/${slug}-clean.tsx`,'utf8')
 const helper=source.slice(source.indexOf('// WayToAI:'),source.indexOf('export type '))
 const js=(await transform(helper,{loader:'ts'})).code
 const data=value=>'data:text/javascript;base64,'+Buffer.from(value).toString('base64')
 const clock=data(readFileSync('public/motion-prompt/lucian/clock.js','utf8'))
 page=await browser.newPage({viewport:{width:700,height:600},reducedMotion:'no-preference'})
 await page.setContent('<iframe sandbox="allow-scripts" style="width:600px;height:450px"></iframe>')
 await page.locator('iframe').evaluate((el,{clock,js})=>{el.srcdoc=`<button id="start">Start local state</button><button id="cancel">Cancel local state</button><output id="state">waiting</output><script src="${clock}"></script><script src="${js}"></script><script>document.getElementById('start').onclick=()=>window.pending=motionDelay(()=>document.getElementById('state').textContent='finished',900);document.getElementById('cancel').onclick=()=>typeof motionCancel==='function'?motionCancel(window.pending):clearTimeout(window.pending);document.documentElement.dataset.ready='true'</script>`},{clock,js:data(js)})
 const frame=page.frameLocator('iframe');await frame.locator('html[data-ready=true]').waitFor()
 await page.locator('iframe').evaluate(el=>el.contentWindow.postMessage({type:'mp-lucian-play',playing:true},'*'))
 await frame.getByRole('button',{name:'Start local state',exact:true}).click()
 if(canceled)await frame.getByRole('button',{name:'Cancel local state',exact:true}).click()
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.locator('iframe').evaluate(el=>el.contentWindow.postMessage({type:'mp-lucian-play',playing:false},'*'))
 if(canceled){await page.waitForTimeout(100);expect(await frame.locator('#state').innerText()).toBe('waiting')}
 else await expect.poll(()=>frame.locator('#state').innerText(),{timeout:1000}).toBe('finished')
 expect(await frame.locator('html').getAttribute('class')).toContain('paused')
})
