import {afterAll,afterEach,beforeAll,expect,it} from 'vitest'
import {build} from 'esbuild'
import {chromium} from 'playwright'

let browser,page,bundle
beforeAll(async()=>{
 const output=await build({stdin:{contents:`import React from 'react';import{createRoot}from'react-dom/client';import{CommentThread}from'./scripts/vendor/motion-components/affectui/components/comment-thread-clean.tsx';createRoot(document.getElementById('root')).render(<CommentThread messages={[]} currentUser={{name:'Sam'}}/>);`,resolveDir:process.cwd(),loader:'tsx'},bundle:true,write:false,minify:true,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'}})
 bundle=Buffer.from(output.outputFiles[0].contents).toString('base64')
 browser=await chromium.launch()
})
afterEach(async()=>{await page?.close()})
afterAll(async()=>{await browser?.close()})

it.each([['no-preference','button'],['no-preference','Enter'],['reduce','button'],['reduce','Enter']])('a real local reply works without allow-forms (%s / %s)',async(mode,trigger)=>{
 page=await browser.newPage({viewport:{width:700,height:600},reducedMotion:mode})
 await page.setContent('<iframe sandbox="allow-scripts" style="width:600px;height:500px"></iframe>')
 await page.locator('iframe').evaluate((el,bundle)=>{el.srcdoc='<div id="root"></div><script src="data:text/javascript;base64,'+bundle+'"></script>'},bundle)
 const frame=page.frameLocator('iframe'),input=frame.getByRole('textbox',{name:'Reply',exact:true})
 await input.fill('Local reply with no native form navigation.')
 if(trigger==='button')await frame.getByRole('button',{name:'Send reply',exact:true}).click();else await input.press('Enter')
 await expect.poll(()=>frame.locator('.ui-ctc__msg').count(),{timeout:1000}).toBe(1)
 expect(await frame.locator('.ui-ctc__text').innerText()).toBe('Local reply with no native form navigation.')
 expect(await input.inputValue()).toBe('')
 expect(await page.locator('iframe').getAttribute('sandbox')).toBe('allow-scripts')
})

it('an IME confirmation Enter does not submit a composing reply',async()=>{
 page=await browser.newPage({viewport:{width:700,height:600}})
 await page.setContent('<iframe sandbox="allow-scripts" style="width:600px;height:500px"></iframe>')
 await page.locator('iframe').evaluate((el,bundle)=>{el.srcdoc='<div id="root"></div><script src="data:text/javascript;base64,'+bundle+'"></script>'},bundle)
 const frame=page.frameLocator('iframe'),input=frame.getByRole('textbox',{name:'Reply',exact:true})
 await input.fill('正在输入')
 await input.dispatchEvent('keydown',{key:'Enter',code:'Enter',isComposing:true,bubbles:true})
 expect(await frame.locator('.ui-ctc__msg').count()).toBe(0)
 expect(await input.inputValue()).toBe('正在输入')
})
