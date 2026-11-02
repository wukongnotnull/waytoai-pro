import React, { useEffect, useRef, useState } from 'react'
import { TextMorph } from '../vendor/motion-components/primitives/components/core/text-morph'
import { SlidingNumber } from '../vendor/motion-components/primitives/components/core/sliding-number'
import ToolbarDynamic from '../vendor/motion-components/primitives/components/core/toolbar-dynamic'
import ToolbarExpandable from '../vendor/motion-components/primitives/components/core/toolbar-expandable'
import { MorphingPopover, MorphingPopoverTrigger, MorphingPopoverContent } from '../vendor/motion-components/primitives/components/core/morphing-popover'
import { ProgressiveBlur } from '../vendor/motion-components/primitives/components/core/progressive-blur'
import { TextShimmerWave } from '../vendor/motion-components/primitives/components/core/text-shimmer-wave'
import { extraSettings as settings } from './extra-catalog.mjs'
import { mount, usePreviewMotion } from './mount'

function Shell({children,control,note}:{children:React.ReactNode,control?:React.ReactNode,note:string}){return <main className="extra-shell"><div className="extra-stage">{children}</div><div className="extra-controls">{control}</div><p className="demo-note">{note}</p></main>}
export function MorphTextDemo(){
  const [alternate,setAlternate]=useState(false),{reduced}=usePreviewMotion(),text=alternate?'Make motion':'Motion maker'
  return <Shell note="Shared letter identities move to their next positions" control={<button className="demo-button" onClick={()=>setAlternate(v=>!v)}>Morph phrase</button>}>{reduced?<p className="extra-heading">{text}</p>:<TextMorph {...settings['text-morph']} className="extra-heading">{text}</TextMorph>}</Shell>
}
export function NumberDemo(){
  const [value,setValue]=useState(settings['sliding-number'].value),{reduced}=usePreviewMotion()
  return <Shell note={'Current value: '+value+' · each digit follows its shortest path'} control={<><button className="demo-button" onClick={()=>setValue(v=>+(v-17.25).toFixed(2))}>−17.25</button><button className="demo-button" onClick={()=>setValue(v=>+(v+17.25).toFixed(2))}>+17.25</button><button className="demo-button" onClick={()=>setValue(v=>-v)}>Change sign</button></>}><div className="extra-number" aria-label={String(value)}>{reduced?<span>{value}</span>:<SlidingNumber {...settings['sliding-number']} value={value}/>}</div></Shell>
}
export function SearchToolbarDemo(){
  const host=useRef<HTMLDivElement>(null),{reduced}=usePreviewMotion()
  return <Shell note="Expand the search icon · type · Back or click outside"><div ref={host} className="toolbar-stage search-toolbar" data-reduced={reduced} onKeyDown={e=>{if(e.key==='Escape')host.current?.querySelector<HTMLButtonElement>('[aria-label=Back]')?.click()}}><ToolbarDynamic {...settings['toolbar-dynamic']}/></div></Shell>
}
export function PanelToolbarDemo(){
  const host=useRef<HTMLDivElement>(null),{reduced}=usePreviewMotion()
  return <Shell note="Choose a tool · measured content expands upward"><div ref={host} className="toolbar-stage panel-toolbar" data-reduced={reduced} onKeyDown={e=>{if(e.key==='Escape')host.current?.querySelector<HTMLButtonElement>('button.bg-zinc-100')?.click()}}><ToolbarExpandable {...settings['toolbar-expandable']}/></div></Shell>
}
export function PopoverDemo(){
  const [open,setOpen]=useState(false),host=useRef<HTMLDivElement>(null),wasOpen=useRef(false)
  useEffect(()=>{if(open)host.current?.querySelector<HTMLInputElement>('[role=dialog] input')?.focus();else if(wasOpen.current)host.current?.querySelector<HTMLButtonElement>('[aria-expanded]')?.focus();wasOpen.current=open},[open])
  return <Shell note="One shared shape · Escape returns to the trigger"><div ref={host} className="morph-popover-stage" onKeyDown={e=>{if(e.key==='Escape')setOpen(false);if(open&&e.key==='Tab'){const items=host.current?.querySelectorAll<HTMLElement>('[role=dialog] input,[role=dialog] button');if(items?.length){const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}}}><MorphingPopover {...settings['morphing-popover']} open={open} onOpenChange={setOpen}><MorphingPopoverTrigger className="demo-button">Quick note</MorphingPopoverTrigger><MorphingPopoverContent className="extra-popover" aria-label="Quick note"><label>Local note<input placeholder="Write a note"/></label><button className="demo-button" onClick={()=>setOpen(false)}>Close</button></MorphingPopoverContent></MorphingPopover></div></Shell>
}
export function BlurDemo(){
  const [shown,setShown]=useState(true),[reverse,setReverse]=useState(false),{reduced}=usePreviewMotion()
  return <Shell note="Layered backdrop blur · site controls reveal and reverse it" control={<><button className="demo-button" aria-pressed={shown} onClick={()=>setShown(v=>!v)}>{shown?'Reveal':'Veil'}</button><button className="demo-button" onClick={()=>setReverse(v=>!v)}>Direction: {reverse?'top':'bottom'}</button></>}><div className="blur-art" data-reduced={reduced} data-veiled={shown}><div className="blur-art-shapes"><i/><i/><i/><strong>Clarity<br/>in layers.</strong></div><ProgressiveBlur {...settings['progressive-blur']} direction={reverse?'top':'bottom'} className="extra-blur" animate={{opacity:shown?1:0}} transition={{duration:0.5}}/></div></Shell>
}
export function ShimmerWaveDemo(){
  const [high,setHigh]=useState(false),{reduced}=usePreviewMotion()
  return <Shell note="Per-letter depth, rotation, scale and color phase" control={<button className="demo-button" onClick={()=>setHigh(v=>!v)}>Amplitude: {high?'high':'low'}</button>}>{reduced?<p className="extra-wave">Thinking in waves</p>:<TextShimmerWave {...settings['text-shimmer-wave']} className="extra-wave" yDistance={high?-12:-4}>Thinking in waves</TextShimmerWave>}</Shell>
}
mount({'text-morph':MorphTextDemo,'sliding-number':NumberDemo,'toolbar-dynamic':SearchToolbarDemo,'toolbar-expandable':PanelToolbarDemo,'morphing-popover':PopoverDemo,'progressive-blur':BlurDemo,'text-shimmer-wave':ShimmerWaveDemo})
