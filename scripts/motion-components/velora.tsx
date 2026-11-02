import React, { useState } from 'react'
import { MagneticButton } from '../vendor/motion-components/velora/components/magnetic-button'
import { TextReveal } from '../vendor/motion-components/velora/components/text-reveal'
import { AuroraBackground } from '../vendor/motion-components/velora/components/aurora-background'
import { settings } from './settings.mjs'
import { mount } from './mount'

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
mount({'magnetic-button':MagneticDemo,'text-reveal':RevealDemo,'aurora-background':AuroraDemo})
