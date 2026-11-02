import React, { useState } from 'react'
import { BorderBeam } from '../vendor/motion-components/libraries/border-beam/src/BorderBeam'
import { Liquid } from '../vendor/motion-components/libraries/liquid-gooey/src/index'
import { MetalFx } from '../vendor/motion-components/libraries/metal-fx/src/MetalFx'
import { settings } from './settings.mjs'
import { mount, usePreviewMotion } from './mount'

export function BeamDemo(){return <main className="demo-shell"><div className="demo-kicker">LIGHT / BORDER</div><BorderBeam {...settings['border-beam']}><div className="beam-card"><span className="card-symbol">✳</span><h1>Follow the light.</h1><p>A soft glow around the edge.</p></div></BorderBeam></main>}
export function GooeyDemo(){
  const [open,setOpen]=useState(false)
  return <main className="demo-shell"><div className="demo-kicker">SHAPE / LIQUID MORPH</div><div className="gooey-menu"><Liquid {...settings['liquid-gooey']}><Liquid.Item x={open?-64:0} y={open?-45:0} transition="bouncy"><button className="round-button" aria-label="New document" disabled={!open}>▤</button></Liquid.Item><Liquid.Item x={open?64:0} y={open?-45:0} transition="bouncy" delay={40}><button className="round-button" aria-label="Add favorite" disabled={!open}>☆</button></Liquid.Item><Liquid.Item x={0} y={0} transition="bouncy"><button className="round-button menu-toggle" aria-label="Toggle quick actions" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?'×':'+'}</button></Liquid.Item></Liquid></div><p className="demo-note">Click the plus to merge and split</p></main>
}
export function MetalDemo(){
  const [count,setCount]=useState(0)
  const {playing,reduced}=usePreviewMotion()
  const button=<button className="metal-button" onClick={()=>setCount(n=>n+1)}>A touch of metal ↗</button>
  return <main className="demo-shell"><div className="demo-kicker">MATERIAL / LIQUID METAL</div>{reduced?button:<MetalFx {...settings['metal-fx']} paused={!playing}>{button}</MetalFx>}<p className="demo-note" aria-live="polite">{count?`Clicked ${count} times`:'WebGL2 reflection · a plain button when unavailable'}</p></main>
}
mount({'border-beam':BeamDemo,'liquid-gooey':GooeyDemo,'metal-fx':MetalDemo})
