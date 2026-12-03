import {daily07Slugs,checkDaily07} from './daily-20261107-checks.mjs'
import {daily06Slugs,checkDaily06} from './daily-20261106-checks.mjs'
import {daily05Slugs,checkDaily05} from './daily-20261105-checks.mjs'
import assert from 'node:assert/strict'
import {readable} from './reduced-checks.mjs'
export const kokonutSlugs=['amount-pad','tip-selector','seat-map','spending-ring','save-button','ai-token-alternatives','ai-diff-review','ai-branches','slot-picker','location-picker',...daily05Slugs,...daily06Slugs,...daily07Slugs]
async function until(page,check,label){let error;const end=Date.now()+5000;do{try{return await check()}catch(e){error=e;await page.waitForTimeout(25)}}while(Date.now()<end);throw new Error(label+': '+error)}
async function painted(locator){let last;const end=Date.now()+5000;do{let handle;try{handle=await locator.elementHandle();assert(handle);await handle.scrollIntoViewIfNeeded();await readable(handle);assert(await handle.evaluate(el=>{const s=getComputedStyle(el);return parseFloat(s.fontSize)>0&&s.color!=='transparent'&&!/^rgba\([^)]*,\s*0\)$/.test(s.color)}),'Text must have visible ink');return}catch(error){last=error;await new Promise(resolve=>setTimeout(resolve,25))}finally{if(handle)await handle.dispose().catch(()=>{})}}while(Date.now()<end);throw last}
export async function assertKokonutRing(f,selected,angle){
 const dial=f.getByRole('slider',{name:/Spending by category/})
 assert.equal(Number(await dial.getAttribute('aria-valuenow')),selected)
 const svg=dial.locator('svg').first();await svg.scrollIntoViewIfNeeded();await readable(svg)
 const state=await svg.evaluate(el=>{const g=el.querySelector('g'),m=g?.getAttribute('transform')?.match(/rotate\(([-\d.]+)/);return {angle:m?Number(m[1]):null,ink:[...g.querySelectorAll('path')].map(p=>{const s=getComputedStyle(p),b=p.getBBox();let opacity=1;for(let n=p;n;n=n.parentElement)opacity*=+getComputedStyle(n).opacity;return {stroke:s.stroke,width:parseFloat(s.strokeWidth),opacity,w:b.width,h:b.height}})}})
 assert(state.angle!==null&&Math.abs(state.angle-angle)<.8,'Actual ring transform must align the selected segment under the fixed marker: '+JSON.stringify(state))
 assert(state.ink.length>0&&state.ink.every(p=>p.stroke!=='none'&&p.width>0&&p.opacity>0&&p.w>0&&p.h>0),'Selected ring must actually paint visible SVG arcs: '+JSON.stringify(state))
}
export async function checkKokonut(page,f,e,{timeout=500}={}){
 if(daily07Slugs.includes(e.slug))return checkDaily07(page,f,e)
 if(daily06Slugs.includes(e.slug))return checkDaily06(page,f,e)
 if(daily05Slugs.includes(e.slug))return checkDaily05(page,f,e)
 // The daily/live callers use Playwright's standard30s default; local
 // interactions stay bounded and can allow more time under CI contention.
 page.setDefaultTimeout(timeout)
 try{
 const root=f.locator('[data-kokonut="'+e.slug+'"]'),result=f.locator('[data-koko-result]')
 assert(kokonutSlugs.includes(e.slug),'Missing Kokonut interaction '+e.slug)
 await root.waitFor()
 switch(e.slug){
 case 'amount-pad':{
  await root.getByRole('button',{name:'1',exact:true}).click();await root.getByRole('button',{name:'2',exact:true}).press('Enter');assert.equal(await root.locator('output[aria-live]').innerText(),'$12')
  await root.getByRole('button',{name:'$50',exact:true}).click()
  const send=root.getByRole('button',{name:'Send $50',exact:true});await painted(send)
  const digits=root.locator('div[aria-hidden=true]').first();await painted(digits);await until(page,async()=>{const visible=await digits.evaluate(el=>[...el.children].map(n=>({text:n.textContent,opacity:+getComputedStyle(n).opacity,y:new DOMMatrixReadOnly(getComputedStyle(n).transform).m42,filter:getComputedStyle(n).filter})));assert.equal(visible.map(g=>g.text).join(''),'$50');assert(visible.every(g=>g.opacity>.99&&Math.abs(g.y)<.1&&['none','blur(0px)'].includes(g.filter)),'Every amount digit must visibly finish rolling, not merely exist: '+JSON.stringify(visible))},'Actually painted50dollar digits')
  await send.press('Enter');await until(page,async()=>assert.equal(await result.innerText(),'Sent $50.00 locally'),'Amount send callback')
  await painted(root.getByRole('button',{name:'Sent $50',exact:true}));break
 }
 case 'tip-selector':{
  await root.getByRole('button',{name:'20%',exact:true}).press('Enter')
  assert.equal(await root.getByLabel('Tip for Sam, in percent').inputValue(),'20')
  assert.equal(await root.getByRole('button',{name:'20%',exact:true}).getAttribute('aria-pressed'),'true');await until(page,async()=>{const x=await root.getByLabel('Tip for Sam, in percent').evaluate(el=>new DOMMatrixReadOnly(getComputedStyle(el.parentElement.querySelector('div[aria-hidden=true]')).transform).m41);assert(Math.abs(x+320)<1,'20percent ruler must actually translate320px: '+x)},'Ruler visual position matches selected percent')
  const pay=root.getByRole('button',{name:'Place order',exact:true});await painted(pay);await pay.click()
  await until(page,async()=>assert.equal(await result.innerText(),'Confirmed $48.00 locally'),'Tip total corresponds to selected percent')
  await painted(root.getByRole('button',{name:'Paid, thank you',exact:true}));break
 }
 case 'seat-map':{
  assert.equal(await root.locator('[data-seat=A3]').getAttribute('aria-disabled'),'true')
  const seat=root.locator('[data-seat=A1]');await seat.press('Enter')
  assert.equal(await seat.getAttribute('aria-pressed'),'true');await painted(seat)
  await root.locator('[data-seat=B2]').click();assert.match(await result.innerText(),/Seats: A1, B2/)
  assert.equal(await root.locator('[data-seat=B2]').getAttribute('aria-pressed'),'true')
  assert.match(await root.innerText(),/\$30/)
  const remove=root.getByRole('button',{name:'Remove A1',exact:true});await painted(remove)
  // Entering chips move while the nested scrollers settle. Restore the host
  // frame after that movement so its sticky toolbar cannot cover the click.
  const host=page.locator('#detail iframe');if(await host.count())await host.scrollIntoViewIfNeeded()
  await remove.click();assert.equal(await seat.getAttribute('aria-pressed'),'false')
  await painted(root.locator('[data-seat=B2]'));break
 }
 case 'spending-ring':{
  const dial=root.getByRole('slider',{name:/Spending by category/});await dial.press('ArrowRight')
  await until(page,async()=>{assert.match(await dial.getAttribute('aria-valuetext'),/Travel.*60/);await assertKokonutRing(f,2,-240);await assertKokonutRingLabels(f)},'Ring selected Travel and rotated to its true midpoint')
  break
 }
 case 'save-button':{
  const save=root.getByRole('button',{name:'Save',exact:true});await save.press('Enter')
  await until(page,async()=>assert.equal(await result.innerText(),'Saved to ideas'),'Save callback')
  const saved=root.getByRole('button',{name:'Saved',exact:true});assert.equal(await saved.getAttribute('aria-pressed'),'true');await painted(saved)
  await root.getByRole('button',{name:'Change',exact:true}).click()
  const work=root.getByRole('button',{name:/Work.*2 saved/});await painted(work);await work.press('Enter')
  await until(page,async()=>assert.equal(await result.innerText(),'Moved to work'),'Collection move callback')
  await root.getByRole('button',{name:'Change',exact:true}).click();await root.getByRole('textbox',{name:'New collection',exact:true}).fill('Local set');const create=root.getByRole('button',{name:'Create',exact:true});await painted(create);await create.press('Enter');await until(page,async()=>assert.equal(await result.innerText(),'Moved to local-set-2'),'New local collection callback')
  await saved.click();await until(page,async()=>assert.equal(await result.innerText(),'Removed local save'),'Remove callback')
  await painted(root.getByRole('button',{name:'Save',exact:true}));break
 }
 case 'ai-token-alternatives':{
  const word=root.getByRole('button',{name:/^clear, 65% likely/});await word.click()
  const warm=root.getByRole('option',{name:/warm.*25%/});await painted(warm);await until(page,()=>assertKokonutProbability(warm.locator('span.h-1 > span'),.25),'Candidate probability bar actually fills25percent');await warm.press('Enter')
  const chosen=root.getByRole('button',{name:/^warm, 25% likely/});await painted(chosen)
  assert.match(await root.innerText(),/Choose warm/)
  await root.getByRole('button',{name:'Back to clear',exact:true}).click();await painted(word)
  const heat=root.getByRole('switch');await heat.press('Enter');assert.equal(await heat.getAttribute('aria-checked'),'true');break
 }
 case 'ai-diff-review':{
  await until(page,()=>assertKokonutButtonText(root.getByRole('button',{name:'Reject all',exact:true})),'Reject-all label fits its button');await until(page,()=>assertKokonutButtonText(root.getByRole('button',{name:'Accept all',exact:true})),'Accept-all label fits its button')
  const header=root.getByRole('button',{name:/greeting\.ts/}).first();await header.click()
  const line=root.getByText('export const greeting = "Welcome"',{exact:true});await painted(line)
  await root.getByRole('button',{name:'Accept greeting.ts',exact:true}).click()
  await until(page,async()=>assert.equal(await result.innerText(),'greeting.ts: accepted'),'Per-file accept callback')
  const undo=root.getByRole('button',{name:'Undo for greeting.ts',exact:true});await painted(undo);await undo.press('Enter')
  await until(page,async()=>assert.equal(await result.innerText(),'greeting.ts: pending'),'Per-file undo callback')
  await root.getByRole('button',{name:'Reject greeting.ts',exact:true}).click();await until(page,async()=>assert.equal(await result.innerText(),'greeting.ts: rejected'),'Per-file reject callback')
  await painted(root.getByRole('button',{name:'Undo for greeting.ts',exact:true}));break
 }
 case 'ai-branches':{
  await root.getByRole('button',{name:'Next version',exact:true}).first().press('Enter')
  await painted(root.getByText('Use a brief tone.',{exact:true}));await painted(root.getByText('Launch today. Try it locally.',{exact:true}))
  await root.getByRole('button',{name:'Previous version',exact:true}).first().click()
  await painted(root.getByText('Use a warm tone.',{exact:true}))
  const edit=root.getByRole('button',{name:'Edit message',exact:true}).last();await edit.focus();await edit.press('Enter')
  const area=root.getByRole('textbox',{name:'Edit message',exact:true});await area.fill('Use a concise local tone.')
  await root.getByRole('button',{name:'Send',exact:true}).click()
  await painted(root.locator('p').filter({hasText:/^Use a concise local tone\.$/}));await painted(root.getByText('Local reply: Use a concise local tone.',{exact:true}))
  assert.match(await root.locator('header').innerText(),/3 branches/)
  const rail=root.getByRole('button',{name:/You: Use a concise local tone/});assert.equal(await rail.count(),1);await rail.scrollIntoViewIfNeeded();await readable(rail);await until(page,()=>assertKokonutBranchRail(f),'Edited branch SVG rail finishes drawing actual nodes and edges')
  break
 }
 case 'slot-picker':{
  const empty=root.getByRole('button',{name:/no time picked/});await empty.press('Enter')
  const meeting=root.getByRole('button',{name:/Arrow keys move it/});await painted(meeting)
  const before=await meeting.getAttribute('aria-label');await meeting.press('ArrowDown');assert.notEqual(await meeting.getAttribute('aria-label'),before)
  await root.getByRole('button',{name:'1 hr',exact:true}).click()
  await painted(meeting)
  await until(page,async()=>{const size=await meeting.evaluate(el=>el.getBoundingClientRect().height);assert(Math.abs(size-48)<1,'60-minute meeting must actually become48px at0.8px/min: '+size)},'Actual meeting block height after duration change')
  await root.getByRole('button',{name:'Confirm',exact:true}).click();await until(page,async()=>assert.match(await result.innerText(),/Booked 2026-11-03 \d+ for 60 min locally/),'Actual booked slot callback')
  await painted(root.getByRole('button',{name:'Booked',exact:true}));break
 }
 case 'location-picker':{
  const map=root.getByRole('button',{name:/^Pickup map\./});const before=await map.getAttribute('aria-label')
  await map.press('ArrowRight')
  await until(page,async()=>{assert(await root.getByRole('button',{name:'Confirm pickup',exact:true}).isEnabled({timeout:500}));assert.notEqual(await map.getAttribute('aria-label'),before)},'Pickup pin settles at a different curb and produces a ready address')
  await until(page,()=>assertKokonutMapTerminal(map),'Actual local map must settle its selected curb under the fixed pin and retain visible street ink')
  await root.getByRole('button',{name:'Confirm pickup',exact:true}).click();await until(page,async()=>assert.match(await result.innerText(),/^Pickup: .+ · local demo$/),'Local pickup callback')
  await painted(root.getByRole('button',{name:'Driver on the way',exact:true}));break
 }
 }
 await result.scrollIntoViewIfNeeded();await readable(result)
 }finally{page.setDefaultTimeout(30000)}
}

export async function assertKokonutRingLabels(f){
 const dial=f.getByRole('slider',{name:/Spending by category/})
 const state=await dial.evaluate(dial=>{
  const svg=dial.querySelector(':scope>svg'),path=svg.querySelector('g path'),vb=svg.viewBox.baseVal,ctm=svg.getScreenCTM()
  const center=new DOMPoint(vb.x+vb.width/2,vb.y+vb.height/2).matrixTransform(ctm)
  const radius=Number(path.getAttribute('d').match(/A([\d.]+)/)?.[1])
  const stroke=Math.max(...[...svg.querySelectorAll('g path')].map(p=>parseFloat(getComputedStyle(p).strokeWidth)))
  const innerRadius=(radius-stroke/2)*Math.hypot(ctm.a,ctm.b)
  const paragraphs=[...dial.querySelectorAll(':scope>div p')]
  const labels=paragraphs.map(p=>{
   const rects=[],walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT)
   for(let text=walker.nextNode();text;text=walker.nextNode())if(text.textContent.trim()){
    const range=document.createRange();range.selectNodeContents(text);rects.push(...[...range.getClientRects()].filter(r=>r.width&&r.height).map(r=>r.toJSON()))
   }
   let left=0,top=0,right=innerWidth,bottom=innerHeight,opacity=1
   for(let node=p;node;node=node.parentElement){const style=getComputedStyle(node),r=node.getBoundingClientRect();opacity*=+style.opacity;if(style.display==='none'||style.visibility==='hidden')opacity=0;if(/hidden|clip|auto|scroll/.test(style.overflowX)){left=Math.max(left,r.left);right=Math.min(right,r.right)}if(/hidden|clip|auto|scroll/.test(style.overflowY)){top=Math.max(top,r.top);bottom=Math.min(bottom,r.bottom)}}
   return {text:p.textContent.replace(/\s+/g,' ').trim(),font:parseFloat(getComputedStyle(p).fontSize),opacity,rects,clip:{left,top,right,bottom}}
  })
  return {center:{x:center.x,y:center.y},innerRadius,labels}
 })
 assert(state.labels.length===4&&state.innerRadius>0,'Spending ring needs its four complete center readouts')
 const expected=['Travel','$60.00','33% of total','▼ 5.0% vs last month']
 for(const [i,label] of state.labels.entries()){
  assert.equal(label.text,expected[i],'Center readout is complete and matches selected Travel')
  assert(label.opacity>.99&&label.font>=9&&label.rects.length,'Each center label needs readable actual text ink: '+JSON.stringify(state))
  for(const r of label.rects){
   assert(r.left>=label.clip.left-.5&&r.right<=label.clip.right+.5&&r.top>=label.clip.top-.5&&r.bottom<=label.clip.bottom+.5,'Center text must remain inside the actual preview and clipping ancestors: '+JSON.stringify(state))
   for(const [x,y]of[[r.left,r.top],[r.right,r.top],[r.left,r.bottom],[r.right,r.bottom]])assert(Math.hypot(x-state.center.x,y-state.center.y)<state.innerRadius-.5,'Center text must fit inside the inner ring without touching its painted arc: '+JSON.stringify(state))
  }
 }
 const total=f.locator('[data-koko-result]');await total.scrollIntoViewIfNeeded();await readable(total);assert.equal((await total.innerText()).trim(),'Total $180.00','Dynamically calculated full total remains readable')
 return state
}
export async function assertKokonutButtonText(button){
 await button.scrollIntoViewIfNeeded();await readable(button)
 const state=await button.evaluate(button=>{const range=document.createRange();range.selectNodeContents(button);return {text:button.textContent.replace(/\s+/g,' ').trim(),font:parseFloat(getComputedStyle(button).fontSize),button:button.getBoundingClientRect().toJSON(),textRects:[...range.getClientRects()].filter(r=>r.width&&r.height).map(r=>r.toJSON())}})
 assert(state.text&&state.font>=10&&state.textRects.length,'Action must retain readable complete text')
 for(const r of state.textRects)assert(r.left>=state.button.left+.5&&r.right<=state.button.right-.5&&r.top>=state.button.top+.5&&r.bottom<=state.button.bottom-.5,'Every action-label line must stay inside its actual button: '+JSON.stringify(state))
 return state
}

