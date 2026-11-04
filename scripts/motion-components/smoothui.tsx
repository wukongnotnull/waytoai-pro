import FolderReveal from '@smoothui/packages/smoothui/components/folder-reveal'
import TimeMachineStack from '@smoothui/packages/smoothui/components/time-machine-stack'
import AIContextMeter from '@smoothui/packages/smoothui/components/ai-context-meter'
import AIApproval from '@smoothui/packages/smoothui/components/ai-approval'
import AITaskList from '@smoothui/packages/smoothui/components/ai-task-list'
import SwitchboardCard from '@smoothui/packages/smoothui/components/switchboard-card'
import CountryPicker from '@smoothui/packages/smoothui/components/country-picker'
import PixelBrushCanvas from '@smoothui/packages/smoothui/components/pixel-brush-canvas'
import MorphIcon from '@smoothui/packages/smoothui/components/morph-icon'
import UnlockFaceId from '@smoothui/packages/smoothui/components/unlock-face-id'
import ImageMetadataPreview from '@smoothui/packages/smoothui/components/image-metadata-preview'
import Phototab from '@smoothui/packages/smoothui/components/phototab'
import AsciiRender from '@smoothui/packages/smoothui/components/ascii-render'
import RansomNote from '@smoothui/packages/smoothui/components/ransom-note'
import AIReasoning from '@smoothui/packages/smoothui/components/ai-reasoning'
import AIArtifact from '@smoothui/packages/smoothui/components/ai-artifact'
import SocialSelector from '@smoothui/packages/smoothui/components/social-selector'
import PixelFlowField from '@smoothui/packages/smoothui/components/pixel-flow-field'
import EmbossSurface from '@smoothui/packages/smoothui/components/emboss-surface'
import React,{useState,useRef,useEffect} from 'react'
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
export function EmbossSurfaceDemo(){
 const [angle,setAngle]=useState(135),[inset,setInset]=useState(false)
 return <Shell slug="emboss-surface" note={'Relief: '+(inset?'inset':'raised')+' · light '+angle+'°'}><div className="relief-demo"><EmbossSurface {...settings['emboss-surface']} lightAngle={angle} variant={inset?'deboss':'emboss'} className="relief-surface"><span data-relief>STUDIO</span></EmbossSurface><label>Light angle<input aria-label="Light angle" type="range" min="0" max="360" step="15" value={angle} onChange={e=>setAngle(Number(e.target.value))}/></label><button className="demo-button" onClick={()=>setInset(v=>!v)}>Relief: {inset?'inset':'raised'}</button></div></Shell>
}

