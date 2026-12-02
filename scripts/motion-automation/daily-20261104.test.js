import {afterAll,beforeAll,expect,it} from 'vitest'
import {chromium} from 'playwright'
import {build} from 'esbuild'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {samples} from '../motion-components/catalog.mjs'
import {assertFolderOpen,assertMetadataOpen,assertCountryTheme,newDailySlugs} from './daily-20261104-checks.mjs'
import {beginNewMidAction,assertNewMidEndpoint} from './daily-20261104-mid.mjs'
let browser,bundle
beforeAll(async()=>{
 const result=await build({entryPoints:['scripts/motion-components/smoothui.tsx'],bundle:true,write:false,format:'iife',jsx:'automatic',minify:true,define:{'process.env.NODE_ENV':'"production"'},alias:{'@smoothui':resolve('scripts/vendor/motion-components/smoothui')}})
 bundle=Buffer.from(result.outputFiles[0].contents).toString('base64');browser=await chromium.launch()
})
afterAll(async()=>{await browser?.close()})
it('lets native keyboard adjust actual embossed relief and retains a visible short-frame surface during real reduced-motion changes',async()=>{
 expect(samples.some(e=>e.ref==='smoothui--emboss-surface'||e.pack==='smoothui'&&e.slug==='emboss-surface')).toBe(true)
 const page=await browser.newPage({viewport:{width:390,height:640}})
 try{
 await page.setContent('<iframe sandbox="allow-scripts" style="width:327px;height:184px;border:0"></iframe>')
 const style=readFileSync('public/motion-prompt/components/preview.css','utf8')+'\n'+readFileSync('scripts/motion-components/smoothui.css','utf8')
 await page.locator('iframe').evaluate((el,{style,bundle})=>{el.srcdoc='<!doctype html><style>'+style+'</style><body data-sample="emboss-surface"><div id="root"></div><script src="data:text/javascript;base64,'+bundle+'"></script>'},{style,bundle})
 const f=page.frameLocator('iframe'),surface=f.locator('.relief-surface'),angle=f.getByRole('slider',{name:'Light angle'})
 await surface.waitFor();const before=await surface.evaluate(el=>getComputedStyle(el).textShadow)
 await angle.press('ArrowRight');await page.emulateMedia({reducedMotion:'reduce'})
 await expect.poll(()=>angle.inputValue()).toBe('150')
 expect(await surface.evaluate(el=>getComputedStyle(el).textShadow)).not.toBe(before)
 const state=await surface.evaluate(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return {width:r.width,height:r.height,opacity:+s.opacity,shadow:s.textShadow,text:el.textContent,viewport:innerHeight,bottom:r.bottom}})
 expect(state.width).toBeGreaterThan(100);expect(state.height).toBeGreaterThan(40);expect(state.opacity).toBe(1);expect(state.shadow).not.toBe('none');expect(state.bottom).toBeLessThanOrEqual(state.viewport)
 await angle.press('ArrowRight');expect(await angle.inputValue()).toBe('165')
 }catch(error){const out='.audit/daily-20261104-failures';mkdirSync(out,{recursive:true});await page.screenshot({path:out+'/emboss-'+Date.now()+'.png'});throw error}finally{await page.close()}
})
it.each(['normal','initial','toggle'])('reveals the actual context breakdown on trusted native touch in %s mode',async mode=>{
 const page=await browser.newPage({viewport:{width:390,height:640},isMobile:true,hasTouch:true,reducedMotion:mode==='initial'?'reduce':'no-preference'})
 try{
 await page.setContent('<iframe sandbox="allow-scripts" style="width:327px;height:184px;border:0"></iframe>')
 const style=readFileSync('public/motion-prompt/components/preview.css','utf8')
 await page.locator('iframe').evaluate((el,{style,bundle})=>{el.srcdoc='<!doctype html><style>'+style+'</style><body data-sample="ai-context-meter"><div id="root"></div><script src="data:text/javascript;base64,'+bundle+'"></script>'},{style,bundle})
 const f=page.frameLocator('iframe'),button=f.getByRole('button',{name:/Context window/});await button.waitFor()
 if(mode==='toggle')await page.emulateMedia({reducedMotion:'reduce'})
 const r=await button.boundingBox(),cdp=await page.context().newCDPSession(page)
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2,radiusX:1,radiusY:1,force:1,id:1}]})
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
 await f.getByText('Instructions',{exact:true}).waitFor({state:'visible',timeout:1500})
 expect(await button.getAttribute('aria-expanded')).toBe('true')
 }finally{await page.close()}
})
it('keeps the visible brush label synchronized with a real keyboard tool selection',async()=>{
 const page=await browser.newPage({viewport:{width:390,height:640}})
 try{
 await page.setContent('<iframe sandbox="allow-scripts" style="width:327px;height:184px;border:0"></iframe>')
 const style=readFileSync('public/motion-prompt/components/preview.css','utf8')
 await page.locator('iframe').evaluate((el,{style,bundle})=>{el.srcdoc='<!doctype html><style>'+style+'</style><body data-sample="pixel-brush-canvas"><div id="root"></div><script src="data:text/javascript;base64,'+bundle+'"></script>'},{style,bundle})
 const f=page.frameLocator('iframe');await f.getByRole('application').press('g')
 await f.getByRole('button',{name:'Brush: fill',exact:true}).waitFor({state:'visible',timeout:1500})
 }finally{await page.close()}
})

