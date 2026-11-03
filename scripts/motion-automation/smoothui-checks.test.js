import {afterAll,afterEach,beforeAll,expect,it} from 'vitest'
import {chromium} from 'playwright'
import {build} from 'esbuild'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {assertSmoothPainted,assertSmoothRing,assertSmoothSwapLayout,checkSmoothui} from './smoothui-checks.mjs'
let browser,page,bundle
beforeAll(async()=>{
 const output=await build({entryPoints:['scripts/motion-components/smoothui.tsx'],bundle:true,write:false,format:'iife',jsx:'automatic',minify:true,define:{'process.env.NODE_ENV':'"production"'},alias:{'@smoothui':resolve('scripts/vendor/motion-components/smoothui')}})
 bundle=Buffer.from(output.outputFiles[0].contents).toString('base64');browser=await chromium.launch()
})
afterEach(async context=>{
 if(context.task.result?.state==='fail'&&page){const dir=process.env.MOTION_SMOOTHUI_UNIT_OUTPUT||'.audit/screenshots/smoothui-unit-failures';mkdirSync(dir,{recursive:true});const name=context.task.name.replace(/[^a-z0-9]+/gi,'-');await page.screenshot({path:dir+'/'+name+'.png'});writeFileSync(dir+'/'+name+'.json',JSON.stringify(await page.frameLocator('iframe').locator('html').evaluate(()=>({keys:window.__nativeKeys,paused:document.documentElement.classList.contains('paused')})),null,2))}
 await page?.close();page=null
})
afterAll(async()=>{await browser?.close()})
async function durationFixture(frozen,slug="duration-picker",size={width:560,height:320},includeSourceCss=true){
 page=await browser.newPage({viewport:{width:700,height:500},reducedMotion:frozen?'reduce':'no-preference'})
 await page.setContent('<iframe sandbox="allow-scripts" style="width:'+size.width+'px;height:'+size.height+'px;border:0"></iframe>')
 const clock=Buffer.from(readFileSync('public/motion-prompt/lucian/clock.js')).toString('base64')
 const style=readFileSync('public/motion-prompt/components/preview.css','utf8')+(includeSourceCss?'\n'+readFileSync('scripts/motion-components/smoothui.css','utf8'):'')
 await page.locator('iframe').evaluate((iframe,{bundle,clock,style,slug})=>{iframe.srcdoc='<!doctype html><html><head><style>'+style+'</style><script src="data:text/javascript;base64,'+clock+'"></script></head><body data-sample="'+slug+'"><div id="root"></div><script>window.__nativeKeys=[];document.addEventListener("keydown",e=>window.__nativeKeys.push({key:e.key,trusted:e.isTrusted,timeStamp:e.timeStamp,clock:performance.now()}))</script><script src="data:text/javascript;base64,'+bundle+'"></script></body></html>'},{bundle,clock,style,slug})
 const f=page.frameLocator('iframe');if(slug==='duration-picker')await f.getByRole('spinbutton',{name:'minute',exact:true}).waitFor();else if(slug==='book')await f.getByRole('button',{name:'Turn solid book',exact:true}).waitFor();else if(slug==='swap-panel')await f.getByRole('button',{name:'Review swap',exact:true}).waitFor();else if(slug==='emoji-reaction')await f.getByRole('button',{name:'More reactions',exact:true}).waitFor();else if(slug==='pinned-list')await f.getByRole('button',{name:'Pin Plan the release',exact:true}).waitFor();else throw new Error('Unknown source fixture '+slug);if(!frozen){await page.locator('iframe').evaluate(iframe=>iframe.contentWindow.postMessage({type:'mp-lucian-play',playing:true,reducedMotion:false},'*'));await f.locator('html:not(.paused)').waitFor()}return f
}
it.each(['pinned-list','emoji-reaction'])('keeps compiled native-scrollbar narrow viewport controls unclipped: %s',async slug=>{
 // Actual native15px-scrollbar gallery repro measured327×184; use the same
 // physical iframe viewport and shipped minified CSS, without source overlays.
 const f=await durationFixture(true,slug,{width:327,height:184},false)
 if(slug==='pinned-list'){
  await checkSmoothui(page,f,{slug})
  const geometry=await f.locator('.smooth-stage').evaluate(stage=>({client:stage.clientHeight,scroll:stage.scrollHeight,rows:[...stage.querySelectorAll('[role=button]')].map(el=>{const r=el.getBoundingClientRect(),s=stage.getBoundingClientRect();return{height:r.height,top:r.top,bottom:r.bottom,stageTop:s.top,stageBottom:s.bottom}})}))
  expect(geometry.scroll).toBeLessThanOrEqual(geometry.client)
  for(const row of geometry.rows){expect(row.height).toBeGreaterThanOrEqual(44);expect(row.top).toBeGreaterThanOrEqual(row.stageTop);expect(row.bottom).toBeLessThanOrEqual(row.stageBottom)}
 }else{
  await f.getByRole('button',{name:'More reactions',exact:true}).press('ArrowDown')
  await assertSmoothPainted(f.getByRole('menu'),{waitMs:0})
  for(const item of await f.getByRole('menuitem').all())await assertSmoothPainted(item,{waitMs:0})
 }
})
it.each([false,true])('starts a new duration digit window after a real 700ms keyboard gap (frozen=%s)',async frozen=>{
 const f=await durationFixture(frozen),minute=f.getByRole('spinbutton',{name:'minute',exact:true})
 await minute.press('Home');await minute.press('1');expect(await minute.getAttribute('aria-valuenow')).toBe('1')
 await page.waitForTimeout(700);await minute.press('2');expect(await minute.getAttribute('aria-valuenow')).toBe('2')
 const events=await f.locator('html').evaluate(()=>window.__nativeKeys.filter(e=>/^[12]$/.test(e.key)))
 expect(events.every(e=>e.trusted)).toBe(true);expect(events[1].timeStamp-events[0].timeStamp).toBeGreaterThan(600)
 if(frozen)expect(await f.locator('html').getAttribute('class')).toContain('paused')
})
it('still combines two native digits inside the duration typing window while the animation clock is frozen',async()=>{
 const f=await durationFixture(true),minute=f.getByRole('spinbutton',{name:'minute',exact:true})
 await minute.press('Home');await minute.press('1');await minute.press('2');expect(await minute.getAttribute('aria-valuenow')).toBe('12')
})
async function paintFixture(bug){
 page=await browser.newPage({viewport:{width:700,height:400}})
 await page.setContent('<iframe sandbox="allow-scripts" style="width:560px;height:250px;border:0"></iframe>')
 await page.locator('iframe').evaluate((iframe,bug)=>{iframe.srcdoc=`<!doctype html><style>.clip{width:${bug==='clipped'?1:180}px;overflow:hidden}button{width:160px;height:32px;color:${bug==='transparent-ink'?'transparent':'#222'};background:white;opacity:${bug==='transparent'?.05:1}}svg{width:80px;height:80px}circle{stroke:${bug==='transparent-stroke'?'transparent':'#222'};stroke-width:${bug==='zero-stroke'?0:4};fill:none;stroke-dasharray:100;stroke-dashoffset:40}</style><div class="clip"><button>Readable action</button></div><div role="slider"><svg><circle cx="40" cy="40" r="30"/></svg></div>`},bug)
 return page.frameLocator('iframe')
}
it.each(['transparent','clipped','transparent-ink'])('rejects unreadable actual action paint: %s',async bug=>{const f=await paintFixture(bug);await expect(assertSmoothPainted(f.getByRole('button'),{waitMs:0})).rejects.toThrow()})
it.each(['zero-stroke','transparent-stroke'])('rejects an unpainted ring even with correct progress geometry: %s',async bug=>{const f=await paintFixture(bug);await expect(assertSmoothRing(f.getByRole('slider'),60)).rejects.toThrow()})

