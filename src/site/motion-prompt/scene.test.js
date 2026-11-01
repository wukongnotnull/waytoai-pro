import {it,expect} from 'vitest'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const read=p=>readFileSync(new URL('../../../public/motion-prompt/'+p,import.meta.url),'utf8')
function environment(){
  const images=[],calls=[],gradient={addColorStop(){}}
  class Image{constructor(){images.push(this);this.naturalWidth=300;this.naturalHeight=200}set src(v){this.url=v}}
  const ctx=new Proxy({save(){calls.push(['save'])},restore(){calls.push(['restore'])},fillRect(){calls.push(['fill'])},drawImage(...args){calls.push(['image',...args])},createLinearGradient:()=>gradient,getImageData:()=>({data:new Uint8ClampedArray(300*200*4)})},{get:(o,k)=>o[k]||(()=>{}),set:(o,k,v)=>(o[k]=v,true)})
  const window={},c=vm.createContext({window,Image,Promise,Math,Map,document:{createElement:()=>({getContext:()=>ctx})}})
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