// Local demonstration data. No media, model, authentication or connection services.
const localArt=(color='#9b6b4c')=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="90"><rect width="160" height="90" fill="#faf9f6"/><circle cx="48" cy="45" r="30" fill="${color}"/><rect x="91" y="22" width="45" height="45" rx="8" fill="#292622"/></svg>`)
function DailyShell({slug,children,result}:{slug:string,children:React.ReactNode,result?:React.ReactNode}){const {reduced}=usePreviewMotion();return <main data-smoothui={slug} data-daily-new="true" data-reduced={reduced}><div className="smooth-stage"><section className="new-demo">{children}</section></div><p className="smooth-note" data-smooth-result>{result||'Local sample · keyboard and pointer controls'}</p></main>}
function useCanvasSupport(){const [available,setAvailable]=useState(true);useEffect(()=>{try{setAvailable(!!document.createElement('canvas').getContext('2d'))}catch{setAvailable(false)}},[]);return available}
export function FolderRevealDailyDemo(){const [open,setOpen]=useState(false);return <DailyShell slug="folder-reveal" result={'Folder: '+(open?'open':'closed')}><FolderReveal {...settings['folder-reveal']} open={open} onOpenChange={setOpen} items={['Brief','Notes','Draft'].map((label,i)=>({id:label,color:['#d8cbb8','#c5d3db','#ead7bb'][i],content:<strong className="local-document">{label}</strong>}))}/></DailyShell>}
export function TimeMachineStackDailyDemo(){const [index,setIndex]=useState(0);return <DailyShell slug="time-machine-stack" result={'Archive: '+(index+1)+' / 4'}><TimeMachineStack {...settings['time-machine-stack']} index={index} onIndexChange={setIndex} className="archive-stack" items={['Planning','Drafting','Review','Release'].map((label,i)=>({id:label,content:<div className="archive-page">{i+1} · {label}</div>}))}/></DailyShell>}
export function AIContextMeterDailyDemo(){const [used,setUsed]=useState(settings['ai-context-meter'].used);return <DailyShell slug="ai-context-meter" result={'Used: '+used+' / 10000'}><div className="capacity-space"><AIContextMeter {...settings['ai-context-meter']} used={used} breakdown={[{label:'Messages',tokens:used-1000},{label:'Instructions',tokens:1000}]}/></div><button className="demo-button" onClick={()=>setUsed(v=>v===4500?9700:4500)}>Change usage</button></DailyShell>}
export function AIApprovalDailyDemo(){const [epoch,setEpoch]=useState(0),[choice,setChoice]=useState('none');return <DailyShell slug="ai-approval" result={'Decision: '+choice}><AIApproval key={epoch} {...settings['ai-approval']} onDecide={option=>setChoice(option.id)}/><button className="demo-button" onClick={()=>{setEpoch(v=>v+1);setChoice('none')}}>Reset decision</button></DailyShell>}
export function AITaskListDailyDemo(){const [phase,setPhase]=useState(0);return <DailyShell slug="ai-task-list" result={'Phase: '+phase}><AITaskList {...settings['ai-task-list']} tasks={[{id:'review',label:'Review input',status:'done',children:[{id:'license',label:'Check license',status:phase?'done':'running'}]},{id:'build',label:'Build sample',status:phase?'failed':'pending'}]}/><button className="demo-button" onClick={()=>setPhase(v=>1-v)}>Advance tasks</button></DailyShell>}
export function SwitchboardCardDailyDemo(){const [pattern,setPattern]=useState(0);const {reduced}=usePreviewMotion();return <DailyShell slug="switchboard-card" result={'Pattern: '+pattern}><SwitchboardCard key={pattern+'-'+reduced} {...settings['switchboard-card']} className="compact-switchboard" title="Local light board" subtitle="Off · medium · high" randomLights={pattern===0&&!reduced} gridPattern={pattern===0&&!reduced?undefined:Array.from({length:48},(_,i)=>(i+pattern)%3===0?1:0)} transitionDuration={reduced?0:200}/><button className="demo-button" onClick={()=>setPattern(v=>(v+1)%3)}>Change pattern</button></DailyShell>}
export function CountryPickerDailyDemo(){const [open,setOpen]=useState(false),[value,setValue]=useState('CN');return <DailyShell slug="country-picker" result={'Country: '+value}><CountryPicker {...settings['country-picker']} open={open} onOpenChange={setOpen} value={value} onValueChange={setValue} trigger={'Country: '+value}/></DailyShell>}
export function PixelBrushCanvasDailyDemo(){const api=useRef<any>(null),[count,setCount]=useState(0),[brush,setBrush]=useState<any>('pencil');const available=useCanvasSupport();const [cells,setCells]=useState<number[]>([]);return <DailyShell slug="pixel-brush-canvas" result={'Painted: '+count}><div className="pixel-editor">{available?<PixelBrushCanvas {...settings['pixel-brush-canvas']} brush={brush} onBrushChange={setBrush} ref={api} onChange={pixels=>setCount([...pixels].filter(Boolean).length)}/>:<div className="pixel-fallback" role="group" aria-label="Fallback pixel grid">{Array.from({length:48},(_,i)=><button key={i} aria-label={'Cell '+(i+1)} aria-pressed={cells.includes(i)} style={{background:cells.includes(i)?'#9b6b4c':'transparent'}} onClick={()=>{const next=cells.includes(i)?cells.filter(x=>x!==i):[...cells,i];setCells(next);setCount(next.length)}}/>)}</div>}<div className="smooth-controls"><button className="demo-button" onClick={()=>setBrush(b=>b==='pencil'?'eraser':'pencil')}>Brush: {brush}</button><button className="demo-button" disabled={!available} onClick={()=>api.current?.undo()}>Undo stroke</button><button className="demo-button" onClick={()=>{api.current?.clear();setCells([]);setCount(0)}}>Clear pixels</button></div>{!available&&<p>Canvas unavailable · editable cell grid</p>}</div></DailyShell>}
export function MorphIconDailyDemo(){const [active,setActive]=useState(false);return <DailyShell slug="morph-icon" result={'Active: '+active}><button className="glyph-toggle" aria-label="Toggle glyph geometry" aria-pressed={active} onClick={()=>setActive(v=>!v)}>{(['grid','menu','play'] as const).map(variant=><MorphIcon key={variant} {...settings['morph-icon']} variant={variant} active={active}/>)}</button></DailyShell>}
export function UnlockFaceIdDailyDemo(){const [status,setStatus]=useState<any>('idle');return <DailyShell slug="unlock-face-id" result={'Simulated status: '+status}><UnlockFaceId {...settings['unlock-face-id']} status={status} onScan={()=>setStatus('scanning')}><span>Local preview content</span></UnlockFaceId><div className="smooth-controls"><button className="demo-button" onClick={()=>setStatus('success')}>Resolve success</button><button className="demo-button" onClick={()=>setStatus('error')}>Resolve failure</button><button className="demo-button" onClick={()=>setStatus('idle')}>Reset scan</button></div></DailyShell>}
export function ImageMetadataPreviewDailyDemo(){const [shared,setShared]=useState(false);return <DailyShell slug="image-metadata-preview" result={shared?'Local share callback':'Inline SVG · no external image'}><div className="metadata-stage"><ImageMetadataPreview {...settings['image-metadata-preview']} imageSrc={localArt()} onShare={()=>setShared(true)}/></div></DailyShell>}
export function PhototabDailyDemo(){return <DailyShell slug="phototab"><Phototab {...settings.phototab} tabs={['Clay','Blue','Green'].map((name,i)=>({name,icon:<span style={{display:'inline-flex',width:20,height:20,alignItems:'center',justifyContent:'center'}}>{i+1}</span>,image:localArt(['#9b6b4c','#4c789b','#4c9b6b'][i])}))}/></DailyShell>}
export function AsciiRenderDailyDemo(){const [invert,setInvert]=useState(false),[columns,setColumns]=useState(32);return <DailyShell slug="ascii-render" result={'Columns: '+columns+' · inverted: '+invert}><AsciiRender {...settings['ascii-render']} columns={columns} invert={invert} source={{src:localArt(),type:'image'}} alt="Local circle and square ASCII study"/><div className="smooth-controls"><button className="demo-button" onClick={()=>setInvert(v=>!v)}>Invert luminance</button><button className="demo-button" onClick={()=>setColumns(v=>v===32?40:32)}>Change columns</button></div></DailyShell>}
export function RansomNoteDailyDemo(){const [seed,setSeed]=useState(settings['ransom-note'].seed);return <DailyShell slug="ransom-note" result={'Paper seed: '+seed}><RansomNote key={seed} {...settings['ransom-note']} seed={seed}/><button className="demo-button" onClick={()=>setSeed(v=>v+1)}>Reassemble letters</button></DailyShell>}
export function AIReasoningDailyDemo(){const [streaming,setStreaming]=useState(true);return <DailyShell slug="ai-reasoning" result={streaming?'Local trace running':'Local trace completed'}><AIReasoning {...settings['ai-reasoning']} isStreaming={streaming}><p>Read source → compare behavior → verify license.</p></AIReasoning><button className="demo-button" onClick={()=>setStreaming(v=>!v)}>{streaming?'Complete trace':'Restart trace'}</button></DailyShell>}
export function AIArtifactDailyDemo(){const [count,setCount]=useState(0);return <DailyShell slug="ai-artifact" result={"Local actions: "+count}><AIArtifact {...settings['ai-artifact']} preview={<button className="demo-button" onClick={()=>setCount(v=>v+1)}>Local action</button>}/></DailyShell>}
export function SocialSelectorDailyDemo(){return <DailyShell slug="social-selector"><SocialSelector {...settings['social-selector']} platforms={['Journal','Gallery','Notes'].map((name,i)=>({name,domain:name.toLowerCase()+'.local',url:'/motion-prompt#local-'+i,icon:<span style={{display:'inline-flex',width:20,height:20,alignItems:'center',justifyContent:'center'}}>{i+1}</span>}))}/></DailyShell>}
export function PixelFlowFieldDailyDemo(){const [scatter,setScatter]=useState(0);const {playing}=usePreviewMotion();const available=useCanvasSupport();return <DailyShell slug="pixel-flow-field" result={'Scatter: '+scatter}><div className="flow-field">{available?<PixelFlowField {...settings['pixel-flow-field']} paused={!playing} scatter={scatter}/>:<p role="img" aria-label="Static FLOW word">FLOW · Canvas unavailable</p>}</div><button className="demo-button" onClick={()=>setScatter(v=>v+1)}>Scatter field</button></DailyShell>}
mount({'folder-reveal':FolderRevealDailyDemo,'time-machine-stack':TimeMachineStackDailyDemo,'ai-context-meter':AIContextMeterDailyDemo,'ai-approval':AIApprovalDailyDemo,'ai-task-list':AITaskListDailyDemo,'switchboard-card':SwitchboardCardDailyDemo,'country-picker':CountryPickerDailyDemo,'pixel-brush-canvas':PixelBrushCanvasDailyDemo,'morph-icon':MorphIconDailyDemo,'unlock-face-id':UnlockFaceIdDailyDemo,'image-metadata-preview':ImageMetadataPreviewDailyDemo,'phototab':PhototabDailyDemo,'ascii-render':AsciiRenderDailyDemo,'ransom-note':RansomNoteDailyDemo,'ai-reasoning':AIReasoningDailyDemo,'ai-artifact':AIArtifactDailyDemo,'social-selector':SocialSelectorDailyDemo,'pixel-flow-field':PixelFlowFieldDailyDemo,'emboss-surface':EmbossSurfaceDemo,'pinned-list':PinnedListDemo,'duration-picker':DurationPickerDemo,'emoji-reaction':EmojiReactionDemo,'vector-editor-toolbar':VectorToolbarDemo,'wallet-card':WalletCardDemo,'dither-chart':DitherChartDemo,'contribution-graph':ContributionGraphDemo,book:BookDemo,'music-toggle':MusicToggleDemo,'swap-panel':SwapPanelDemo})
