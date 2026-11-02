import{readFileSync,mkdirSync}from'node:fs'
import{spawn}from'node:child_process'
import{chromium}from'playwright'
import assert from'node:assert/strict'
const verification=JSON.parse(readFileSync(process.argv.includes('--baseline')?'scripts/motion-automation/baseline-checks.json':'.audit/verification.json','utf8'))
const base='http://127.0.0.1:4323',server=spawn('npm',['run','preview','--','--host','127.0.0.1','--port','4323'],{stdio:'inherit'})
let browser
try{
 let ready=false
 for(let i=0;i<100;i++){try{if((await fetch(base+'/motion-prompt')).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,200))}
 assert(ready,'Preview server did not start');browser=await chromium.launch({headless:true});mkdirSync('.audit/screenshots',{recursive:true})
 for(const locale of ['','/en','/zh-TW'])for(const width of [1280,390]){
  const context=await browser.newContext({viewport:{width,height:900},permissions:['clipboard-read','clipboard-write']})
  const page=await context.newPage(),errors=[];page.on('pageerror',error=>errors.push(error.message))
  await page.route('**/*',route=>route.request().url().startsWith(base+'/')?route.continue():route.abort())
  for(const ref of verification.newRefs){
   await page.goto(base+locale+'/motion-prompt#'+ref)
   await page.locator('#detail[open]').waitFor()
   const frame=page.frameLocator('#detail iframe'),html=frame.locator('html')
   await frame.locator('#root main').waitFor({timeout:15000})
   assert.notEqual(await html.getAttribute('data-preview-status'),'failed',ref)
   assert.equal(await page.locator('#d-body > #d-source:last-child').count(),1)
   assert.equal(await page.locator('#d-source a').count(),2)
   assert.equal(await page.locator('#detail iframe').getAttribute('sandbox'),'allow-scripts')
   await page.locator('#d-copy-prompt').click()
   const expectedPrompt=await page.locator('#d-prompt').textContent()
   for(let i=0;i<20;i++){if(await page.evaluate(()=>navigator.clipboard.readText())===expectedPrompt)break;await page.waitForTimeout(50)}
   assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),expectedPrompt,'Prompt clipboard mismatch')
   for(const step of verification.report.checks.find(c=>c.ref===ref).steps){
    const target=frame.locator(step.selector)
    if(step.action==='click')await target.click()
    else if(step.action==='fill')await target.fill(String(step.value))
    else if(step.action==='press')await target.press(String(step.value))
    else if(step.action==='hover')await target.hover()
    else throw new Error('Unsupported browser action')
    if(step.expect){const el=frame.locator(step.expect.selector);if(step.expect.textIncludes!==undefined){await el.filter({hasText:String(step.expect.textIncludes)}).waitFor()}if(step.expect.attribute){for(let i=0;i<100;i++){if(await el.getAttribute(step.expect.attribute)===String(step.expect.value))break;await page.waitForTimeout(50)}assert.equal(await el.getAttribute(step.expect.attribute),String(step.expect.value))}}
   }
   if(await page.locator('#d-play').getAttribute('aria-pressed')==='true')await page.locator('#d-play').click()
   await frame.locator('html.paused').waitFor()
   await page.locator('#d-play').click()
   await page.emulateMedia({reducedMotion:'reduce'})
   await frame.locator('html[data-static=true]').waitFor()
   await page.emulateMedia({reducedMotion:'no-preference'})
   await page.locator('#d-name').scrollIntoViewIfNeeded()
   await page.screenshot({path:`.audit/screenshots/${ref}-${locale.replaceAll('/','')||'cn'}-${width}.png`})
   assert.deepEqual(errors,[],ref+' browser errors')
  }
  for(const ref of ['lp--magnetic-button','web-motion--blur-up-gallery']){await page.goto(base+locale+'/motion-prompt#'+ref);await page.locator('#detail[open] #d-name').waitFor();assert.equal(await page.locator('#d-body > #d-source:last-child').count(),1)}
  await context.close()
 }
 console.log('Browser checks passed for '+verification.newRefs.length+' new effects across 3 locales and 2 widths')
}finally{await browser?.close();server.kill('SIGTERM')}
