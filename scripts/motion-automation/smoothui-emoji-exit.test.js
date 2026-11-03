import {beforeAll,afterAll,afterEach,it,expect} from 'vitest'
import {chromium} from 'playwright'
import {build} from 'esbuild'
import {readFileSync,existsSync,mkdirSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {createServer} from 'node:http'
import {applyReviewedRules} from '../motion-components/reviewed-adaptations.mjs'
import {readable} from './reduced-checks.mjs'
let browser,page,bundle,server,fixtureBase
const evidenceDirectory=process.env.MOTION_EMOJI_EXIT_OUTPUT||'.audit/screenshots/smoothui-emoji-exit-'+Date.now()
beforeAll(async()=>{
 const delta=process.env.MOTION_EMOJI_EXIT_RULES?JSON.parse(readFileSync(process.env.MOTION_EMOJI_EXIT_RULES,'utf8')):[]
 const result=await build({entryPoints:['scripts/motion-components/smoothui.tsx'],bundle:true,write:false,format:'iife',jsx:'automatic',minify:true,define:{'process.env.NODE_ENV':'"production"'},alias:{'@smoothui':resolve('scripts/vendor/motion-components/smoothui')},plugins:delta.length?[{name:'reviewed-emoji-delta',setup(build){build.onLoad({filter:/smoothui\/components\/emoji-reaction\/index\.tsx$/},args=>({contents:applyReviewedRules(delta,readFileSync(args.path,'utf8'),'Emoji delta').text,loader:'tsx'}))}}]:[]})
 bundle=Buffer.from(result.outputFiles[0].contents).toString('base64')
 server=createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost')
  if(url.pathname==='/bundle.js'){res.setHeader('Content-Type','text/javascript');res.end(Buffer.from(bundle,'base64'));return}
  if(url.pathname==='/clock.js'||url.pathname==='/frame.js'){res.setHeader('Content-Type','text/javascript');res.end(readFileSync(url.pathname==='/clock.js'?'public/motion-prompt/lucian/clock.js':'scripts/motion-components/frame.js'));return}
  if(url.pathname==='/preview.css'){res.setHeader('Content-Type','text/css');const extra='scripts/motion-components/smoothui-emoji.css';res.end(readFileSync('public/motion-prompt/components/preview.css','utf8')+'\n'+readFileSync('scripts/motion-components/smoothui.css','utf8')+(existsSync(extra)?'\n'+readFileSync(extra,'utf8'):''));return}
  res.setHeader('Content-Type','text/html; charset=utf-8')
  if(url.pathname==='/preview'){res.end('<!doctype html><html><head><script>window.__emojiNativeRAF=requestAnimationFrame.bind(window);<\/script><script src="/clock.js"></script><link rel="stylesheet" href="/preview.css"></head><body data-sample="emoji-reaction"><div id="root"></div><script>window.__emojiKeys=[];document.addEventListener("keydown",e=>window.__emojiKeys.push({key:e.key,trusted:e.isTrusted,timeStamp:e.timeStamp,clock:performance.now()}));<\/script><script src="/bundle.js"></script>'+(url.searchParams.get('late')==='1'?'':'<script src="/frame.js"></script>')+'</body></html>');return}
  res.end('<!doctype html><style>iframe{width:'+Number(url.searchParams.get('width'))+'px;height:'+Number(url.searchParams.get('height'))+'px;border:0}</style><script>window.__emojiReady=false;const nativeReduce=matchMedia("(prefers-reduced-motion: reduce)");window.__emojiMedia=[];nativeReduce.addEventListener("change",event=>{window.__emojiMedia.push({matches:event.matches,trusted:event.isTrusted});document.querySelector("iframe").contentWindow.postMessage({type:"mp-lucian-play",playing:!nativeReduce.matches,reducedMotion:nativeReduce.matches},"*")});addEventListener("message",event=>{if(event.data?.type==="mp-preview-status"&&event.data.status==="ready")window.__emojiReady=true});<\/script><iframe sandbox="allow-scripts" src="/preview?interactive=1&late='+(url.searchParams.get('late')||'0')+'"></iframe>')
 })
 await new Promise(done=>server.listen(0,'127.0.0.1',done));fixtureBase='http://127.0.0.1:'+server.address().port;browser=await chromium.launch()
})
afterEach(async context=>{
 if(context.task.result?.state==='fail'&&page){
  const dir=evidenceDirectory;mkdirSync(dir,{recursive:true});const name=context.task.name.replace(/[^a-z0-9]+/gi,'-')
  await page.screenshot({path:dir+'/'+name+'.png'}).catch(()=>{})
  const state=await page.frameLocator('iframe').locator('html').evaluate(()=>({clock:performance.now(),clockProof:window.__emojiClockProof,paused:document.documentElement.classList.contains('paused'),static:document.documentElement.dataset.static,menus:[...document.querySelectorAll('[role=menu]')].map(el=>({html:el.outerHTML,opacity:getComputedStyle(el).opacity,rect:el.getBoundingClientRect().toJSON()})),animations:document.getAnimations().map(a=>({state:a.playState,time:a.currentTime,target:a.effect?.target?.outerHTML})),events:window.__emojiKeys,exit:window.__emojiExit})).catch(error=>({error:String(error)}))
  writeFileSync(dir+'/'+name+'.json',JSON.stringify(state,null,2)+'\n')
 }
 await page?.close();page=null
})
afterAll(async()=>{await browser?.close();if(server)await new Promise(done=>server.close(done))})
async function fixture(reduced=false,size={width:344,height:194},lateFrame=false){
 page=await browser.newPage({viewport:{width:700,height:520},reducedMotion:reduced?'reduce':'no-preference'})
 await page.goto('about:blank')
 await page.goto(fixtureBase+'/parent?width='+size.width+'&height='+size.height+'&late='+(lateFrame?'1':'0'),{waitUntil:'domcontentloaded'})
 const f=page.frameLocator('iframe');await f.locator('html[data-preview-status=ready]').waitFor();await f.getByRole('button',{name:'More reactions',exact:true}).waitFor()
 await page.waitForFunction(()=>window.__emojiReady)
 if(!reduced){
  await page.locator('iframe').evaluate(el=>el.contentWindow.postMessage({type:'mp-lucian-play',playing:true,reducedMotion:false},'*'));await f.locator('html[data-static=false]:not(.paused)').waitFor()
  const before=await f.locator('html').evaluate(()=>performance.now());await page.waitForTimeout(100);const after=await f.locator('html').evaluate(()=>performance.now())
  expect(after,'The actual production clock must advance after the parent playback handshake').toBeGreaterThan(before)
  await f.locator('html').evaluate((el,proof)=>{window.__emojiClockProof=proof},{before,after})
 }else await f.locator(lateFrame?'html.paused':'html[data-static=true].paused').waitFor()
 return f
}
async function installLateFrame(f){
 // Match a real external frame.js fetch completing after React/menu commit.
 // Only production hooks are installed; native Animation values are untouched.
 const handle=await page.locator('iframe').elementHandle(),frame=await handle.contentFrame()
 await frame.addScriptTag({content:readFileSync('scripts/motion-components/frame.js','utf8')})
 await f.locator('html[data-static=true]').waitFor();await f.locator('html').evaluate(async()=>Promise.all(document.getAnimations().map(a=>a.ready)))
}
async function openWithThirdReaction(f){
 await f.getByRole('button',{name:'Celebrate, 3 reactions',exact:true}).press('Enter')
 const trigger=f.getByRole('button',{name:'More reactions',exact:true});await trigger.press('ArrowDown')
 return trigger
}
async function assertClosed(f,trigger,previous){
 expect(await trigger.getAttribute('aria-expanded')).toBe('false')
 await expect.poll(()=>f.locator('[role=menu]').count(),{timeout:700}).toBe(0)
 expect(await previous.evaluate(el=>el.isConnected)).toBe(false)
 expect(await trigger.evaluate(el=>document.activeElement===el)).toBe(true)
 expect(await f.getByRole('button',{name:'👍, 1 reaction',exact:true}).getAttribute('aria-pressed')).toBe('true')
 expect(await f.getByRole('button',{name:'Celebrate, 4 reactions',exact:true}).getAttribute('aria-pressed')).toBe('true')
 expect((await f.locator('html').evaluate(()=>window.__emojiKeys)).every(e=>e.trusted)).toBe(true)
}
async function observeNativeExit(f,pause){
 if(pause)await page.evaluate(()=>{window.__emojiPartial=null;window.addEventListener('message',event=>{if(event.data?.type==='emoji-real-exit'){window.__emojiPartial=event.data;document.querySelector('iframe').contentWindow.postMessage({type:'mp-lucian-play',playing:false,reducedMotion:false},'*')}})})
 await f.locator('[role=menu]').evaluate((menu,pause)=>{
  window.__emojiExit=null;const native=Element.prototype.animate
  Element.prototype.animate=function(keyframes,options){
   const animation=native.apply(this,arguments),frames=animation.effect?.getKeyframes(),last=frames?.at(-1)
   if(this===menu&&Number(last?.opacity)===0)animation.ready.then(()=>{
    const sample=()=>{
     const time=animation.currentTime,duration=animation.effect.getTiming().duration,opacity=+getComputedStyle(menu).opacity
     if(!window.__emojiExit&&document.querySelector('[aria-label="More reactions"]').getAttribute('aria-expanded')==='false'&&menu.isConnected&&animation.playState==='running'&&time>=0&&time<duration&&opacity>0&&opacity<1){
      window.__emojiExit={connected:true,state:animation.playState,time,duration,opacity,exitOpacity:Number(last.opacity),role:menu.getAttribute('role')}
      if(pause)parent.postMessage({type:'emoji-real-exit',...window.__emojiExit},'*')
     }else if(!window.__emojiExit&&menu.isConnected&&animation.playState==='running')window.__emojiNativeRAF(sample)
    };window.__emojiNativeRAF(sample)
   }).catch(()=>{})
   return animation
  }
 },pause)
}
it('removes the real nested picker after initial-reduce selection instead of retaining a frozen exit ghost',async()=>{
 const f=await fixture(true,{width:344,height:194},true),trigger=await openWithThirdReaction(f),previous=await f.locator('[role=menu]').elementHandle()
 await page.waitForTimeout(100);await installLateFrame(f)
 await f.getByRole('menuitem',{name:'React with 👍',exact:true}).press('Enter')
 await assertClosed(f,trigger,previous)
})
it('finishes a genuinely started normal exit on native mid-exit reduce without resetting counts or focus',async()=>{
 const f=await fixture(false),trigger=await openWithThirdReaction(f)
 await f.getByRole('menuitem',{name:'React with 👍',exact:true}).press('Enter');await expect.poll(()=>f.locator('[role=menu]').count(),{timeout:700}).toBe(0);await trigger.press('ArrowDown')
 const previous=await f.locator('[role=menu]').elementHandle()
 await expect.poll(()=>f.locator('[role=menu]').evaluate(el=>+getComputedStyle(el).opacity)).toBe(1)
 await observeNativeExit(f,true)
 await f.getByRole('menuitem',{name:'React with 👍',exact:true}).press('Escape')
 await page.waitForFunction(()=>window.__emojiPartial)
 const partial=await page.evaluate(()=>window.__emojiPartial);expect(partial).toMatchObject({connected:true,state:'running',exitOpacity:0});expect(partial.time).toBeGreaterThanOrEqual(0);expect(partial.duration).toBeGreaterThan(0);expect(partial.time).toBeLessThan(partial.duration);expect(partial.opacity).toBeGreaterThan(0);expect(partial.opacity).toBeLessThan(1)
 await f.locator('html.paused').waitFor();await page.emulateMedia({reducedMotion:'reduce'});await f.locator('html[data-static=true]').waitFor()
 await assertClosed(f,trigger,previous)
})
it('keeps every choice painted and at least 98 percent inside the iframe after a third reaction and reopen',async()=>{
 const f=await fixture(true),trigger=await openWithThirdReaction(f)
 await f.getByRole('menuitem',{name:'React with 👍',exact:true}).press('Enter');await trigger.press('ArrowDown')
 const geometry=await f.locator('[role=menuitem]').evaluateAll(els=>els.map(el=>{const r=el.getBoundingClientRect();let left=Math.max(0,r.left),right=Math.min(innerWidth,r.right),top=Math.max(0,r.top),bottom=Math.min(innerHeight,r.bottom);for(let p=el.parentElement;p;p=p.parentElement){const s=getComputedStyle(p),b=p.getBoundingClientRect();if(/hidden|clip|auto|scroll/.test(s.overflowX)){left=Math.max(left,b.left);right=Math.min(right,b.right)}if(/hidden|clip|auto|scroll/.test(s.overflowY)){top=Math.max(top,b.top);bottom=Math.min(bottom,b.bottom)}}return {label:el.getAttribute('aria-label'),ratio:Math.max(0,right-left)*Math.max(0,bottom-top)/(r.width*r.height)}}))
 expect(geometry).toHaveLength(4);for(const item of geometry)expect(item.ratio,item.label).toBeGreaterThan(.98)
 for(const item of await f.getByRole('menuitem').all())await readable(item)
 await f.getByRole('menuitem').first().press('Escape');await expect.poll(()=>f.locator('[role=menu]').count(),{timeout:700}).toBe(0);expect(await trigger.evaluate(el=>document.activeElement===el)).toBe(true)
})
it('keeps the same open menu and keyboard-active option through native reduce before selection',async()=>{
 const f=await fixture(false),trigger=await openWithThirdReaction(f),menu=await f.locator('[role=menu]').elementHandle()
 await f.getByRole('menuitem',{name:'React with 🎉',exact:true}).press('ArrowRight');await f.getByRole('menuitem',{name:'React with 💡',exact:true}).press('ArrowRight')
 const thumb=f.locator('[role="menuitem"][aria-label="React with 👍"]'),active=await thumb.elementHandle()
 await page.emulateMedia({reducedMotion:'reduce'});await f.locator('html[data-static=true]').waitFor()
 expect(await menu.evaluate(el=>el.isConnected)).toBe(true);expect(await active.evaluate(el=>el.isConnected&&document.activeElement===el)).toBe(true);expect(await thumb.getAttribute('tabindex')).toBe('0')
 await thumb.press('Enter');await assertClosed(f,trigger,menu)
})
it('preserves the normal animated exit and completes the real menu removal with a running clock',async()=>{
 const f=await fixture(false,{width:560,height:320}),trigger=await openWithThirdReaction(f)
 await f.getByRole('menuitem',{name:'React with 👍',exact:true}).press('Enter');await expect.poll(()=>f.locator('[role=menu]').count(),{timeout:700}).toBe(0);await trigger.press('ArrowDown')
 const previous=await f.locator('[role=menu]').elementHandle()
 await expect.poll(()=>f.locator('[role=menu]').evaluate(el=>+getComputedStyle(el).opacity)).toBe(1)
 await observeNativeExit(f,false)
 await f.getByRole('menuitem',{name:'React with 👍',exact:true}).press('Escape');await assertClosed(f,trigger,previous)
 const exit=await f.locator('html').evaluate(()=>window.__emojiExit);expect(exit).toMatchObject({state:'running',exitOpacity:0});expect(exit.duration).toBeGreaterThan(0);expect(exit.time).toBeLessThan(exit.duration);expect(exit.opacity).toBeGreaterThan(0);expect(exit.opacity).toBeLessThan(1)
})
