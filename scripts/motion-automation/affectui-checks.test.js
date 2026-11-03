import {afterAll,afterEach,beforeAll,expect,it} from 'vitest'
import {chromium} from 'playwright'
import {checkAffectui} from './affectui-checks.mjs'

let browser,page
beforeAll(async()=>{browser=await chromium.launch()})
afterEach(async()=>{await page?.close()})
afterAll(async()=>{await browser?.close()})

async function layers(bug='',reducedMotion='no-preference'){
 page=await browser.newPage({viewport:{width:800,height:600},reducedMotion})
 await page.setContent('<iframe sandbox="allow-scripts" style="width:600px;height:450px;border:0"></iframe>')
 await page.locator('iframe').evaluate((el,bug)=>{el.srcdoc=`<!doctype html><style>
 .daily-stage{width:360px;height:390px}.ui-lyr-stack{width:360px;height:240px}.ui-lyr-layer{opacity:1}.ui-lyr-glow,.ui-lyr-face-on{opacity:0}.ui-lyr-layer[data-active] .ui-lyr-glow,.ui-lyr-layer[data-active] .ui-lyr-face-on{opacity:1}.ui-lyr-face-on{fill:#eef;stroke:blue;stroke-width:1.6}.ui-lyr-glow{fill:blue}
 </style><main class="daily-stage"><svg class="ui-lyr-stack" viewBox="0 0 600 400">${Array.from({length:5},(_,i)=>`<g class="ui-lyr-layer" data-index="${i}" ${i===0?'data-active':''} style="transform:translate(168px,${109+i*26-(i===0?34:0)}px)"><ellipse class="ui-lyr-glow" cx="50" cy="120" rx="20" ry="4"/><rect class="ui-lyr-face-on" width="104" height="104"/></g>`).join('')}</svg><div role="tablist">${Array.from({length:5},(_,i)=>`<button role="tab" aria-selected="${i===0}" tabindex="${i===0?0:-1}">Layer ${i+1}</button>`).join('')}</div></main><script>
 const bug=${JSON.stringify(bug)},tabs=[...document.querySelectorAll('[role=tab]')],groups=[...document.querySelectorAll('.ui-lyr-layer')];
 function select(n){tabs.forEach((e,i)=>e.setAttribute('aria-selected',String(i===n)));groups.forEach((e,i)=>{e.toggleAttribute('data-active',i===n);if(bug!=='stale-geometry')e.style.transform='translate(168px,'+(109+i*26-(i<n?58:i===n&&n<4?34:0))+'px)';if(i===n&&bug==='hidden')e.style.visibility='hidden';if(i===n&&bug==='transparent')e.style.opacity=0;if(i===n&&bug==='missing-stroke')e.querySelector('rect').style.stroke='none';if(i===n&&bug==='transparent-stroke')e.querySelector('rect').style.stroke='transparent';if(i===n&&bug==='zero-glow')e.querySelector('ellipse').style.opacity=0})}
 tabs.forEach((e,i)=>{e.onclick=()=>select(i);e.onkeydown=event=>{if(event.key==='ArrowDown'&&bug!=='stuck-keyboard'){event.preventDefault();select((i+1)%5);tabs[(i+1)%5].focus()}}});
 </script>`},bug)
 const f=page.frameLocator('iframe');await f.locator('[role=tab]').first().waitFor();return f
}

it.each(['no-preference','reduce'])('checks real keyboard selection and lifted SVG geometry (%s)',async mode=>{
 const frame=await layers('',mode);await checkAffectui(page,frame,{slug:'layer-stack'})
 expect(await frame.getByRole('tab').last().getAttribute('aria-selected')).toBe('true')
})
it.each(['stale-geometry','hidden','transparent','missing-stroke','transparent-stroke','zero-glow','stuck-keyboard'])('rejects a falsely completed layer state: %s',async bug=>{
 const frame=await layers(bug);await expect(checkAffectui(page,frame,{slug:'layer-stack'})).rejects.toThrow()
})