it.each(['normal','initial','toggle'])('paints all open folder document ink above its opaque flap with a genuinely frozen clock in %s mode',async mode=>{
 const page=await browser.newPage({viewport:{width:390,height:640},reducedMotion:mode==='initial'?'reduce':'no-preference'})
 try{
 await page.setContent('<iframe sandbox="allow-scripts" style="width:327px;height:184px;border:0"></iframe>')
 const style=readFileSync('public/motion-prompt/components/preview.css','utf8'),clock=Buffer.from(readFileSync('scripts/data/preview-clock.js')).toString('base64')
 await page.locator('iframe').evaluate((el,{style,bundle,clock})=>{el.srcdoc='<!doctype html><script src="data:text/javascript;base64,'+clock+'"></script><style>'+style+'</style><body data-sample="folder-reveal"><div id="root"></div><script src="data:text/javascript;base64,'+bundle+'"></script>'},{style,bundle,clock})
 const f=page.frameLocator('iframe'),button=f.getByRole('button',{name:'Project folder',exact:true});await button.waitFor()
 const transport=()=>page.locator('iframe').evaluate(el=>el.contentWindow.postMessage({type:'mp-lucian-play',playing:!matchMedia('(prefers-reduced-motion: reduce)').matches,reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches},'*'))
 await transport();await button.press('Enter')
 if(mode==='toggle'){await page.waitForTimeout(60);await page.emulateMedia({reducedMotion:'reduce'});await transport()}
 const before=await f.locator('html').evaluate(()=>performance.now());await page.waitForTimeout(80);const after=await f.locator('html').evaluate(()=>performance.now())
 if(mode==='normal')expect(after).toBeGreaterThan(before);else expect(after).toBe(before)
 let lastGeometryError;try{await expect.poll(async()=>{try{await assertFolderOpen(f);return true}catch(error){lastGeometryError=error;return false}},{timeout:2500}).toBe(true)}catch(error){throw lastGeometryError??error}
 await button.press('Enter');expect(await button.getAttribute('aria-expanded')).toBe('false')
 }catch(error){const out='.audit/folder-occlusion-red';mkdirSync(out,{recursive:true});await page.screenshot({path:out+'/'+mode+'-'+Date.now()+'.png'});throw error}finally{await page.close()}
})

