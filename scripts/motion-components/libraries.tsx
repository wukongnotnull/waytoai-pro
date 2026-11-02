import React, { useState } from 'react'
import { BorderBeam } from '../vendor/motion-components/libraries/border-beam/src/BorderBeam'
import { Liquid } from '../vendor/motion-components/libraries/liquid-gooey/src/index'
import { MetalFx } from '../vendor/motion-components/libraries/metal-fx/src/MetalFx'
import { ThinkingOrb } from '../vendor/motion-components/libraries/thinking-orbs/src/ThinkingOrb'
import type { OrbState } from '../vendor/motion-components/libraries/thinking-orbs/src/types'
import { VoiceBeam } from '../vendor/motion-components/libraries/voice-glow/src/VoiceBeam'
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
export function OrbDemo(){
  const [state,setState]=useState<OrbState>('working'),{playing}=usePreviewMotion()
  return <main className="demo-shell orb-demo"><div className="demo-kicker">STATUS / SPATIAL DOTS</div><div className="orb-comparison"><div><ThinkingOrb {...settings['thinking-orbs']} state={state} paused={!playing}/><span>Avatar · 64</span></div><div><ThinkingOrb {...settings['thinking-orbs']} state={state} size={20} paused={!playing}/><span>Inline · 20</span></div></div><div className="orb-options" role="group" aria-label="Task state">{(['working','searching','shaping'] as OrbState[]).map(item=><button key={item} className="demo-button" aria-pressed={state===item} onClick={()=>setState(item)}>{item}</button>)}</div><p className="demo-note">Each state has a distinct geometry · plain 2D canvas</p></main>
}
export function VoiceDemo(){
  const [level,setLevel]=useState(settings['voice-glow'].level),{playing,reduced}=usePreviewMotion()
  return <main className="demo-shell voice-demo"><div className="demo-kicker">VOICE / SIMULATED INPUT</div>{reduced?<div className="voice-card">Simulated level: {Math.round(level*100)}%</div>:<VoiceBeam {...settings['voice-glow']} level={level} paused={!playing}><div className="voice-card"><span className="voice-symbol">◉</span><h1>Listening, visually.</h1><p>Simulated level · no microphone</p></div></VoiceBeam>}<label className="voice-level">Simulated intensity <output>{Math.round(level*100)}%</output><input aria-label="Simulated intensity" type="range" min="0" max="1" step="0.05" value={level} onChange={e=>setLevel(Number(e.target.value))}/></label><button className="demo-button voice-toggle" onClick={()=>setLevel(v=>v>.5?.15:.85)}>Try {level>.5?'quiet':'loud'}</button></main>
}
mount({'border-beam':BeamDemo,'liquid-gooey':GooeyDemo,'metal-fx':MetalDemo,'thinking-orbs':OrbDemo,'voice-glow':VoiceDemo})
