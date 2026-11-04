import {afterAll,afterEach,beforeAll,expect,it} from 'vitest'
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {build} from 'esbuild'
import {chromium} from 'playwright'

it('validates measured water, vote and SVG geometry rather than accepting text-only state',async()=>{
 expect(existsSync(new URL('./animata-checks.mjs',import.meta.url)),'Real Animata geometry checks must exist').toBe(true)
 const {assertWaterLevel,assertVoteGeometry,assertRingGeometry}=await import('./animata-checks.mjs')
 expect(()=>assertWaterLevel({level:50,total:100},.5)).not.toThrow()
 expect(()=>assertWaterLevel({level:37.5,total:100},.5)).toThrow()
 const votes=[{ratio:.4,opacity:1},{ratio:.2,opacity:1},{ratio:1/15,opacity:1}]
 expect(()=>assertVoteGeometry(votes,[12,6,2])).not.toThrow()
 expect(()=>assertVoteGeometry(votes.map(x=>({...x,ratio:.3})),[12,6,2])).toThrow()
 expect(()=>assertVoteGeometry(votes.map(x=>({...x,opacity:0})),[12,6,2])).toThrow()
 const rings=[80,35,95].map(progress=>({radius:20,dash:2*Math.PI*20*(1-progress/100),stroke:'rgb(255, 0, 0)',width:9,opacity:1}))
 expect(()=>assertRingGeometry(rings,[80,35,95])).not.toThrow()
 expect(()=>assertRingGeometry(rings.map(x=>({...x,dash:0})),[80,35,95])).toThrow()
 expect(()=>assertRingGeometry(rings.map(x=>({...x,stroke:'none'})),[80,35,95])).toThrow()
})

it('rejects a center-clustered clock face and clipped hands even when clock labels are correct',async()=>{
 const {assertClockFaceGeometry}=await import('./animata-checks.mjs')
 const valid={face:{left:0,top:0,right:72,bottom:72,width:72,height:72},ticks:Array.from({length:12},(_,index)=>({width:2,height:6,radius:28.08,angle:index*30})),hands:Array.from({length:3},()=>({left:34,top:10,right:38,bottom:36,width:4,height:26}))}
 expect(()=>assertClockFaceGeometry(valid)).not.toThrow()
 expect(()=>assertClockFaceGeometry({...valid,ticks:valid.ticks.map(tick=>({...tick,radius:9.2}))})).toThrow()
 expect(()=>assertClockFaceGeometry({...valid,ticks:valid.ticks.map(tick=>({...tick,angle:0}))})).toThrow()
 expect(()=>assertClockFaceGeometry({...valid,hands:valid.hands.map(hand=>({...hand,top:-10}))})).toThrow()
})

