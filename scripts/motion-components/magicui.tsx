import React, { useState } from 'react'
import { GlyphMatrix } from '../vendor/motion-components/magicui/apps/www/registry/magicui/glyph-matrix'
import { FlickeringGrid } from '../vendor/motion-components/magicui/apps/www/registry/magicui/flickering-grid'
import { LightRays } from '../vendor/motion-components/magicui/apps/www/registry/magicui/light-rays'
import { WarpBackground } from '../vendor/motion-components/magicui/apps/www/registry/magicui/warp-background'
import { Meteors } from '../vendor/motion-components/magicui/apps/www/registry/magicui/meteors'
import { LineShadowText } from '../vendor/motion-components/magicui/apps/www/registry/magicui/line-shadow-text'
import { InteractiveHoverButton } from '../vendor/motion-components/magicui/apps/www/registry/magicui/interactive-hover-button'
import { AnimatedCircularProgressBar } from '../vendor/motion-components/magicui/apps/www/registry/magicui/animated-circular-progress-bar'
import { Tree, Folder, File, CollapseButton } from '../vendor/motion-components/magicui/apps/www/registry/magicui/file-tree'
import { AnimatedSubscribeButton } from '../vendor/motion-components/magicui/apps/www/registry/magicui/animated-subscribe-button'
import { CoolMode } from '../vendor/motion-components/magicui/apps/www/registry/magicui/cool-mode'
import { SparklesText } from '../vendor/motion-components/magicui/apps/www/registry/magicui/sparkles-text'
import { RetroGrid } from '../vendor/motion-components/magicui/apps/www/registry/magicui/retro-grid'
import { extraSettings as settings } from './extra-catalog.mjs'
import { mount, usePreviewMotion } from './mount'

