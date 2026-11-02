import React, { useState } from 'react'
import { Tabs,TabsItem,TabsPanel } from '../vendor/motion-components/fluid/components/ui/tabs'
import { DropdownMenu,DropdownTrigger,DropdownContent } from '../vendor/motion-components/fluid/components/ui/dropdown'
import { MenuItem } from '../vendor/motion-components/fluid/components/ui/menu-item'
import { Slider } from '../vendor/motion-components/fluid/components/ui/slider'
import { CarouselDots } from '../vendor/motion-components/fluid/components/ui/carousel-dots'
import { ThinkingIndicator } from '../vendor/motion-components/fluid/components/ui/thinking-indicator'
import { settings } from './settings.mjs'
import { mount, usePreviewMotion } from './mount'

export function TabsDemo(){
  const [selected,setSelected]=useState(0),labels=['Overview','Activity','Settings']
  return <main className="demo-shell"><div className="demo-kicker">NAVIGATION / FLUID HOVER</div><div className="fluid-tabs"><Tabs {...settings.tabs} selectedIndex={selected} onSelect={setSelected}>{labels.map((label,index)=><TabsItem key={label} label={label} index={index}/>)}</Tabs>{labels.map((label,index)=><TabsPanel key={label} index={index} selectedIndex={selected} idPrefix={settings.tabs.idPrefix}><p className="tab-content">{label} · a shared surface follows your selection.</p></TabsPanel>)}</div></main>
}
export function DropdownDemo(){
  const [selected,setSelected]=useState('Choose a view'),[open,setOpen]=useState(false)
  return <main className="demo-shell"><div className="demo-kicker">MENU / SELECTION</div><DropdownMenu open={open} onOpenChange={setOpen}><DropdownTrigger className="demo-button">{selected} ⌄</DropdownTrigger><DropdownContent {...settings.dropdown}>{['Overview','Recent activity','Shared with me'].map(label=><MenuItem key={label} label={label} checked={selected===label} onSelect={()=>setSelected(label)}/>)}</DropdownContent></DropdownMenu><p className="demo-note">Click to open · arrow keys to explore · Escape to close</p></main>
}
export function SliderDemo(){
  const [value,setValue]=useState<number|[number,number]>(40)
  return <main className="demo-shell"><div className="demo-kicker">INPUT / SPRING SNAP</div><div className="slider-wrap"><Slider {...settings.slider} value={value} onChange={setValue}/></div><p className="demo-note">Drag, use arrow keys, or edit the value</p></main>
}
export function DotsDemo(){
  const [value,setValue]=useState(0),[hovered,setHovered]=useState(false),{playing}=usePreviewMotion()
  const labels=['Collect','Arrange','Refine','Deliver']
  return <main className="demo-shell dots-demo"><div className="demo-kicker">NAVIGATION / TIMED PROGRESS</div><div className="dots-preview" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocus={()=>setHovered(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setHovered(false)}}><div className="dots-slide"><span>0{value+1}</span><h1>{labels[value]}</h1><p>One step at a time.</p></div><CarouselDots {...settings['carousel-dots']} value={value} onValueChange={setValue} autoplay={{...settings['carousel-dots'].autoplay,paused:!playing||hovered}}/></div><p className="demo-note">Click a dot · hover or focus to pause the timer</p></main>
}
export function ThinkingDemo(){
  const [done,setDone]=useState(false),{reduced}=usePreviewMotion()
  return <main className="demo-shell thinking-demo"><div className="demo-kicker">STATUS / PATH MORPH</div><div className="thinking-stage">{done?<p role="status">Ready to continue ✓</p>:reduced?<p role="status">Thinking…</p>:<ThinkingIndicator {...settings['thinking-indicator']}/>}</div><button className="demo-button thinking-toggle" onClick={()=>setDone(v=>!v)}>{done?'Think again':'Mark ready'}</button><p className="demo-note">Circle ⇄ infinity · real task state belongs to your app</p></main>
}
mount({tabs:TabsDemo,dropdown:DropdownDemo,slider:SliderDemo,'carousel-dots':DotsDemo,'thinking-indicator':ThinkingDemo})
