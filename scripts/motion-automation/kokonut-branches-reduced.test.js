import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {afterAll,afterEach,beforeAll,expect,it} from 'vitest'
import {build} from 'esbuild'
import {chromium} from 'playwright'
import {assertKokonutBranchRail,checkKokonut} from './kokonut-checks.mjs'

let browser,page,bundle
let fixture
function stage(name){fixture.stage=name;fixture.timings.push({stage:name,elapsedMs:Date.now()-fixture.started})}
const evidence=process.env.MOTION_BRANCH_REDUCED_OUTPUT
beforeAll(async()=>{
 const result=await build({entryPoints:['scripts/motion-components/kokonut.tsx'],bundle:true,write:false,format:'iife',jsx:'automatic',minify:true,define:{'process.env.NODE_ENV':'"production"'},alias:{'@kokonut':resolve('scripts/vendor/motion-components/kokonut')}})
 bundle=Buffer.from(result.outputFiles[0].contents).toString('base64')
 if(evidence)mkdirSync(evidence,{recursive:true})
 browser=await chromium.launch()
})
afterEach(async context=>{if(context.task.result?.state==='fail'&&fixture&&!fixture.captured)await recordBranchFailure(fixture.phase,new Error('Test runner failure before page teardown'));if(fixture&&page){await page.context().tracing.stop(context.task.result?.state==='fail'?{path:'.audit/screenshots/unit-branches-'+fixture.phase+'-trace.zip'}:{}).catch(()=>{})}await page?.close();fixture=undefined})
afterAll(async()=>{await browser?.close()})

async function railState(frame){return frame.getByRole('navigation',{name:'Branches',exact:true}).locator('svg>path').evaluateAll(paths=>paths.map(path=>{const s=getComputedStyle(path);return {dash:s.strokeDasharray,offset:s.strokeDashoffset,opacity:+s.opacity,stroke:s.stroke,width:parseFloat(s.strokeWidth),attributeDash:path.getAttribute('stroke-dasharray'),inlineDash:path.style.strokeDasharray}}))}
async function nodeState(frame){return frame.getByRole('navigation',{name:'Branches',exact:true}).locator('svg>circle').evaluateAll(nodes=>nodes.map(node=>{const s=getComputedStyle(node),relative=node.ownerSVGElement.getCTM().inverse().multiply(node.getCTM());return {opacity:+s.opacity,transform:s.transform,scale:Math.hypot(relative.a,relative.b),radius:node.r.baseVal.value}}))}
async function capture(frame,name,screenshot=true){if(!evidence)return;writeFileSync(evidence+'/'+name+'.json',JSON.stringify(await railState(frame),null,2)+'\n');writeFileSync(evidence+'/'+name+'-nodes.json',JSON.stringify(await nodeState(frame),null,2)+'\n');if(screenshot)await page.screenshot({path:evidence+'/'+name+'.png'})}
async function playback(playing,reducedMotion=false){await page.locator('iframe').evaluate((iframe,state)=>iframe.contentWindow.postMessage({type:'mp-lucian-play',...state},'*'),{playing,reducedMotion})}

