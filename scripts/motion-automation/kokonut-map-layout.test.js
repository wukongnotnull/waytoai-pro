// Real component + shared preview CSS: a short opaque preview must keep the
// complete map and its fixed pin visible without weakening curb projection.
import {afterAll,afterEach,beforeAll,expect,it} from 'vitest'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {build} from 'esbuild'
import {chromium} from 'playwright'
import {assertKokonutMapTerminal} from './kokonut-checks.mjs'

let browser,page,bundle,css
beforeAll(async()=>{
 const output=await build({entryPoints:['scripts/motion-components/kokonut.tsx'],alias:{'@kokonut':resolve('scripts/vendor/motion-components/kokonut')},bundle:true,write:false,minify:true,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'}})
 bundle=Buffer.from(output.outputFiles[0].contents).toString('base64')
 css=readFileSync('public/motion-prompt/components/preview.css','utf8')
 browser=await chromium.launch()
})
afterEach(async()=>{await page?.close()})
afterAll(async()=>{await browser?.close()})

async function visibleMap(map){
 const state=await map.evaluate(map=>{
  const rect=map.getBoundingClientRect(),pin=map.querySelectorAll('svg')[1].getBoundingClientRect()
  const clip={left:0,top:0,right:innerWidth,bottom:innerHeight}
  for(let node=map;node;node=node.parentElement){
   const style=getComputedStyle(node),r=node.getBoundingClientRect()
   if(/hidden|clip|auto|scroll/.test(style.overflowX)){clip.left=Math.max(clip.left,r.left);clip.right=Math.min(clip.right,r.right)}
   if(/hidden|clip|auto|scroll/.test(style.overflowY)){clip.top=Math.max(clip.top,r.top);clip.bottom=Math.min(clip.bottom,r.bottom)}
  }
  return {rect:rect.toJSON(),pin:pin.toJSON(),clip,clientWidth:map.clientWidth,clientHeight:map.clientHeight}
 })
 for(const [name,rect]of[['map',state.rect],['fixed pin',state.pin]]){
  expect(rect.left,name+' is inside every actual clipping ancestor: '+JSON.stringify(state)).toBeGreaterThanOrEqual(state.clip.left)
  expect(rect.right,name+' is inside every actual clipping ancestor: '+JSON.stringify(state)).toBeLessThanOrEqual(state.clip.right)
  expect(rect.top,name+' is inside every actual clipping ancestor: '+JSON.stringify(state)).toBeGreaterThanOrEqual(state.clip.top)
  expect(rect.bottom,name+' is inside every actual clipping ancestor: '+JSON.stringify(state)).toBeLessThanOrEqual(state.clip.bottom)
 }
 return state
}

it.each(['normal','initial-reduce','toggle-reduce'])('fits the actual map into a short preview and preserves projection after resize (%s)',async mode=>{
 page=await browser.newPage({viewport:{width:700,height:700},reducedMotion:mode==='initial-reduce'?'reduce':'no-preference'})
 const errors=[];page.on('pageerror',error=>errors.push(error.message))
 await page.setContent('<iframe sandbox="allow-scripts" style="display:block;width:332px;height:188px;border:0"></iframe>')
 await page.locator('iframe').evaluate((iframe,{bundle,css})=>{iframe.srcdoc='<!doctype html><style>'+css+'</style><body data-sample="location-picker"><div id="root"></div><script src="data:text/javascript;base64,'+bundle+'"></script>'},{bundle,css})
 const frame=page.frameLocator('iframe'),map=frame.getByRole('button',{name:/^Pickup map\./})
 await frame.locator('html[data-preview-status=ready]').waitFor()
 await frame.locator('html').evaluate(()=>document.fonts.ready)
 if(mode==='toggle-reduce')await page.emulateMedia({reducedMotion:'reduce'})
 await expect.poll(()=>frame.locator('main').getAttribute('data-reduced')).toBe(mode==='normal'?'false':'true')
 await map.scrollIntoViewIfNeeded()
 const small=await visibleMap(map)
 expect(small.rect.height).toBeGreaterThan(50)
 expect(small.rect.height).toBeLessThanOrEqual(small.clip.bottom-small.clip.top)
 await map.press('ArrowRight')
 let smallTerminal
 await expect.poll(async()=>{try{smallTerminal=await assertKokonutMapTerminal(map);return true}catch{return false}},{timeout:2000}).toBe(true)
 const smallAfter=await visibleMap(map)
 if(process.env.MOTION_MAP_LAYOUT_OUTPUT){mkdirSync(process.env.MOTION_MAP_LAYOUT_OUTPUT,{recursive:true});await page.screenshot({path:resolve(process.env.MOTION_MAP_LAYOUT_OUTPUT,mode+'-short.png')})}
 // CSS changes must flow through the component's real ResizeObserver and
 // clientHeight measurement; a desktop-sized preview keeps the original288px.
 await page.locator('iframe').evaluate(iframe=>{iframe.style.width='600px';iframe.style.height='520px'})
 await expect.poll(()=>map.evaluate(map=>map.clientHeight)).toBe(288)
 await map.scrollIntoViewIfNeeded()
 let tallTerminal
 await expect.poll(async()=>{try{tallTerminal=await assertKokonutMapTerminal(map);return true}catch{return false}},{timeout:2000}).toBe(true)
 const tall=await visibleMap(map)
 if(process.env.MOTION_MAP_LAYOUT_OUTPUT){await page.screenshot({path:resolve(process.env.MOTION_MAP_LAYOUT_OUTPUT,mode+'-tall.png')});writeFileSync(resolve(process.env.MOTION_MAP_LAYOUT_OUTPUT,mode+'.json'),JSON.stringify({mode,shortViewport:{width:332,height:188},tallViewport:{width:600,height:520},small,smallAfter,smallTerminal,tall,tallTerminal,errors},null,2))}
 expect(errors).toEqual([])
 expect(await page.locator('iframe').getAttribute('sandbox')).toBe('allow-scripts')
},15_000)
