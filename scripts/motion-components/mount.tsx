import React, { Component, useEffect, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'

class PreviewBoundary extends Component<{children:ReactNode},{failed:boolean}> {
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  componentDidCatch(error:Error){ console.error('Motion preview failed',error); document.documentElement.dataset.previewStatus='failed' }
  render(){return this.state.failed?<p role="alert">Preview unavailable. Please reload this example.</p>:this.props.children}
}
function Ready({children}:{children:ReactNode}){
  useEffect(()=>{document.documentElement.dataset.previewStatus='ready'},[])
  return children
}
export function mount(demos:Record<string,React.ComponentType>) {
  const Demo=demos[document.body.dataset.sample!]
  if(!Demo)throw new Error('Unknown preview sample')
  createRoot(document.getElementById('root')!).render(<PreviewBoundary><Ready><MotionConfig reducedMotion="user"><Demo/></MotionConfig></Ready></PreviewBoundary>)
}
export function usePreviewMotion(){
  const [playing,setPlaying]=useState(false)
  const [reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)')
    const change=()=>setReduced(media.matches)
    const message=(event:MessageEvent)=>{if(event.source===parent&&event.data?.type==='mp-lucian-play'){setPlaying(!!event.data.playing);setReduced(media.matches||!!event.data.reducedMotion)}}
    window.addEventListener('message',message);media.addEventListener('change',change)
    // The parent may have sent the first playback message before React committed.
    setPlaying(!document.documentElement.classList.contains('paused'))
    return()=>{window.removeEventListener('message',message);media.removeEventListener('change',change)}
  },[])
  return {playing:playing&&!reduced,reduced}
}
