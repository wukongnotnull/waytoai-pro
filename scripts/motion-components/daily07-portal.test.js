import {it,expect} from 'vitest'
import {readFileSync} from 'node:fs'
import {chromium} from 'playwright'
it('keeps a portaled detail readable under native reduction outside the iframe host runtime',async()=>{
 const css=readFileSync('scripts/motion-components/kokonut.tsx','utf8').match(/const daily07Style=`([\s\S]*?)`;/)[1]
 const browser=await chromium.launch(),page=await browser.newPage()
 try{
  await page.setContent('<style>'+css+'</style><main class="daily07-shell" data-reduced="true"></main><div class="daily07-deck-overlay" style="opacity:0"><div role="dialog"><div style="opacity:0">Choose locally</div></div></div>')
  expect(await page.locator('.daily07-deck-overlay').evaluate(el=>getComputedStyle(el).opacity)).toBe('0')
  await page.emulateMedia({reducedMotion:'reduce'})
  expect(await page.locator('[role=dialog]>div').evaluate(el=>{let opacity=1;for(let p=el;p;p=p.parentElement)opacity*=Number(getComputedStyle(p).opacity);return opacity})).toBe(1)
  expect(await page.locator('html').getAttribute('data-static')).toBeNull()
 }finally{await browser.close()}
})
