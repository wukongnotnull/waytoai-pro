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

it('draws a front-view portrait with cached alpha masks and proportional backlighting', async () => {
  let img, made = 0
  const layers = []
  const document = { createElement(){ made++; const calls=[]; const ctx={drawImage(...args){calls.push(['draw',...args])},fillRect(){calls.push(['fill',this.globalCompositeOperation,this.fillStyle])}}; const layer={getContext:()=>ctx,calls};layers.push(layer);return layer } }
  const window = {}
  class Image { constructor(){img=this} set src(v){} }
  vm.runInContext(read('assets/character.js'), vm.createContext({window,Image,document,Promise,Math}))
  const api=window.MP_CHARACTER, calls=[]
  const ctx={save(){},restore(){},drawImage(...args){calls.push([this.globalAlpha,...args])},globalAlpha:1}
  const options={x:270,y:49,height:430,amount:1,shade:'#33405A',light:'#FFC75A'}
  expect(api.portrait(ctx,options)).toBe(false)
  expect(calls).toHaveLength(0)
  img.onload(); await api.ready
  expect(api.portrait(ctx,options)).toBe(true)
  const original=calls.find(c=>c[1]===img)
  expect(original.slice(2,6)).toEqual([8,40,288,942])
  expect(original.at(-2)/original.at(-1)).toBeCloseTo(288/942)
  expect(original.at(-1)).toBe(430)
  expect(layers.every(layer=>layer.calls.some(c=>c[0]==='fill'&&c[1]==='source-in'))).toBe(true)
  expect(calls.at(-1)[0]).toBeCloseTo(.82)
  const allocations=made
  calls.length=0
  api.portrait(ctx,{...options,amount:0})
  expect(made).toBe(allocations)
  expect(calls).toHaveLength(1)
})

it('uses the portrait in backlighting and rim light, retaining the original figure as a loading fallback', () => {
  const calls=[]
  function ctx(){return new Proxy({measureText:()=>({width:40}),getImageData:()=>({data:new Uint8ClampedArray(576*324*4)}),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})}, {get(o,k){return k in o?o[k]:(()=>{})},set(o,k,v){o[k]=v;return true}})}
  const window={MP_CHARACTER:{portrait:(k,o)=>{calls.push(o);return true}}}
  const context=vm.createContext({window,document:{createElement:()=>({getContext:ctx})}})
  vm.runInContext(read('assets/runtime.js'),context);context.MotionPrompt=window.MotionPrompt
  vm.runInContext(read('packs/photo/pack.js'),context)
  const cells=window.MotionPrompt.packs.photo.cells
  expect(cells).toHaveLength(24)
  for(const cell of cells) for(const u of [0,2.2,4.9]) expect(()=>cell(ctx(),576,324,u)).not.toThrow()
  expect(calls).toHaveLength(6)
  expect(calls.map(o=>o.amount)).toEqual([0,1,0,0,1,0])
  window.MP_CHARACTER.portrait=()=>false
  expect(()=>cells[0](ctx(),576,324,2.2)).not.toThrow()
  const code=read('code/photo--backlighting.txt')
  expect(code).toContain('MP_CHARACTER.portrait')
  expect(code).toContain('/characters/young-man-six-views.webp')
  expect(code).toContain('separate from code MIT')
})

it('uses six-view figures in monochrome and blue-hour photo previews', () => {
  const calls=[]
  const ctx=new Proxy({measureText:()=>({width:40})},{get:(o,k)=>k in o?o[k]:(()=>{}),set:(o,k,v)=>(o[k]=v,true)})
  const window={MP_CHARACTER:{photo:(k,o)=>{calls.push(o);return true},portrait:()=>true}}
  const context=vm.createContext({window,document:{createElement:()=>({getContext:()=>ctx})}})
  vm.runInContext(read('assets/runtime.js'),context); context.MotionPrompt=window.MotionPrompt
  vm.runInContext(read('packs/photo/pack.js'),context)
  const cells=window.MotionPrompt.packs.photo.cells
  cells[7](ctx,576,324,2.2);cells[18](ctx,576,324,2.2)
  expect(calls.map(o=>o.style)).toEqual(['blue','gray'])
})

it('preserves alpha through photographic color maps, caches looks, and supports masks and fisheye mapping', async () => {
  let img, allocations=0
  const pixels=[]
  const drawing=()=>new Proxy({globalAlpha:1,getImageData:()=>({data:new Uint8ClampedArray([120,50,20,255,60,90,140,128])}),putImageData:p=>pixels.push(Array.from(p.data))},{get:(o,k)=>k in o?o[k]:(()=>{}),set:(o,k,v)=>(o[k]=v,true)})
  const window={},document={createElement(){allocations++;const canvas={};const k=drawing();k.canvas=canvas;canvas.getContext=()=>k;return canvas}}
  class Image {constructor(){img=this}set src(v){}}
  vm.runInContext(read('assets/character.js'),vm.createContext({window,document,Image,Promise,Math}))
  const api=window.MP_CHARACTER,k=drawing()
  expect(api.photo(k,{x:140,y:54,height:415,style:'gray',amount:1})).toBe(false)
  img.onload();await api.ready
  api.photo(k,{x:140,y:54,height:415,style:'gray',amount:1})
  expect(pixels[0][0]).toBe(pixels[0][1]);expect(pixels[0][1]).toBe(pixels[0][2])
  expect([pixels[0][3],pixels[0][7]]).toEqual([255,128])
  const made=allocations
  api.photo(k,{x:140,y:54,height:415,style:'gray',amount:.5})
  expect(allocations).toBe(made)
  api.photo(k,{x:270,y:49,height:430,style:'blue',amount:1})
  expect(pixels[1][2]).toBeGreaterThan(20*.3)
  let mapped=0,transforms=0
  k.transform=()=>transforms++
  api.photo(k,{x:176,y:76,height:124,amount:1,M:(x,y)=>{mapped++;return [x*1.2,y*1.2]}})
  expect(mapped).toBeGreaterThan(0);expect(transforms).toBe(192)
  const beforeMask=allocations
  api.photo(k,{x:140,y:54,height:415,mask:true})
  expect(allocations).toBe(beforeMask)
})

it.each(['gallery', 'reference'])('keeps the extreme-close-up subject sharp while blurring its background (%s)', mode => {
  const subjectFilters=[], filters=[]
  const drawing = new Proxy({filter:'none',measureText:()=>({width:40}),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})}, {get:(o,k)=>k in o?o[k]:(()=>{}),set(o,k,v){o[k]=v;if(k==='filter')filters.push(v);return true}})
  const window={MP_CHARACTER:{draw:k=>{subjectFilters.push(k.filter);return true}}}
  const context=vm.createContext({window,document:{createElement:()=>({getContext:()=>drawing})}})
  let cell
  if(mode==='gallery') {
    vm.runInContext(read('assets/runtime.js'),context);context.MotionPrompt=window.MotionPrompt
    vm.runInContext(read('packs/camera2/pack.js'),context)
    cell=window.MotionPrompt.packs.camera2.cells[15]
  } else {
    vm.runInContext(read('api/v1/kit/camera2.js')+'\n'+read('code/camera2--extreme-close-up.txt'),context)
    cell=vm.runInContext('CELLS[15]',context)
  }
  for(const u of [.6,2.2,3.9]) cell(drawing,640,360,u)
  expect(subjectFilters).not.toHaveLength(0)
  expect(new Set(subjectFilters)).toEqual(new Set(['none']))
  expect(filters).toContain('blur(3.00px)')
})
