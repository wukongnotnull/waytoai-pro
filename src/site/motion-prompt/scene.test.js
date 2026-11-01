import {it,expect} from 'vitest'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const read=p=>readFileSync(new URL('../../../public/motion-prompt/'+p,import.meta.url),'utf8')
function environment(lang='zh-CN'){
  const images=[],calls=[],gradient={addColorStop(){}}
  class Image{constructor(){images.push(this);this.naturalWidth=300;this.naturalHeight=200}set src(v){this.url=v}}
  const ctx=new Proxy({save(){calls.push(['save'])},restore(){calls.push(['restore'])},fillRect(){calls.push(['fill'])},drawImage(...args){calls.push(['image',...args])},createLinearGradient:()=>gradient,getImageData:()=>({data:new Uint8ClampedArray(300*200*4)})},{get:(o,k)=>o[k]||(()=>{}),set:(o,k,v)=>(o[k]=v,true)})
  const window={},c=vm.createContext({window,Image,Promise,Math,Map,document:{documentElement:{lang},createElement:()=>({getContext:()=>ctx})}})
  vm.runInContext(read('assets/scene.js'),c)
  return {api:window.MP_SCENE,images,calls,ctx}
}
it('keeps both camera packs and localized display dimensions at 16:9',()=>{const w={};const c=vm.createContext({window:w,document:{documentElement:{lang:'zh-CN'},createElement:()=>({getContext:()=>({})})}});for(const f of ['runtime','catalog','lucian-catalog','adapter'])vm.runInContext(read('assets/'+f+'.js'),c);c.MotionPrompt=w.MotionPrompt;for(const pack of ['camera','camera2']){vm.runInContext(read('packs/'+pack+'/pack.js'),c);expect(w.MotionPrompt.packs[pack].width/w.MotionPrompt.packs[pack].height).toBeCloseTo(16/9);for(const e of w.MP_CATALOG.elements.filter(e=>e.pack===pack))expect(e.width/e.height).toBeCloseTo(16/9)}})
it('draws an anime fallback, waits for the sky image and honors ground/mountain options',async()=>{
  const {api,images,calls,ctx}=environment(),camera={x:0,y:1.5,z:0,yaw:0,pitch:0,roll:0,f:440}
  const project=(c,x,y,z)=>({x:c.f*x/z,y:c.f*(c.y-y)/z,s:c.f/z,z})
  api.backdrop(ctx,640,360,camera,{},project)
  expect(calls.filter(c=>c[0]==='fill')).toHaveLength(2)
  expect(calls.some(c=>c[0]==='image')).toBe(false)
  images.forEach(i=>i.onload());await api.ready;calls.length=0
  api.backdrop(ctx,640,360,camera,{grid:false,mountains:false},project)
  expect(calls.filter(c=>c[0]==='fill')).toHaveLength(1)
  const image=calls.find(c=>c[0]==='image');expect(image[1]).toBe(images[0]);expect(image[5]).toBeCloseTo(152)
  expect(calls.at(-1)).toEqual(['restore'])
})
it('renders schematic buildings and upright trees without a prop image dependency',async()=>{
  const {api,images,calls,ctx}=environment()
  expect(images).toHaveLength(1)
  images[0].onload();await api.ready;calls.length=0
  for(let i=0;i<3;i++){expect(api.building(ctx,1,4,9,i)).toBe(true);expect(api.tree(ctx,1,4,i)).toBe(true)}
  const sprites=calls.filter(c=>c[0]==='image')
  expect(sprites).toHaveLength(6)
  expect(sprites.every(c=>!images.includes(c[1]))).toBe(true)
  expect(sprites.filter((_,i)=>i%2===1).every(c=>c[4]/c[5]<.5)).toBe(true)
})

it('localizes camera HUD words while retaining measurements',()=>{
  expect(environment().api.hud('窓まで 7.1m')).toBe('距窗口 7.1m')
  expect(environment('zh-TW').api.hud('FOLLOW 3.6m')).toBe('跟隨 3.6m')
  expect(environment('en').api.hud('窓まで 7.1m')).toBe('Window 7.1m')
  expect(environment('en').api.hud('♪ 静か')).toBe('♪ Quiet')
  expect(environment().api.hud('CUTAWAY')).toBe('切出镜头')
  expect(environment().api.hud('24mm')).toBe('24mm')
})

it('renders all original packs on native 16:9 canvases',()=>{
  const gradient={addColorStop(){}}
  function drawing(){return new Proxy({getTransform:()=>({a:1,b:0,c:0,d:1,e:0,f:0}),measureText:()=>({width:40}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(o,k)=>o[k]||(()=>{}),set:(o,k,v)=>(o[k]=v,true)})}
  const window={},document={documentElement:{lang:'en'},createElement:()=>({getContext:drawing})}
  const c=vm.createContext({window,document,Image:class{set src(v){}},Path2D:class{moveTo(){}lineTo(){}bezierCurveTo(){}closePath(){}}})
  vm.runInContext(read('assets/runtime.js'),c);c.MotionPrompt=window.MotionPrompt
  for(const name of ['motion','motion2','ui','lp','lp2','photo','camera','camera2']){
    vm.runInContext(read('packs/'+name+'/pack.js'),c)
    const pack=window.MotionPrompt.packs[name]
    expect(pack.width/pack.height,name).toBeCloseTo(16/9)
    for(const cell of pack.cells)for(const u of [.4,1.8,3.7])cell(drawing(),pack.width,pack.height,u)
  }
})

it('centers browser windows and fixed UI layouts inside the expanded frame',()=>{
  const calls=[]
  const ctx=new Proxy({fillRect(...a){calls.push(['fill',...a])},roundRect(...a){calls.push(['rect',...a])},translate(...a){calls.push(['translate',...a])},measureText:()=>({width:40}),createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{}),set:(o,k,v)=>(o[k]=v,true)})
  const window={},c=vm.createContext({window,document:{createElement:()=>({getContext:()=>ctx})}})
  vm.runInContext(read('assets/runtime.js'),c);c.MotionPrompt=window.MotionPrompt
  for(const name of ['lp','lp2']){
    vm.runInContext(read('packs/'+name+'/pack.js'),c);calls.length=0
    window.MotionPrompt.packs[name].cells[0](ctx,576,324,.5)
    expect(calls).toContainEqual(['rect',32.5,66,511,192,10])
  }
  vm.runInContext(read('packs/ui/pack.js'),c);calls.length=0
  window.MotionPrompt.packs.ui.cells[0](ctx,576,324,.5)
  expect(calls).toContainEqual(['translate',17,66.5])
  for(const name of ['motion','motion2']){
    vm.runInContext(read('packs/'+name+'/pack.js'),c);calls.length=0
    window.MotionPrompt.packs[name].cells[0](ctx,576,324,.5)
    expect(calls).toContainEqual(['translate',18.5,58])
    expect(calls).toContainEqual(['fill',-18.5,-58,576,324])
  }
})
