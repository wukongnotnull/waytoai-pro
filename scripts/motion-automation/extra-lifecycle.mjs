import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
const base=process.env.MOTION_LIVE_BASE||'https://waytoai.cn'
const out=process.env.MOTION_LIFECYCLE_OUTPUT||'.audit/extra-lifecycle'
const entries=JSON.parse(readFileSync('public/motion-prompt/components/catalog.json','utf8')).filter(e=>['magicui','primitives'].includes(e.pack))
mkdirSync(out,{recursive:true})
const browser=await chromium.launch(),results=[]
try{
 const page=await browser.newPage({viewport:{width:390,height:844}})
 for(const entry of entries){
  await page.goto(base+'/motion-prompt#'+entry.ref)
  const frame=page.frameLocator('#detail iframe');await frame.locator('#root main').waitFor()
  await page.locator('#detail iframe').scrollIntoViewIfNeeded();await page.waitForTimeout(700)
  if(await page.locator('#d-play').getAttribute('aria-pressed')==='true')await page.locator('#d-play').click()
  await frame.locator('html.paused').waitFor();await page.locator('#detail iframe').scrollIntoViewIfNeeded();await page.waitForTimeout(150)
  const time=await frame.locator('html').evaluate(()=>performance.now()),before=await page.locator('#detail iframe').screenshot()
  await page.waitForTimeout(250)
  assert.equal(await frame.locator('html').evaluate(()=>performance.now()),time,entry.ref+' frozen JS clock')
  const after=await page.locator('#detail iframe').screenshot();assert(before.equals(after),entry.ref+' frozen rendered pixels')
  await page.locator('#d-play').click();await page.emulateMedia({reducedMotion:'reduce'});await frame.locator('html[data-static=true]').waitFor()
  // Reduced motion still exposes the live controls; do not count a static error.
  if(entry.slug==='toolbar-expandable'){await frame.getByRole('button',{name:'Messages',exact:true}).click();await frame.getByText('You have 3 new messages.').waitFor()}
  if(entry.slug==='toolbar-dynamic'){await frame.getByRole('button',{name:'Search notes'}).click();await frame.getByPlaceholder('Search notes').fill('reduced search')}
  if(entry.slug==='cool-mode'){await frame.locator('.spray-button').click();await frame.locator('.demo-note').filter({hasText:'Activated 1 times'}).waitFor();assert.equal(await frame.locator('#_coolMode_effect > div').count(),0)}
  await page.screenshot({path:out+'/'+entry.ref+'-reduced.png'})
  await page.emulateMedia({reducedMotion:'no-preference'});await page.locator('#d-close').click();await page.locator('#detail').waitFor({state:'hidden'})
  await page.locator('#q').fill(entry.slug)
  const card=page.locator('#card-'+entry.ref),preview=card.locator('iframe')
  await card.scrollIntoViewIfNeeded();await preview.waitFor({timeout:15000})
  await page.locator('#q').fill('no-matching-motion-entry-xyz');await preview.waitFor({state:'detached'})
  await page.locator('#q').fill(entry.slug);await card.scrollIntoViewIfNeeded();await preview.waitFor()
  // An actual scroll away from the card must unload its frame.
  await page.locator('#q').fill('');await card.scrollIntoViewIfNeeded();await preview.waitFor()
  const cardY=await card.evaluate(el=>el.getBoundingClientRect().top+scrollY)
  await page.evaluate(y=>scrollTo(0,y<innerHeight*2?document.body.scrollHeight:0),cardY)
  await preview.waitFor({state:'detached',timeout:15000})
  results.push({ref:entry.ref,pause:'pixels-and-clock',reduced:'usable',filter:'unloaded',offscreen:'unloaded'});console.log('Lifecycle passed: '+entry.ref)
 }
 await page.close()
 // Capability fallbacks use browser feature absence, without changing CSP or headers.
 for(const kind of ['webgl','2d']){
  const context=await browser.newContext({viewport:{width:390,height:844}})
  await context.addInitScript(kind=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){if(kind==='webgl'?type.startsWith('webgl'):type==='2d')return null;return get.call(this,type,...args)}},kind)
  const page=await context.newPage(),refs=kind==='webgl'?['magicui--retro-grid']:['magicui--glyph-matrix','magicui--flickering-grid']
  for(const ref of refs){await page.goto(base+'/motion-prompt#'+ref);const f=page.frameLocator('#detail iframe');await f.locator(kind==='webgl'?'[data-retro-grid-scroll=true]':'[data-static-fallback]').first().waitFor();assert.equal(await f.locator('html').getAttribute('data-preview-status'),'ready');await f.locator('.extra-controls button').click();await page.screenshot({path:out+'/'+ref+'-'+kind+'-fallback.png'});console.log('Fallback passed: '+ref+' '+kind)}
  await context.close()
 }
 const touch=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),p=await touch.newPage()
 await p.goto(base+'/motion-prompt#magicui--cool-mode');const f=p.frameLocator('#detail iframe'),button=f.locator('.spray-button');await button.waitFor();const rect=await button.boundingBox();assert(rect);await p.touchscreen.tap(rect.x+rect.width/2,rect.y+rect.height/2);await f.locator('.demo-note').filter({hasText:'Activated 1 times'}).waitFor();console.log('Touch button passed');await touch.close()
 console.log('Lifecycle checks passed: '+results.length+' new effects plus 3 fallbacks and touch')
}finally{writeFileSync(out+'/results.json',JSON.stringify({base,checkedAt:new Date().toISOString(),results},null,2));await browser.close()}
