import {nextSlugs,checkNext} from './daily-next-checks.mjs'
import {newDailySlugs,checkNewDaily} from './daily-20261104-checks.mjs'
import assert from 'node:assert/strict'
import {readable} from './reduced-checks.mjs'
// These assertions read actual paint/layout and state, shared by local and production.
export async function assertSmoothPainted(locator,{waitMs=1500}={}){
 let last;const end=Date.now()+waitMs
 do{try{
  await readable(locator)
  const ink=await locator.evaluate(el=>{const style=getComputedStyle(el),range=document.createRange();range.selectNodeContents(el);const hasText=(el.textContent||'').trim().length>0;return {hasText,color:style.color,size:parseFloat(style.fontSize),rects:[...range.getClientRects()].filter(r=>r.width>0&&r.height>0).length}})
  if(ink.hasText)assert(ink.size>0&&ink.rects>0&&ink.color!=='transparent'&&!/^rgba\([^)]*,\s*0\)$/.test(ink.color),'Expected readable text ink: '+JSON.stringify(ink))
  return
 }catch(error){last=error;if(Date.now()>=end)break;await new Promise(resolve=>setTimeout(resolve,25))}}while(Date.now()<=end)
 throw last
}
export async function assertSmoothCanvas(locator){
 await assertSmoothPainted(locator)
 const result=await locator.evaluate(canvas=>{const context=canvas.getContext('2d');if(!context)return {available:false};const pixels=context.getImageData(0,0,canvas.width,canvas.height).data;let opaque=0,transparent=0,checksum=0;for(let i=3;i<pixels.length;i+=4){if(pixels[i])opaque++;else transparent++;checksum=(checksum+pixels[i-3]*3+pixels[i-2]*5+pixels[i-1]*7+pixels[i])%2147483647}return {available:true,opaque,transparent,checksum,smoothing:context.imageSmoothingEnabled}})
 assert(result.available&&result.opaque>10&&result.transparent>10&&result.smoothing===false,'Expected real opaque/transparent Bayer chart pixels: '+JSON.stringify(result))
 return result.checksum
}
export async function assertSmoothRing(locator,percent){
 await assertSmoothPainted(locator)
 const painted=await locator.locator('circle').last().evaluate(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return {stroke:s.stroke,strokeWidth:parseFloat(s.strokeWidth),strokeOpacity:+s.strokeOpacity,opacity:Number(s.opacity),dash:Number.parseFloat(s.strokeDashoffset),array:Number.parseFloat(s.strokeDasharray),width:r.width,height:r.height}})
 assert(painted.stroke!=='none'&&painted.stroke!=='transparent'&&!/^rgba\([^)]*,\s*0\)$/.test(painted.stroke)&&painted.strokeWidth>0&&painted.strokeOpacity>.99&&painted.opacity>.99&&painted.width>0&&painted.height>0,'Expected an actually painted progress ring')
 assert(Math.abs(painted.dash-painted.array*(1-percent/100))<1,'Progress ring geometry does not match actual selected progress: '+JSON.stringify(painted))
}
export async function assertSmoothSwapLayout(frame){
 const root=frame.locator('[data-smoothui="swap-panel"]')
 const pay=frame.getByText('You pay',{exact:true}),receive=frame.getByText('You receive',{exact:true}),input=frame.getByRole('textbox'),review=frame.getByRole('button',{name:'Review swap',exact:true}),flip=frame.getByRole('button',{name:'Flip pay and receive tokens',exact:true})
 for(const el of [pay,receive,input,review,flip])await readable(el)
 const fee=root.locator('span').filter({hasText:/^Fee 0\.1 (?:LOC|PTS)$/})
 await readable(fee)
 const actual=await fee.evaluate(el=>{
  const ranges=[];const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let node
  while(node=walk.nextNode())for(let i=0;i<node.textContent.length;i++){if(!node.textContent[i].trim())continue;const range=document.createRange();range.setStart(node,i);range.setEnd(node,i+1);const r=range.getBoundingClientRect(),hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);ranges.push({char:node.textContent[i],rect:{x:r.x,y:r.y,width:r.width,height:r.height},uncovered:!!hit&&el.contains(hit),hit:hit?.getAttribute('aria-label')||hit?.tagName})}
  return {text:el.textContent,ranges,font:parseFloat(getComputedStyle(el).fontSize)}
 })
 assert(actual.ranges.length&&actual.ranges.every(r=>r.uncovered),'Actual fee character paint must not be covered by the flip control: '+JSON.stringify(actual))
 assert(actual.font>=10,'Fee retains a meaningful readable font')
 const sizes={review:await review.boundingBox(),flip:await flip.boundingBox(),input:await input.boundingBox()}
 assert(sizes.review.height>=44&&sizes.flip.height>=40&&sizes.input.height>=32,'The compact controls retain usable actual touch geometry: '+JSON.stringify(sizes))
}
const resultText=frame=>frame.locator('[data-smooth-result]')
export async function checkSmoothui(page,frame,entry){
 if(nextSlugs.has(entry.slug))return checkNext(page,frame,entry)
 if(newDailySlugs.has(entry.slug))return checkNewDaily(page,frame,entry)

 const slug=entry.slug
 await frame.locator('[data-smoothui="'+slug+'"]').waitFor()
 switch(slug){
 case 'pinned-list':{
  const plan=frame.getByRole('button',{name:'Pin Plan the release',exact:true});await plan.press('Enter')
  await frame.getByRole('button',{name:'Unpin Plan the release',exact:true}).waitFor()
  assert.equal(await frame.getByRole('button',{name:'Pin Write local notes',exact:true}).getAttribute('aria-disabled'),'true')
  await frame.getByRole('button',{name:'Unpin Review the source',exact:true}).press('p')
  await frame.getByRole('button',{name:'Pin Write local notes',exact:true}).press('Enter')
  assert.equal(await frame.getByRole('button',{name:'Unpin Write local notes',exact:true}).getAttribute('aria-pressed'),'true')
  await resultText(frame).filter({hasText:'Pinned: plan, notes'}).waitFor()
  await assertSmoothPainted(frame.getByRole('button',{name:'Unpin Plan the release',exact:true}));break
 }
 case 'duration-picker':{
  const seconds=frame.getByRole('spinbutton',{name:'second',exact:true});await seconds.press('ArrowUp')
  assert.equal(await frame.getByRole('spinbutton',{name:'hour',exact:true}).getAttribute('aria-valuenow'),'1')
  assert.equal(await frame.getByRole('spinbutton',{name:'minute',exact:true}).getAttribute('aria-valuenow'),'0')
  assert.equal(await seconds.getAttribute('aria-valuenow'),'0')
  await seconds.press('ArrowDown');await resultText(frame).filter({hasText:'3599 seconds'}).waitFor()
  await frame.getByRole('spinbutton',{name:'hour',exact:true}).press('End');await resultText(frame).filter({hasText:'7200 seconds'}).waitFor()
  await seconds.press('ArrowUp');assert.match(await resultText(frame).innerText(),/7200 seconds/)
  await assertSmoothPainted(seconds);break
 }
 case 'emoji-reaction':{
  await frame.getByRole('button',{name:'Celebrate, 3 reactions',exact:true}).press('Enter')
  assert.equal(await frame.getByRole('button',{name:'Celebrate, 4 reactions',exact:true}).getAttribute('aria-pressed'),'true')
  await frame.getByRole('button',{name:'More reactions',exact:true}).press('ArrowDown')
  const menu=frame.getByRole('menu');await menu.waitFor();await assertSmoothPainted(menu)
  await frame.getByRole('menuitem',{name:'React with 👍',exact:true}).press('Enter')
  assert.equal(await frame.getByRole('button',{name:'👍, 1 reaction',exact:true}).getAttribute('aria-pressed'),'true')
  await resultText(frame).filter({hasText:'🎉 👍'}).waitFor()
  await assertSmoothPainted(frame.getByRole('button',{name:'Celebrate, 4 reactions',exact:true}));await assertSmoothPainted(frame.getByRole('button',{name:'Celebrate, 4 reactions',exact:true}).getByText('4',{exact:true}));await assertSmoothPainted(frame.getByRole('button',{name:'👍, 1 reaction',exact:true}).getByText('1',{exact:true}));break
 }
 case 'vector-editor-toolbar':{
  const toolbar=frame.getByRole('toolbar',{name:'Vector editor tools'});await toolbar.getByRole('button',{name:'Select',exact:true}).press('ArrowRight')
  await toolbar.getByRole('button',{name:'Shapes',exact:true}).press('ArrowDown')
  await frame.getByRole('group',{name:'Shapes options',exact:true}).waitFor()
  await frame.getByRole('button',{name:'Rectangle',exact:true}).press('ArrowDown')
  await frame.getByRole('button',{name:'Ellipse',exact:true}).press('Enter')
  await resultText(frame).filter({hasText:'Tool: ellipse'}).waitFor()
  assert.equal(await toolbar.locator('button[aria-haspopup=menu][aria-label=Ellipse]').getAttribute('aria-pressed'),'true')
  await toolbar.locator('button[aria-haspopup=menu][aria-label=Ellipse]').press('p');await resultText(frame).filter({hasText:'Tool: pen'}).waitFor()
  await assertSmoothPainted(toolbar);await assertSmoothPainted(frame.locator('[data-tool=pen]'));break
 }
 case 'wallet-card':{
  const selected=frame.getByRole('option',{selected:true});await selected.press('ArrowRight')
  await resultText(frame).filter({hasText:'Account: travel'}).waitFor()
  await frame.getByRole('button',{name:'Hide balance',exact:true}).press('Enter')
  await frame.getByRole('option',{selected:true}).getByLabel('Balance hidden',{exact:true}).waitFor()
  await frame.getByRole('button',{name:'Show balance',exact:true}).press('Enter')
  await resultText(frame).filter({hasText:'Account: travel · balance visible'}).waitFor()
  await assertSmoothPainted(frame.getByRole('option',{selected:true}));await assertSmoothPainted(frame.getByRole('button',{name:'Hide balance',exact:true}));break
 }
 case 'dither-chart':{
  const canvas=frame.locator('canvas');await canvas.waitFor();await page.waitForTimeout(1000);const before=await assertSmoothCanvas(canvas)
  await frame.getByRole('button',{name:'Chart: line',exact:true}).press('Enter');await frame.getByRole('button',{name:'Chart: bar',exact:true}).waitFor();await page.waitForTimeout(1000)
  const after=await assertSmoothCanvas(canvas);assert.notEqual(before,after,'The chart variant must change actual pixels')
  await frame.getByRole('button',{name:'Pixel size: 3',exact:true}).press('Enter');await resultText(frame).filter({hasText:'Pixels 5'}).waitFor();await assertSmoothPainted(canvas);await assertSmoothPainted(frame.getByRole('button',{name:'Chart: bar',exact:true}));break
 }
 case 'contribution-graph':{
  const date=frame.getByRole('button',{name:'Thursday, January 1, 2026: 3 contributions',exact:true});await date.focus()
  await frame.locator('div.fixed').filter({hasText:'3 contributions'}).waitFor()
  await assertSmoothPainted(frame.locator('div.fixed').filter({hasText:'3 contributions'}))
  await date.press('Escape');await frame.locator('div.fixed').waitFor({state:'detached'})
  await frame.getByRole('button',{name:'Year: 2026',exact:true}).press('Enter');await resultText(frame).filter({hasText:'Calendar year: 2025'}).waitFor()
  await frame.getByRole('button',{name:'Year: 2025',exact:true}).press('Enter');await date.click()
  await frame.locator('div.fixed').filter({hasText:'3 contributions'}).waitFor();await assertSmoothPainted(frame.getByRole('button',{name:'Year: 2026',exact:true}));break
 }
 case 'book':{
  const book=frame.getByRole('button',{name:'Turn solid book',exact:true});await book.press('Enter');assert.equal(await book.getAttribute('aria-pressed'),'true')
  await assertSmoothPainted(book)
  const shape=await book.evaluate(el=>{const model=el.firstElementChild?.firstElementChild;return {faces:model?.children.length,threeD:model?getComputedStyle(model).transformStyle:'',page:model?.children[1]?getComputedStyle(model.children[1]).transform:''}})
  assert.equal(shape.faces,3);assert.equal(shape.threeD,'preserve-3d');assert(shape.page.includes('matrix3d'),'Page edge must have actual 3D depth')
  assert.equal(await book.getAttribute('data-turned'),'true')
  let angle=0;for(let i=0;i<60;i++){angle=await book.evaluate(el=>{const m=new DOMMatrixReadOnly(getComputedStyle(el.firstElementChild.firstElementChild).transform);return Math.atan2(m.m13,m.m11)*180/Math.PI});if(Math.abs(Math.abs(angle)-20)<.5)break;await page.waitForTimeout(25)}
  assert(Math.abs(Math.abs(angle)-20)<.5,'The real book wrapper must turn to show its page edge in every mode, actual '+angle);break
 }
 case 'music-toggle':{
  await frame.getByRole('button',{name:'Play Local Motion — Visual control demo',exact:true}).press('Enter')
  await frame.getByRole('button',{name:'Pause Local Motion — Visual control demo',exact:true}).waitFor()
  const ring=frame.getByRole('slider',{name:'Seek Local Motion — Visual control demo',exact:true});await ring.press('ArrowRight');assert.equal(await ring.getAttribute('aria-valuenow'),'30')
  const track=frame.getByRole('slider',{name:'Track progress',exact:true});await track.press('End');await track.press('ArrowLeft');assert.equal(await ring.getAttribute('aria-valuenow'),'99')
  await page.waitForTimeout(350);await assertSmoothRing(ring,99)
  await frame.getByRole('button',{name:'Pause Local Motion — Visual control demo',exact:true}).press('Enter');await resultText(frame).filter({hasText:'paused · 99%'}).waitFor();break
 }
 case 'swap-panel':{
  const amount=frame.getByRole('textbox');await amount.fill('12');await frame.getByText('24',{exact:true}).waitFor()
  await frame.getByRole('button',{name:'Change pay token, currently LOC',exact:true}).press('Enter');await frame.getByRole('button',{name:'Change pay token, currently PTS',exact:true}).waitFor()
  await frame.getByRole('button',{name:'Flip pay and receive tokens',exact:true}).press('Enter');await frame.getByRole('button',{name:'Change pay token, currently LOC',exact:true}).waitFor()
  await frame.getByRole('button',{name:'Flip pay and receive tokens',exact:true}).press('Enter')
  await frame.getByRole('button',{name:'Change pay token, currently PTS',exact:true}).waitFor()
  await frame.getByRole('button',{name:'Max',exact:true}).press('Enter');assert.equal(await amount.inputValue(),'50')
  await amount.fill('1000');await frame.getByRole('alert').filter({hasText:'Amount exceeds the local balance'}).waitFor()
  await amount.fill('6');await frame.getByText('3',{exact:true}).waitFor()
  await frame.getByRole('button',{name:'Review swap',exact:true}).press('Enter');await resultText(frame).filter({hasText:'Local quote reviewed · no transaction'}).waitFor()
  await assertSmoothPainted(frame.getByRole('button',{name:'Review swap',exact:true}));let layoutError;for(let i=0;i<60;i++){try{await assertSmoothSwapLayout(frame);layoutError=null;break}catch(error){layoutError=error;await page.waitForTimeout(25)}}if(layoutError)throw layoutError;break
 }
 default:throw new Error('Missing real SmoothUI interaction check: '+slug)
 }
 await assertSmoothPainted(resultText(frame))
}
