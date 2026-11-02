import React, { useState, useRef } from 'react'
import { MagneticButton } from '../vendor/motion-components/velora/components/magnetic-button'
import { TextReveal } from '../vendor/motion-components/velora/components/text-reveal'
import { AuroraBackground } from '../vendor/motion-components/velora/components/aurora-background'
import { AnimatedBeam } from '../vendor/motion-components/velora/components/animated-beam'
import { FileDrop } from '../vendor/motion-components/velora/components/file-drop'
import { settings } from './settings.mjs'
import { mount, usePreviewMotion } from './mount'

export function MagneticDemo(){
  const [count,setCount]=useState(0)
  return <main className="demo-shell"><div className="demo-kicker">POINTER / SPRING</div><MagneticButton {...settings['magnetic-button']} onClick={()=>setCount(n=>n+1)}>Explore the motion ↗</MagneticButton><p className="demo-note" aria-live="polite">{count?`Clicked ${count} times`:'Hover near the edges · click or press Enter'}</p></main>
}
export function RevealDemo(){
  return <main className="reveal-scroll"><p className="demo-kicker">SCROLL TO REVEAL ↓</p><div className="reveal-space"/><TextReveal {...settings['text-reveal']} className="reveal-title"/><div className="reveal-space"/><p className="demo-note">Scroll back to replay</p></main>
}
export function AuroraDemo(){
  return <main className="aurora-shell relative overflow-hidden"><AuroraBackground {...settings['aurora-background']}/><div className="aurora-copy"><p className="demo-kicker">AMBIENT / GRADIENT</p><h1>A little atmosphere.</h1><p>Three layers. One quiet rhythm.</p></div></main>
}
export function ConnectionDemo(){
  const container=useRef<HTMLDivElement>(null),from=useRef<HTMLDivElement>(null),middle=useRef<HTMLDivElement>(null),to=useRef<HTMLDivElement>(null)
  const [reverse,setReverse]=useState(false),{reduced}=usePreviewMotion()
  return <main className="demo-shell connection-demo"><div className="demo-kicker">CONNECTION / DIRECTION</div><div ref={container} className="connection-network">{reduced?<div className="connection-static"/>:<><AnimatedBeam {...settings['animated-beam']} containerRef={container} fromRef={from} toRef={middle} reverse={reverse}/><AnimatedBeam {...settings['animated-beam']} containerRef={container} fromRef={middle} toRef={to} reverse={reverse}/></>}<div ref={from} className="connection-node">Input</div><div ref={middle} className="connection-node">Process</div><div ref={to} className="connection-node">Output</div></div><button className="demo-button connection-reverse" aria-pressed={reverse} onClick={()=>setReverse(v=>!v)}>Direction: {reverse?'reverse':'forward'}</button><p className="demo-note">Beams connect real elements · resize to follow endpoints</p></main>
}
export function FileDropDemo(){
  const [count,setCount]=useState(0)
  return <main className="demo-shell file-drop-demo"><div className="demo-kicker">FILES / LOCAL SELECTION</div><div className="file-drop-stage"><FileDrop {...settings['file-drop']} onFiles={files=>setCount(files.length)}/></div><p className="demo-note" role="status">{count?`${count} file${count===1?'':'s'} selected · kept on your device`:'Drop files or use the picker · no upload'}</p></main>
}
mount({'file-drop':FileDropDemo,'magnetic-button':MagneticDemo,'text-reveal':RevealDemo,'aurora-background':AuroraDemo,'animated-beam':ConnectionDemo})