function Shell({children,control,note}:{children:React.ReactNode,control?:React.ReactNode,note:string}){
  return <main className="extra-shell"><div className="extra-stage">{children}</div><div className="extra-controls">{control}</div><p className="demo-note">{note}</p></main>
}
function StaticScene({kind}:{kind:string}){return <div className={'static-scene static-'+kind} data-static-fallback={kind}><span>{kind==='matrix'?'01 + * / 01 + * /':'Motion at rest'}</span></div>}
function hasCanvas(){return !!document.createElement('canvas').getContext('2d')}
export function MatrixDemo(){
  const [alternate,setAlternate]=useState(false),{reduced}=usePreviewMotion(),[supported]=useState(hasCanvas)
  return <Shell note="Independent cell mutations · change the alphabet" control={<button className="demo-button" onClick={()=>setAlternate(v=>!v)}>Alphabet: {alternate?'ABC':'01'}</button>}>{reduced||!supported?<StaticScene kind="matrix"/>:<GlyphMatrix {...settings['glyph-matrix']} glyphs={alternate?'ABC+*/':settings['glyph-matrix'].glyphs}/>}<strong className="scene-label">Mutable by design.</strong></Shell>
}
export function FlickerDemo(){
  const [dense,setDense]=useState(false),{reduced}=usePreviewMotion(),[supported]=useState(hasCanvas)
  return <Shell note="Independent random opacity · no pointer wave" control={<button className="demo-button" aria-pressed={dense} onClick={()=>setDense(v=>!v)}>Density: {dense?'fine':'wide'}</button>}>{reduced||!supported?<StaticScene kind="pixels"/>:<FlickeringGrid {...settings['flickering-grid']} gridGap={dense?3:7}/>}<strong className="scene-label">A quiet signal.</strong></Shell>
}
export function RaysDemo(){
  const [more,setMore]=useState(false),{reduced}=usePreviewMotion()
  return <Shell note="Top-origin rays · sway, brighten and fade" control={<button className="demo-button" onClick={()=>setMore(v=>!v)}>Rays: {more?6:3}</button>}>{reduced?<StaticScene kind="rays"/>:<LightRays {...settings['light-rays']} count={more?6:3}/>}<strong className="scene-label">Into the light.</strong></Shell>
}
export function WarpDemo(){
  const [deep,setDeep]=useState(false),{reduced}=usePreviewMotion()
  return <Shell note="Four perspective walls · travelling beams" control={<button className="demo-button" onClick={()=>setDeep(v=>!v)}>Perspective: {deep?180:100}</button>}>{reduced?<StaticScene kind="tunnel"/>:<WarpBackground {...settings['warp-background']} perspective={deep?180:100} className="warp-stage"><strong>New dimensions.</strong></WarpBackground>}</Shell>
}
export function MeteorsDemo(){
  const [reverse,setReverse]=useState(false),{reduced}=usePreviewMotion()
  return <Shell note="Long tails · staggered directional rain" control={<button className="demo-button" onClick={()=>setReverse(v=>!v)}>Angle: {reverse?235:215}°</button>}>{reduced?<StaticScene kind="meteors"/>:<Meteors {...settings.meteors} angle={reverse?235:215}/>}<strong className="scene-label">Make a wish.</strong></Shell>
}
export function ShadowDemo(){
  const [pink,setPink]=useState(false),{reduced}=usePreviewMotion()
  return <Shell note="Moving hatched shadow · crisp foreground" control={<button className="demo-button" onClick={()=>setPink(v=>!v)}>Ink: {pink?'rose':'indigo'}</button>}>{reduced?<strong className="extra-heading">Shadow</strong>:<LineShadowText {...settings['line-shadow-text']} shadowColor={pink?'#ec4899':'#6366f1'} className="extra-heading">Shadow</LineShadowText>}</Shell>
}
export function HoverDemo(){
  const [count,setCount]=useState(0)
  return <Shell note={'Clicked '+count+' times · hover or focus, then activate'}><InteractiveHoverButton {...settings['interactive-hover-button']} className="extra-hover" onClick={()=>setCount(n=>n+1)}>Explore</InteractiveHoverButton></Shell>
}
export function GaugeDemo(){
  const [value,setValue]=useState(settings['animated-circular-progress-bar'].value)
  return <Shell note="Real percentage · two arcs separated by a gap" control={<label className="extra-range">Progress <input aria-label="Progress" type="range" min="0" max="100" value={value} onChange={e=>setValue(+e.target.value)}/><output>{value}%</output></label>}><div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} aria-label="Completion"><AnimatedCircularProgressBar {...settings['animated-circular-progress-bar']} value={value} className="extra-gauge"/></div></Shell>
}
export function TreeDemo(){
  const [selected,setSelected]=useState('readme')
  return <Shell note={'Selected: '+selected}><div className="extra-tree"><Tree {...settings['file-tree']}><Folder value="project" element="Project"><Folder value="src" element="src"><File value="app" handleSelect={setSelected}>App.tsx</File><File value="style" handleSelect={setSelected}>style.css</File></Folder><File value="readme" handleSelect={setSelected}>README.md</File></Folder><CollapseButton elements={[{id:'project',name:'Project',children:[{id:'src',name:'src',children:[{id:'app',name:'App.tsx'}]}]}]}>Expand / collapse all</CollapseButton></Tree></div></Shell>
}
export function SubscribeDemo(){
  const [active,setActive]=useState(settings['animated-subscribe-button'].subscribeStatus)
  return <Shell note={active?'Subscribed · activate again to undo':'Not subscribed · activate to confirm'}><AnimatedSubscribeButton {...settings['animated-subscribe-button']} subscribeStatus={active} aria-pressed={active} onClick={()=>setActive(v=>!v)}><span>Subscribe →</span><span>✓ Subscribed</span></AnimatedSubscribeButton></Shell>
}
export function CoolDemo(){
  const [count,setCount]=useState(0),{reduced}=usePreviewMotion()
  const button=<button className="demo-button spray-button" onClick={()=>setCount(n=>n+1)}>Hold to celebrate</button>
  return <Shell note={'Activated '+count+' times · '+(reduced?'reduced motion: button remains usable':'hold and move to spray spinning particles')}>{reduced?button:<CoolMode options={settings['cool-mode']}>{button}</CoolMode>}</Shell>
}
export function SparklesDemo(){
  const [more,setMore]=useState(false),{reduced}=usePreviewMotion()
  return <Shell note="Four-point stars · respawn inside the word bounds" control={<button className="demo-button" onClick={()=>setMore(v=>!v)}>Stars: {more?16:8}</button>}>{reduced?<strong className="extra-heading">Sparkle</strong>:<SparklesText {...settings['sparkles-text']} sparklesCount={more?16:8} className="extra-heading">Sparkle</SparklesText>}</Shell>
}
export function RetroDemo(){
  const [low,setLow]=useState(false),{reduced}=usePreviewMotion()
  return <Shell note="Perspective floor · CSS fallback without WebGL" control={<button className="demo-button" onClick={()=>setLow(v=>!v)}>Angle: {low?40:65}°</button>}>{reduced?<StaticScene kind="floor"/>:<RetroGrid {...settings['retro-grid']} angle={low?40:65}/>}<strong className="scene-label">Forward, always.</strong></Shell>
}
mount({'glyph-matrix':MatrixDemo,'flickering-grid':FlickerDemo,'light-rays':RaysDemo,'warp-background':WarpDemo,'meteors':MeteorsDemo,'line-shadow-text':ShadowDemo,'interactive-hover-button':HoverDemo,'animated-circular-progress-bar':GaugeDemo,'file-tree':TreeDemo,'animated-subscribe-button':SubscribeDemo,'cool-mode':CoolDemo,'sparkles-text':SparklesDemo,'retro-grid':RetroDemo})
