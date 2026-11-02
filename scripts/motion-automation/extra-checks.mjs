import assert from 'node:assert/strict'
// Actual upstream behavior, shared by local and production acceptance.
export async function checkExtra(page,frame,entry){
 const control=frame.locator('.extra-controls button').first()
 const clickControl=async text=>{await control.press('Enter');await control.filter({hasText:text}).waitFor()}
 switch(entry.slug){
 case 'glyph-matrix':{
  await frame.locator('canvas').waitFor();await page.waitForTimeout(180)
  assert(await frame.locator('canvas').evaluate(c=>c.width>0&&c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(v=>v>0)))
  await clickControl('ABC');break
 }
 case 'flickering-grid':{
  await frame.locator('canvas').waitFor();await page.waitForTimeout(180)
  assert(await frame.locator('canvas').evaluate(c=>c.width>0&&c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(v=>v>0)))
  await clickControl('fine');break
 }
 case 'light-rays': await clickControl('6');await frame.locator('.extra-stage > div > div > div').nth(7).waitFor();assert.equal(await frame.locator('.extra-stage > div > div > div').count(),8);break
 case 'warp-background':await clickControl('180');assert.equal(await frame.locator('.warp-stage > div').first().evaluate(el=>el.style.getPropertyValue('--perspective')),'180px');break
 case 'meteors':await clickControl('235');assert.equal(await frame.locator('span.animate-meteor').count(),16);assert.equal(await frame.locator('span.animate-meteor').first().evaluate(el=>getComputedStyle(el).animationName),'meteor');break
 case 'line-shadow-text':await clickControl('rose');assert.equal(await frame.locator('[data-text=Shadow]').evaluate(el=>getComputedStyle(el,'::after').animationName),'line-shadow');break
 case 'interactive-hover-button':{
  const button=frame.locator('.extra-hover');await button.focus();await button.press('Enter');await frame.locator('.demo-note').filter({hasText:'Clicked 1 times'}).waitFor();await button.hover();break
 }
 case 'animated-circular-progress-bar':{
  const input=frame.getByRole('slider');await input.press('ArrowRight');assert.equal(await frame.getByRole('progressbar').getAttribute('aria-valuenow'),'66');assert.equal(await frame.locator('[data-current-value]').textContent(),'66');break
 }
 case 'file-tree':{
  const folder=frame.getByRole('button',{name:'src',exact:true});await folder.press('Enter');await frame.getByRole('button',{name:'App.tsx',exact:true}).waitFor();await frame.getByRole('button',{name:'App.tsx',exact:true}).press('Enter');await frame.locator('.demo-note').filter({hasText:'Selected: app'}).waitFor();await frame.getByRole('button',{name:/Expand \/ collapse all/}).click();assert.equal(await frame.getByRole('button',{name:'Project',exact:true}).getAttribute('aria-expanded'),'false');await frame.getByRole('button',{name:/Expand \/ collapse all/}).click();await frame.getByRole('button',{name:'App.tsx',exact:true}).waitFor();break
 }
 case 'animated-subscribe-button':{
  await frame.getByRole('button').press('Enter');await frame.getByRole('button',{name:'✓ Subscribed'}).waitFor();assert.equal(await frame.getByRole('button').getAttribute('aria-pressed'),'true');await frame.getByRole('button').press('Enter');await frame.getByRole('button',{name:'Subscribe →'}).waitFor();break
 }
 case 'cool-mode':{
  const button=frame.locator('.spray-button');await button.press('Enter');await frame.locator('.demo-note').filter({hasText:'Activated 1 times'}).waitFor();await button.hover();await page.mouse.down();await page.waitForTimeout(180);assert(await frame.locator('#_coolMode_effect > div').count()>0);await page.mouse.up();break
 }
 case 'sparkles-text':await clickControl('16');await frame.locator('.extra-heading svg').nth(15).waitFor();assert.equal(await frame.locator('.extra-heading svg').count(),16);break
 case 'retro-grid':await clickControl('40');assert(await frame.locator('canvas,[data-retro-grid-scroll=true]').count()>0);break
 case 'text-morph':await clickControl('Morph phrase');assert.equal(await frame.locator('[aria-label="Make motion"]').count(),1);await control.press('Enter');await frame.locator('[aria-label="Motion maker"]').waitFor();break
 case 'sliding-number':await frame.getByRole('button',{name:'+17.25',exact:true}).press('Enter');await frame.locator('.extra-number[aria-label="145.75"]').waitFor();await frame.getByRole('button',{name:'Change sign'}).press('Enter');await frame.locator('.extra-number[aria-label="-145.75"]').waitFor();assert(await frame.locator('.extra-number span').count()>10);break
 case 'toolbar-dynamic':{
  await frame.getByRole('button',{name:'Search notes'}).press('Enter');const input=frame.getByPlaceholder('Search notes');await input.fill('local motion');assert.equal(await input.inputValue(),'local motion');await input.press('Escape');await frame.getByRole('button',{name:'Search notes'}).waitFor();await frame.getByRole('button',{name:'Search notes'}).press('Enter');await frame.getByPlaceholder('Search notes').waitFor();break
 }
 case 'toolbar-expandable':{
  await frame.getByRole('button',{name:'Messages',exact:true}).press('Enter');await frame.getByText('You have 3 new messages.').waitFor();await frame.getByRole('button',{name:'Wallet',exact:true}).press('Enter');await frame.getByText('$1,250.32').waitFor();await frame.getByRole('button',{name:'Documents',exact:true}).press('Enter');await frame.getByText('Project_Proposal.pdf').waitFor();break
 }
 case 'morphing-popover':{
  await frame.getByRole('button',{name:'Quick note',exact:true}).press('Enter');const input=frame.getByPlaceholder('Write a note');await input.fill('Kept locally');assert.equal(await input.inputValue(),'Kept locally');await input.press('Shift+Tab');assert(await frame.getByRole('button',{name:'Close',exact:true}).evaluate(el=>el===document.activeElement));await input.press('Escape');await frame.getByRole('dialog').waitFor({state:'hidden'});assert(await frame.getByRole('button',{name:'Quick note',exact:true}).evaluate(el=>el===document.activeElement));await frame.getByRole('button',{name:'Quick note',exact:true}).press('Enter');await frame.getByRole('dialog').waitFor();break
 }
 case 'progressive-blur':{
  const layers=frame.locator('.extra-blur > div');assert.equal(await layers.count(),8);assert.match(await layers.last().getAttribute('style'),/blur\(21px\)/);await frame.getByRole('button',{name:'Reveal',exact:true}).press('Enter');await frame.getByRole('button',{name:'Veil',exact:true}).waitFor();await frame.getByRole('button',{name:'Direction: bottom',exact:true}).press('Enter');await frame.getByRole('button',{name:'Direction: top',exact:true}).waitFor();assert.match(await layers.last().getAttribute('style'),/linear-gradient\(0deg/);await frame.getByRole('button',{name:'Veil',exact:true}).click();break
 }
 case 'text-shimmer-wave':await clickControl('high');assert.equal(await frame.locator('.extra-wave > span').count(),'Thinking in waves'.length);break
 default:throw new Error('Missing new effect interaction: '+entry.ref)
 }
 // Controls must stay operable inside a real 16:9 phone preview.
 const bounds=await frame.locator('.extra-stage').evaluate(el=>({width:el.clientWidth,height:el.clientHeight,scrollWidth:document.body.scrollWidth,viewport:innerWidth}))
 assert(bounds.width>0&&bounds.height>40,entry.ref+' visible stage')
 assert(bounds.scrollWidth<=bounds.viewport+1,entry.ref+' no horizontal overflow')
 if(entry.slug==='toolbar-expandable'){
  const text=frame.getByText('Project_Proposal.pdf');let opacity=0
  for(let i=0;i<30;i++){opacity=await text.evaluate(el=>{let value=1;for(;el;el=el.parentElement)value*=+getComputedStyle(el).opacity;return value});if(opacity>0.99)break;await page.waitForTimeout(50)}
  assert(opacity>0.99,'Tool panel text must actually be opaque')
 }
}
