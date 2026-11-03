import {beforeAll,afterAll,afterEach,it,expect} from 'vitest'
import {chromium} from 'playwright'
import {assertFallbackData,assertFlockPaths,checkDitherFallback,checkFlockFallback} from './new-capabilities.mjs'
const data=[{name:'Visits',points:[{label:'Mon',value:12},{label:'Tue',value:28},{label:'Wed',value:18},{label:'Thu',value:36},{label:'Fri',value:25}]}]
const flock={count:54,alternateCount:90,palette:['#e0e7ff','#fde68a','#93c5fd']}
let browser,context,page
beforeAll(async()=>{browser=await chromium.launch()})
afterEach(async()=>{await context?.close();context=null;page=null})
afterAll(async()=>{await browser?.close()})
it('requires every exact supplied value in the readable Canvas fallback',()=>{
 expect(()=>assertFallbackData('Visits · Mon12 · Tue28 · Wed18 · Thu36 · Fri25',data)).not.toThrow()
 for(const text of ['Visits · Mon120 · Tue28 · Wed18 · Thu36 · Fri25','Visits · Mon12 · Tue28 · Wed18 · Thu36','empty chart'])expect(()=>assertFallbackData(text,data)).toThrow()
})
it('rejects an invisible, unrelated or incomplete flock diagram despite matching status text',()=>{
 const paths=Array.from({length:2},()=>({d:'M6 0 -4 3 -4 -3 Z',fill:'#93c5fd',opacity:1,fillOpacity:1,width:10,height:6}))
 expect(()=>assertFlockPaths(paths,2)).not.toThrow()
 for(const bad of [{d:'M0 0 L10 10'},{fill:'transparent'},{opacity:0},{fillOpacity:0},{width:0}])expect(()=>assertFlockPaths([{...paths[0],...bad},paths[1]],2)).toThrow()
 expect(()=>assertFlockPaths(paths,3)).toThrow()
})
async function fixture(kind,bug,reduced=false){
 context=await browser.newContext({viewport:{width:700,height:500},reducedMotion:reduced?'reduce':'no-preference'})
 await context.addInitScript(()=>{const native=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='2d'?null:native.call(this,type,...args)}})
 page=await context.newPage();await page.setContent('<iframe sandbox="allow-scripts" style="width:560px;height:340px;border:0"></iframe>')
 const body=kind==='dither'?`<main><canvas width="256" height="84"></canvas><p class="smooth-fallback" style="opacity:${bug==='transparent'?0:1}">${bug==='missing'?'Visits · Mon12':'Visits · Mon12 · Tue28 · Wed18 · Thu36 · Fri25'}</p><button id="chart">Chart: line</button><button id="pixel">Pixel size: 3</button><output data-smooth-result>Pixels 3</output></main><script>document.querySelector('#chart').onclick=e=>e.target.textContent='Chart: bar';document.querySelector('#pixel').onclick=e=>{e.target.textContent='Pixel size: 5';document.querySelector('output').textContent='Pixels 5'};</script>`:
 `<main><div class="animata-flock-stage" data-fallback="true" data-count="54" data-attract="false"><svg role="img" aria-label="Static flock diagram" width="320" height="160" viewBox="0 0 320 160"></svg></div><button id="attract">Center attractor: off</button><button id="count">Flock: 54</button><p class="animata-result">Static flock diagram · 54 agents · Center attractor off</p></main><script>const stage=document.querySelector('.animata-flock-stage');let count=54,on=false;function draw(){stage.dataset.count=count;stage.dataset.attract=on;stage.querySelector('svg').innerHTML=Array.from({length:count},(_,i)=>'<path d="${bug==='wrong-shape'?'M0 0 L10 10':'M6 0 -4 3 -4 -3 Z'}" fill="${bug==='transparent'?'transparent':'#93c5fd'}" transform="translate('+(16+i*47%288)+' '+(15+i*29%130)+') rotate('+(on?45:0)+')"/>').join('');document.querySelector('.animata-result').textContent='Static flock diagram · '+count+' agents · Center attractor '+(on?'on':'off')}document.querySelector('#attract').onclick=e=>{on=!on;e.target.textContent='Center attractor: '+(on?'on':'off');draw()};document.querySelector('#count').onclick=e=>{count=90;e.target.textContent='Flock: 90';draw()};draw();</script>`
 await page.locator('iframe').evaluate((el,html)=>{el.srcdoc='<!doctype html><html data-preview-status="ready"><style>body{margin:10px;font:14px Arial}button{padding:6px;margin:4px}output{display:block}.animata-flock-stage{height:160px}</style><body>'+html+'<script>function media(){document.documentElement.dataset.static=String(matchMedia("(prefers-reduced-motion: reduce)").matches)}media();matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",media);<\/script></body></html>'},body)
 const frame=page.frameLocator('iframe');await frame.locator('main').waitFor();return frame
}
it.each(['initial','toggle'])('keeps actual fallback data and controls usable in a Canvas-less %s browser',async mode=>{
 const frame=await fixture('dither',null,mode==='initial')
 const result=await checkDitherFallback(page,frame,{data},mode)
 expect(result).toMatchObject({canvas2dUnavailable:true,chart:'bar',pixelSize:5,dataReadable:true})
})
it.each(['missing','transparent'])('rejects the real %s fallback even when chart buttons still work',async bug=>{
 const frame=await fixture('dither',bug,true)
 await expect(checkDitherFallback(page,frame,{data},'initial')).rejects.toThrow()
})
it.each(['initial','toggle'])('retains same-shaped painted flock agents and real parameter actions in %s mode',async mode=>{
 const frame=await fixture('flock',null,mode==='initial')
 const result=await checkFlockFallback(page,frame,flock,mode)
 expect(result).toMatchObject({canvas2dUnavailable:true,count:90,attractor:true,paintedTriangles:90})
})
it.each(['wrong-shape','transparent'])('rejects actual %s fallback paths even when count and status update',async bug=>{
 const frame=await fixture('flock',bug,true)
 await expect(checkFlockFallback(page,frame,flock,'initial')).rejects.toThrow()
})
