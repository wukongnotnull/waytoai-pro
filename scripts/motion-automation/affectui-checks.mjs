import assert from 'node:assert/strict'
import {readable} from './reduced-checks.mjs'

async function terminal(page,check){
 let last;const deadline=Date.now()+2500
 do{try{return await check()}catch(error){last=error;await page.waitForTimeout(25)}}while(Date.now()<deadline)
 throw last
}
async function see(page,target){
 return terminal(page,async()=>{
  await target.scrollIntoViewIfNeeded({timeout:1500})
  return readable(target)
 })
}
async function ink(page,target,{dash=false}={}){
 await see(page,target)
 return terminal(page,async()=>{
  const state=await target.evaluate(el=>{
   const s=getComputedStyle(el),color=s.stroke.trim().toLowerCase()
   let alpha=1
   if(color==='transparent')alpha=0
   else if(color.includes('/')){const part=color.split('/').at(-1);alpha=parseFloat(part)/(part.includes('%')?100:1)}
   else if(/^rgba\(|^hsla\(/.test(color))alpha=parseFloat(color.split(',').at(-1))
   return {stroke:s.stroke,width:parseFloat(s.strokeWidth),opacity:parseFloat(s.strokeOpacity),alpha,dash:parseFloat(s.strokeDashoffset)}
  })
  assert.notEqual(state.stroke,'none','SVG must have actual ink')
  assert(state.width>0&&state.opacity>0&&state.alpha>0,'SVG stroke must contain visible color, not transparent ink')
  if(dash)assert.equal(state.dash,0,'SVG stroke must finish its actual drawn path')
  return state
 })
}
export async function checkAffectui(page,f,e){
 switch(e.slug){
 case 'decision-inbox':{
  const first=f.locator('.ui-dic__row').first(),next=f.locator('.ui-dic__row').nth(1)
  await f.getByRole('button',{name:'Use compact',exact:true}).press('Enter')
  await terminal(page,async()=>{assert.equal(await first.getAttribute('data-gone'),'true');const s=await first.evaluate(el=>({height:el.getBoundingClientRect().height,opacity:+getComputedStyle(el).opacity}));assert.equal(s.height,0);assert.equal(s.opacity,0)})
  assert.match(await f.locator('.ui-dic__head').innerText(),/^2 need your input/)
  assert.equal(await next.locator('.ui-dic__item').getAttribute('data-open'),'true')
  await see(page,f.getByRole('button',{name:'Prepare digest',exact:true}))
  assert.equal(await f.locator('.affectui-result').innerText(),'layout: primary')
  break
 }
 case 'email-draft':{
  await f.locator('.ui-edc__recipient').click()
  await f.getByRole('option').filter({hasText:'Ari Chen'}).click()
  await f.getByRole('button',{name:'Short',exact:true}).press('Enter')
  await see(page,f.locator('.ui-edc__text'))
  assert.match(await f.locator('.ui-edc__text').innerText(),/^Ari Chen: local notes are ready/)
  await f.getByRole('button',{name:'Remove design-notes.pdf',exact:true}).click()
  assert.equal(await f.getByRole('button',{name:'Attach design-notes.pdf',exact:true}).count(),1)
  await f.getByRole('button',{name:'Edit text',exact:true}).click()
  const edit=f.getByRole('textbox',{name:'Email text',exact:true})
  await edit.fill('Edited locally for Ari.')
  assert.equal(await edit.inputValue(),'Edited locally for Ari.','Native replacement must not retain the generated prefix')
  await see(page,edit)
  await edit.press('Control+Enter')
  await terminal(page,async()=>assert.equal(await f.locator('.ui-edc').getAttribute('data-phase'),'sent'))
  await see(page,f.locator('.ui-edc__receipt'))
  assert.match(await f.locator('.ui-edc__receipt').innerText(),/Sent to Ari Chen/)
  assert.equal(await f.locator('.affectui-result').innerText(),'Simulated send: ari@example.com')
  await f.getByRole('button',{name:'Undo',exact:true}).click()
  await terminal(page,async()=>assert.equal(await f.locator('.ui-edc').getAttribute('data-phase'),'draft'))
  await f.getByRole('button',{name:'Discard',exact:true}).click()
  await terminal(page,async()=>assert.equal(await f.locator('.ui-edc').getAttribute('data-phase'),'discarded'))
  await see(page,f.locator('.ui-edc__receipt'))
  await f.getByRole('button',{name:'Undo',exact:true}).click()
  await see(page,f.locator('.ui-edc__text'))
  assert.match(await f.locator('.ui-edc__text').innerText(),/^Edited locally for Ari/)
  break
 }
 case 'smart-recommendation':{
  await f.getByRole('button',{name:'Alternatives',exact:true}).click()
  await f.getByRole('menuitemradio').filter({hasText:'Full refresh'}).press('Enter')
  await see(page,f.locator('.ui-src__reason'))
  assert.equal(await f.locator('.ui-src__reason').innerText(),'Rebuild every sample row from scratch.')
  assert.equal(await f.locator('.ui-src__bars span[data-on]').count(),1)
  await f.getByRole('button',{name:'Accept full refresh',exact:true}).click()
  await see(page,f.locator('.ui-src__done'))
  assert.equal(await f.locator('.affectui-result').innerText(),'Accepted: full')
  await f.getByRole('button',{name:'Undo',exact:true}).press('Enter')
  await see(page,f.getByRole('button',{name:'Accept full refresh',exact:true}))
  assert.equal(await f.locator('.affectui-result').innerText(),'Local acceptance undone')
  break
 }
 case 'comment-thread':{
  await f.getByRole('button',{name:'Two local checks completed',exact:true}).press('Enter')
  const details=f.locator('.ui-ctc__details').first()
  await see(page,details.locator('li').first());await see(page,details.locator('li').last())
  assert.equal(await details.getAttribute('data-open'),'true')
  await f.getByRole('textbox',{name:'Reply',exact:true}).fill('Keep the keyboard controls.')
  await f.getByRole('button',{name:'Send reply',exact:true}).press('Enter')
  await terminal(page,async()=>assert.equal(await f.locator('.ui-ctc__msg').count(),4))
  await see(page,f.locator('.ui-ctc__msg').last().locator('.ui-ctc__text'))
  assert.equal(await f.locator('.ui-ctc__msg').last().locator('.ui-ctc__text').innerText(),'Local reply: Keep the keyboard controls.')
  assert.equal(await f.getByRole('textbox',{name:'Reply',exact:true}).inputValue(),'')
  break
 }
 case 'tool-call-card':{
  await see(page,f.locator('.ui-tcc__error-text'))
  await f.getByRole('button',{name:'Retry',exact:true}).press('Enter')
  await terminal(page,async()=>assert.equal(await f.locator('.ui-tcc').getAttribute('data-status'),'success'))
  await ink(page,f.locator('.ui-tcc__ok path'),{dash:true})
  const section=f.locator('.ui-tcc__section').last(),show=section.locator('.ui-tcc__more')
  assert.equal(await show.innerText(),'Show all')
  await see(page,show)
  const code=section.locator('.ui-tcc__code')
  const before=await code.evaluate(el=>el.getBoundingClientRect().height)
  const natural=await code.evaluate(el=>el.scrollHeight),expandedTarget=Math.min(natural,640)
  assert.equal(await code.getAttribute('data-capped'),'true')
  await show.click()
  await terminal(page,async()=>{
   assert.equal(await section.locator('.ui-tcc__more').getAttribute('aria-expanded'),'true')
   assert.equal(await code.getAttribute('data-capped'),null)
   const state=await code.evaluate(el=>({height:el.getBoundingClientRect().height,scroll:getComputedStyle(el).overflowY}))
   assert(state.height>before+10&&state.height>=expandedTarget-1,'Show all must finish expanding to the actual content height or its640px scroll cap')
   if(natural>640)assert(['auto','scroll'].includes(state.scroll),'Long expanded code must remain independently scrollable')
  })
  assert.match(await code.innerText(),/checked.*true/s)
  await see(page,code.locator('.ui-tcc__t-str').filter({hasText:'Inspect the full JSON block'}))
  assert.equal(await f.locator('.affectui-result').innerText(),'Local retry completed')
  const header=f.locator('.ui-tcc__head')
  await header.click()
  await terminal(page,async()=>{assert.equal(await header.getAttribute('aria-expanded'),'false');const s=await f.locator('.ui-tcc__body').evaluate(el=>el.getBoundingClientRect().height);assert.equal(s,0)})
  await header.press('Enter')
  await see(page,f.locator('.ui-tcc__name'))
  break
 }
 case 'message-actions':{
  await f.getByRole('button',{name:'Next version',exact:true}).press('Enter')
  await terminal(page,async()=>{assert.equal(await f.locator('.affectui-message-text').count(),1);assert.match(await f.locator('.affectui-message-text').innerText(),/^A revised/);await see(page,f.locator('.affectui-message-text'))})
  await f.getByRole('button',{name:'Regenerate response',exact:true}).click()
  await terminal(page,async()=>{assert.equal(await f.locator('.affectui-message-text').count(),1);assert.equal(await f.locator('.affectui-message-text').innerText(),'Local generated version 3.')})
  await f.getByRole('button',{name:'Bad response',exact:true}).click()
  const other=f.getByRole('button',{name:'Other',exact:true})
  await see(page,other);await other.click()
  const text=f.locator('.ui-mac__input')
  await text.fill('Needs a source');await see(page,text)
  await f.getByRole('button',{name:'Send',exact:true}).click()
  assert.match(await f.locator('.affectui-result').innerText(),/^down: Needs a source/)
  await f.getByRole('button',{name:'Read aloud',exact:true}).click()
  await see(page,f.locator('.ui-mac__eq'))
  assert.equal(await f.getByRole('button',{name:'Stop reading',exact:true}).getAttribute('aria-pressed'),'true')
  await f.getByRole('button',{name:'Stop reading',exact:true}).click()
  assert.match(await f.locator('.affectui-result').innerText(),/Playback preview off/)
  break
 }
 case 'filter-menu':{
  const high=f.getByRole('checkbox',{name:'High',exact:true})
  await high.press('Space')
  assert.equal(await high.getAttribute('aria-checked'),'true')
  await ink(page,high.locator('svg'),{dash:true})
  await see(page,f.locator('.ui-fmc__chips > .ui-fmc__chip').first())
  assert.match(await f.locator('.affectui-result').innerText(),/"priority":\["high"\]/)
  const group=f.getByRole('button',{name:/^Priority/}).first()
  await group.press('ArrowLeft')
  await terminal(page,async()=>{assert.equal(await group.getAttribute('aria-expanded'),'false');assert.equal(await f.locator('.ui-fmc__panel').first().evaluate(el=>el.getBoundingClientRect().height),0)})
  await group.press('ArrowRight')
  await see(page,high)
  for(const name of ['Low','Open','Closed'])await f.getByRole('checkbox',{name,exact:true}).click()
  await terminal(page,async()=>{
   const chips=f.locator('.ui-fmc__chips > .ui-fmc__chip:not(.ui-fmc__more)'),more=f.locator('.ui-fmc__chips > .ui-fmc__more')
   const visible=await chips.count(),hidden=await more.count()?Number((await more.innerText()).replace('+','')):0
   assert.equal(visible+hidden,4,'Visible chips plus overflow must represent every selected option')
   const geometry=await f.locator('.ui-fmc__chips').evaluate(el=>{
    const s=getComputedStyle(el),rects=[...el.querySelectorAll(':scope > .ui-fmc__chip')].map(chip=>chip.getBoundingClientRect())
    const centers=rects.map(r=>r.top+r.height/2)
    return {width:el.clientWidth,height:el.getBoundingClientRect().height,lineHeight:Math.max(...rects.map(r=>r.height))+parseFloat(s.paddingTop)+parseFloat(s.paddingBottom),centerSpread:Math.max(...centers)-Math.min(...centers)}
   })
   assert(geometry.centerSpread<1&&geometry.height<=geometry.lineHeight+1,'Selected filters must stay on one measured line, including the actual touch-size chips and padding')
   if(geometry.width<340)assert(hidden>0,'Narrow filter panels must expose measured +N overflow')
  })
  const remove=f.locator('.ui-fmc__chips > .ui-fmc__chip button').first()
  const name=await remove.getAttribute('aria-label')
  await remove.click()
  const removed=name.replace(/^Remove (?:Priority|State): /,'')
  assert.equal(await f.getByRole('checkbox',{name:removed,exact:true}).getAttribute('aria-checked'),'false','Removing a measured chip must update its actual checkbox')
  await f.getByRole('button',{name:'Clear all',exact:true}).click()
  assert.equal(await high.getAttribute('aria-checked'),'false')
  await terminal(page,async()=>assert.equal(await f.locator('.ui-fmc__chips-outer').evaluate(el=>el.getBoundingClientRect().height),0))
  break
 }
 case 'notification-stack':{
  const front=f.locator('.ui-nsc__card[data-depth="0"]')
  assert.equal(await f.locator('.ui-nsc__card[data-depth="1"]').getAttribute('inert'),'')
  await f.getByRole('button',{name:'Dismiss First sample notice',exact:true}).press('Enter')
  await terminal(page,async()=>assert.equal(await f.locator('.ui-nsc__card[data-leaving]').count(),0))
  await see(page,front.locator('.ui-nsc__title'))
  assert.equal(await front.locator('.ui-nsc__title').innerText(),'Second sample notice')
  const transform=await front.evaluate(el=>{const m=new DOMMatrixReadOnly(getComputedStyle(el).transform);return {x:m.m41,y:m.m42}})
  assert.equal(transform.x,0);assert.equal(transform.y,0)
  await f.getByRole('button',{name:'Dismiss Second sample notice',exact:true}).click()
  await terminal(page,async()=>assert.equal(await front.locator('.ui-nsc__title').innerText(),'Last sample notice'))
  await f.getByRole('button',{name:'Dismiss Last sample notice',exact:true}).click()
  await terminal(page,async()=>{assert.equal(await f.locator('.ui-nsc__card').count(),0);assert.equal(await f.locator('.ui-nsc').evaluate(el=>el.getBoundingClientRect().height),0)})
  await see(page,f.locator('.affectui-result'));assert.equal(await f.locator('.affectui-result').innerText(),'Dismissed notices: 3')
  break
 }
 case 'tips-panel':{
  await f.getByRole('button',{name:'Enable hints',exact:true}).press('Enter')
  await see(page,f.getByText('Hints enabled',{exact:true}))
  await f.getByRole('button',{name:'Mark reviewed',exact:true}).click()
  await see(page,f.getByText('Reviewed',{exact:true}))
  assert.equal(await f.locator('.ui-tpc__count').innerText(),'2/3 done')
  assert.equal(await f.locator('.ui-tpc__tip[data-done]').count(),2)
  await f.getByRole('button',{name:'Close',exact:true}).click()
  await see(page,f.locator('.affectui-result'));assert.equal(await f.locator('.affectui-result').innerText(),'Local tips closed')
  break
 }
 case 'layer-stack':{
  const tabs=f.getByRole('tab')
  await tabs.first().press('ArrowDown')
  for(const index of [1,4]){
   if(index===4)await tabs.nth(index).click()
   await terminal(page,async()=>{
    assert.equal(await tabs.nth(index).getAttribute('aria-selected'),'true','Keyboard/click must change the real selected capability')
    const layer=f.locator('.ui-lyr-layer[data-active]')
    assert.equal(await layer.count(),1)
    const y=await layer.evaluate(el=>new DOMMatrixReadOnly(getComputedStyle(el).transform).m42)
    assert(Math.abs(y-(109+index*26-(index<4?34:0)))<.01,'Selected layer must really lift to the corresponding geometric position: '+y)
   })
   const layer=f.locator('.ui-lyr-layer[data-active]')
   await see(page,layer)
   await terminal(page,async()=>{
    assert.equal(await layer.locator('.ui-lyr-glow').evaluate(el=>+getComputedStyle(el).opacity),1,'Chosen layer must have a visible glow')
    assert.equal(await layer.locator('.ui-lyr-face-on').evaluate(el=>+getComputedStyle(el).opacity),1,'Chosen face must be painted')
   })
   await ink(page,layer.locator('.ui-lyr-face-on'))
  }
  break
 }
 default:throw new Error('Missing affectUI interaction check '+e.slug)
 }
}
