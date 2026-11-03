import {it,expect} from 'vitest'
import {readFileSync} from 'node:fs'
import {JSDOM} from 'jsdom'
import {renderMotionPromptBody} from './build-landing.js'
const root=new URL('../../../public/motion-prompt/',import.meta.url)
const read=name=>readFileSync(new URL('assets/'+name+'.js',root),'utf8')
function fixture(clipboard){
 const dom=new JSDOM('<html lang="en"><body>'+renderMotionPromptBody('en').html+'</body></html>',{url:'https://waytoai.cn/en/motion-prompt#primitives--toolbar-dynamic',runScripts:'outside-only',pretendToBeVisual:true}),w=dom.window
 w.matchMedia=()=>({matches:false,addEventListener(){}});w.requestAnimationFrame=()=>0;w.HTMLElement.prototype.scrollIntoView=()=>{};w.HTMLCanvasElement.prototype.getContext=()=>({});w.IntersectionObserver=class{observe(){}disconnect(){}}
 w.Blob=Blob;w.ClipboardItem=class{constructor(data){this.data=data}}
 Object.defineProperty(w.navigator,'clipboard',{value:clipboard})
 let resolve,reject;w.fetch=()=>new Promise((a,b)=>{resolve=a;reject=b})
 for(const name of ['catalog','lucian-catalog','components-catalog','adapter','sorting','popularity','taxonomy-data','taxonomy','runtime','lucian','playback','site'])w.eval(read(name))
 return {dom,w,resolve:text=>resolve({ok:true,text:async()=>text}),reject:error=>reject(error),button:w.document.querySelector('#d-copy-code')}
}
it('starts the real clipboard write synchronously before the code fetch resolves',async()=>{
 let items,copied;const f=fixture({async write(value){items=value;copied=await(await value[0].data['text/plain']).text()}})
 try{f.button.click();expect(items).toHaveLength(1);f.resolve('complete named source files');await new Promise(r=>setTimeout(r,0));expect(copied).toBe('complete named source files');expect(f.button.textContent).toBe('Copied')}finally{f.dom.window.close()}
})
it('uses the existing actual text-copy fallback if item writing is rejected',async()=>{
 let attempts=0,copied;const f=fixture({async write(){attempts++;throw new Error('unsupported item')},async writeText(text){copied=text}})
 try{f.button.click();f.resolve('fallback source');await new Promise(r=>setTimeout(r,0));expect(attempts).toBe(1);expect(copied).toBe('fallback source');expect(f.button.textContent).toBe('Copied')}finally{f.dom.window.close()}
})
it('reports failed fetching instead of successful copying',async()=>{
 const f=fixture({async write(items){await items[0].data['text/plain']},async writeText(){throw new Error('No code')}})
 try{f.button.click();f.reject(new Error('network failed'));await new Promise(r=>setTimeout(r,0));expect(f.button.textContent).toBe('Could not copy')}finally{f.dom.window.close()}
})
