import { day10Refs, checkDay10 } from './daily-20261110-checks.mjs'
import {fiftyRefs,checkFifty} from './fifty-checks.mjs'
import assert from 'node:assert/strict'
import {readable} from './reduced-checks.mjs'
export async function checkDaily(page,f,e){
 if (day10Refs.has(e.ref || e.pack + "--" + e.slug)) {
   const reduced = await f.locator("html").getAttribute("data-static") === "true"
   return checkDay10(page, f, e.slug, reduced ? "initial" : "normal")
 }
 if(fiftyRefs.has(e.ref||e.pack+'--'+e.slug))return checkFifty(page,f,e)
 if(e.pack==='smoothui'){const {checkSmoothui}=await import('./smoothui-checks.mjs');return checkSmoothui(page,f,e)}
 if(e.pack==='animata'){const {checkAnimata}=await import('./animata-checks.mjs');return checkAnimata(page,f,e)}
 if(e.pack==='kokonut'){const {checkKokonut}=await import('./kokonut-checks.mjs');return checkKokonut(page,f,e)}
 if(e.pack==='affectui'){const {checkAffectui}=await import('./affectui-checks.mjs');return checkAffectui(page,f,e)}
 if(e.pack&&!['movin','fancy'].includes(e.pack))throw new Error('Unsupported daily check pack: '+e.pack)
 const input=f.locator('input').first(),slug=e.slug
 switch(slug){
 case 'histogram':await f.getByLabel('Minimum price').fill('6');await f.getByLabel('Maximum price').fill('18');await page.waitForTimeout(650);assert.equal(await f.locator('.field-histogram__bar[data-in]').count(),12);assert(await f.locator('.field-histogram__count').evaluate(el=>{const bins=24,counts=Array.from({length:bins},(_,i)=>{const x=i/bins,n=Math.sin(i*9.17)*43758.5;return Math.round(4+70*Math.exp(-(((x-.28)/.17)**2))+24*Math.exp(-(((x-.7)/.1)**2))+(n-Math.floor(n))*10)});return el.textContent===counts.slice(6,18).reduce((a,b)=>a+b,0)+' products'}),'filtered count reaches target');break
 case 'convert':await input.fill('100 c');await page.waitForTimeout(650);assert.match(await f.locator('.field-convert__rows').innerText(),/212.*°F/s);break
 case 'natural-date':await input.fill('tomorrow 9am');await page.waitForTimeout(600);await readable(f.locator('.field-natural-date__chip'));assert.match(await f.locator('.field-natural-date__when').innerText(),/09:00/);break
 case 'domain':await input.fill('sam@');await input.press('End');await input.press('ArrowDown');await input.press('Tab');assert.match(await input.inputValue(),/^sam@.+\./);await readable(f.locator('.field-domain__ok'));{
 const path=f.locator('.field-domain__ok path');let dash=1;
 for(let i=0;i<80;i++){dash=await path.evaluate(el=>parseFloat(getComputedStyle(el).strokeDashoffset));if(dash===0)break;await page.waitForTimeout(25)}
 assert.equal(dash,0,'Valid email confirmation must actually draw the SVG stroke, including reduced motion');
 assert.equal(await f.locator('.field-domain__typed').innerText(),await input.inputValue());await readable(input);
 }break
 case 'strength':await input.fill('Aa1!strong-password');assert.match(await f.locator('.daily-stage').innerText(),/Strong/i);break
 case 'code-slots':await input.fill('123456');assert.equal(await f.locator('.field-code-slots--done').count(),1);assert.equal(await f.locator('.field-code-slots__status').innerText(),'Code complete');await page.waitForTimeout(800);await readable(f.locator('.field-code-slots__tick'));break
 case 'date-range':await f.locator('.field-date-range__day').filter({hasText:/^10$/}).click();await f.locator('.field-date-range__day').filter({hasText:/^20$/}).press('Enter');assert.match(await f.locator('.field-date-range__sum').innerText(),/10 to 20 Nov · 10 nights/);assert(await f.locator('.field-date-range__band').evaluateAll(els=>els.some(el=>+getComputedStyle(el).opacity>0&&el.getBoundingClientRect().width>0)));break
 case 'dial-time':await input.fill('1530');assert.match(await f.locator('.field-dial-time__part').innerText(),/Afternoon/);await page.waitForTimeout(1100);assert.equal(await f.locator('.field-dial-time__clock').evaluate(el=>el.style.getPropertyValue('--m')),'180deg');break
 case 'xy-pad':{const pad=f.getByRole('slider');const before=await pad.getAttribute('aria-valuenow');await pad.press('ArrowRight');assert.notEqual(await pad.getAttribute('aria-valuenow'),before);await pad.press('ArrowUp');assert.match(await pad.getAttribute('aria-valuetext'),/resonance 0.37/);const xy=await pad.evaluate(el=>({x:+el.getAttribute('aria-valuenow'),canvas:el.querySelector('canvas')?.toDataURL(),puck:el.querySelector('[data-static-puck]')?.getBoundingClientRect().width}));assert(xy.canvas||xy.puck);if(await f.locator('html').evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.static==='true')){const state=await pad.evaluate(el=>{const p=el.querySelector('[data-static-puck]'),b=el.getBoundingClientRect(),r=p.getBoundingClientRect();return {x:(r.x+r.width/2-b.x)/b.width,y:1-(r.y+r.height/2-b.y)/b.height,w:r.width}});assert(state.w>0&&Math.abs(state.x-.64)<.02&&Math.abs(state.y-.37)<.02,'Reduced puck follows both actual axes')}break}
 case 'calc':await input.fill('12 * 5 + 2');await input.press('Enter');assert.equal(await f.locator('input').first().inputValue(),'62');assert.match(await f.locator('.field-calc__was').innerText(),/12 \* 5 \+ 2/);break
 case 'scrub':await input.press('ArrowUp');assert.equal(await input.inputValue(),'241');await input.press('Shift+ArrowUp');assert.equal(await input.inputValue(),'251');break
 case 'angle':{
 const dial=f.getByRole('slider');await dial.press('ArrowRight');const angle=Number(await dial.getAttribute('aria-valuenow'))
 assert(Number.isFinite(angle)&&angle!==135,'Keyboard updates the actual angle');assert.equal(Number(await input.inputValue()),angle,'Numeric input matches the dial')
 const swatch=f.locator('.field-angle__swatch');await readable(swatch)
 const gradient=await swatch.evaluate(el=>getComputedStyle(el).backgroundImage),match=gradient.match(/^linear-gradient\(([-\d.]+)deg,/)
 assert(match&&Number(match[1])===angle,'Visible computed gradient matches the dial: '+gradient)
 const hand=await f.locator('.field-angle__hand').evaluate(el=>{const m=new DOMMatrixReadOnly(getComputedStyle(el).transform);return (Math.atan2(m.b,m.a)*180/Math.PI+360)%360})
 assert(Math.abs(((hand-angle+540)%360)-180)<.01,'Rendered pointer matches the dial: '+hand);break
 }
 case 'redact':{
 const area=f.locator('.field-redact__area'),bars=f.locator('.field-redact__bar')
 for(const [button,size,revealed]of[['Reveal',0,1],['Hide',100,0]]){
  await f.getByRole('button',{name:button,exact:true}).click();assert.equal(await f.locator('.field-redact[data-reveal]').count(),revealed);assert.equal(await bars.count(),2)
  let sizes=[];for(let i=0;i<40;i++){sizes=await bars.evaluateAll(els=>els.map(el=>getComputedStyle(el).backgroundSize));if(sizes.every(value=>value===size+'% 100%'))break;await page.waitForTimeout(25)}
  assert.deepEqual(sizes,Array(2).fill(size+'% 100%'),button+' reaches the actual mask terminal size')
  await readable(area)
  const text=await area.evaluate(el=>{const s=getComputedStyle(el),alpha=color=>color==='transparent'?0:color.startsWith('rgba(')?Number(color.split(',').at(-1).slice(0,-1)):color.includes('/')?Number(color.split('/').at(-1).slice(0,-1)):1;return {value:el.value,fontSize:parseFloat(s.fontSize),alpha:Math.min(alpha(s.color),alpha(s.webkitTextFillColor||s.color))}})
  assert(text.value.length&&text.fontSize>0&&text.alpha>.99,'Textarea contains visibly painted text')
 }
 break
 }
 case 'chips':await input.fill('daily');await input.press('Enter');await f.getByRole('button',{name:'Remove daily',exact:true}).waitFor();await input.press('Backspace');await page.waitForTimeout(450);assert.equal(await input.inputValue(),'daily');assert.equal(await f.getByRole('button',{name:'Remove daily',exact:true}).count(),0);break
 case 'match':await f.locator('input').nth(0).fill('local123');await f.locator('input').nth(1).fill('local123');assert.equal(await f.locator('.field-match[data-done]').count(),1);assert.equal(await f.locator('.field-match__bead[data-on]').count(),8);assert.match(await f.locator('.field-match__status').innerText(),/Passwords match/);break
 case 'query':await input.fill('by:');await input.press('ArrowDown');await input.press('Enter');assert.match(await input.inputValue(),/^by:\w+ /);break
 case 'combination':{const d=f.getByRole('slider');for(let i=0;i<3;i++){await d.press('ArrowRight');await d.press('Enter')}assert.equal(await f.locator('.field-combination[data-open]').count(),1);assert.equal(await f.locator('.field-combination__hint').innerText(),'Open');await f.getByRole('button',{name:'Lock again',exact:true}).click();assert.equal(await f.locator('.field-combination[data-open]').count(),0);break}
 case 'haiku':for(let i=0;i<3;i++)await f.locator('input').nth(i).fill(['cat cat cat cat cat','cat cat cat cat cat cat cat','cat cat cat cat cat'][i]);assert.equal(await f.locator('.field-haiku[data-done]').count(),1);await page.waitForTimeout(600);await readable(f.locator('.field-haiku__seal'));break
 case 'elastic-line':await f.getByRole('button',{name:'Stroke: thin',exact:true}).press('Enter');await f.getByRole('button',{name:'Stroke: thick',exact:true}).waitFor();if(await f.locator('.elastic-static').count())assert.equal(await f.locator('.elastic-static').evaluate(el=>el.getBoundingClientRect().height),4);else {const b=await f.locator('.elastic-boundary').boundingBox();await page.mouse.move(b.x+b.width/2,b.y+b.height/2);await page.waitForTimeout(100);await page.mouse.move(b.x+b.width/2,b.y+b.height/2+20);await page.waitForTimeout(200);const path=await f.locator('path').getAttribute('d'),match=path.match(/Q[^ ]+ ([^ ]+)/);assert(match&&Math.abs(+match[1]-b.height/2)>5,'Pointer actually bends the divider: '+path);}break
 case 'screensaver':await f.getByRole('button',{name:'Speed: slow',exact:true}).press('Enter');await f.getByRole('button',{name:'Speed: fast',exact:true}).waitFor();await readable(f.locator('.fancy-ball'));if(!(await f.locator('html').evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.static==='true'))){const ball=f.locator('.fancy-ball'),before=await ball.boundingBox();await page.waitForTimeout(350);const after=await ball.boundingBox(),bounds=await f.locator('.fancy-boundary').boundingBox();assert(Math.abs(before.x-after.x)+Math.abs(before.y-after.y)>5,'Child actually moves');assert(after.x>=bounds.x&&after.y>=bounds.y&&after.x+after.width<=bounds.x+bounds.width+1&&after.y+after.height<=bounds.y+bounds.height+1,'Child stays inside reflected boundaries')}break
 default:throw new Error('Missing daily check '+slug)
 }
 await readable(f.locator('.daily-stage'))
}
