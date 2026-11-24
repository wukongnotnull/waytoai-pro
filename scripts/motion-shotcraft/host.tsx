import React, {useEffect, useRef, useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Player, type PlayerRef} from '@remotion/player'
import {AbsoluteFill, Sequence} from 'remotion'
import {playbackAllowed, readParentState} from './playback.mjs'

// Listener is installed in the HTML before the deferred bundle loads. Parent
// offscreen/reduced-motion messages must not be lost during a cold load.
declare global {interface Window {mpShotcraftState?: {playing:boolean,reduced:boolean}}}
type Demo = {component:React.ComponentType<any>,durationInFrames:number,slug:string}
const query=new URLSearchParams(location.search)
const interactive=query.get('interactive')==='1'
let locale=query.get('locale') || 'en'
try { const path=new URL(document.referrer).pathname; locale=path.startsWith('/zh-TW/')?'zh-TW':path.startsWith('/en/')?'en':document.referrer?'zh-CN':locale } catch {}
const labels=locale==='zh-CN'?['播放','暂停','重播','进度','预览无法加载，请查看参考代码。']:locale==='zh-TW'?['播放','暫停','重播','進度','預覽無法載入，請查看參考程式碼。']:['Play','Pause','Replay','Timeline','Preview unavailable. Open the reference code.']
function status(value:string) {if(value==='ready'&&(window as any).mpShotcraftFailed)return;document.documentElement.dataset.previewStatus=value; if(parent!==window)parent.postMessage({type:'mp-preview-status',status:value},'*')}
class Boundary extends React.Component<React.PropsWithChildren,{failed:boolean}> {
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  componentDidCatch(){status('failed')}
  render(){return this.state.failed?<p role="alert">{labels[4]}</p>:this.props.children}
}
// Upstream FlashCut is a transition overlay. These two local scenes expose its
// actual ten-frame interpolation instead of displaying an empty white flash.
export function flashScene(Flash:React.ComponentType<any>) {
  return function FlashScene(){return <AbsoluteFill style={{background:'#171714',fontFamily:'Arial',color:'#f5f3ee',alignItems:'center',justifyContent:'center',fontSize:110}}>
    <Sequence durationInFrames={60}><AbsoluteFill style={{alignItems:'center',justifyContent:'center'}}>motion-prompt</AbsoluteFill></Sequence>
    <Sequence from={60}><AbsoluteFill style={{background:'#d3923c',color:'#171714',alignItems:'center',justifyContent:'center'}}>Explore the next frame</AbsoluteFill></Sequence>
    <Sequence from={56} durationInFrames={10}><Flash duration={10}/></Sequence>
  </AbsoluteFill>}
}
function App({demo}:{demo:Demo}) {
  const ref=useRef<PlayerRef>(null), range=useRef<HTMLInputElement>(null)
  const [playing,setPlaying]=useState(false), manual=useRef(false)
  const [ready,setReady]=useState(false)
  const initial=Math.min(demo.durationInFrames-1,Math.round(demo.durationInFrames*.62))
  useEffect(()=>{
    const player=ref.current!,mql=matchMedia('(prefers-reduced-motion: reduce)')
    let cancelled=false
    const synchronize=()=>{
      const state=window.mpShotcraftState||{playing:parent===window,reduced:false}
      const allowed=playbackAllowed(state,document.hidden,mql.matches,manual.current)
      if(allowed)player.play();else player.pause()
      document.documentElement.dataset.reduced=String(mql.matches||state.reduced)
    }
    const message=(event:MessageEvent)=>{const state=readParentState(event,parent);if(state){window.mpShotcraftState=state;synchronize()}}
    const frame=(event:any)=>{document.documentElement.dataset.frame=String(event.detail.frame);if(range.current)range.current.value=String(event.detail.frame)}
    const play=()=>{setPlaying(true);document.documentElement.dataset.playing='true'}
    const pause=()=>{setPlaying(false);document.documentElement.dataset.playing='false'}
    player.addEventListener('frameupdate',frame);player.addEventListener('play',play);player.addEventListener('pause',pause)
    window.addEventListener('message',message);document.addEventListener('visibilitychange',synchronize);mql.addEventListener('change',synchronize)
    document.documentElement.dataset.frame=String(initial);document.documentElement.dataset.playing='false'
    document.fonts.ready.then(()=>{if(cancelled)return;setReady(true);status('ready');synchronize()})
    return()=>{cancelled=true;player.pause();player.removeEventListener('frameupdate',frame);player.removeEventListener('play',play);player.removeEventListener('pause',pause);window.removeEventListener('message',message);document.removeEventListener('visibilitychange',synchronize);mql.removeEventListener('change',synchronize)}
  },[demo])
  const toggle=()=>{if(!ready)return;manual.current=!manual.current;if(manual.current)ref.current?.pause();else {const state=window.mpShotcraftState||{playing:true,reduced:false};if(playbackAllowed(state,document.hidden,matchMedia('(prefers-reduced-motion: reduce)').matches,false))ref.current?.play()}}
  return <><div className="stage"><Player ref={ref} component={demo.component} durationInFrames={demo.durationInFrames} compositionWidth={1920} compositionHeight={1080} fps={30} initialFrame={initial} loop controls={false} autoPlay={false} clickToPlay={false} doubleClickToFullscreen={false} spaceKeyToPlayOrPause={false} style={{width:'100%',height:'100%'}} errorFallback={()=>{status('failed');return <p role="alert">{labels[4]}</p>}}/></div>
    {interactive&&<div className="controls"><button onClick={toggle} aria-label={playing?labels[1]:labels[0]}>{playing?'Ⅱ':'▶'}</button><button aria-label={labels[2]} onClick={()=>ref.current?.seekTo(0)}>↺</button><input ref={range} type="range" min="0" max={demo.durationInFrames-1} defaultValue={initial} aria-label={labels[3]} onChange={e=>{manual.current=true;ref.current?.pause();ref.current?.seekTo(Number(e.target.value))}}/><span>{(demo.durationInFrames/30).toFixed(1)}s</span></div>}
  </>
}
export function mount(demos:Record<string,Demo>){
  const demo=demos[document.body.dataset.sample||'']
  if(!demo){status('failed');return}
  document.documentElement.lang=locale
  createRoot(document.getElementById('root')!).render(<Boundary><App demo={demo}/></Boundary>)
}
