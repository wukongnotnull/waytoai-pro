import {observeClipboard} from './clipboard.mjs'
import {selectValidationEntries} from './validation-plan.mjs'
// Check actual production headers, opaque-origin frames, fonts and interactions.
// Does not rewrite response headers or change the preview sandbox.
import {checkReduced} from './reduced-checks.mjs'
import {checkDaily} from './daily-checks.mjs'
import {checkExtra} from './extra-checks.mjs'
import {chromium} from 'playwright'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const base=(process.env.MOTION_LIVE_BASE||'https://waytoai.cn').replace(/\/$/,'')
const output=process.env.MOTION_LIVE_OUTPUT||'.audit/live-previews';mkdirSync(output,{recursive:true})
const startedAt=new Date().toISOString(),started=performance.now(),expectedLegacyCases=12,results=[],legacyResults=[]
let browser,failure,currentCase,expectedCases=0
function validateCheckCoverage(catalog,baseline){
 // A source router executes its dedicated checks; unknown sources still need
 // explicit baseline actions and cannot inherit another pack's slug handler.
 const builtin=new Set(['velora--magnetic-button','velora--text-reveal','velora--aurora-background','velora--file-drop','fluid--tabs','fluid--dropdown','fluid--slider','libraries--border-beam','libraries--liquid-gooey','libraries--metal-fx'])
 for(const entry of catalog)assert(['magicui','primitives','movin','fancy','kokonut','affectui','smoothui','animata'].includes(entry.pack)||builtin.has(entry.ref)||baseline.report.checks.some(c=>c.ref===entry.ref&&c.steps?.length),'Missing component interaction check: '+entry.ref)
}
try{
 const catalog=selectValidationEntries(JSON.parse(readFileSync('public/motion-prompt/components/catalog.json','utf8')),{kind:'live',refs:process.env.MOTION_LIVE_REFS,planPath:process.env.MOTION_VALIDATION_PLAN})
 const baseline=JSON.parse(readFileSync('scripts/motion-automation/baseline-checks.json','utf8'))
 expectedCases=catalog.length*6
 validateCheckCoverage(catalog,baseline)
 browser=await chromium.launch({headless:true})
 for(const locale of['','/en','/zh-TW'])for(const width of[1280,390]){
  const context=await browser.newContext({viewport:{width,height:844},permissions:['clipboard-write']})
  // Observe successful writes while preserving the real Clipboard API call.
  await observeClipboard(context)
  const page=await context.newPage(),errors=[],foreign=[]
  page.setDefaultNavigationTimeout(60000)
  page.on('request',request=>{if(request.frame().parentFrame()&&/^https?:/.test(request.url())&&new URL(request.url()).origin!==new URL(base).origin)foreign.push(request.url())})
  page.on('pageerror',error=>errors.push(error.message))
  page.on('console',message=>{if(message.type()==='error'&&/Content Security Policy/.test(message.text()))errors.push(message.text().replace(/data:font[^\s"']+/g,'data:font/[redacted]'))})
  for(const entry of catalog){
   const caseStarted=performance.now()
   currentCase={ref:entry.ref,locale:locale||'zh-CN',width}
   const start=errors.length,foreignStart=foreign.length
   await page.goto(base+locale+'/motion-prompt#'+entry.ref,{waitUntil:'domcontentloaded'})
   await page.locator('#detail[open]').waitFor()
   const frame=page.frameLocator('#detail iframe'),html=frame.locator('html')
   try{await frame.locator('body[data-sample="'+entry.slug+'"] #root main').waitFor({timeout:20000})}catch(error){
    const frames=await Promise.all(page.frames().map(async f=>({url:f.url(),body:await f.locator('body').innerText({timeout:1000}).catch(()=>'<unavailable>')})))
    writeFileSync(output+'/failure.json',JSON.stringify({ref:entry.ref,locale,width,errors,frames},null,2));await page.screenshot({path:output+'/failure.png'});throw error
   }
   assert.equal(await html.getAttribute('data-preview-status'),'ready',entry.ref)
   assert.equal(await page.locator('#detail iframe').getAttribute('sandbox'),'allow-scripts')
   const fonts=await frame.locator('body').evaluate(async()=>{await document.fonts.ready;await document.fonts.load('12px Inter');return [...document.fonts].filter(f=>f.family==='Inter').map(f=>f.status)})
   assert(fonts.length&&fonts.every(status=>status==='loaded'),entry.ref+' Inter font')
   if(entry.pack==='magicui'||entry.pack==='primitives')await checkExtra(page,frame,entry)
   if(['movin','fancy','kokonut','affectui','smoothui','animata'].includes(entry.pack))await checkDaily(page,frame,entry)
   const check=baseline.report.checks.find(c=>c.ref===entry.ref)
   if(check)for(const step of check.steps){await frame.locator(step.selector).click();const target=frame.locator(step.expect.selector);if(step.expect.textIncludes)await target.filter({hasText:step.expect.textIncludes}).waitFor();if(step.expect.attribute){for(let i=0;i<50;i++){if(await target.getAttribute(step.expect.attribute)===String(step.expect.value))break;await page.waitForTimeout(100)}assert.equal(await target.getAttribute(step.expect.attribute),String(step.expect.value))}}
   if(entry.slug==='magnetic-button'){await frame.locator('[data-slot=magnetic-button]').click();await frame.locator('.demo-note').filter({hasText:'Clicked 1'}).waitFor()}
   if(entry.slug==='text-reveal')await frame.locator('.reveal-scroll').evaluate(el=>{el.scrollTop=el.scrollHeight/2})
   if(entry.slug==='tabs'){await frame.locator('[role=tab]').nth(1).click();assert.equal(await frame.locator('[role=tab]').nth(1).getAttribute('aria-selected'),'true')}
   if(entry.slug==='dropdown'){await frame.locator('[aria-haspopup=menu]').click();await frame.locator('[role=menuitemradio]').filter({hasText:'Recent activity'}).click();await frame.locator('[aria-haspopup=menu]').filter({hasText:'Recent activity'}).waitFor()}
   if(entry.slug==='slider'){const slider=frame.locator('[role=slider]').first(),before=await slider.getAttribute('aria-valuenow');await slider.press('ArrowRight');assert.notEqual(await slider.getAttribute('aria-valuenow'),before)}
   if(entry.slug==='liquid-gooey'){await frame.locator('.menu-toggle').click();assert.equal(await frame.locator('.menu-toggle').getAttribute('aria-expanded'),'true')}
   if(entry.slug==='metal-fx'){await frame.locator('.metal-button').click();await frame.locator('.demo-note').filter({hasText:'Clicked 1'}).waitFor()}
   if(entry.slug==='file-drop'){
    const input=frame.locator('input[type=file]');await input.focus();const event=page.waitForEvent('filechooser');await input.press('Enter');await(await event).setFiles({name:'live-check.txt',mimeType:'text/plain',buffer:Buffer.from('local')});await frame.locator('li').filter({hasText:'live-check.txt'}).waitFor()
    const label=frame.locator('[data-slot=file-drop] label'),data=await label.evaluateHandle(()=>{const dt=new DataTransfer();dt.items.add(new File(['drop'],'drop.txt'));return dt})
    await label.dispatchEvent('dragover',{dataTransfer:data});assert.match(await label.textContent(),/Drop to upload/);await label.dispatchEvent('drop',{dataTransfer:data});await frame.locator('li').filter({hasText:'drop.txt'}).waitFor()
   }
   for(const [button,text]of[['#d-copy-prompt',await page.locator('#d-prompt').textContent()],['#d-copy-code',null]]){
    await page.evaluate(()=>{window.__writtenText=null});await page.locator(button).click();await page.waitForFunction(()=>typeof window.__writtenText==='string').catch(async error=>{writeFileSync(output+'/copy-failure.json',JSON.stringify({ref:entry.ref,locale,width,button,error:await page.evaluate(()=>window.__copyError)},null,2));await page.screenshot({path:output+'/copy-failure.png'});throw error})
    const copied=await page.evaluate(()=>window.__writtenText);if(text!==null)assert.equal(copied,text);else {assert(copied.includes(entry.source.upstreamRef)&&copied.includes('===== package.json ====='));assert.equal(copied,readFileSync('public'+entry.codeUrl,'utf8'),'Native copied code equals the complete current reference')}
   }
   assert.equal(await page.locator('#d-body > #d-source:last-child a').count(),2)
   if(await page.locator('#d-play').getAttribute('aria-pressed')==='true')await page.locator('#d-play').click();await frame.locator('html.paused').waitFor();await page.locator('#d-play').click()
   await page.emulateMedia({reducedMotion:'reduce'});await frame.locator('html[data-static=true]').waitFor()
   if(['toolbar-dynamic','toolbar-expandable','progressive-blur'].includes(entry.slug)){await page.locator('#detail iframe').scrollIntoViewIfNeeded();await checkReduced(page,frame,entry.slug)}

   if(entry.slug==='file-drop'){await frame.locator('input').setInputFiles({name:'reduced.txt',mimeType:'text/plain',buffer:Buffer.from('x')});await frame.locator('li').filter({hasText:'reduced.txt'}).waitFor()}
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.locator('#detail iframe').scrollIntoViewIfNeeded();
   if(entry.slug==='toolbar-expandable'){
    await frame.getByRole('button',{name:'Documents',exact:true}).click();
    let opacity=0;for(let i=0;i<30;i++){opacity=await frame.getByText('Project_Proposal.pdf').evaluate(el=>{let v=1;for(;el;el=el.parentElement)v*=+getComputedStyle(el).opacity;return v});if(opacity>0.99)break;await page.waitForTimeout(50)}
    assert(opacity>0.99,'Tool content resumes after pause and reduced motion')
   }
   await page.locator('#detail iframe').scrollIntoViewIfNeeded();await page.waitForTimeout(250)
   await page.screenshot({path:`${output}/${entry.ref}-${locale.replaceAll('/','')||'cn'}-${width}.png`})
   assert.deepEqual(errors.slice(start),[],entry.ref+' page/CSP errors')
   assert.deepEqual(foreign.slice(foreignStart),[],entry.ref+' external preview requests')
   results.push({ref:entry.ref,locale:locale||'zh-CN',width,fonts:'loaded',status:'passed',durationMs:Math.round(performance.now()-caseStarted)});console.log('Live preview passed: '+entry.ref+' '+(locale||'zh-CN')+' '+width)
  }
  for(const ref of['lp--magnetic-button','web-motion--blur-up-gallery']){
   const caseStarted=performance.now()
   currentCase={ref,locale:locale||'zh-CN',width,legacy:true}
   await page.goto(base+locale+'/motion-prompt#'+ref);await page.locator('#detail[open] #d-name').waitFor();assert.equal(await page.locator('#d-body > #d-source:last-child').count(),1)
   if(ref.startsWith('web-motion')){await page.frameLocator('#detail iframe').locator('body').waitFor();assert(!page.frames().some(f=>f.url().startsWith('chrome-error:')))}
   const codeUrl=await page.evaluate(ref=>window.MP_CATALOG.elements.find(e=>e.ref===ref).codeUrl,ref)
   for(const [button,expected]of[['#d-copy-prompt',await page.locator('#d-prompt').textContent()],['#d-copy-code',readFileSync('public'+codeUrl,'utf8')]]){
    await page.evaluate(()=>{window.__writtenText=null});await page.locator(button).click();await page.waitForFunction(()=>typeof window.__writtenText==='string').catch(async error=>{writeFileSync(output+'/legacy-copy-failure.json',JSON.stringify({ref,locale,width,button,error:await page.evaluate(()=>({copy:window.__copyError,write:window.__copyWrite,focus:document.hasFocus(),active:navigator.userActivation.isActive})),button:await page.locator(button).textContent()},null,2));await page.screenshot({path:output+'/legacy-copy-failure.png'});throw error});assert.equal(await page.evaluate(()=>window.__writtenText),expected)
   }
   legacyResults.push({ref,locale:locale||'zh-CN',width,status:'passed',durationMs:Math.round(performance.now()-caseStarted)});console.log('Legacy copy passed: '+ref+' '+(locale||'zh-CN')+' '+width)
  }
  await context.close()
 }
 assert.equal(results.length,expectedCases,'Every selected component combination must finish')
 assert.equal(legacyResults.length,expectedLegacyCases,'Every legacy combination must finish')
 console.log(`Live checks passed: ${results.length} component/locale/viewport combinations`)
}catch(error){failure=String(error);throw error}
finally{writeFileSync(output+'/results.json',JSON.stringify({base,startedAt,checkedAt:new Date().toISOString(),durationMs:Math.round(performance.now()-started),workers:1,expectedCases,expectedLegacyCases,status:!failure&&results.length===expectedCases&&legacyResults.length===expectedLegacyCases?'passed':'failed',...(failure?{failure,currentCase}:{}),results,legacy:legacyResults},null,2));await browser?.close()}
