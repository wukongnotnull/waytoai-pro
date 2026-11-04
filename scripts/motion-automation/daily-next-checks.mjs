import assert from 'node:assert/strict'
import {readable} from './reduced-checks.mjs'
export const nextSlugs=new Set(["ai-citation", "ai-sources", "ai-conversation", "ai-response", "ai-suggestions", "file-tree", "exposure-slider", "card-swipe-deck", "app-download-stack", "interactive-image-selector", "code-block", "holographic-foil", "dither-image", "magnetic-field", "cursor-image-trail", "drawing-cursor", "orbital-image-wheel", "photo-stack", "svg-clip-mask", "ai-prompt-input"])
async function terminal(page,check,budget=2500){let last;const end=Date.now()+budget;do{try{return await check()}catch(error){last=error;await page.waitForTimeout(30)}}while(Date.now()<end);throw last}
async function see(page,target){await target.scrollIntoViewIfNeeded();return readable(target)}
async function pauseActiveEffect(page,f,slug){
 const surface=f.locator(slug==='magnetic-field'?'.next-field':'.next-pointer-surface');
 const control=page.locator('#d-play'),hasControl=await control.count();
 async function toggle(playing){if(hasControl){await control.focus();await control.press('Enter')}else await page.locator('body>iframe').evaluate((el,playing)=>el.contentWindow.postMessage({type:'mp-lucian-play',playing,reducedMotion:false},'*'),playing);await f.locator(playing?'html:not(.paused)':'html.paused').waitFor()}
 const moved=slug==='magnetic-field'?await surface.locator('[data-magnetic]').evaluateAll(els=>Math.max(...els.map(el=>{const m=new DOMMatrixReadOnly(getComputedStyle(el).transform);return Math.hypot(m.m41,m.m42)}))):0;
 await toggle(false);await page.waitForTimeout(80);
 if(slug==='drawing-cursor')assert(await surface.locator('canvas').evaluate(el=>el.getContext('2d').getImageData(0,0,el.width,el.height).data.some((v,i)=>i%4===3&&v>0)),'Active ink pixels must survive pause');
 if(slug==='magnetic-field'&&moved>.5)assert(await surface.locator('[data-magnetic]').evaluateAll(els=>Math.max(...els.map(el=>{const m=new DOMMatrixReadOnly(getComputedStyle(el).transform);return Math.hypot(m.m41,m.m42)})))>.5,'Pause must preserve the displaced field rather than reset participants');
 const pixels=await surface.screenshot();await page.waitForTimeout(160);assert(pixels.equals(await surface.screenshot()),'Active effect must freeze its actual pixels');await toggle(true);
 if(slug==='cursor-image-trail'){await page.mouse.move(0,0);await terminal(page,async()=>assert(await surface.locator('[aria-hidden=true] img').evaluateAll(els=>els.every(el=>+getComputedStyle(el).opacity<.01)),'Old trails must actually expire after resume'));}
}
const reduced=f=>f.locator('html').evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.static==='true')
export async function checkNext(page,f,e,options={}){
 const mid=async()=>{if(options.mid){await page.waitForTimeout(60);await page.emulateMedia({reducedMotion:'reduce'});await page.locator('#detail[open] iframe,body>iframe').first().evaluate(el=>el.contentWindow.postMessage({type:'mp-lucian-play',playing:false,reducedMotion:true},'*'));await f.locator('html[data-static=true]').waitFor()}}

 switch(e.slug){
 case 'ai-citation':{
  const marker=f.getByRole('link',{name:'1',exact:true});await marker.focus();await mid()
  const card=f.locator('[id$="-card"]');await card.waitFor({state:'visible'})
  await page.waitForTimeout(400);await see(page,card);await see(page,card.getByText('Local source license',{exact:true}))
  assert.match(await card.innerText(),/Licensed source/)
  await marker.press('Escape');await card.waitFor({state:'hidden'});break
 }
 case 'ai-sources':{
  await f.getByRole('button',{name:/Evidence/}).press('Enter');await mid()
  await terminal(page,async()=>{for(const title of ['Source implementation','Usage constraints','Local license','Dependency record'])await see(page,f.getByText(title,{exact:true}))});break
 }
 case 'ai-conversation':{
  const viewport=f.locator('.next-conversation>div').first();await terminal(page,async()=>assert(await viewport.evaluate(el=>el.scrollHeight-el.scrollTop-el.clientHeight<3)))
  const viewBox=await viewport.boundingBox();await page.mouse.move(viewBox.x+viewBox.width/2,viewBox.y+viewBox.height/2);await page.mouse.wheel(0,-1000);await terminal(page,async()=>assert(await viewport.evaluate(el=>el.scrollTop<3)));await f.getByRole('button',{name:'Jump to latest',exact:true}).waitFor();await f.getByRole('button',{name:'Append message',exact:true}).press('Enter');await mid()
  assert(await viewport.evaluate(el=>el.scrollTop<20),'Reading position must stay at earlier messages')
  await f.getByRole('button',{name:'Jump to latest',exact:true}).press('Enter');await terminal(page,async()=>assert(await viewport.evaluate(el=>el.scrollHeight-el.scrollTop-el.clientHeight<3),'Jump must reach actual newest message'));break
 }
 case 'ai-response':{
  await f.getByRole('button',{name:'Append tokens',exact:true}).press('Enter');await mid()
  await terminal(page,async()=>{const text=f.locator('.next-stage>p');assert.match(await text.innerText(),/newly arrived words/);for(const node of await text.locator('span').all())await see(page,node)})
  assert.equal(await f.locator('[title="Source license"]').innerText(),'1');break
 }
 case 'ai-suggestions':{
  await f.getByRole('button',{name:'Replay suggestions',exact:true}).press('Enter');await mid()
  await terminal(page,async()=>{for(const name of ['Summarize','Compare','Explain'])await see(page,f.getByRole('button',{name,exact:true}))});await f.getByRole('button',{name:'Compare',exact:true}).press('Enter');assert.equal(await f.locator('.next-result').innerText(),'Suggestion: compare');break
 }
 case 'file-tree':{
  const source=f.getByRole('treeitem',{name:'Source',exact:true});await source.press('ArrowRight');await mid()
  await terminal(page,()=>see(page,f.getByRole('treeitem',{name:'App.tsx',exact:true})))
  await source.press('ArrowRight');assert.equal(await f.getByRole('treeitem',{name:'App.tsx',exact:true}).evaluate(el=>document.activeElement===el),true)
  await f.getByRole('treeitem',{name:'App.tsx',exact:true}).press('s');await f.getByRole('treeitem',{name:'Styles.css',exact:true}).press('Enter');assert.equal(await f.locator('.next-result').innerText(),'File: style');break
 }
 case 'exposure-slider':{
  const track=f.locator('.next-stage>div').first().locator('.cursor-grab');const box=await track.boundingBox();await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();await page.mouse.move(box.x+box.width/2-39,box.y+box.height/2,{steps:5});await page.mouse.up();await mid()
  await terminal(page,async()=>{assert.equal(await f.locator('.next-result').innerText(),'Exposure: 3');assert.equal(await f.locator('.next-stage>div').first().locator('span').innerText(),'3');assert.match(await f.locator('.next-stage svg circle').nth(1).getAttribute('stroke-dasharray'),/^0\.3/)})
  await f.getByRole('button',{name:'Exposure plus',exact:true}).press('Enter');await terminal(page,async()=>assert.equal(await f.locator('.next-stage>div').first().locator('span').innerText(),'4'));break
 }
 case 'card-swipe-deck':{
  const deck=f.getByRole('application',{name:'Swipeable card deck',exact:true});await deck.press('ArrowRight');await mid()
  await terminal(page,async()=>{assert.equal(await f.locator('.next-result').innerText(),'Brief: right');assert.equal(await deck.locator('article h3').first().innerText(),'Draft');await see(page,deck.locator('article h3').first())})
  await deck.press('ArrowLeft');await terminal(page,async()=>assert.equal(await deck.locator('article h3').first().innerText(),'Release'));await deck.press('Enter');await terminal(page,()=>see(page,f.getByText('No more cards',{exact:true})));break
 }
 case 'app-download-stack':{
  await f.getByRole('button',{name:'Expand app selection',exact:true}).press('Enter');await mid()
  await terminal(page,()=>see(page,f.getByRole('button',{name:/^Notes/})))
  await f.getByRole('button',{name:/^Notes/}).press('Enter');await f.getByRole('button',{name:'Download Selected',exact:true}).press('Enter')
  assert.match(await f.locator('.next-result').innerText(),/selection: 1/)
  if(await reduced(f))await terminal(page,()=>see(page,f.getByRole('button',{name:'Expand app selection',exact:true})));else await terminal(page,()=>see(page,f.getByText('Download Complete!',{exact:true})),4500);break
 }
 case 'interactive-image-selector':{
  await f.getByRole('button',{name:'Select images',exact:true}).press('Enter')
  await f.getByRole('checkbox',{name:'Select gallery item 1',exact:true}).press('Space');await mid()
  await terminal(page,()=>see(page,f.getByText('1 selected',{exact:true})))
  await f.getByRole('button',{name:'Delete selected images',exact:true}).press('Enter');await terminal(page,async()=>assert.equal(await f.getByRole('img',{name:'Gallery item 1',exact:true}).count(),0));assert.match(await f.locator('.next-result').innerText(),/deleted 1/)
  await f.getByRole('button',{name:'Reset selection',exact:true}).press('Enter');await terminal(page,()=>see(page,f.getByRole('img',{name:'Gallery item 1',exact:true})));break
 }
 case 'code-block':{
  await f.getByRole('button',{name:'Replay code',exact:true}).press('Enter');await mid()
  await terminal(page,async()=>{assert.match(await f.locator('code').innerText(),/console.log\(total\)/);await see(page,f.getByRole('region',{name:'sample.ts code',exact:true}));assert.equal(await f.locator('code>div').count(),2)})
  const colors=await f.locator('code>div').first().locator('span>span').evaluateAll(els=>els.map(el=>getComputedStyle(el).color));assert(new Set(colors).size>1,'Actual source tokens have distinct lexical colors');break
 }
 case 'holographic-foil':{
  const surface=f.locator('.next-foil');const box=await surface.boundingBox();await page.mouse.move(box.x+box.width*.85,box.y+box.height*.3);await page.waitForTimeout(100)
  const before=await surface.locator('[style*="background-image"]').first().getAttribute('style');await f.getByRole('button',{name:'Change material',exact:true}).press('Enter');await mid()
  assert.equal(await f.locator('.next-result').innerText(),'Material: gold');assert.notEqual(await surface.locator('[style*="background-image"]').first().getAttribute('style'),before);await see(page,surface.getByText('STUDIO 001'));break
 }
 case 'dither-image':{
  const canvas=f.locator('canvas');await terminal(page,async()=>assert(await canvas.evaluate(el=>el.width>0&&el.getContext('2d').getImageData(0,0,el.width,el.height).data.some((v,i)=>i%4===3&&v>0))))
  const before=await canvas.evaluate(el=>el.toDataURL());await f.getByRole('button',{name:'Change dither kernel',exact:true}).press('Enter');await mid()
  await terminal(page,async()=>{assert.notEqual(await canvas.evaluate(el=>el.toDataURL()),before,'Actual ordered and diffused image pixels differ');await see(page,canvas)});break
 }
 case 'magnetic-field':{
  const mark=f.locator('[data-magnetic]').first();const before=await mark.evaluate(el=>getComputedStyle(el).transform),box=await mark.boundingBox();await page.mouse.move(box.x+box.width+24,box.y+box.height/2);await page.waitForTimeout(100);await mid()
  if(!await reduced(f)){assert.notEqual(await mark.evaluate(el=>getComputedStyle(el).transform),before,'Real pointer field moves a participant');await pauseActiveEffect(page,f,e.slug)}
  else await terminal(page,async()=>assert(await mark.evaluate(el=>{const m=new DOMMatrixReadOnly(getComputedStyle(el).transform);return Math.abs(m.m41)<.01&&Math.abs(m.m42)<.01}),'Reduced field returns to rest'))
  await f.getByRole('button',{name:'Change field',exact:true}).press('Enter');assert.match(await f.locator('.next-result').innerText(),/Field: repel/);await f.getByRole('button',{name:'B',exact:true}).press('Enter');assert.match(await f.locator('.next-result').innerText(),/clicks 1/);break
 }
 case 'cursor-image-trail':{
  const surface=f.locator('.next-pointer-surface'),box=await surface.boundingBox();await page.mouse.move(box.x+20,box.y+60);await page.waitForTimeout(40);await page.mouse.move(box.x+box.width-20,box.y+70,{steps:10});await page.waitForTimeout(80);await mid()
  if(await reduced(f))await see(page,f.getByRole('img',{name:'Still trail image 1',exact:true}))
  else {assert(await surface.locator('[aria-hidden=true] img').evaluateAll(els=>els.some(el=>+getComputedStyle(el).opacity>.1)),'Pointer distance really paints a trail image');await pauseActiveEffect(page,f,e.slug)};break
 }
 case 'drawing-cursor':{
  const surface=f.locator('.next-pointer-surface'),box=await surface.boundingBox();await page.mouse.move(box.x+20,box.y+60);await page.mouse.move(box.x+box.width-20,box.y+75,{steps:15});await page.waitForTimeout(50);await mid()
  if(await reduced(f))await see(page,f.getByRole('img',{name:'Static cursor ink',exact:true}))
  else {assert(await surface.locator('canvas').evaluate(el=>el.getContext('2d').getImageData(0,0,el.width,el.height).data.some((v,i)=>i%4===3&&v>0)),'Real pointer draws nontransparent ink');await pauseActiveEffect(page,f,e.slug)}
  await f.getByRole('button',{name:'Clear cursor ink',exact:true}).press('Enter');assert.equal(await f.locator('.next-result').innerText(),'Cleared: 1');break
 }
 case 'orbital-image-wheel':{
  const wheel=f.getByRole('application',{name:'Orbital image wheel',exact:true}),item=f.getByRole('button',{name:'Orbit 2',exact:true});await item.press('Enter');await mid()
  await terminal(page,async()=>{assert.equal(await item.getAttribute('aria-current'),'true');const geometry=await item.evaluate(el=>{const a=el.getBoundingClientRect(),b=el.parentElement.getBoundingClientRect();return {x:a.x+a.width/2-b.x-b.width/2,y:a.y+a.height/2-b.y-b.height/2}});assert(Math.abs(geometry.x)<1&&Math.abs(geometry.y+32)<1,'Selected photo reaches the real top of the circle')});await see(page,wheel);break
 }
 case 'photo-stack':{
  await f.getByRole('button',{name:'Frame 1 — next',exact:true}).press('Enter');await mid()
  await terminal(page,async()=>{assert.equal(await f.locator('.next-result').innerText(),'Photo order: 2,3,1');await see(page,f.getByRole('button',{name:'Frame 2 — next',exact:true}))});break
 }
 case 'svg-clip-mask':{
  await f.getByRole('button',{name:'Change clip shape',exact:true}).press('Enter');await mid()
  await terminal(page,async()=>{const d=await f.locator('clipPath path').getAttribute('d');assert.deepEqual(d.match(/-?\d*\.?\d+/g).map(Number),[0,0,1,0,1,1,0,1]);await see(page,f.getByRole('img',{name:'Locally clipped artwork',exact:true}))});break
 }
 case 'ai-prompt-input':{
  const draft=f.getByRole('textbox',{name:'Local prompt',exact:true});await draft.fill('输入中');await draft.dispatchEvent('keydown',{key:'Enter',code:'Enter',isComposing:true});assert.equal(await f.locator('.next-result').innerText(),'Local request: none','IME confirmation must not send a draft');assert.equal(await draft.inputValue(),'输入中');
  await f.getByRole('button',{name:'Attach a file',exact:true}).press('Enter');await mid();await terminal(page,()=>see(page,f.getByText('brief.txt',{exact:true})))
  await f.getByRole('textbox',{name:'Local prompt',exact:true}).fill('Review local input');await f.getByRole('textbox',{name:'Local prompt',exact:true}).press('Enter');assert.equal(await f.locator('.next-result').innerText(),'Local request: Review local input');await terminal(page,()=>see(page,f.getByRole('button',{name:'Stop generating',exact:true})));await f.getByRole('button',{name:'Stop generating',exact:true}).press('Enter');await f.getByRole('button',{name:'Remove brief.txt',exact:true}).press('Enter');await terminal(page,async()=>assert.equal(await f.getByText('brief.txt',{exact:true}).count(),0));break
 }
 default:throw Error('Missing next interaction '+e.slug)
 }
}
