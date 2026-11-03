import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {afterAll,afterEach,beforeAll,expect,it} from 'vitest'
import {build} from 'esbuild'
import {chromium} from 'playwright'
import {assertKokonutBranchRail,checkKokonut} from './kokonut-checks.mjs'

let browser,page,bundle
const evidence=process.env.MOTION_BRANCH_REDUCED_OUTPUT
beforeAll(async()=>{
 const result=await build({entryPoints:['scripts/motion-components/kokonut.tsx'],bundle:true,write:false,format:'iife',jsx:'automatic',minify:true,define:{'process.env.NODE_ENV':'"production"'},alias:{'@kokonut':resolve('scripts/vendor/motion-components/kokonut')}})
 bundle=Buffer.from(result.outputFiles[0].contents).toString('base64')
 if(evidence)mkdirSync(evidence,{recursive:true})
 browser=await chromium.launch()
})
afterEach(async()=>{await page?.close()})
afterAll(async()=>{await browser?.close()})

async function railState(frame){return frame.getByRole('navigation',{name:'Branches',exact:true}).locator('svg>path').evaluateAll(paths=>paths.map(path=>{const s=getComputedStyle(path);return {dash:s.strokeDasharray,offset:s.strokeDashoffset,opacity:+s.opacity,stroke:s.stroke,width:parseFloat(s.strokeWidth),attributeDash:path.getAttribute('stroke-dasharray'),inlineDash:path.style.strokeDasharray}}))}
async function nodeState(frame){return frame.getByRole('navigation',{name:'Branches',exact:true}).locator('svg>circle').evaluateAll(nodes=>nodes.map(node=>{const s=getComputedStyle(node),relative=node.ownerSVGElement.getCTM().inverse().multiply(node.getCTM());return {opacity:+s.opacity,transform:s.transform,scale:Math.hypot(relative.a,relative.b),radius:node.r.baseVal.value}}))}
async function capture(frame,name,screenshot=true){if(!evidence)return;writeFileSync(evidence+'/'+name+'.json',JSON.stringify(await railState(frame),null,2)+'\n');writeFileSync(evidence+'/'+name+'-nodes.json',JSON.stringify(await nodeState(frame),null,2)+'\n');if(screenshot)await page.screenshot({path:evidence+'/'+name+'.png'})}
async function playback(playing,reducedMotion=false){await page.locator('iframe').evaluate((iframe,state)=>iframe.contentWindow.postMessage({type:'mp-lucian-play',...state},'*'),{playing,reducedMotion})}

it.each(['early','mid'])('finishes branch edges and nodes when native reduced motion freezes the preview clock (%s)',async phase=>{
 const clock=Buffer.from(readFileSync('public/motion-prompt/lucian/clock.js','utf8')).toString('base64')
 const frameScript=Buffer.from(readFileSync('scripts/motion-components/frame.js','utf8')).toString('base64')
 const style=readFileSync('public/motion-prompt/components/preview.css','utf8')+'\n'+readFileSync('scripts/motion-components/kokonut.css','utf8')
 page=await browser.newPage({viewport:{width:700,height:600},reducedMotion:'no-preference'})
 page.setDefaultTimeout(500)
 await page.setContent('<iframe sandbox="allow-scripts" style="width:600px;height:450px;border:0"></iframe>')
 await page.locator('iframe').evaluate((iframe,{clock,frameScript,bundle,style})=>{iframe.srcdoc='<style>'+style+'</style><body data-sample="ai-branches"><div id="root"></div><script src="data:text/javascript;base64,'+clock+'"></script><script src="data:text/javascript;base64,'+frameScript+'"></script><script src="data:text/javascript;base64,'+bundle+'"></script></body>'},{clock,frameScript,bundle,style})
 const frame=page.frameLocator('iframe')
 await frame.locator('html[data-preview-status=ready]').waitFor({timeout:5000})
 await playback(true)
 // Observe actual upstream Motion paths midway through their normal draw.
 await expect.poll(async()=>{const paths=await railState(frame),nodes=await nodeState(frame);return paths.length===6&&paths.some(p=>parseFloat(p.dash)>0&&parseFloat(p.dash)<.95)&&nodes.length===7&&(phase==='early'?nodes.some(node=>node.opacity<.99||node.scale<.99):nodes.every(node=>node.opacity>.99))},{timeout:1500,intervals:[5,10,20]}).toBe(true)
 // A screenshot here could let the remaining400ms path draw finish. Record
 // its real geometry, then switch media immediately while it is incomplete.
 await capture(frame,phase+'-normal-drawing',false)
 await page.emulateMedia({reducedMotion:'reduce'})
 await playback(false,true)
 await frame.locator('.kokonut-shell[data-reduced=true]').waitFor()
 await capture(frame,phase+'-reduced-existing-edges')
 // This strict production assertion failed in CI with old edges at .89–.98.
 await assertKokonutBranchRail(frame,6,7)
 expect((await nodeState(frame)).every(node=>node.opacity>.99&&Math.abs(node.scale-1)<.0001&&node.radius>0)).toBe(true)
 // New local edits retain the old tree and add their own complete edges.
 await checkKokonut(page,frame,{slug:'ai-branches'})
 await assertKokonutBranchRail(frame)
 await capture(frame,phase+'-reduced-edited-tree')
 expect(await page.locator('iframe').getAttribute('sandbox')).toBe('allow-scripts')
})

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