// This observer reads actual Motion output before the first playback starts.
// It never changes render values, DOM attributes, clocks or animation methods.
function observeBranchEntry(phase){
 const ids=new WeakMap();let serial=0,observed=false,frozen=false
 const id=node=>{if(!ids.has(node))ids.set(node,++serial);return ids.get(node)}
 const read=()=>{
  const nav=document.querySelector('[data-kokonut="ai-branches"] nav[aria-label="Branches"]')
  if(!nav)return null
  const paths=[...nav.querySelectorAll('svg>path')].map(node=>{const s=getComputedStyle(node);return {id:id(node),d:node.getAttribute('d'),dash:s.strokeDasharray,opacity:+s.opacity}})
  const nodes=[...nav.querySelectorAll('svg>circle')].map(node=>{const s=getComputedStyle(node),matrix=node.ownerSVGElement.getCTM().inverse().multiply(node.getCTM());return {id:id(node),cx:node.getAttribute('cx'),cy:node.getAttribute('cy'),scale:Math.hypot(matrix.a,matrix.b),opacity:+s.opacity}})
  return {paths,nodes,clock:performance.now(),wall:Date.now(),paused:document.documentElement.classList.contains('paused'),reduced:matchMedia('(prefers-reduced-motion:reduce)').matches,static:document.documentElement.dataset.static}
 }
 window.__branchFixtureRead=read
 const partial=state=>state?.paths.length===6&&state.nodes.length===7&&state.paths.some(path=>parseFloat(path.dash)>0&&parseFloat(path.dash)<(phase==='early'?.95:.99))&&(phase==='early'?state.nodes.some(node=>node.opacity<.99||node.scale<.99):state.nodes.every(node=>node.opacity>.99&&Math.abs(node.scale-1)<.0001))
 const observer=new MutationObserver(()=>{
  const state=read()
  if(!state||state.reduced||state.static==='true')return
  if(!observed&&!state.paused&&partial(state)){
   observed=true;parent.postMessage({type:'branch-fixture-observed',phase,state},'*')
  }else if(observed&&!frozen&&state.paused){
   frozen=true;observer.disconnect()
   // Native Animation.pause() can still have a pending pause task. Wait for
   // those actual animations to become ready before recording the freeze.
   Promise.all(document.getAnimations().map(animation=>animation.ready)).then(()=>parent.postMessage({type:'branch-fixture-frozen',phase,state:read()},'*'))
  }
 })
 observer.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style','stroke-dasharray','opacity']})
 addEventListener('message',event=>{
  if(event.source===parent&&event.data?.type==='branch-fixture-confirm'&&event.data.phase===phase&&frozen)parent.postMessage({type:'branch-fixture-stable',phase,state:read()},'*')
 })
}

async function armParentPause(phase){
 await page.evaluate(phase=>{
  window.__branchFixturePackets={}
  addEventListener('message',event=>{
   const iframe=document.querySelector('iframe'),data=event.data
   if(event.source!==iframe.contentWindow||data?.phase!==phase)return
   const packets=window.__branchFixturePackets
   if(data.type==='branch-fixture-observed'&&!packets.observed){
    packets.observed=data.state
    // The actual production clock only accepts playback messages from parent.
    iframe.contentWindow.postMessage({type:'mp-lucian-play',playing:false,reducedMotion:false},'*')
   }else if(data.type==='branch-fixture-frozen'&&!packets.frozen){
    packets.frozen=data.state
    // The parent clock is native and continues while the preview is paused.
    setTimeout(()=>iframe.contentWindow.postMessage({type:'branch-fixture-confirm',phase},'*'),50)
   }else if(data.type==='branch-fixture-stable')packets.stable=data.state
  })
 },phase)
}

async function recordBranchFailure(phase,error){
 if(fixture?.captured||fixture?.phase!==phase)return
 const out='.audit/screenshots/unit-branches-'+phase+'-failure'
 mkdirSync('.audit/screenshots',{recursive:true})
 const diagnostic={geometry:await page?.frameLocator('iframe').locator('[data-kokonut=ai-branches]').evaluate(root=>[...root.querySelectorAll('p,nav button')].map(el=>{const r=el.getBoundingClientRect();let left=Math.max(0,r.left),top=Math.max(0,r.top),right=Math.min(innerWidth,r.right),bottom=Math.min(innerHeight,r.bottom),opacity=1;for(let n=el;n;n=n.parentElement){const s=getComputedStyle(n),b=n.getBoundingClientRect();opacity*=+s.opacity;if(/hidden|clip|auto|scroll/.test(s.overflowX)){left=Math.max(left,b.left);right=Math.min(right,b.right)}if(/hidden|clip|auto|scroll/.test(s.overflowY)){top=Math.max(top,b.top);bottom=Math.min(bottom,b.bottom)}}return{text:el.textContent,label:el.getAttribute('aria-label'),rect:r.toJSON(),opacity,ratio:r.width*r.height?Math.max(0,right-left)*Math.max(0,bottom-top)/(r.width*r.height):0}})).catch(()=>null),fixture:{...fixture,elapsedMs:Date.now()-fixture.started},error:String(error?.stack||error),packets:await page?.evaluate(()=>window.__branchFixturePackets).catch(()=>null),current:await page?.frameLocator('iframe').locator('html').evaluate(()=>window.__branchFixtureRead?.()).catch(()=>null)}
 await page?.screenshot({path:out+'.png',timeout:2000}).catch(error=>{diagnostic.screenshotError=String(error)})
 writeFileSync(out+'.json',JSON.stringify(diagnostic,null,2)+'\n');fixture.captured=true;console.error('Branch fixture failure diagnostic: '+JSON.stringify(diagnostic))
}

