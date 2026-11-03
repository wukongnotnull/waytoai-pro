import {readFileSync} from 'node:fs'
import {afterAll,afterEach,beforeAll,expect,it} from 'vitest'
import {build} from 'esbuild'
import {chromium} from 'playwright'

let browser,page,bundle
beforeAll(async()=>{
 const output=await build({stdin:{contents:`import React,{useState}from'react';import{createRoot}from'react-dom/client';import{MessageText,MessageActions}from'./scripts/vendor/motion-components/affectui/components/message-actions-clean.tsx';function App(){const[v,setV]=useState(0);return <><button onClick={()=>setV(x=>x+1)}>Next local message</button><MessageText version={v}><p>Version {v}</p></MessageText><MessageActions actions={[]} quiet={false}/></>}createRoot(document.getElementById('root')).render(<App/>);`,resolveDir:process.cwd(),loader:'tsx'},bundle:true,write:false,minify:true,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'}})
 bundle=Buffer.from(output.outputFiles[0].contents).toString('base64')
 browser=await chromium.launch()
})
afterEach(async()=>{await page?.close()})
afterAll(async()=>{await browser?.close()})

it('removes an outgoing message when a pending normal crossfade becomes reduced',async()=>{
 const clock=Buffer.from(readFileSync('public/motion-prompt/lucian/clock.js','utf8')).toString('base64')
 page=await browser.newPage({viewport:{width:700,height:600},reducedMotion:'no-preference'})
 await page.setContent('<iframe sandbox="allow-scripts" style="width:600px;height:450px"></iframe>')
 await page.locator('iframe').evaluate((el,{clock,bundle})=>{el.srcdoc='<div id="root"></div><script src="data:text/javascript;base64,'+clock+'"></script><script src="data:text/javascript;base64,'+bundle+'"></script>'},{clock,bundle})
 const frame=page.frameLocator('iframe');await frame.getByRole('button',{name:'Next local message'}).waitFor()
 await page.locator('iframe').evaluate(el=>el.contentWindow.postMessage({type:'mp-lucian-play',playing:true},'*'))
 await frame.getByRole('button',{name:'Next local message'}).click()
 expect(await frame.locator('[data-out]').count()).toBe(1)
 await page.waitForTimeout(50)
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.locator('iframe').evaluate(el=>el.contentWindow.postMessage({type:'mp-lucian-play',playing:false},'*'))
 await expect.poll(()=>frame.locator('[data-out]').count(),{timeout:1000}).toBe(0)
 expect(await frame.locator('.ui-mac-text p').innerText()).toBe('Version 1')
 expect(await frame.locator('html').getAttribute('class')).toContain('paused')
})
