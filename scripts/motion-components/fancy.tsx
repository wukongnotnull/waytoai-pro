import React, {useRef,useState} from 'react'
import {mount,usePreviewMotion} from './mount'
import {dailySettings as settings} from './daily-catalog.mjs'
import ElasticLine from '@fancy/fancy/components/physics/elastic-line'
import Screensaver from '@fancy/fancy/components/blocks/screensaver'
function Shell({children,control,note}:{children:React.ReactNode,control:React.ReactNode,note:string}){return <main className="daily-shell"><div className="daily-stage">{children}</div><div className="daily-controls">{control}</div><p className="daily-note">{note}</p></main>}
export function ElasticDemo(){
 const [thick,setThick]=useState(false),{reduced}=usePreviewMotion()
 return <Shell note="Approach the line, pull, then release · static with reduced motion" control={<button className="demo-button" onClick={()=>setThick(v=>!v)}>Stroke: {thick?'thick':'thin'}</button>}><div className="elastic-boundary">{reduced?<div className="elastic-static" style={{height:thick?4:2}}/>:<ElasticLine {...settings['elastic-line']} strokeWidth={thick?4:2}/>}</div></Shell>
}
export function ScreensaverDemo(){
 const host=useRef<HTMLDivElement>(null),[fast,setFast]=useState(false),{reduced}=usePreviewMotion()
 return <Shell note="DOM content reflects at the container edges" control={<button className="demo-button" onClick={()=>setFast(v=>!v)}>Speed: {fast?'fast':'slow'}</button>}><div className="fancy-boundary" ref={host}>{reduced?<div className="fancy-ball" style={{position:'absolute',left:'20%',top:'20%'}}>Motion</div>:<Screensaver {...settings.screensaver} containerRef={host} speed={fast?3:1.5}><div className="fancy-ball">Motion</div></Screensaver>}</div></Shell>
}
mount({'elastic-line':ElasticDemo,screensaver:ScreensaverDemo})
