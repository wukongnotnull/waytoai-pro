import {beforeAll,afterAll,afterEach,it,expect} from 'vitest'
import {chromium} from 'playwright'
import {readable,readables} from './reduced-checks.mjs'
let browser,page
beforeAll(async()=>{browser=await chromium.launch()})
afterEach(async()=>{await page?.close()})
afterAll(async()=>{await browser?.close()})
async function fixture(bug=''){
 page=await browser.newPage({viewport:{width:800,height:600}})
 await page.setContent('<style>#cells{display:grid;grid-template-columns:repeat(4,60px);gap:5px;width:260px;height:60px;overflow:hidden}.cell{display:block;width:60px;height:20px}</style><section id="cells">'+Array.from({length:8},(_,i)=>'<span class="cell">Cell '+i+'</span>').join('')+'</section>')
 await page.locator('#cells').evaluate((root,bug)=>{const el=root.lastElementChild;if(bug==='ancestor')root.style.opacity='.5';if(bug==='transparent')el.style.opacity='0';if(bug==='hidden')el.style.visibility='hidden';if(bug==='clipped')root.style.height='24px';if(bug==='zero')el.style.width='0';if(bug==='outside')el.style.transform='translateX(2000px)'},bug)
 return page.locator('.cell')
}
it('checks all eight actual cells in one browser batch and preserves the single-element result',async()=>{
 const cells=await fixture();let calls=0;const observed={evaluateAll:async fn=>{calls++;return cells.evaluateAll(fn)}}
 const states=await readables(observed);expect(calls).toBe(1);expect(states).toHaveLength(8);expect(states.every(s=>s.width===60&&s.height===20&&s.opacity===1&&s.visibleRatio===1)).toBe(true);expect(await readable(cells.first())).toEqual(states[0])
})
it.each(['ancestor','transparent','hidden','clipped','zero','outside'])('rejects the same actual unreadable state in batch and single mode: %s',async bug=>{
 const cells=await fixture(bug);await expect(readables(cells)).rejects.toThrow('Content must be visibly');await expect(readable(cells.last())).rejects.toThrow('Content must be visibly')
})
it('rejects an empty batch rather than accepting DOM absence',async()=>{await fixture();await expect(readables(page.locator('.missing'))).rejects.toThrow('actual rendered elements')})
