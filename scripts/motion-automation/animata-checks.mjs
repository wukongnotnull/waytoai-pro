import {newDailySlugs,checkNewDaily} from './daily-20261104-checks.mjs'
import assert from 'node:assert/strict'
import {readable} from './reduced-checks.mjs'

async function terminal(page,check,budget=2500){
 let last;const deadline=Date.now()+budget
 do{try{return await check()}catch(error){last=error;await page.waitForTimeout(25)}}while(Date.now()<deadline)
 throw last
}
async function see(page,target){return terminal(page,async()=>{await target.scrollIntoViewIfNeeded({timeout:1500});return readable(target)})}
export function assertWaterLevel({level,total},fraction){assert(total>0&&level>0&&Math.abs(level/total-fraction)<.015,'The actual vertical fill must reach its millilitre fraction')}
export function assertVoteGeometry(bars,votes){
 assert.equal(bars.length,votes.length);const sum=votes.reduce((a,b)=>a+b,0)
 bars.forEach((bar,index)=>assert(bar.opacity>.99&&Math.abs(bar.ratio-votes[index]/sum*2/3)<.015,'The actual visible vote bars must reach their separate supplied proportions'))
}
export function assertRingGeometry(rings,progress){
 assert.equal(rings.length,progress.length)
 rings.forEach((ring,index)=>{
  assert(ring.width>0&&ring.opacity>.99&&ring.stroke!=='none'&&ring.stroke!=='transparent'&&!/rgba\([^)]*,\s*0\)$/.test(ring.stroke),'Each actual goal ring must have visible ink')
  assert(Math.abs(ring.dash-2*Math.PI*ring.radius*(1-progress[index]/100))<.5,'Each goal ring must reach its own actual SVG dash offset')
 })
}
export function assertClockFaceGeometry({face,ticks,hands}){
 assert.equal(ticks.length,12,'The actual clock face has twelve hour marks')
 const size=Math.min(face.width,face.height)
 for(const tick of ticks)assert(tick.width>0&&tick.height>0&&tick.radius>=size*.34&&tick.radius<=size*.46,'Hour marks must sit near the clock rim rather than cluster over its moving hands: '+JSON.stringify(tick))
 const angles=ticks.map(tick=>(tick.angle+360)%360).sort((a,b)=>a-b)
 for(let index=0;index<12;index++){const gap=((angles[(index+1)%12]-angles[index])+360)%360;assert(Math.abs(gap-30)<2,'The twelve real tick centers must be evenly distributed around the face')}
 assert.equal(hands.length,3)
 for(const hand of hands)assert(hand.width>0&&hand.height>0&&hand.left>=face.left-1&&hand.top>=face.top-1&&hand.right<=face.right+1&&hand.bottom<=face.bottom+1,'Each actual hour/minute/second hand stays inside the clock face')
}
const signedAngle=value=>((value%360)+540)%360-180
function assertClockSample(value,label){
 for(const key of ['actual','target','minuteTarget'])assert(Number.isFinite(value[key]),`The ${label} clock sample must contain a real ${key}`)
 assert(Math.abs(signedAngle(value.actual-value.target))<.1,`The ${label} hour hand must settle at its actual target`)
}
export function assertRelativeClockShift(before,after){
 assertClockSample(before,'baseline');assertClockSample(after,'selected')
 const natural=signedAngle(after.minuteTarget-before.minuteTarget)/12
 const target=signedAngle(after.target-before.target-natural)
 assert(Math.abs(target+90)<.01,'The selected target must preserve the -90 degree member offset: '+target)
 const actual=signedAngle(after.actual-before.actual-natural)
 assert(Math.abs(actual+90)<1,'Selecting the -3 hour member really rotates the hour hand by -90 degrees: '+actual)
}
async function clockSample(hand){return hand.evaluate(el=>{
 const m=new DOMMatrixReadOnly(getComputedStyle(el).transform)
 return {actual:Math.atan2(m.b,m.a)*180/Math.PI,target:parseFloat(el.style.getPropertyValue('--animata-angle')),minuteTarget:parseFloat(el.parentElement.querySelector('[data-clock-hand=minute]').style.getPropertyValue('--animata-angle'))}
})}
export async function checkAnimata(page,f,e){
 if(newDailySlugs.has(e.slug))return checkNewDaily(page,f,e)

 const reduced=await f.locator('html').evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.static==='true')
 switch(e.slug){
 case 'water-tracker':{
  await terminal(page,()=>readable(f.getByRole('button',{name:'+250 ml',exact:true})))
  await f.getByRole('button',{name:'+250 ml',exact:true}).press('Enter')
  assert.equal(await f.locator('.animata-result').innerText(),'Intake: 1000 / 2000 ml')
  const fill=f.locator('.animata-water [style*="height:"]')
  await terminal(page,async()=>assertWaterLevel(await fill.evaluate(el=>({level:el.getBoundingClientRect().height,total:el.parentElement.clientHeight})),.5))
  for(let i=0;i<4;i++)await f.getByRole('button',{name:'+250 ml',exact:true}).click()
  assert.equal(await f.getByRole('button',{name:'+250 ml',exact:true}).isDisabled(),true)
  assert.equal(await f.locator('.animata-result').innerText(),'Intake: 2000 / 2000 ml')
  await terminal(page,async()=>assertWaterLevel(await fill.evaluate(el=>({level:el.getBoundingClientRect().height,total:el.parentElement.clientHeight})),1))
  await see(page,f.locator('.animata-result'));break
 }
 case 'survey-card':{
  const card=f.getByRole('group',{name:'Survey vote results',exact:true})
  for(const name of ['Remote','Hybrid','Office'])await terminal(page,()=>readable(f.getByText(name,{exact:true})))
  await card.press('Enter')
  const bars=card.locator('[style*="%"]')
  await terminal(page,async()=>assertVoteGeometry(await bars.evaluateAll(els=>els.map(el=>({ratio:el.getBoundingClientRect().width/el.parentElement.getBoundingClientRect().width,opacity:+getComputedStyle(el).opacity}))),[12,6,2]))
  for(const name of ['Remote','Hybrid','Office'])await see(page,f.getByText(name,{exact:true}))
  const colors=await bars.evaluateAll(els=>els.map(el=>getComputedStyle(el).backgroundColor))
  assert.notEqual(colors[0],colors[1],'The highest tally is visually distinguished from the other bars')
  break
 }
 case 'reminder-scheduler':{
  for(const name of ['Mo','Tu','We','Th','Fr','Sa','Su'])await terminal(page,()=>readable(f.getByRole('button',{name,exact:true})))
  const repeat=f.getByRole('checkbox',{name:'Toggle repeating reminder',exact:true})
  const frequency=f.getByRole('combobox')
  assert.equal(await frequency.isDisabled(),true)
  await repeat.press('Space');assert.equal(await frequency.isDisabled(),false)
  await frequency.selectOption('Monthly');assert.equal(await f.locator('.animata-result').innerText(),'Repeating: Monthly')
  const day=f.getByRole('button',{name:'Tu',exact:true})
  // Let the actual normal 100ms initialization settle before toggling the day.
  await terminal(page,async()=>assert.equal(await f.getByRole('button',{name:'Th',exact:true}).getAttribute('aria-pressed'),'true'))
  const before=await day.getAttribute('aria-pressed');await day.press('Space')
  assert.notEqual(await day.getAttribute('aria-pressed'),before)
  if(before==='false')await terminal(page,async()=>{
   const state=await day.evaluate(el=>{const a=el.getBoundingClientRect(),b=el.querySelectorAll(':scope >span')[1].getBoundingClientRect();return {top:b.top-a.top,height:b.height}})
   assert(state.height>0&&Math.abs(state.top)<1,'The selected weekday tile must actually finish translating into view')
  })
  await repeat.press('Space');assert.equal(await frequency.isDisabled(),true);break
 }
 case 'calendar-widget':{
  assert.equal(await f.getByRole('button',{name:'Day 1',exact:true}).locator('span').first().innerText(),'S','The actual fixed November 2026 sample starts on Sunday')
  await terminal(page,()=>readable(f.getByText('Review local notes',{exact:true})))
  const day=f.getByRole('button',{name:'Day 3',exact:true})
  await day.press('Enter');assert.equal(await day.getAttribute('aria-pressed'),'true')
  for(const text of ['Design workshop','Ship sample'])await see(page,f.getByText(text,{exact:true}))
  const highlight=day.locator('span').nth(1);await see(page,highlight)
  await terminal(page,async()=>{const state=await highlight.evaluate(el=>({width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height,opacity:+getComputedStyle(el).opacity,color:getComputedStyle(el).backgroundColor}));assert(state.width>=23&&state.height>=23&&state.opacity>.99&&state.color!=='rgba(0, 0, 0, 0)','The selected day must have a visibly painted circular highlight')})
  await f.getByRole('button',{name:'Day 4',exact:true}).press('Enter');await see(page,f.getByText('No Events',{exact:true}));break
 }
 case 'score-card':{
  await terminal(page,()=>readable(f.getByRole('button',{name:'Simulate goal',exact:true})))
  await f.getByRole('button',{name:'Simulate goal',exact:true}).press('Enter')
  const score=f.locator('.animata-score .text-4xl')
  await terminal(page,async()=>{assert.equal(await score.innerText(),'2-2');await see(page,score)})
  if(!reduced){await see(page,f.getByText('Sample player scores!',{exact:true}));await terminal(page,async()=>assert.equal(await f.locator('.animata-score [data-scored]').getAttribute('data-scored'),'false'),3500)}
  await terminal(page,async()=>{const s=await f.locator('.animata-score [data-scored]').evaluate(el=>({height:el.getBoundingClientRect().height,opacity:+getComputedStyle(el).opacity}));assert(Math.abs(s.height-76)<1&&s.opacity>.99,'Completed goal returns to the actual compact score geometry')})
  assert.equal(await f.getByRole('button',{name:'Simulate goal',exact:true}).isDisabled(),false);break
 }
 case 'team-clock':{
  const show=f.getByRole('button',{name:'Show List',exact:true});if(await show.count())await show.press('Enter')
  const sam=f.getByRole('button',{name:'Select Sam',exact:true}),hand=f.locator('[data-clock-hand=hour]')
  await terminal(page,async()=>assertClockFaceGeometry(await hand.evaluate(el=>{
   const root=el.parentElement,r=root.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2
   const ticks=[...root.children].filter(node=>node.querySelector(':scope >hr')).map(node=>{const b=node.getBoundingClientRect(),x=b.left+b.width/2-cx,y=b.top+b.height/2-cy;return {width:b.width,height:b.height,radius:Math.hypot(x,y),angle:Math.atan2(y,x)*180/Math.PI}})
   const hands=[...root.querySelectorAll('[data-clock-hand]')].map(node=>{const b=node.getBoundingClientRect();return {left:b.left,top:b.top,right:b.right,bottom:b.bottom,width:b.width,height:b.height}})
   return {face:{left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height},ticks,hands}
  })))
  await see(page,sam)
  await page.mouse.move(0,0)
  const before=await terminal(page,async()=>{const value=await clockSample(hand);assertClockSample(value,'baseline');return value})
  await sam.press('Enter');assert.equal(await sam.getAttribute('aria-pressed'),'true')
  await see(page,f.getByText('-3 Hours',{exact:true}))
  await terminal(page,async()=>assertRelativeClockShift(before,await clockSample(hand)))
  await sam.press('Space');assert.equal(await sam.getAttribute('aria-pressed'),'false');break
 }
 case 'gooey-tabs':{
  const tabs=f.getByRole('tab'),first=tabs.first(),last=tabs.last()
  await first.press('End');assert.equal(await first.getAttribute('aria-selected'),'true','Moving keyboard focus alone must not activate a tab')
  await last.press('Enter');assert.equal(await last.getAttribute('aria-selected'),'true')
  await see(page,f.getByRole('tabpanel',{name:'Settings',exact:true}));assert.equal(await f.getByRole('tabpanel').innerText(),'Settings workspace')
  assert.equal(await f.locator('feGaussianBlur').getAttribute('stdDeviation'),'6')
  assert.equal(await f.locator('feColorMatrix').count(),1)
  await terminal(page,async()=>{const labels=await tabs.evaluateAll(els=>els.map(el=>({label:el.querySelector('span:last-child')?.getBoundingClientRect().width,width:el.getBoundingClientRect().width})));assert(labels[2].label>20&&labels[2].width>labels[0].width,'The selected icon must actually expose its label grid')})
  break
 }
 case 'sibling-focus-nav':{
  const links=f.getByRole('navigation',{name:'Preview navigation',exact:true}).getByRole('link')
  await links.nth(1).press('Enter');assert.equal(await links.nth(1).getAttribute('aria-current'),'page')
  await terminal(page,async()=>{const values=await links.evaluateAll(els=>els.map(el=>+getComputedStyle(el).opacity));assert(values[1]>.99&&values[0]<.5&&values[2]<.5,'Only the keyboard-focused link remains opaque')})
  await f.getByRole('button',{name:'Mode: opacity',exact:true}).click();await links.last().press('Enter')
  await terminal(page,async()=>{const filters=await links.evaluateAll(els=>els.map(el=>getComputedStyle(el).filter));assert.equal(filters[2],'none');if(reduced)assert(filters.every(x=>x==='none'));else assert(filters[0].startsWith('blur(')&&filters[1].startsWith('blur('),'Blur mode actually blurs only the siblings')})
  assert.equal(await f.locator('.animata-result').innerText(),'Current section: Settings');break
 }
 case 'ring-chart':{
  await f.getByRole('button',{name:'Goals: morning',exact:true}).press('Enter')
  assert.equal(await f.locator('.animata-result').innerText(),'Progress: 80% / 35% / 95%')
  await terminal(page,async()=>assertRingGeometry(await f.locator('.animata-rings svg circle:last-child').evaluateAll(els=>els.map(el=>{const s=getComputedStyle(el);return {radius:+el.getAttribute('r'),dash:parseFloat(s.strokeDashoffset),stroke:s.stroke,width:parseFloat(s.strokeWidth),opacity:+s.strokeOpacity}})),[80,35,95]))
  await see(page,f.locator('.animata-rings svg').first());break
 }
 case 'boids-ecosystem':{
  const stage=f.locator('.animata-flock-stage')
  const staticBefore=await stage.getAttribute('data-fallback')==='true'?await stage.locator('svg path').first().getAttribute('transform'):null
  await f.getByRole('button',{name:'Center attractor: off',exact:true}).press('Enter')
  await f.getByRole('button',{name:'Flock: 54',exact:true}).press('Enter')
  assert.equal(await stage.getAttribute('data-count'),'90');assert.equal(await stage.getAttribute('data-attract'),'true')
  if(await stage.getAttribute('data-fallback')==='true'){
   assert.equal(await stage.locator('svg path').count(),90);await see(page,stage.getByRole('img',{name:'Static flock diagram',exact:true}))
   assert.equal(await stage.locator('canvas').count(),0)
   assert.notEqual(await stage.locator('svg path').first().getAttribute('transform'),staticBefore,'Attractor changes the real static triangle heading')
   const marks=await stage.locator('svg path').evaluateAll(els=>els.map(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return {d:el.getAttribute('d'),fill:s.fill,opacity:+s.fillOpacity,width:r.width,height:r.height}}))
   for(const mark of marks){assert.equal(mark.d,'M6 0 -4 3 -4 -3 Z','Fallback uses the upstream flock triangle, not an unrelated placeholder');assert(mark.width>0&&mark.height>0&&mark.opacity>.99&&mark.fill!=='none'&&mark.fill!=='transparent'&&!/rgba\([^)]*,\s*0\)$/.test(mark.fill),'Every fallback triangle is really painted')}
  }else{
   const canvas=stage.locator('canvas');await see(page,canvas)
   await terminal(page,async()=>assert(await canvas.evaluate(el=>{const ctx=el.getContext('2d'),d=ctx.getImageData(0,0,el.width,el.height).data;for(let i=0;i<d.length;i+=4)if(d[i]>60&&d[i+1]>60&&d[i+2]>60)return true;return false}),'Actual canvas contains visible flock marks'))
   const before=await canvas.evaluate(el=>el.toDataURL());const box=await canvas.boundingBox();await page.mouse.move(box.x+box.width*.5,box.y+box.height*.5);await page.waitForTimeout(150);const after=await canvas.evaluate(el=>el.toDataURL());assert.notEqual(after,before,'The real flock evolves after a pointer enters its bounds')
  }
  await see(page,f.locator('.animata-result'));break
 }
 default:throw new Error('Missing Animata interaction check '+e.slug)
 }
}