it('uses the local SmoothUI muted surface, border and brand tokens in actual rendered controls',async()=>{
 const f=await durationFixture(false)
 const style=await f.getByRole('group',{name:'Task duration',exact:true}).evaluate(el=>{
  const s=getComputedStyle(el),probe=document.createElement('canvas').getContext('2d');const rgba=color=>{probe.clearRect(0,0,1,1);probe.fillStyle=color;probe.fillRect(0,0,1,1);return [...probe.getImageData(0,0,1,1).data]};return {background:rgba(s.backgroundColor),border:rgba(s.borderColor)}
 })
 expect(style.background[3]).toBe(102);for(const [i,value] of [236,232,226].entries())expect(Math.abs(style.background[i]-value)).toBeLessThanOrEqual(1);expect(style.border).toEqual([216,209,199,255])
})

it('turns the actual solid book to its page edge immediately under reduced motion',async()=>{
 const f=await durationFixture(true,'book'),book=f.getByRole('button',{name:'Turn solid book',exact:true})
 await book.press('Enter');expect(await book.getAttribute('aria-pressed')).toBe('true');expect(await book.getAttribute('data-turned')).toBe('true')
 const angle=await book.evaluate(el=>{const m=new DOMMatrixReadOnly(getComputedStyle(el.firstElementChild.firstElementChild).transform);return Math.atan2(m.m13,m.m11)*180/Math.PI})
 expect(Math.abs(Math.abs(angle)-20)).toBeLessThan(.5)
})

it('lets a real asset-chip action select the other fixed local asset without a wallet',async()=>{
 const f=await durationFixture(true,'swap-panel')
 await f.getByRole('button',{name:'Change pay token, currently LOC',exact:true}).press('Enter')
 expect(await f.getByRole('button',{name:'Change pay token, currently PTS',exact:true}).count()).toBe(1)
 await f.getByRole('button',{name:'Flip pay and receive tokens',exact:true}).press('Enter')
 expect(await f.getByRole('button',{name:'Change pay token, currently LOC',exact:true}).count()).toBe(1)
})

it.each([{width:682,height:384},{width:344,height:194}])('keeps both asset groups and exact fee glyphs unobscured with usable controls in a $width×$height frame',async size=>{
 const f=await durationFixture(true,'swap-panel',size)
 await f.getByRole('button',{name:'Review swap',exact:true}).press('Enter')
 await assertSmoothSwapLayout(f)
})

it('removes the real nested picker DOM after a reduced-mode selection and returns focus',async()=>{
 const f=await durationFixture(true,'emoji-reaction')
 await f.getByRole('button',{name:'More reactions',exact:true}).press('ArrowDown')
 await f.getByRole('menuitem',{name:'React with 👍',exact:true}).press('Enter')
 expect(await f.getByRole('button',{name:'👍, 1 reaction',exact:true}).getAttribute('aria-pressed')).toBe('true')
 await expect.poll(()=>f.getByRole('menu').count(),{timeout:700}).toBe(0)
 expect(await f.getByRole('button',{name:'More reactions',exact:true}).evaluate(el=>document.activeElement===el)).toBe(true)
})
it('keeps every real picker option inside a short mobile iframe',async()=>{
 const f=await durationFixture(true,'emoji-reaction',{width:344,height:194})
 await f.getByRole('button',{name:'More reactions',exact:true}).press('ArrowDown')
 for(const item of await f.getByRole('menuitem').all())await assertSmoothPainted(item,{waitMs:0})
})