export async function assertKokonutProbability(locator,expected){
 await readable(locator)
 const state=await locator.evaluate(el=>{const s=getComputedStyle(el),m=new DOMMatrixReadOnly(s.transform);return {scale:m.a,background:s.backgroundColor,width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height}})
 assert(Math.abs(state.scale-expected)<.01,'Probability bar must reach its actual candidate proportion: '+JSON.stringify(state))
 assert(state.background!=='transparent'&&!/^rgba\([^)]*,\s*0\)$/.test(state.background)&&state.width>0&&state.height>0,'Probability bar must paint visible ink: '+JSON.stringify(state))
}
export async function assertKokonutBranchRail(f,minPaths=8,minNodes=9){
 const svg=f.getByRole('navigation',{name:'Branches',exact:true}).locator('svg')
 const state=await svg.evaluate(el=>({paths:[...el.querySelectorAll('path')].map(p=>{const s=getComputedStyle(p),dash=parseFloat(s.strokeDasharray);return {length:p.getTotalLength(),stroke:s.stroke,opacity:+s.opacity,dash:s.strokeDasharray==='none'?1:dash,width:parseFloat(s.strokeWidth)}}),nodes:[...el.querySelectorAll('circle')].map(p=>{const s=getComputedStyle(p);return {r:p.r.baseVal.value,opacity:+s.opacity,ink:s.fill!=='none'||s.stroke!=='none'}})}))
 assert(state.paths.length>=minPaths&&state.nodes.length>=minNodes,'The branch rail must contain the actual edited tree')
 assert(state.paths.every(p=>p.length>0&&p.stroke!=='none'&&p.opacity>.99&&p.dash>=.99&&p.width>0),'Every tree edge must actually finish drawing: '+JSON.stringify(state))
 assert(state.nodes.every(n=>n.r>0&&n.opacity>.99&&n.ink),'Every tree node must paint its final ink: '+JSON.stringify(state))
}