// Exercise the actual imported ReminderScheduler, not a separately modeled toggle.
// The unchanged production clock starts paused so native input can deterministically
// reach the real first-100ms window without changing timers or forging state.
let reminderBrowser,reminderPage,reminderBundle
const week=['Mo','Tu','We','Th','Fr','Sa','Su']
const initialDays=[true,false,true,false,false,true,false]
const repeatDays=[false,false,false,true,true,false,true]
beforeAll(async()=>{
 const source=`import React,{useState} from 'react';import {createRoot} from 'react-dom/client';import ReminderScheduler from '@animata/animata/card/reminder-scheduler';function App(){const[repeating,setRepeating]=useState(false),[frequency,setFrequency]=useState('Weekly');return <main className="animata-shell"><div className="daily-stage animata-stage"><div className="animata-reminder"><ReminderScheduler isRepeating={repeating} toggleRepeating={()=>setRepeating(x=>!x)} repeatInterval={frequency} setRepeatInterval={setFrequency} daysOfWeek={['Mo','Tu','We','Th','Fr','Sa','Su']}/></div></div></main>}createRoot(document.getElementById('root')).render(<App/>);`
 reminderBundle=(await build({stdin:{contents:source,loader:'tsx',resolveDir:process.cwd()},bundle:true,write:false,format:'iife',jsx:'automatic',legalComments:'none',define:{'process.env.NODE_ENV':'"production"'},alias:{'@animata':resolve('scripts/vendor/motion-components/animata')}})).outputFiles[0].text
 reminderBrowser=await chromium.launch()
})
afterEach(async context=>{
 if(reminderPage&&(context.task.result?.state==='fail'||process.env.ANIMATA_REMINDER_TEST_OUTPUT)){
  const out=process.env.ANIMATA_REMINDER_TEST_OUTPUT||'.audit/animata-reminder-native-failure',name=context.task.name.replace(/[^a-z0-9]+/gi,'-').slice(0,160)
  mkdirSync(out,{recursive:true});await reminderPage.screenshot({path:out+'/'+name+'.png'}).catch(()=>{})
  const trace=await reminderPage.frameLocator('iframe').locator('html').evaluate(()=>({trace:window.__reminderTrace,clock:performance.now(),native:window.__reminderNativeNow(),body:document.body.innerHTML})).catch(error=>({error:String(error)}))
  trace.testState=context.task.result?.state
  writeFileSync(out+'/'+name+'.json',JSON.stringify(trace,null,2))
 }
 await reminderPage?.close();reminderPage=null
})
afterAll(async()=>{await reminderBrowser?.close()})
async function reminderFixture(){
 reminderPage=await reminderBrowser.newPage({viewport:{width:800,height:600}})
 await reminderPage.setContent('<iframe sandbox="allow-scripts" style="width:400px;height:360px;border:0"></iframe>')
 const clock=readFileSync('scripts/data/preview-clock.js','utf8'),style=readFileSync('public/motion-prompt/components/preview.css','utf8')
 await reminderPage.locator('iframe').evaluate((el,{clock,style})=>{el.srcdoc='<!doctype html><html><head><style>'+style+'</style><script>window.__reminderNativeNow=performance.now.bind(performance);window.__reminderTrace=[];function snap(type,event){window.__reminderTrace.push({type,native:window.__reminderNativeNow(),clock:performance.now(),key:event?.key,trusted:event?.isTrusted,target:event?.target?.getAttribute?.("aria-label"),repeating:document.querySelector("input[type=checkbox]")?.checked,days:[...document.querySelectorAll("button[aria-pressed]")].map(e=>e.getAttribute("aria-pressed")==="true")})}for(const name of["keydown","keyup","click","change"])document.addEventListener(name,e=>{snap(name,e);queueMicrotask(()=>snap(name+"-after",e))},true);new MutationObserver(()=>snap("aria-mutation")).observe(document,{subtree:true,attributes:true,attributeFilter:["aria-pressed"]});</script><script>'+clock+'</script></head><body><div id="root"></div></body></html>'},{clock,style})
 const frame=await reminderPage.locator('iframe').elementHandle(),child=await frame.contentFrame();await child.addScriptTag({content:reminderBundle})
 const f=reminderPage.frameLocator('iframe');await f.getByRole('button',{name:'Tu',exact:true}).waitFor()
 expect(await f.locator('html').evaluate(()=>performance.now())).toBe(0)
 return f
}
async function days(f){return Promise.all(week.map(async name=>(await f.getByRole('button',{name,exact:true}).getAttribute('aria-pressed'))==='true'))}
async function resumePastInitialization(f){
 await reminderPage.locator('iframe').evaluate(el=>el.contentWindow.postMessage({type:'mp-lucian-play',playing:true,reducedMotion:false},'*'))
 await expect.poll(()=>f.locator('html').evaluate(()=>performance.now()),{timeout:2000}).toBeGreaterThan(220)
}
it('paints the supplied weekday state correctly before the first preview-clock tick',async()=>{
 const f=await reminderFixture();expect(await days(f)).toEqual(initialDays)
})
it('keeps a real early native weekday choice and repeat preset after the old initialization deadline',async()=>{
 const f=await reminderFixture(),repeat=f.getByRole('checkbox',{name:'Toggle repeating reminder',exact:true}),tu=f.getByRole('button',{name:'Tu',exact:true})
 await repeat.press('Space');await f.getByRole('combobox').selectOption('Monthly')
 const before=(await tu.getAttribute('aria-pressed'))==='true';await tu.press('Space')
 expect((await tu.getAttribute('aria-pressed'))==='true').toBe(!before)
 await resumePastInitialization(f)
 const expected=[...repeatDays];expected[1]=!before
 expect(await days(f)).toEqual(expected)
 expect(await repeat.isChecked()).toBe(true);expect(await f.getByRole('combobox').inputValue()).toBe('Monthly')
 const events=await f.locator('html').evaluate(()=>window.__reminderTrace)
 expect(events.some(event=>event.type==='keydown'&&event.key===' '&&event.trusted&&event.target==='Tu'&&event.clock===0)).toBe(true)
})
it('preserves real early native weekday input and DOM identity through native reduced-motion switching',async()=>{
 const f=await reminderFixture(),tu=f.getByRole('button',{name:'Tu',exact:true}),handle=await tu.elementHandle()
 await f.getByRole('checkbox',{name:'Toggle repeating reminder',exact:true}).press('Space')
 const before=(await tu.getAttribute('aria-pressed'))==='true';await tu.press('Space')
 await reminderPage.emulateMedia({reducedMotion:'reduce'})
 const expected=[...repeatDays];expected[1]=!before
 expect(await days(f)).toEqual(expected);expect(await handle.evaluate(el=>el.isConnected)).toBe(true)
 await resumePastInitialization(f);expect(await days(f)).toEqual(expected)
})
it('measures actual relative clock rotation with atomic settled samples and natural minute advancement',async()=>{
 const {assertRelativeClockShift}=await import('./animata-checks.mjs')
 expect(()=>assertRelativeClockShift({actual:329.98,target:330,minuteTarget:180},{actual:240.49,target:240.5,minuteTarget:186})).not.toThrow()
 expect(()=>assertRelativeClockShift({actual:179.5,target:539.5,minuteTarget:534},{actual:90,target:90,minuteTarget:180})).not.toThrow()
 expect(()=>assertRelativeClockShift({actual:329.14,target:330,minuteTarget:180},{actual:240.5,target:240.5,minuteTarget:186})).toThrow(/baseline/i)
 expect(()=>assertRelativeClockShift({actual:330,target:330,minuteTarget:180},{actual:242.5,target:242.5,minuteTarget:186})).toThrow(/90/)
 expect(()=>assertRelativeClockShift({actual:330,target:330,minuteTarget:180},{actual:242.5,target:240.5,minuteTarget:186})).toThrow(/settle/i)
})
