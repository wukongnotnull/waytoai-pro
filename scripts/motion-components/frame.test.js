import {it,expect} from 'vitest'
import {JSDOM} from 'jsdom'
import {readFileSync} from 'node:fs'
it('resumes only animations it paused when reduced motion ends, including DOM-driven animation creation',async()=>{
 const dom=new JSDOM('<html><body></body></html>',{runScripts:'outside-only',url:'https://example.invalid/?interactive=1'})
 const w=dom.window,listeners=[]
 const media={matches:false,addEventListener(type,fn){listeners.push(fn)}}
 w.matchMedia=()=>media
 const owned={playState:'running',pause(){this.playState='paused'},play(){this.playState='running'}}
 const intrinsic={playState:'paused',pause(){this.playState='paused'},play(){this.playState='running'}}
 w.document.getAnimations=()=>[owned,intrinsic]
 w.eval(readFileSync('scripts/motion-components/frame.js','utf8'))
 media.matches=true;listeners.forEach(fn=>fn())
 w.document.body.style.opacity='1';await new Promise(r=>setTimeout(r,0))
 expect(owned.playState).toBe('paused')
 media.matches=false;listeners.forEach(fn=>fn())
 await new Promise(r=>setTimeout(r,0))
 expect(owned.playState).toBe('running')
 expect(intrinsic.playState).toBe('paused')
 dom.window.close()
})
it('holds newly created native animations while paused even without another DOM mutation',async()=>{
 const dom=new JSDOM('<html class="paused"><body><span></span></body></html>',{runScripts:'outside-only',url:'https://example.invalid/?interactive=1'})
 const w=dom.window,animations=[]
 w.matchMedia=()=>({matches:false,addEventListener(){}})
 w.document.getAnimations=()=>animations
 w.Element.prototype.animate=function(){const animation={playState:'running',pause(){this.playState='paused'},play(){this.playState='running'}};animations.push(animation);return animation}
 w.eval(readFileSync('scripts/motion-components/frame.js','utf8'))
 const animation=w.document.querySelector('span').animate([],1000)
 expect(animation.playState).toBe('paused')
 w.document.documentElement.classList.remove('paused');await new Promise(r=>setTimeout(r,0))
 expect(animation.playState).toBe('running')
 dom.window.close()
})
it.each(['play','startTime'])('keeps later native %s starts paused, including Motion transform animations',async mode=>{
 const dom=new JSDOM('<html class="paused"><body></body></html>',{runScripts:'outside-only',url:'https://example.invalid/?interactive=1'})
 const w=dom.window,animations=[]
 w.matchMedia=()=>({matches:false,addEventListener(){}})
 w.Animation=class{constructor(){this.playState='idle';animations.push(this)}get startTime(){return this._start}set startTime(value){this._start=value;this.playState='running'}pause(){this.playState='paused'}play(){this.playState='running'}}
 w.document.getAnimations=()=>animations
 w.eval(readFileSync('scripts/motion-components/frame.js','utf8'))
 const animation=new w.Animation()
 if(mode==='play')animation.play();else animation.startTime=123
 expect(animation.playState).toBe('paused')
 w.document.documentElement.classList.remove('paused');await new Promise(r=>setTimeout(r,0))
 expect(animation.playState).toBe('running')
 dom.window.close()
})

it('maps numeric starts through the installed preview clock and preserves standalone native starts',()=>{
 const dom=new JSDOM('<html><body></body></html>',{runScripts:'outside-only',url:'https://example.invalid/?interactive=1'}),w=dom.window
 w.matchMedia=()=>({matches:false,addEventListener(){}});w.document.getAnimations=()=>[]
 w.Animation=class{get startTime(){return this._start}set startTime(value){this._start=value}play(){}}
 w.eval(readFileSync('scripts/motion-components/frame.js','utf8'))
 try{
  const animation=new w.Animation();animation.startTime=123;expect(animation.startTime).toBe(123)
  w.MP_PREVIEW_CLOCK={toNativeTime:value=>Number.isFinite(value)?value+500:value}
  animation.startTime=123;expect(animation.startTime).toBe(623)
  animation.startTime=null;expect(animation.startTime).toBe(null)
 }finally{dom.window.close()}
})