it.each(['normal','initial','toggle'])('keeps the actual opened metadata image and every field simultaneously visible with a genuinely frozen clock in %s mode',async mode=>{
 const page=await browser.newPage({viewport:{width:390,height:640},reducedMotion:mode==='initial'?'reduce':'no-preference'})
 try{
 await page.setContent('<iframe sandbox="allow-scripts" style="width:327px;height:184px;border:0"></iframe>')
 const style=readFileSync('public/motion-prompt/components/preview.css','utf8'),clock=Buffer.from(readFileSync('scripts/data/preview-clock.js')).toString('base64')
 await page.locator('iframe').evaluate((el,{style,bundle,clock})=>{el.srcdoc='<!doctype html><script src="data:text/javascript;base64,'+clock+'"></script><style>'+style+'</style><body data-sample="image-metadata-preview"><div id="root"></div><script src="data:text/javascript;base64,'+bundle+'"></script>'},{style,bundle,clock})
 const f=page.frameLocator('iframe'),button=f.getByRole('button',{name:'Open Metadata Preview',exact:true});await button.waitFor()
 const transport=()=>page.locator('iframe').evaluate(el=>el.contentWindow.postMessage({type:'mp-lucian-play',playing:!matchMedia('(prefers-reduced-motion: reduce)').matches,reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches},'*'))
 await transport();await button.press('Enter')
 if(mode==='toggle'){await page.waitForTimeout(60);await page.emulateMedia({reducedMotion:'reduce'});await transport()}
 const before=await f.locator('html').evaluate(()=>performance.now());await page.waitForTimeout(80);const after=await f.locator('html').evaluate(()=>performance.now())
 if(mode==='normal')expect(after).toBeGreaterThan(before);else expect(after).toBe(before)
 let lastGeometryError;try{await expect.poll(async()=>{try{await assertMetadataOpen(f);return true}catch(error){lastGeometryError=error;return false}},{timeout:2500}).toBe(true)}catch(error){throw lastGeometryError??error}
 await f.getByRole('button',{name:'Close metadata preview',exact:true}).press('Enter');await f.getByRole('button',{name:'Open Metadata Preview',exact:true}).waitFor()
 }catch(error){const out='.audit/metadata-visible-red';mkdirSync(out,{recursive:true});await page.screenshot({path:out+'/'+mode+'-'+Date.now()+'.png'});throw error}finally{await page.close()}
})

