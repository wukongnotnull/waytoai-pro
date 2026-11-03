// Actual EmailDraft with native browser selection/input. No RAF, value,
// selection, or input-event API is replaced to manufacture a terminal state.
import {afterAll,afterEach,beforeAll,expect,it} from 'vitest'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {build} from 'esbuild'
import {chromium} from 'playwright'

const generated='Ari Chen: local notes are ready.',replacement='Edited locally for Ari.'
let browser,page,bundle,clock
beforeAll(async()=>{
 const output=await build({stdin:{contents:`import React from 'react';import{createRoot}from'react-dom/client';import{EmailDraft}from'./scripts/vendor/motion-components/affectui/components/email-draft-clean.tsx';function Demo(){const[sent,setSent]=React.useState('');return <><EmailDraft contacts={[{name:'Ari Chen',email:'ari@example.com'}]} tones={[{id:'short',label:'Short',body:contact=>contact.name+': local notes are ready.'}]} attachment={null} link={{label:'Review notes',href:'#local-notes'}} onSend={email=>setSent(email.body)}/><output id="sent-body">{sent}</output></>}createRoot(document.getElementById('root')).render(<Demo/>);`,resolveDir:process.cwd(),loader:'tsx'},bundle:true,write:false,minify:true,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'}})
 bundle=Buffer.from(output.outputFiles[0].contents).toString('base64')
 clock=Buffer.from(readFileSync('public/motion-prompt/lucian/clock.js')).toString('base64')
 browser=await chromium.launch()
})
afterEach(async()=>{await page?.close()})
afterAll(async()=>{await browser?.close()})

async function fixture({frozen=false,selectBeforeFrame=false}={}){
 page=await browser.newPage({viewport:{width:800,height:650},reducedMotion:frozen?'reduce':'no-preference',permissions:[]})
 await page.setContent('<iframe sandbox="allow-scripts" style="width:600px;height:500px;border:0"></iframe>')
 await page.locator('iframe').evaluate((iframe,{bundle,clock,frozen,selectBeforeFrame})=>{
  const observer=`window.emailInputEvents=[];document.addEventListener('input',event=>{if(event.target.matches('textarea'))window.emailInputEvents.push({trusted:event.isTrusted,type:event.inputType,value:event.target.value})});if(${selectBeforeFrame}){const focus=event=>{if(!event.target.matches('textarea'))return;document.removeEventListener('focusin',focus);queueMicrotask(()=>{const el=event.target,selected=document.execCommand('selectAll');window.emailSelection={selected,before:{start:el.selectionStart,end:el.selectionEnd,value:el.value}};requestAnimationFrame(()=>{window.emailSelection.after={start:el.selectionStart,end:el.selectionEnd,value:el.value};document.documentElement.dataset.selectionReady='true'})})};document.addEventListener('focusin',focus)}`
  iframe.srcdoc='<!doctype html><style>body{margin:12px;font:13px Arial}</style><div id="root"></div>'+(frozen?'<script src="data:text/javascript;base64,'+clock+'"></script>':'')+'<script>'+observer+'</script><script src="data:text/javascript;base64,'+bundle+'"></script>'
 },{bundle,clock,frozen,selectBeforeFrame})
 const frame=page.frameLocator('iframe')
 await frame.getByRole('button',{name:'Edit text',exact:true}).waitFor()
 return frame
}

async function evidence(frame,name){
 const state=await frame.locator('html').evaluate(()=>({selection:window.emailSelection??null,inputEvents:window.emailInputEvents,activeTag:document.activeElement?.tagName,body:document.querySelector('.ui-edc__text')?.textContent??null,value:document.querySelector('textarea')?.value??null,caret:document.querySelector('textarea')?{start:document.querySelector('textarea').selectionStart,end:document.querySelector('textarea').selectionEnd}:null,paused:document.documentElement.classList.contains('paused')}))
 if(process.env.MOTION_EMAIL_EDITING_OUTPUT){mkdirSync(process.env.MOTION_EMAIL_EDITING_OUTPUT,{recursive:true});writeFileSync(resolve(process.env.MOTION_EMAIL_EDITING_OUTPUT,name+'.json'),JSON.stringify(state,null,2));await page.screenshot({path:resolve(process.env.MOTION_EMAIL_EDITING_OUTPUT,name+'.png')})}
 return state
}

it('does not let a queued focus frame replace a native select-all before real input',async()=>{
 const frame=await fixture({selectBeforeFrame:true})
 await frame.getByRole('button',{name:'Edit text',exact:true}).click()
 await frame.locator('html[data-selection-ready=true]').waitFor()
 const edit=frame.getByRole('textbox',{name:'Email text',exact:true})
 const selected=await edit.evaluate(()=>window.emailSelection)
 expect(selected.selected).toBe(true)
 expect(selected.before).toEqual({start:0,end:generated.length,value:generated})
 await page.keyboard.insertText(replacement)
 const observed=await evidence(frame,'native-selection-after-pending-frame')
 expect(observed.inputEvents.at(-1)?.trusted).toBe(true)
 expect(await edit.inputValue()).toBe(replacement)
 expect(selected.after).toEqual({start:0,end:generated.length,value:generated})
 await edit.press('Escape')
 expect(await frame.locator('.ui-edc__text').innerText()).toBe(replacement+' Review notes')
})

it.each([false,true])('sets the initial caret only on entering editing and preserves subsequent native caret input (frozen=%s)',async frozen=>{
 const frame=await fixture({frozen})
 await frame.getByRole('button',{name:'Edit text',exact:true}).click()
 const edit=frame.getByRole('textbox',{name:'Email text',exact:true})
 expect(await edit.evaluate(el=>({active:document.activeElement===el,start:el.selectionStart,end:el.selectionEnd}))).toEqual({active:true,start:generated.length,end:generated.length})
 await edit.press('Home')
 await page.keyboard.insertText('Local: ')
 expect(await edit.inputValue()).toBe('Local: '+generated)
 expect(await edit.evaluate(el=>({start:el.selectionStart,end:el.selectionEnd}))).toEqual({start:7,end:7})
 await edit.press('Escape')
 await frame.getByRole('button',{name:'Edit text',exact:true}).click()
 expect(await edit.evaluate(el=>({active:document.activeElement===el,start:el.selectionStart,end:el.selectionEnd}))).toEqual({active:true,start:generated.length+7,end:generated.length+7})
 await edit.press('ControlOrMeta+A')
 await page.keyboard.insertText(replacement)
 expect(await edit.inputValue()).toBe(replacement)
 if(frozen){
  expect(await frame.locator('html').evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true)
  expect(await frame.locator('html').getAttribute('class')).toContain('paused')
  await edit.press('Control+Enter')
  await expect.poll(()=>frame.locator('.ui-edc').getAttribute('data-phase')).toBe('sent')
  expect(await frame.locator('#sent-body').innerText()).toBe(replacement+' Review notes: #local-notes')
  await frame.getByRole('button',{name:'Undo',exact:true}).click()
  await frame.getByRole('button',{name:'Discard',exact:true}).click()
  await frame.getByRole('button',{name:'Undo',exact:true}).click()
  expect(await frame.locator('.ui-edc__text').innerText()).toBe(replacement+' Review notes')
 }
 await evidence(frame,frozen?'frozen-native-edit-and-double-undo':'native-caret-preserved')
 expect(await page.locator('iframe').getAttribute('sandbox')).toBe('allow-scripts')
})
