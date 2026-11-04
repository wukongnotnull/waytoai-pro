import assert from 'node:assert/strict'

function visibilityStates(input){
 const elements=Array.isArray(input)?input:[input]
 return elements.map(el=>{
  const r=el.getBoundingClientRect();let left=Math.max(0,r.left),top=Math.max(0,r.top),right=Math.min(innerWidth,r.right),bottom=Math.min(innerHeight,r.bottom),opacity=1
  for(let n=el;n;n=n.parentElement){
   const s=getComputedStyle(n),b=n.getBoundingClientRect();opacity*=+s.opacity
   if(s.display==='none'||s.visibility==='hidden')opacity=0
   if(/hidden|clip|auto|scroll/.test(s.overflowX)){left=Math.max(left,b.left);right=Math.min(right,b.right)}
   if(/hidden|clip|auto|scroll/.test(s.overflowY)){top=Math.max(top,b.top);bottom=Math.min(bottom,b.bottom)}
  }
  return {width:r.width,height:r.height,opacity,visibleRatio:r.width*r.height?Math.max(0,right-left)*Math.max(0,bottom-top)/(r.width*r.height):0}
 })
}
function assertReadableState(state){assert(state.width>0&&state.height>0&&state.opacity>.99&&state.visibleRatio>.98,'Content must be visibly inside every clipping ancestor: '+JSON.stringify(state))}
export async function readable(locator){const [state]=await locator.evaluate(visibilityStates);assertReadableState(state);return state}
export async function readables(locator){const states=await locator.evaluateAll(visibilityStates);assert(states.length>0,'The batch must contain actual rendered elements');for(const state of states)assertReadableState(state);return states}

async function terminal(check){
 let error
 for(let i=0;i<12;i++){try{return await check()}catch(e){error=e;await new Promise(resolve=>setTimeout(resolve,25))}}
 throw error
}
export async function checkReduced(page,frame,slug){
 if(slug==='toolbar-dynamic'){
  if(await frame.getByRole('button',{name:'Back',exact:true}).isVisible())await frame.getByRole('button',{name:'Back',exact:true}).click()
  const expectedWidth=await frame.locator('html').evaluate(()=>Math.min(300,innerWidth-32))
  const width=()=>frame.locator('.toolbar-stage div[style*="width:"]').first().evaluate(el=>el.getBoundingClientRect().width)
  for(let i=0;i<2;i++){
   await frame.getByRole('button',{name:'Search notes',exact:true}).press('Enter')
   const input=frame.getByPlaceholder('Search notes');await input.fill('reduced search')
   await terminal(async()=>assert(Math.abs(await width()-expectedWidth)<1,'Expanded search must fit the 300px target, actual '+await width()))
   assert((await readable(input)).width>=160,'Search input must have usable width')
   assert.equal(await input.inputValue(),'reduced search')
   if(i===0)await input.press('Escape');else await frame.getByRole('button',{name:'Back',exact:true}).click()
   await terminal(async()=>assert(Math.abs(await width()-98)<1,'Closed toolbar must be 98px'))
  }
  await frame.getByRole('button',{name:'Search notes',exact:true}).click();await frame.getByPlaceholder('Search notes').waitFor()
  await frame.locator('.demo-note').click();await frame.getByRole('button',{name:'Search notes',exact:true}).waitFor()
 }
 if(slug==='toolbar-expandable'){
  const tools=[['User','Ibelick'],['Messages','You have 3 new messages.'],['Documents','Project_Proposal.pdf'],['Wallet','$1,250.32']]
  for(const [name,text]of tools){
   await frame.getByRole('button',{name,exact:true}).press('Enter')
   await frame.getByText(text,{exact:true}).waitFor()
   await terminal(()=>readable(frame.locator('.toolbar-stage .block')))
  }
  await frame.getByRole('button',{name:'Wallet',exact:true}).press('Enter')
  await terminal(async()=>assert.equal(await frame.locator('.toolbar-stage .block').isVisible(),false,'Active tool must close immediately'))
  await frame.getByRole('button',{name:'Messages',exact:true}).click();await terminal(()=>readable(frame.locator('.toolbar-stage .block')))
  await frame.locator('.demo-note').click();await terminal(async()=>assert.equal(await frame.locator('.toolbar-stage .block').isVisible(),false,'Outside click must close'))
  await frame.getByRole('button',{name:'Messages',exact:true}).click();await frame.getByRole('button',{name:'Messages',exact:true}).press('Escape')
  await terminal(async()=>assert.equal(await frame.locator('.toolbar-stage .block').isVisible(),false,'Escape must close'))
 }
 if(slug==='progressive-blur'){
  const layers=frame.locator('.extra-blur > div');assert.equal(await layers.count(),8)
  for(let i=0;i<2;i++){
   await frame.getByRole('button',{name:'Reveal',exact:true}).press('Enter')
   await terminal(async()=>assert.deepEqual(await layers.evaluateAll(nodes=>nodes.map(el=>+getComputedStyle(el).opacity)),Array(8).fill(0),'Reveal must hide all eight layers'))
   await frame.getByRole('button',{name:'Veil',exact:true}).press('Enter')
   await terminal(async()=>assert.deepEqual(await layers.evaluateAll(nodes=>nodes.map(el=>+getComputedStyle(el).opacity)),Array(8).fill(1),'Veil must show all eight layers'))
  }
  const direction=frame.locator('.extra-controls button').nth(1),wasBottom=(await direction.textContent()).includes('bottom')
  const angle=()=>layers.last().evaluate(el=>Number(el.style.maskImage.match(/^linear-gradient\((\d+)deg/)?.[1]??180))
  await direction.click()
  assert.equal(await angle(),wasBottom?0:180)
  assert.equal(await layers.last().evaluate(el=>getComputedStyle(el).backdropFilter),'blur(21px)')
  await direction.click()
  assert.equal(await angle(),wasBottom?180:0)
 }
}