it.each(['early','mid'])('finishes branch edges and nodes when native reduced motion freezes the preview clock (%s)',async phase=>{
 fixture={phase,started:Date.now(),stage:'setup',timings:[],captured:false}
 try{
 const clock=Buffer.from(readFileSync('public/motion-prompt/lucian/clock.js','utf8')).toString('base64')
 const frameScript=Buffer.from(readFileSync('scripts/motion-components/frame.js','utf8')).toString('base64')
 const style=readFileSync('public/motion-prompt/components/preview.css','utf8')+'\n'+readFileSync('scripts/motion-components/kokonut.css','utf8')
 stage('new-page');page=await browser.newPage({viewport:{width:700,height:600},reducedMotion:'no-preference'});await page.context().tracing.start({screenshots:true,snapshots:true,sources:true})
 page.setDefaultTimeout(500)
 stage('parent-frame');await page.setContent('<iframe sandbox="allow-scripts" style="width:600px;height:450px;border:0"></iframe>')
 stage('parent-observer');await armParentPause(phase)
 const probe='('+observeBranchEntry.toString()+')('+JSON.stringify(phase)+')'
 stage('load-real-preview');await page.locator('iframe').evaluate((iframe,{clock,frameScript,bundle,style,probe})=>{iframe.srcdoc='<style>'+style+'</style><body data-sample="ai-branches"><div id="root"></div><script src="data:text/javascript;base64,'+clock+'"></script><script src="data:text/javascript;base64,'+frameScript+'"></script><script>'+probe+'</script><script src="data:text/javascript;base64,'+bundle+'"></script></body>'},{clock,frameScript,bundle,style,probe})
 stage('await-ready');await page.frameLocator('iframe').locator('html[data-preview-status=ready]').waitFor({timeout:5000})
 // Keep this exact ready, opaque frame for the rest of the fixture. Re-entering
 // it through FrameLocator for every assertion adds a cross-process selector
 // resolution; cloud traces showed those successful resolutions consumed the
 // test budget. No actions, waits, assertions or sandbox settings change.
 const iframe=await page.locator('iframe').elementHandle()
 const frame=await iframe.contentFrame();await iframe.dispose();expect(frame).toBeTruthy()
 stage('start-playback');await playback(true)
 // Node waits for persistent evidence after the browser has already captured
 // and paused. It no longer has to win a race against a200ms entry window.
 stage('await-observed-freeze');await expect.poll(()=>page.evaluate(()=>!!window.__branchFixturePackets.stable),{timeout:1500,intervals:[5,10,20]}).toBe(true)
 stage('assert-frozen-geometry');const packets=await page.evaluate(()=>window.__branchFixturePackets)
 if(evidence)writeFileSync(evidence+'/'+phase+'-frozen-precondition.json',JSON.stringify(packets,null,2)+'\n')
 for(const state of[packets.observed,packets.frozen,packets.stable]){
  expect(state.reduced).toBe(false);expect(state.static).toBe('false')
  expect(state.paths.some(path=>parseFloat(path.dash)>0&&parseFloat(path.dash)<(phase==='early'?.95:.99))).toBe(true)
  if(phase==='early')expect(state.nodes.some(node=>node.opacity<.99||node.scale<.99)).toBe(true)
 }
 expect(packets.observed.paused).toBe(false);expect(packets.frozen.paused).toBe(true);expect(packets.stable.paused).toBe(true)
 expect(packets.frozen.paths.map(path=>[path.id,path.d])).toEqual(packets.observed.paths.map(path=>[path.id,path.d]))
 expect(packets.frozen.nodes.map(node=>[node.id,node.cx,node.cy])).toEqual(packets.observed.nodes.map(node=>[node.id,node.cx,node.cy]))
 expect(packets.stable.paths).toEqual(packets.frozen.paths);expect(packets.stable.nodes).toEqual(packets.frozen.nodes)
 expect(packets.stable.clock).toBe(packets.frozen.clock);expect(packets.stable.wall-packets.frozen.wall).toBeGreaterThanOrEqual(40)
 await capture(frame,phase+'-normal-drawing')
 stage('native-reduced-toggle');await page.emulateMedia({reducedMotion:'reduce'})
 await playback(false,true)
 await frame.locator('.kokonut-shell[data-reduced=true]').waitFor()
 const settled=await frame.locator('html').evaluate(()=>window.__branchFixtureRead())
 expect(settled.paths.map(path=>[path.id,path.d])).toEqual(packets.frozen.paths.map(path=>[path.id,path.d]))
 expect(settled.nodes.map(node=>[node.id,node.cx,node.cy])).toEqual(packets.frozen.nodes.map(node=>[node.id,node.cx,node.cy]))
 await capture(frame,phase+'-reduced-existing-edges')
 // This strict production assertion failed in CI with old edges at .89–.98.
 await assertKokonutBranchRail(frame,6,7)
 expect((await nodeState(frame)).every(node=>node.opacity>.99&&Math.abs(node.scale-1)<.0001&&node.radius>0)).toBe(true)
 // New local edits retain the old tree and add their own complete edges.
 stage('edit-reduced-tree');await checkKokonut(page,frame,{slug:'ai-branches'},{timeout:2000})
 await assertKokonutBranchRail(frame)
 await capture(frame,phase+'-reduced-edited-tree')
 stage('complete');expect(await page.locator('iframe').getAttribute('sandbox')).toBe('allow-scripts')
 }catch(error){try{await recordBranchFailure(phase,error)}catch(diagnosticError){console.error('Branch fixture diagnostics failed:',diagnosticError)}throw error}
},15_000)

