import React,{useState} from 'react'
import {MousePointer2,Square,Circle,PenTool,Hand} from 'lucide-react'
import {mount,usePreviewMotion} from './mount'
import {smoothuiSettings as settings} from './smoothui-catalog.mjs'
import PinnedList from '@smoothui/packages/smoothui/components/pinned-list'
import DurationPicker from '@smoothui/packages/smoothui/components/duration-picker'
import EmojiReaction from '@smoothui/packages/smoothui/components/emoji-reaction'
import VectorEditorToolbar from '@smoothui/packages/smoothui/components/vector-editor-toolbar'
import WalletCard from '@smoothui/packages/smoothui/components/wallet-card'
import DitherChart from '@smoothui/packages/smoothui/components/dither-chart'
import ContributionGraph from '@smoothui/packages/smoothui/components/contribution-graph'
import Book from '@smoothui/packages/smoothui/components/book'
import MusicToggle from '@smoothui/packages/smoothui/components/music-toggle'
import SwapPanel from '@smoothui/packages/smoothui/components/swap-panel'
function Shell({slug,children,note}:{slug:string,children:React.ReactNode,note:React.ReactNode}){return <main data-smoothui={slug}><section className="smooth-stage">{children}</section><output className="smooth-note" data-smooth-result>{note}</output></main>}
export function PinnedListDemo(){
 const [pinned,setPinned]=useState(['review'])
 return <Shell slug="pinned-list" note={'Pinned: '+pinned.join(', ')}><PinnedList {...settings['pinned-list']} pinnedIds={pinned} onPinnedChange={setPinned}/></Shell>
}
export function DurationPickerDemo(){
 const [value,setValue]=useState(settings['duration-picker'].defaultValue)
 return <Shell slug="duration-picker" note={'Duration: '+value+' seconds'}><DurationPicker {...settings['duration-picker']} value={value} onValueChange={setValue}/></Shell>
}
export function EmojiReactionDemo(){
 const [reactions,setReactions]=useState(settings['emoji-reaction'].reactions)
 const react=(id:string,reacted:boolean)=>setReactions(current=>{const found=current.find(r=>r.id===id);return found?current.map(r=>r.id===id?{...r,reacted,count:r.count+(reacted===r.reacted?0:reacted?1:-1)}:r):[...current,{id,emoji:id,label:id,count:reacted?1:0,reacted}]})
 return <Shell slug="emoji-reaction" note={'Selected: '+(reactions.filter(r=>r.reacted).map(r=>r.emoji).join(' ')||'none')}><EmojiReaction {...settings['emoji-reaction']} reactions={reactions} onReact={react}/></Shell>
}
export function VectorToolbarDemo(){
 const [tool,setTool]=useState('select')
 const tools=[{id:'select',label:'Select',shortcut:'v',icon:MousePointer2},{id:'shape',label:'Shapes',shortcut:'r',icon:Square,items:[{id:'rectangle',label:'Rectangle',shortcut:'r',icon:Square},{id:'ellipse',label:'Ellipse',shortcut:'o',icon:Circle}]},{id:'pen',label:'Pen',shortcut:'p',icon:PenTool},{id:'hand',label:'Hand',shortcut:'h',icon:Hand}]
 return <Shell slug="vector-editor-toolbar" note={'Tool: '+tool}><div className="smooth-canvas"><div className="smooth-art" data-tool={tool} aria-label={'Canvas tool '+tool}/><VectorEditorToolbar {...settings['vector-editor-toolbar']} tools={tools} activeTool={tool} onToolChange={setTool}/></div></Shell>
}
export function WalletCardDemo(){
 const [account,setAccount]=useState('studio'),[hidden,setHidden]=useState(false)
 return <Shell slug="wallet-card" note={'Account: '+account+' · balance '+(hidden?'hidden':'visible')}><div className="smooth-wallet"><WalletCard {...settings['wallet-card']} activeId={account} onActiveChange={setAccount} hidden={hidden} onHiddenChange={setHidden}/></div></Shell>
}
export function DitherChartDemo(){
 const [variant,setVariant]=useState('line'),[pixel,setPixel]=useState(3),{reduced}=usePreviewMotion()
 return <Shell slug="dither-chart" note={'Pixels '+pixel+' · values: 12, 28, 18, 36, 25'}><div className="smooth-chart"><DitherChart {...settings['dither-chart']} variant={variant as 'line'|'bar'|'donut'} pixelSize={pixel} animate={!reduced}/><div className="smooth-controls"><button className="demo-button" onClick={()=>setVariant(v=>v==='line'?'bar':v==='bar'?'donut':'line')}>Chart: {variant}</button><button className="demo-button" onClick={()=>setPixel(v=>v===3?5:3)}>Pixel size: {pixel}</button></div><p className="smooth-fallback">Visits · Mon12 · Tue28 · Wed18 · Thu36 · Fri25</p></div></Shell>
}
export function ContributionGraphDemo(){
 const [year,setYear]=useState(2026)
 return <Shell slug="contribution-graph" note={'Calendar year: '+year+' · scroll sideways for later months'}><div className="smooth-contributions"><ContributionGraph {...settings['contribution-graph']} year={year}/><button className="demo-button" onClick={()=>setYear(y=>y===2026?2025:2026)}>Year: {year}</button></div></Shell>
}
export function BookDemo(){
 const [turned,setTurned]=useState(false),{reduced}=usePreviewMotion()
 return <Shell slug="book" note={'Solid cover · '+(turned?'page edge visible':'front view')+(reduced?' · no transition':'')}><button className="smooth-book" aria-label="Turn solid book" aria-pressed={turned} data-turned={turned?'true':'false'} onClick={()=>setTurned(v=>!v)}><Book {...settings.book}/></button></Shell>
}
export function MusicToggleDemo(){
 const [playing,setPlaying]=useState(false),[progress,setProgress]=useState(.25)
 return <Shell slug="music-toggle" note={'Visual demo · '+(playing?'playing':'paused')+' · '+Math.round(progress*100)+'% · no audio'}><div className="smooth-music"><MusicToggle {...settings['music-toggle']} playing={playing} onPlayingChange={setPlaying} progress={progress} onSeek={setProgress}/><label>Track progress<input aria-label="Track progress" type="range" min="0" max="100" value={Math.round(progress*100)} onChange={e=>setProgress(Number(e.target.value)/100)}/></label></div></Shell>
}
export function SwapPanelDemo(){
 const [amount,setAmount]=useState('10'),[flip,setFlip]=useState(false),[done,setDone]=useState(false)
 const props=settings['swap-panel'],from=flip?props.to:props.from,to=flip?props.from:props.to,rate=flip ? 0.5 : 2,value=Number(amount),valid=Number.isFinite(value)&&value>=0&&value<=from.balance
 const quote={rate,output:valid?value*rate:0,fee:.1,priceImpact:.002}
 return <Shell slug="swap-panel" note={done?'Local quote reviewed · no transaction':'Local quote only · no wallet'}><div className="smooth-swap"><SwapPanel {...props} from={from} to={to} amount={amount} onAmountChange={v=>{setAmount(v);setDone(false)}} onFlip={()=>{setFlip(v=>!v);setDone(false)}} onSelectToken={()=>{setFlip(v=>!v);setDone(false)}} quote={quote} status={valid?'ready':'error'} error={valid?undefined:'Amount exceeds the local balance'} onSubmit={()=>{if(valid)setDone(true)}}/></div></Shell>
}
mount({'pinned-list':PinnedListDemo,'duration-picker':DurationPickerDemo,'emoji-reaction':EmojiReactionDemo,'vector-editor-toolbar':VectorToolbarDemo,'wallet-card':WalletCardDemo,'dither-chart':DitherChartDemo,'contribution-graph':ContributionGraphDemo,book:BookDemo,'music-toggle':MusicToggleDemo,'swap-panel':SwapPanelDemo})
