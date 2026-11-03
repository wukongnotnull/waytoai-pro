import {afterAll,afterEach,beforeAll,expect,it} from 'vitest'
import {chromium} from 'playwright'
import {assertKokonutRing,assertKokonutProbability,assertKokonutBranchRail,assertKokonutRingLabels,assertKokonutButtonText,checkKokonut} from './kokonut-checks.mjs'
let browser,page
beforeAll(async()=>{browser=await chromium.launch()})
afterEach(async()=>{await page?.close()})
afterAll(async()=>{await browser?.close()})
async function fixture(bug=''){
 page=await browser.newPage({viewport:{width:800,height:600}})
 await page.setContent('<iframe sandbox="allow-scripts" style="width:600px;height:450px;border:0"></iframe>')
 await page.locator('iframe').evaluate((iframe,bug)=>{iframe.srcdoc=`<!doctype html><style>main{padding:20px}svg{width:180px;height:180px}.ink{stroke:#333;stroke-width:12;fill:none}</style><main><div role="slider" aria-label="Spending by category" aria-valuenow="2" aria-valuetext="Travel, $60.00"><svg viewBox="0 0 200 200"><g transform="rotate(${-240} 100 100)"><path class="ink" d="M20 100 A80 80 0 1 1 180 100"/></g></svg><p>Travel</p><p>$60.00</p></div></main><script>const bug=${JSON.stringify(bug)};const g=document.querySelector('g'),path=document.querySelector('path');if(bug==='stale-transform')g.setAttribute('transform','rotate(-90 100 100)');if(bug==='no-stroke')path.style.stroke='none';if(bug==='transparent')path.style.opacity='0';if(bug==='clipped'){document.querySelector('svg').style.height='0';document.querySelector('svg').style.overflow='hidden'}</script>`},bug)
 const f=page.frameLocator('iframe');await f.locator('svg').waitFor({state:'attached'});return f
}
it('accepts the actually painted and correctly rotated selected spending segment',async()=>{await assertKokonutRing(await fixture(),2,-240)})
it.each(['stale-transform','no-stroke','transparent','clipped'])('rejects a false spending-ring terminal state: %s',async bug=>{await expect(assertKokonutRing(await fixture(bug),2,-240)).rejects.toThrow()})

async function featureFixture(kind,bug=''){
 page=await browser.newPage({viewport:{width:800,height:600}})
 await page.setContent('<iframe sandbox="allow-scripts" style="width:600px;height:450px;border:0"></iframe>')
 await page.locator('iframe').evaluate((iframe,{kind,bug})=>{iframe.srcdoc=`<!doctype html><style>main{padding:20px}.bar{display:block;width:56px;height:4px;background:#555;transform-origin:left;transform:scaleX(.25)}svg{width:120px;height:100px}path{stroke:#333;stroke-width:2;fill:none;stroke-dasharray:1px 1px}</style><main>${kind==='bar'?'<span class="bar"></span>':'<nav aria-label="Branches"><svg><path pathLength="1" d="M10 10 L100 10"/><circle cx="10" cy="10" r="3"/></svg></nav>'}</main><script>const bug=${JSON.stringify(bug)},el=document.querySelector('.bar')||document.querySelector('path');if(bug==='stale-size')el.style.transform='scaleX(0)';if(bug==='transparent')el.style.opacity='0';if(bug==='no-ink')el.style.background='transparent';if(bug==='empty-stroke')el.style.strokeDasharray='0px 1px';if(bug==='no-stroke')el.style.stroke='none';</script>`},{kind,bug})
 const f=page.frameLocator('iframe');await f.locator('main').waitFor();return f
}
it('accepts an actually painted25-percent candidate probability bar',async()=>{const f=await featureFixture('bar');await assertKokonutProbability(f.locator('.bar'),.25)})
it.each(['stale-size','transparent','no-ink'])('rejects an invisible or incorrectly sized probability bar: %s',async bug=>{const f=await featureFixture('bar',bug);await expect(assertKokonutProbability(f.locator('.bar'),.25)).rejects.toThrow()})
it('accepts actually drawn branch rail paths and nodes',async()=>{await assertKokonutBranchRail(await featureFixture('rail'),1,1)})
it.each(['transparent','empty-stroke','no-stroke'])('rejects false branch-rail ink: %s',async bug=>{await expect(assertKokonutBranchRail(await featureFixture('rail',bug),1,1)).rejects.toThrow()})

