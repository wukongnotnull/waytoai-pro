import {it,expect} from 'vitest'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=p=>readFileSync(new URL('../../../public/motion-prompt/'+p,import.meta.url),'utf8')
function load(){let img;const window={};class Image{constructor(){img=this}set src(v){this.url=v}}const context=vm.createContext({window,Image,Promise,Math});vm.runInContext(read('assets/character.js'),context);return {api:window.MP_CHARACTER,img}}
it('selects all six supplied views from the relative camera angle',()=>{const {api}=load();expect([0,Math.PI/4,Math.PI/2,Math.PI,-Math.PI/2,-Math.PI/4].map(a=>api.viewAt(a))).toEqual([0,1,2,3,4,5]);expect(api.viewAt(Math.PI*2)).toBe(0);expect(api.viewAt(-Math.PI)).toBe(3)})
it('preserves the vector fallback until the image loads and anchors transparent sprites at the feet',async()=>{const {api,img}=load();const calls=[];const ctx={save(){calls.push('save')},restore(){calls.push('restore')},scale(...a){calls.push(['scale',...a])},translate(){},drawImage(...a){calls.push(['draw',...a])},imageSmoothingEnabled:false};expect(api.draw(ctx,50,{})).toBe(false);expect(calls).toEqual([]);img.naturalWidth=1536;img.naturalHeight=1024;img.onload();await api.ready;expect(api.draw(ctx,50,{viewAngle:Math.PI})).toBe(true);expect(calls[0]).toBe('save');expect(calls.at(-1)).toBe('restore');expect(calls).toContainEqual(['scale',1,-1]);const draw=calls.find(a=>a[0]==='draw');expect(draw.at(-1)).toBeCloseTo(1.79);expect(draw.at(-3)).toBeCloseTo(-1.79)})
it('runs every camera cell with the character hook and preserves all original time slices',()=>{
  const calls=[]
  function ctx(){return new Proxy({measureText:()=>({width:40}),getImageData:()=>({data:new Uint8ClampedArray(640*360*4)}),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})}, {get(o,k){return k in o?o[k]:(()=>{})},set(o,k,v){o[k]=v;return true}})}
  const window={MP_CHARACTER:{draw:(k,s,o)=>{calls.push(o);return true}}}
  const context=vm.createContext({window,Image:class {set src(v){}},document:{createElement:()=>({getContext:ctx})}})
  vm.runInContext(read('assets/scene.js'),context)
  vm.runInContext(read('assets/runtime.js'),context);context.MotionPrompt=window.MotionPrompt
  for(const pack of ['camera','camera2']){vm.runInContext(read('packs/'+pack+'/pack.js'),context);expect(window.MotionPrompt.packs[pack].cells).toHaveLength(24);for(const cell of window.MotionPrompt.packs[pack].cells)for(const u of [0,.9,2.2,4.3])expect(()=>cell(ctx(),640,360,u)).not.toThrow()}
  expect(calls.some(o=>o.heading===Math.PI)).toBe(true)
  expect(calls.some(o=>o.viewAngle>0.3)).toBe(true)
  expect(calls.some(o=>o.viewAngle<-.3)).toBe(true)
})
it('resolves image failures without disabling the original drawing path',async()=>{const {api,img}=load();img.onerror();expect(await api.ready).toBe(false);expect(api.draw({},1,{})).toBe(false)})
