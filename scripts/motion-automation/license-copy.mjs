// License-only export acceptance: every selected complete project is copied once
// through the unchanged real Clipboard API. Product interactions are separately verified.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {observeClipboard} from './clipboard.mjs'
import {selectValidationEntries} from './validation-plan.mjs'
const base=process.env.MOTION_COPY_BASE||'http://127.0.0.1:4338',out=process.env.MOTION_COPY_OUTPUT||'.audit/license-copy',planPath=process.env.MOTION_VALIDATION_PLAN
const entries=selectValidationEntries(JSON.parse(readFileSync('public/motion-prompt/components/catalog.json')),{kind:'live',planPath})
const decode=bytes=>new TextDecoder().decode(bytes),digest=text=>createHash('sha256').update(text).digest('hex')
const startedAt=new Date().toISOString(),started=performance.now(),rows=[],licenses=[],checkedPacks=new Set();let browser,page,current,failure
mkdirSync(out,{recursive:true})
try{
 browser=await chromium.launch();const context=await browser.newContext({viewport:{width:1280,height:844},permissions:['clipboard-write']});await observeClipboard(context);page=await context.newPage()
 for(const e of entries){current=e.ref;const previous=await page.$('#detail iframe');await page.goto(base+'/motion-prompt#'+e.ref,{waitUntil:'domcontentloaded'});const frame=page.frameLocator('#detail iframe');await frame.locator('body[data-sample="'+e.slug+'"] #root main').waitFor();await frame.locator('html[data-preview-status=ready]').waitFor();assert.equal(await page.locator('#detail iframe').getAttribute('sandbox'),'allow-scripts');if(previous){assert.equal(await previous.evaluate(el=>el.isConnected).catch(()=>false),false);await previous.dispose()}
  assert.equal(await page.locator('#d-body > #d-source:last-child a').last().getAttribute('href'),e.licenseUrl)
  const firstPack=!checkedPacks.has(e.pack);if(firstPack){const response=await page.request.get(base+e.licenseUrl);assert(response.ok());assert.equal(await response.text(),decode(readFileSync('public'+e.licenseUrl)));checkedPacks.add(e.pack);licenses.push({pack:e.pack,url:e.licenseUrl,status:'passed'})}
  const expected=decode(readFileSync('public'+e.codeUrl));await page.evaluate(()=>{window.__writtenText=null});await page.locator('#d-copy-code').click();await page.waitForFunction(()=>typeof window.__writtenText==='string');const copied=await page.evaluate(()=>window.__writtenText);assert.equal(copied,expected,'Native copied export must equal the complete current engineering project');assert.equal(await page.evaluate(()=>window.__copyWrite.active),true);assert(copied.includes('===== LICENSES.txt =====')&&copied.includes('Shared compiled stylesheet — tailwindcss@'))
  rows.push({ref:e.ref,status:'passed',nativeClipboard:true,active:true,characters:copied.length,sha256:digest(copied)});if(firstPack)await page.screenshot({path:out+'/'+e.ref+'.png'});console.log('Licensed export copied: '+e.ref)
 }
 selectValidationEntries(JSON.parse(readFileSync('public/motion-prompt/components/catalog.json')),{kind:'live',planPath});assert.equal(rows.length,entries.length);assert.equal(new Set(rows.map(x=>x.ref)).size,entries.length)
}catch(error){failure=String(error);if(page)await page.screenshot({path:out+'/FAILED.png'}).catch(()=>{});console.error(error);process.exitCode=1}finally{writeFileSync(out+'/results.json',JSON.stringify({base,startedAt,checkedAt:new Date().toISOString(),durationMs:Math.round(performance.now()-started),status:failure?'failed':'passed',expectedCount:entries.length,actualCount:rows.length,scope:'All selected changed exports; one zh-CN desktop native code copy each, unchanged copy implementation/prompt text; no language/viewport matrix claim',planPath,current,failure,rows,licenses},null,2));await browser?.close()}
