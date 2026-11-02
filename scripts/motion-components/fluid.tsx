import React, { useState } from 'react'
import { Tabs,TabsItem,TabsPanel } from '../vendor/motion-components/fluid/components/ui/tabs'
import { DropdownMenu,DropdownTrigger,DropdownContent } from '../vendor/motion-components/fluid/components/ui/dropdown'
import { MenuItem } from '../vendor/motion-components/fluid/components/ui/menu-item'
import { Slider } from '../vendor/motion-components/fluid/components/ui/slider'
import { settings } from './settings.mjs'
import { mount } from './mount'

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
mount({tabs:TabsDemo,dropdown:DropdownDemo,slider:SliderDemo})