it('scopes static completion to the reduced branch rail and preserves normal circle hover transforms',async()=>{
 const style=readFileSync('scripts/motion-components/kokonut.css','utf8')
 page=await browser.newPage()
 await page.setContent('<style>'+style+'</style><main class="kokonut-shell" data-reduced="false"><section data-kokonut="ai-branches"><nav aria-label="Branches"><div><svg><path d="M0 0L30 0" style="stroke:#333;stroke-width:1.75;stroke-dasharray:.4px 1px;stroke-dashoffset:.2px;opacity:.6"/><circle r="3.5" style="opacity:.37;transform:scale(1.45)"/></svg></div></nav><svg id="other"><path style="stroke-dasharray:.4px 1px;opacity:.6"/></svg></section></main>')
 const rail=page.locator('nav svg>path')
 expect(await rail.evaluate(el=>getComputedStyle(el).strokeDasharray)).toBe('0.4px, 1px')
 await page.locator('main').evaluate(el=>{el.dataset.reduced='true'})
 expect(await rail.evaluate(el=>({dash:getComputedStyle(el).strokeDasharray,offset:getComputedStyle(el).strokeDashoffset,opacity:+getComputedStyle(el).opacity}))).toEqual({dash:'none',offset:'0px',opacity:1})
 expect(await page.locator('#other path').evaluate(el=>({dash:getComputedStyle(el).strokeDasharray,opacity:+getComputedStyle(el).opacity}))).toEqual({dash:'0.4px, 1px',opacity:.6})
 expect(await page.locator('circle').evaluate(el=>({opacity:+getComputedStyle(el).opacity,scale:new DOMMatrixReadOnly(getComputedStyle(el).transform).a}))).toEqual({opacity:1,scale:1})
 await page.locator('main').evaluate(el=>{el.dataset.reduced='false'})
 expect(await rail.evaluate(el=>({dash:getComputedStyle(el).strokeDasharray,opacity:+getComputedStyle(el).opacity}))).toEqual({dash:'0.4px, 1px',opacity:.6})
 expect(await page.locator('circle').evaluate(el=>({opacity:+getComputedStyle(el).opacity,scale:new DOMMatrixReadOnly(getComputedStyle(el).transform).a}))).toEqual({opacity:.37,scale:1.45})
})
