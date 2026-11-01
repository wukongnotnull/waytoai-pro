import {it,expect} from 'vitest'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const read=p=>readFileSync(new URL('../../../public/motion-prompt/'+p,import.meta.url),'utf8')
function load(lang){const window={},c=vm.createContext({window,document:{documentElement:{lang}}});vm.runInContext(read('assets/canvas-i18n.js'),c);return window.MP_CANVAS_I18N.text}
it('localizes full text before animation and preserves technical values',()=>{
 const cn=load('zh-CN'),tw=load('zh-TW'),en=load('en')
 expect(cn('ねこの動画つくって')).toBe('帮我制作猫咪视频')
 expect(tw('保存しました')).toBe('已儲存')
 expect(en('選択してください')).toBe('Select an option')
 expect(cn('窓まで 7.1m')).toBe('距窗口 7.1m')
 expect(en('DAY 3')).toBe('Day 3')
 expect(tw('24mm CU')).toBe('24mm 特寫')
 for(const s of ['24mm','hello@example.com','example.com','120fps ×0.25'])expect(cn(s)).toBe(s)
})
it.each(['zh-CN','zh-TW','en'])('draws every Canvas example in %s without Japanese text leaking through',lang=>{
 const labels=[]
 const gradient={addColorStop(){}}
 function drawing(){return new Proxy({
  getTransform:()=>({a:1,b:0,c:0,d:1,e:0,f:0}),
  fillText:s=>labels.push(String(s)),strokeText:s=>labels.push(String(s)),
  measureText:s=>({width:String(s).length*8}),
  getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,
 },{get:(o,k)=>o[k]||(()=>{}),set:(o,k,v)=>(o[k]=v,true)})}
 const window={},document={documentElement:{lang},createElement:()=>({getContext:drawing})}
 const c=vm.createContext({window,document,Image:class{set src(v){}},Path2D:class{moveTo(){}lineTo(){}bezierCurveTo(){}closePath(){}}})
 for(const f of ['canvas-i18n','runtime','scene'])vm.runInContext(read('assets/'+f+'.js'),c)
 c.MotionPrompt=window.MotionPrompt
 for(const name of ['motion','motion2','ui','lp','lp2','photo','camera','camera2']){
  vm.runInContext(read('packs/'+name+'/pack.js'),c)
  const p=window.MotionPrompt.packs[name]
  for(const cell of p.cells)for(const u of [.2,.8,1.6,2.4,3.6,4.4])cell(drawing(),p.width,p.height,u)
 }
 const bad=labels.filter(s=>(lang==='en'?/[ぁ-ヿ一-龥]/:/[ぁ-ヿ]/).test(s))
 expect([...new Set(bad)]).toEqual([])
 expect(labels).toContain(lang==='en'?'Menu':lang==='zh-TW'?'選單':'菜单')
 expect(labels).toContain(lang==='en'?'REC':lang==='zh-TW'?'錄製':'录制')
})

it('uses the matching site CJK font while retaining the canvas font size and weight',()=>{
 for(const [lang,family] of [['zh-CN','Noto Sans SC'],['zh-TW','Noto Sans TC'],['en','Avenir Next']]){
  const window={},c=vm.createContext({window,document:{documentElement:{lang}}})
  vm.runInContext(read('assets/canvas-i18n.js'),c)
  const font=window.MP_CANVAS_I18N.font('800 24px "Avenir Next"')
  expect(font).toContain('800 24px');expect(font).toContain(family)
 }
})
it('keeps every localized standalone reference syntactically valid with its shared kit',()=>{
 const window={},c=vm.createContext({window})
 vm.runInContext(read('assets/catalog.js'),c)
 for(const element of window.MP_CATALOG.elements){
  const kit=read('api/v1/kit/'+element.pack+'.js')
  const code=read('code/'+element.pack+'--'+element.slug+'.txt')
  expect(()=>new vm.Script(kit+'\n'+code),element.name.en).not.toThrow()
  expect(code).toContain('/motion-prompt/assets/canvas-i18n.js')
 }
})
