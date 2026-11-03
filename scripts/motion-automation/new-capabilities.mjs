// Labelled capability-absence checks; ordinary acceptance never changes Canvas.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,mkdirSync,existsSync,renameSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {readable} from './reduced-checks.mjs'
const refs=['smoothui--dither-chart','animata--boids-ecosystem']
const escaped=value=>String(value).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
export function assertFallbackData(text,data){
 assert(Array.isArray(data)&&data.length,'Canvas fallback needs supplied data')
 for(const series of data){
  assert(text.includes(series.name),'Fallback omits its actual series name')
  for(const point of series.points)assert(new RegExp(escaped(point.label)+'\\s*'+escaped(point.value)+'(?![0-9.])').test(text),'Fallback omits or changes '+point.label+'='+point.value)
 }
}
export function assertFlockPaths(paths,count){
 assert.equal(paths.length,count,'Fallback must show the selected number of agents')
 for(const path of paths){
  assert.equal(path.d.replace(/\s+/g,' ').trim(),'M6 0 -4 3 -4 -3 Z','Fallback must use the actual upstream triangle shape')
  assert(path.width>0&&path.height>0&&path.opacity>.99&&path.fillOpacity>.99,'Each fallback triangle needs actual visible geometry and opacity')
  assert(path.fill&&path.fill!=='none'&&path.fill!=='transparent'&&!/^rgba\([^)]*,\s*0\)$/.test(path.fill),'Each fallback agent needs real painted fill')
 }
}
async function see(target){await target.scrollIntoViewIfNeeded();return readable(target)}
async function noCanvas(frame){assert.equal(await frame.locator('html').evaluate(()=>document.createElement('canvas').getContext('2d')===null),true,'This labelled check must actually remove Canvas2D')}
async function reduceAfterAction(page,frame,mode){
 if(mode==='toggle'){await page.emulateMedia({reducedMotion:'reduce'});await frame.locator('html[data-static=true]').waitFor()}
 if(mode==='initial')await frame.locator('html[data-static=true]').waitFor()
}
export async function checkDitherFallback(page,frame,{data},mode){
 await noCanvas(frame)
 const fallback=frame.locator('.smooth-fallback');await see(fallback);const text=await fallback.innerText();assertFallbackData(text,data)
 const chart=frame.getByRole('button',{name:'Chart: line',exact:true});await see(chart);await chart.press('Enter')
 await frame.getByRole('button',{name:'Chart: bar',exact:true}).waitFor();await reduceAfterAction(page,frame,mode)
 await see(frame.getByRole('button',{name:'Chart: bar',exact:true}))
 const pixel=frame.getByRole('button',{name:'Pixel size: 3',exact:true});await see(pixel);await pixel.press('Enter')
 await frame.getByRole('button',{name:'Pixel size: 5',exact:true}).waitFor();await see(frame.getByRole('button',{name:'Pixel size: 5',exact:true}))
 assert.match(await frame.locator('[data-smooth-result]').innerText(),/Pixels 5/)
 await see(fallback);assertFallbackData(await fallback.innerText(),data)
 return {canvas2dUnavailable:true,dataReadable:true,text,chart:'bar',pixelSize:5,paintClaim:'Readable data fallback; no Canvas drawing claimed'}
}
async function flockPaths(stage){return stage.locator('svg path').evaluateAll(els=>els.map(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return {d:el.getAttribute('d'),fill:s.fill,rawFill:el.getAttribute('fill'),opacity:+s.opacity,fillOpacity:+s.fillOpacity,width:r.width,height:r.height,transform:el.getAttribute('transform')}}))}
export async function checkFlockFallback(page,frame,{count,alternateCount,palette},mode){
 await noCanvas(frame)
 const stage=frame.locator('.animata-flock-stage');await stage.locator('svg').waitFor()
 assert.equal(await stage.getAttribute('data-fallback'),'true');assert.equal(await stage.locator('canvas').count(),0)
 const initial=await flockPaths(stage);assertFlockPaths(initial,count)
 const attract=frame.getByRole('button',{name:'Center attractor: off',exact:true});await see(attract);await attract.press('Enter')
 await frame.getByRole('button',{name:'Center attractor: on',exact:true}).waitFor();await reduceAfterAction(page,frame,mode)
 assert.equal(await stage.getAttribute('data-attract'),'true','Changing native media must retain the selected attractor')
 const directed=await flockPaths(stage);assert(directed.some((path,i)=>path.transform!==initial[i].transform),'The selected attractor must actually redirect fallback triangles')
 const amount=frame.getByRole('button',{name:'Flock: '+count,exact:true});await see(amount);await amount.press('Enter')
 await frame.getByRole('button',{name:'Flock: '+alternateCount,exact:true}).waitFor()
 assert.equal(await stage.getAttribute('data-count'),String(alternateCount))
 const paths=await flockPaths(stage);assertFlockPaths(paths,alternateCount);assert(paths.every(path=>palette.includes(path.rawFill)),'Static agents retain the same supplied live palette')
 await see(stage.getByRole('img',{name:'Static flock diagram',exact:true}));await see(frame.locator('.animata-result'))
 assert((await frame.locator('.animata-result').innerText()).includes(alternateCount+' agents'))
 return {canvas2dUnavailable:true,count:alternateCount,attractor:true,paintedTriangles:paths.length,shape:paths[0].d,palette,transforms:paths.slice(0,3).map(path=>path.transform)}
}
export function capabilityOptions(args){
 const options={base:'https://waytoai.cn',output:'.audit/new-capabilities',modes:['canvas']}
 for(let i=0;i<args.length;i+=2){const name=args[i]?.slice(2);assert(args[i]?.startsWith('--')&&['base','output','mode'].includes(name)&&args[i+1],'Unknown or empty capability option');if(name==='mode')options.modes=args[i+1].split(',');else options[name]=args[i+1]}
 assert(['https:','http:'].includes(new URL(options.base).protocol),'Base must be an HTTP server URL')
 assert(options.modes.every(mode=>['canvas','initial','toggle'].includes(mode))&&new Set(options.modes).size===options.modes.length,'Unknown or duplicate capability modes')
 options.base=options.base.replace(/\/$/,'');return options
}
export async function runCapabilities(options){
 const startedAt=new Date().toISOString(),started=performance.now(),results=[];let browser,context,page,failure,previousEvidenceDirectory,currentCase
 if(existsSync(resolve(options.output,'results.json'))){previousEvidenceDirectory=options.output+'-previous-'+Date.now();renameSync(options.output,previousEvidenceDirectory)}
 mkdirSync(options.output,{recursive:true})
 try{
  const catalog=JSON.parse(readFileSync('public/motion-prompt/components/catalog.json','utf8')),entries=refs.map(ref=>{const entry=catalog.find(e=>e.ref===ref);assert(entry,'Missing current capability entry '+ref);return entry})
  const {chromium}=await import('playwright');browser=await chromium.launch()
  for(const mode of options.modes)for(const entry of entries){
   currentCase={ref:entry.ref,mode};const errors=[]
   try{
    context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:mode==='initial'?'reduce':'no-preference'})
    await context.addInitScript(()=>{const native=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='2d'?null:native.call(this,type,...args)}})
    page=await context.newPage();page.on('pageerror',error=>errors.push(error.message));await page.goto(options.base+'/motion-prompt#'+entry.ref,{waitUntil:'domcontentloaded'})
    const frame=page.frameLocator('#detail iframe');await frame.locator('body[data-sample="'+entry.slug+'"] #root main').waitFor({timeout:15000});await frame.locator('html[data-preview-status=ready]').waitFor()
    assert.equal(await page.locator('#detail iframe').getAttribute('sandbox'),'allow-scripts');await page.locator('#detail iframe').scrollIntoViewIfNeeded()
    const evidence=await (entry.pack==='smoothui'?checkDitherFallback:checkFlockFallback)(page,frame,entry.parameters,mode)
    assert.deepEqual(errors,[]);await page.screenshot({path:resolve(options.output,entry.ref+'-'+mode+'.png'),timeout:10000})
    results.push({...currentCase,status:'passed',...evidence});console.log('Capability passed '+entry.ref+' '+mode)
   }catch(error){results.push({...currentCase,status:'failed',error:String(error),errors});await page?.screenshot({path:resolve(options.output,entry.ref+'-'+mode+'-failed.png'),timeout:10000}).catch(()=>{})}
   finally{await context?.close();context=null;page=null}
  }
 }catch(error){failure=String(error)}
 finally{try{await context?.close();await browser?.close()}catch(error){failure=(failure||'')+' Cleanup: '+error}}
 const expectedCount=refs.length*options.modes.length,report={base:options.base,startedAt,checkedAt:new Date().toISOString(),durationMs:Math.round(performance.now()-started),status:!failure&&results.length===expectedCount&&results.every(row=>row.status==='passed')?'passed':'failed',capability:'Canvas2D removed with a real context init script; normal acceptance is separate',device:'Chromium 390px mobile/touch emulation',workers:1,expectedCount,actualCount:results.length,passedCount:results.filter(row=>row.status==='passed').length,failedCount:results.filter(row=>row.status==='failed').length,modes:options.modes,previousEvidenceDirectory,currentCase,failure,results}
 writeFileSync(resolve(options.output,'results.json'),JSON.stringify(report,null,2)+'\n');return report
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){try{const report=await runCapabilities(capabilityOptions(process.argv.slice(2)));console.log('New capability checks '+report.status);if(report.status!=='passed')process.exitCode=1}catch(error){console.error(error);process.exitCode=1}}