it.each([...newDailySlugs].filter(slug=>slug!=='vpn-widget').map(slug=>({slug,delay:60})).concat([{slug:'ai-artifact',delay:300}]))('settles real in-flight $slug visuals after $delay ms when the actual parent MQL listener freezes the child clock',async ({slug,delay})=>{
 const page=await browser.newPage({viewport:{width:390,height:640},reducedMotion:'no-preference'})
 try{
 await page.setContent('<iframe sandbox="allow-scripts" style="width:327px;height:184px;border:0"></iframe>')
 // Actual product order: the parent MQL handler sends pause while child React effects are updating.
 await page.evaluate(()=>{window.__parentMotionMedia=matchMedia('(prefers-reduced-motion: reduce)');if(window.__parentMotionMedia.matches)throw Error('Fixture must start without reduction');window.__parentMotionMedia.addEventListener('change',e=>document.querySelector('iframe').contentWindow.postMessage({type:'mp-lucian-play',playing:!e.matches,reducedMotion:e.matches},'*'))})
 const frame=Buffer.from(readFileSync('scripts/motion-components/frame.js')).toString('base64');const style=readFileSync('public/motion-prompt/components/preview.css','utf8'),clock=Buffer.from(readFileSync('scripts/data/preview-clock.js')).toString('base64')
 await page.locator('iframe').evaluate((el,{style,bundle,clock,slug,frame})=>{el.srcdoc='<!doctype html><script src="data:text/javascript;base64,'+clock+'"></script><style>'+style+'</style><body data-sample="'+slug+'"><div id="root"></div><script src="data:text/javascript;base64,'+frame+'"></script><script src="data:text/javascript;base64,'+bundle+'"></script>'},{style,bundle,clock,slug,frame})
 const f=page.frameLocator('iframe');await f.locator('#root main').waitFor()
 await page.locator('iframe').evaluate(el=>el.contentWindow.postMessage({type:'mp-lucian-play',playing:true,reducedMotion:false},'*'));await f.locator('body').evaluate(async()=>{await document.fonts.ready})
 await beginNewMidAction(f,{slug});
 const input=slug==='country-picker'?f.getByRole('combobox',{name:'Search countries'}):null
 const nativeInput=input?await input.elementHandle():null
 if(input){await input.fill('Uni');await input.evaluate(el=>el.setSelectionRange(1,2))}
 await page.waitForTimeout(delay);await page.emulateMedia({reducedMotion:'reduce'});await f.locator('html[data-static=true]').waitFor()
 const before=await f.locator('html').evaluate(()=>performance.now());await page.waitForTimeout(80);expect(await f.locator('html').evaluate(()=>performance.now())).toBe(before)
 if(input){expect(await nativeInput.evaluate(el=>el.isConnected&&document.activeElement===el)).toBe(true);expect(await input.inputValue()).toBe('Uni');expect(await input.evaluate(el=>[el.selectionStart,el.selectionEnd])).toEqual([1,2])}
 let last;try{await expect.poll(async()=>{try{await assertNewMidEndpoint(f,{slug});return true}catch(error){last=error;return false}},{timeout:2500}).toBe(true)}catch(error){throw last??error}
 if(input){await input.press('Escape');await expect.poll(()=>f.getByRole('button',{name:'Country: CN',exact:true}).evaluate(el=>document.activeElement===el)).toBe(true)}
 }catch(error){const out='.audit/mid-parent-order-red';mkdirSync(out,{recursive:true});await page.screenshot({path:out+'/'+slug+'-'+Date.now()+'.png'});throw error}finally{await page.close()}
},15000)

it.each(['normal','initial','toggle'])('keeps the country portal in its actual host theme with readable selected text in %s mode',async mode=>{
 const page=await browser.newPage({viewport:{width:390,height:640},reducedMotion:mode==='initial'?'reduce':'no-preference'})
 try{
  await page.setContent('<iframe sandbox="allow-scripts" style="width:327px;height:184px;border:0"></iframe>')
  const style=readFileSync('public/motion-prompt/components/preview.css','utf8'),clock=Buffer.from(readFileSync('scripts/data/preview-clock.js')).toString('base64'),frame=Buffer.from(readFileSync('scripts/motion-components/frame.js')).toString('base64')
  await page.locator('iframe').evaluate((el,{style,bundle,clock,frame})=>{el.srcdoc='<!doctype html><script src="data:text/javascript;base64,'+clock+'"></script><style>'+style+'</style><body data-sample="country-picker"><div id="root"></div><script src="data:text/javascript;base64,'+frame+'"></script><script src="data:text/javascript;base64,'+bundle+'"></script>'},{style,bundle,clock,frame})
  const f=page.frameLocator('iframe'),button=f.getByRole('button',{name:'Country: CN',exact:true});await button.waitFor()
  const transport=()=>page.locator('iframe').evaluate(el=>el.contentWindow.postMessage({type:'mp-lucian-play',playing:!matchMedia('(prefers-reduced-motion: reduce)').matches,reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches},'*'))
  await transport();await button.press('Enter')
  if(mode==='toggle'){await page.waitForTimeout(60);await page.emulateMedia({reducedMotion:'reduce'});await transport()}
  await assertCountryTheme(f)
 }catch(error){const out='.audit/country-theme-red';mkdirSync(out,{recursive:true});await page.screenshot({path:out+'/'+mode+'-'+Date.now()+'.png'});throw error}finally{await page.close()}
})