async function compactFixture(kind,bug=''){
 page=await browser.newPage({viewport:{width:800,height:600}})
 await page.setContent('<iframe sandbox="allow-scripts" style="width:600px;height:450px;border:0"></iframe>')
 await page.locator('iframe').evaluate((iframe,{kind,bug})=>{iframe.srcdoc=`<!doctype html><style>body{font-family:Arial}main{padding:20px}.koko-widget{width:240px}.total{font-size:12px}button{font:12px Arial;line-height:16px;width:90px;height:28px;padding:4px;border:1px solid #333;white-space:nowrap}.ring{position:relative;width:200px;height:200px}.ring svg{position:absolute;inset:0;width:200px;height:200px}path{stroke:#333;stroke-width:30;fill:none}.labels{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}.labels p{margin:1px 0;font-size:10px;line-height:12px;text-align:center}.labels p:nth-child(2){font-size:16px;line-height:20px}.labels p:last-child{font-size:9px;max-width:100px}</style><main data-kokonut="spending-ring"><div class="koko-widget"><div><p class="total">$180.00</p></div>${kind==='ring'?'<div role="slider" aria-label="Spending by category" class="ring"><svg viewBox="0 0 240 240"><g><path d="M30 120 A90 90 0 1 1 210 120"/></g></svg><div class="pointer-events-none labels"><div><p>Travel</p><p>$60.00</p><p>33% of total</p><p>▼ 5.0% vs last month</p></div></div></div>':'<button>Reject all</button>'}</div><output data-koko-result>Total $180.00</output></main><script>const bug=${JSON.stringify(bug)};if(bug==='oversized')document.querySelectorAll('.labels p').forEach(p=>{p.style.fontSize='40px';p.style.lineHeight='48px'});if(bug==='label-transparent')document.querySelector('.labels').style.opacity='0';if(bug==='label-clipped'){const el=document.querySelector('.labels');el.style.maxHeight='15px';el.style.overflow='hidden'}if(bug==='wrapped'){const b=document.querySelector('button');b.style.width='45px';b.style.whiteSpace='normal'}if(bug==='button-transparent')document.querySelector('button').style.opacity='0';if(bug==='button-clipped'){const p=document.querySelector('.koko-widget');p.style.width='30px';p.style.overflow='hidden'}</script>`},{kind,bug})
 const f=page.frameLocator('iframe');await f.locator('main').waitFor();return f
}
it('accepts legible ring labels inside the actual arc and viewport',async()=>{await assertKokonutRingLabels(await compactFixture('ring'))})
it.each(['oversized','label-transparent','label-clipped'])('rejects compact-ring label defect: %s',async bug=>{await expect(assertKokonutRingLabels(await compactFixture('ring',bug))).rejects.toThrow()})
it('accepts complete action text inside its real button',async()=>{const f=await compactFixture('button');await assertKokonutButtonText(f.getByRole('button',{name:'Reject all'}))})
it.each(['wrapped','button-transparent','button-clipped'])('rejects action-label overflow: %s',async bug=>{const f=await compactFixture('button',bug);await expect(assertKokonutButtonText(f.getByRole('button',{name:'Reject all'}))).rejects.toThrow()})

it('waits for an entering seat chip and restores its host frame before an ordinary pointer removal',async()=>{
 page=await browser.newPage({viewport:{width:800,height:600}})
 await page.setContent('<style>body{margin:20px}#detail{height:400px;overflow:auto;position:relative}#d-bar{position:sticky;top:0;z-index:2;height:60px;background:white}iframe{display:block;width:600px;height:240px;border:0}</style><div id="detail"><div id="d-bar">Sticky detail toolbar</div><div style="height:80px"></div><iframe sandbox="allow-scripts"></iframe><div style="height:800px"></div></div><script>addEventListener("message",event=>{if(event.data==="chips-entering")document.querySelector("#detail").scrollTop=210})</script>')
 await page.locator('iframe').evaluate((iframe,html)=>{iframe.srcdoc=html},seatChipHtml())
 const f=page.frameLocator('iframe');await f.locator('main').waitFor()
 await expect(checkKokonut(page,f,{slug:'seat-map'})).resolves.toBeUndefined()
 expect(await f.locator('[data-seat=A1]').getAttribute('aria-pressed')).toBe('false')
 expect(await f.locator('[data-seat=B2]').getAttribute('aria-pressed')).toBe('true')
 expect(await f.locator('[data-koko-result]').innerText()).toBe('Seats: B2')
})

function seatChipHtml(){return `<!doctype html><style>body{margin:0;font:12px Arial}button{height:28px;color:#18181b;background:#eee;border:1px solid #333}#chips{margin-top:40px;height:30px}#remove{animation:enter .7s linear both}@keyframes enter{from{transform:translateY(-8px);opacity:0}to{transform:translateY(0);opacity:1}}</style><main><section data-kokonut="seat-map"><button data-seat="A1" aria-pressed="false">A1</button><button data-seat="A3" aria-disabled="true" aria-pressed="false">Sold</button><button data-seat="B2" aria-pressed="false">B2</button><p id="price">$0</p><div id="chips"></div></section><output data-koko-result>Choose local seats</output></main><script>const a=document.querySelector('[data-seat=A1]'),b=document.querySelector('[data-seat=B2]'),chips=document.querySelector('#chips');function update(){const selected=[a,b].filter(el=>el.getAttribute('aria-pressed')==='true').map(el=>el.dataset.seat);document.querySelector('output').textContent='Seats: '+selected.join(', ');document.querySelector('#price').textContent='$'+selected.length*15}a.onclick=()=>{a.setAttribute('aria-pressed','true');if(!document.querySelector('#remove')){const remove=document.createElement('button');remove.id='remove';remove.ariaLabel='Remove A1';remove.textContent='Remove A1';remove.onclick=()=>{a.setAttribute('aria-pressed','false');remove.remove();update()};chips.append(remove)}update()};b.onclick=()=>{b.setAttribute('aria-pressed','true');update();parent.postMessage('chips-entering','*')}</script>`}

it('keeps standalone seat checks operable without a gallery host iframe',async()=>{
 page=await browser.newPage({viewport:{width:800,height:600}})
 await page.setContent(seatChipHtml())
 await expect(checkKokonut(page,page,{slug:'seat-map'})).resolves.toBeUndefined()
 expect(await page.locator('[data-seat=A1]').getAttribute('aria-pressed')).toBe('false')
 expect(await page.locator('[data-seat=B2]').getAttribute('aria-pressed')).toBe('true')
})
