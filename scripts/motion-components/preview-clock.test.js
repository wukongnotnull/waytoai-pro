import {it,expect} from 'vitest'
import {JSDOM} from 'jsdom'
import {readFileSync} from 'node:fs'

it('maps virtual animation starts across loading and pause gaps without changing nonnumeric or absent timelines',()=>{
 const dom=new JSDOM('<html><body></body></html>',{runScripts:'outside-only'}),w=dom.window,queue=[]
 let nativeTime=1000
 Object.defineProperty(w.performance,'now',{configurable:true,value:()=>nativeTime})
 Object.defineProperty(w.document,'timeline',{configurable:true,value:{get currentTime(){return nativeTime}}})
 w.requestAnimationFrame=fn=>queue.push(fn)
 w.document.getAnimations=()=>[]
 w.eval(readFileSync('scripts/data/preview-clock.js','utf8'))
 try{
  const convert=w.MP_PREVIEW_CLOCK.toNativeTime
  expect(convert(0)).toBe(1000)
  nativeTime=1400 // actual load/pause time advances while the preview is held
  expect(w.performance.now()).toBe(0);expect(convert(0)).toBe(1400)
  w.dispatchEvent(new w.MessageEvent('message',{source:w,data:{type:'mp-lucian-play',playing:true}}))
  nativeTime=1416;queue.shift()()
  expect(w.performance.now()).toBe(16);expect(convert(8)).toBe(1408)
  expect(convert(null)).toBe(null);expect(convert(undefined)).toBe(undefined);expect(convert(Infinity)).toBe(Infinity)
  Object.defineProperty(w.document,'timeline',{configurable:true,value:undefined})
  expect(convert(12)).toBe(12)
 }finally{dom.window.close()}
})