export async function assertKokonutMapTerminal(map){
 const visibleBeforeScroll=await map.evaluate(map=>{
  const svg=map.querySelector(':scope > svg');if(!svg)return false
  let opacity=1;for(let node=svg;node;node=node.parentElement){const s=getComputedStyle(node);opacity*=+s.opacity;if(s.display==='none'||s.visibility==='hidden'||s.visibility==='collapse')return false}
  return opacity>.99
 })
 assert(visibleBeforeScroll,'The map must be painted before visibility scrolling')
 await map.scrollIntoViewIfNeeded()
 const state=await map.evaluate(map=>{
  const svg=map.querySelector(':scope > svg')
  const line=svg?.querySelector(':scope > line[stroke-dasharray="0 7"]')
  if(!svg||!line)throw new Error('Actual town SVG and direct pickup walk line are required')
  const ctm=line.getScreenCTM()
  if(!ctm)throw new Error('Pickup endpoint must have a rendered screen transform')
  const endpoint=new DOMPoint(line.x2.baseVal.value,line.y2.baseVal.value).matrixTransform(ctm)
  const rect=map.getBoundingClientRect()
  let opacity=1,visible=true
  for(let node=svg;node;node=node.parentElement){
   const s=getComputedStyle(node)
   opacity*=+s.opacity
   if(s.display==='none'||s.visibility==='hidden'||s.visibility==='collapse')visible=false
  }
  let clip={left:0,top:0,right:innerWidth,bottom:innerHeight}
  for(let node=map;node;node=node.parentElement){
   const s=getComputedStyle(node),r=node.getBoundingClientRect()
   if(/hidden|clip|auto|scroll/.test(s.overflowX)){clip.left=Math.max(clip.left,r.left);clip.right=Math.min(clip.right,r.right)}
   if(/hidden|clip|auto|scroll/.test(s.overflowY)){clip.top=Math.max(clip.top,r.top);clip.bottom=Math.min(clip.bottom,r.bottom)}
  }
  const lineStyle=getComputedStyle(line)
  const positiveColor=color=>color!=='none'&&color!=='transparent'&&!/^rgba\([^)]*,\s*0\)$/.test(color)&&!(/\/\s*0(?:\.0+)?%?\s*\)$/.test(color))
  const painted=[...svg.querySelectorAll('path,rect,line,polygon')].filter(shape=>{
   const s=getComputedStyle(shape)
   return +s.opacity>0 && ((positiveColor(s.fill)&&+s.fillOpacity>0)||(positiveColor(s.stroke)&&+s.strokeOpacity>0&&parseFloat(s.strokeWidth)>0))
  }).length
  return {endpoint:{x:endpoint.x,y:endpoint.y},center:{x:rect.left+rect.width/2,y:rect.top+rect.height/2},rect:rect.toJSON(),clip,visible,opacity,painted,line:{display:lineStyle.display,opacity:+lineStyle.opacity,stroke:lineStyle.stroke,positiveStroke:positiveColor(lineStyle.stroke),strokeOpacity:+lineStyle.strokeOpacity,strokeWidth:parseFloat(lineStyle.strokeWidth)}}
 })
 assert(state.rect.width>100&&state.rect.height>50,'Pickup control needs actual usable dimensions: '+JSON.stringify(state))
 assert(state.visible&&state.opacity>.99,'The map SVG and every ancestor must actually paint: '+JSON.stringify(state))
 assert(state.painted>20,'The local map needs actual painted street/building geometry: '+JSON.stringify(state))
 assert(state.center.x>state.clip.left&&state.center.x<state.clip.right&&state.center.y>state.clip.top&&state.center.y<state.clip.bottom,'The selected curb must be inside the real preview and clipping ancestors: '+JSON.stringify(state))
 assert(state.line.display!=='none'&&state.line.opacity>.99&&state.line.positiveStroke&&state.line.strokeOpacity>0&&state.line.strokeWidth>0,'Ready pickup route must paint its actual terminal line: '+JSON.stringify(state))
 assert(Math.hypot(state.endpoint.x-state.center.x,state.endpoint.y-state.center.y)<1.5,'Actual map translate must put the selected curb under the fixed pin: '+JSON.stringify(state))
 return state
}
