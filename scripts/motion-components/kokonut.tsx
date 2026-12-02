import D07ActionSearchBar from '@kokonut/components/kokonutui/action-search-bar'
import D07BellButton from '@kokonut/components/kokonutui/bell-button'
import D07CardFlip from '@kokonut/components/kokonutui/card-flip'
import D07CardStack from '@kokonut/components/kokonutui/card-stack'
import D07CarouselCards from '@kokonut/components/kokonutui/carousel-cards'
import D07NowPlaying from '@kokonut/components/kokonutui/liquid-glass-card'
import D07LiquidSlider from '@kokonut/components/kokonutui/liquid-slider'
import D07MorphicNavbar from '@kokonut/components/kokonutui/morphic-navbar'
import D07ParticleButton from '@kokonut/components/kokonutui/particle-button'
import D07CradleText from '@kokonut/components/kokonutui/cradle-text'
import D07PluckedText from '@kokonut/components/kokonutui/plucked-text'
import D07SwooshText from '@kokonut/components/kokonutui/swoosh-text'
import D07DrapeBackground from '@kokonut/components/kokonutui/drape-background'
import D07HalftoneBackground from '@kokonut/components/kokonutui/halftone-background'
import D07RainGlassBackground from '@kokonut/components/kokonutui/rain-glass-background'
import D07CausticsBackground from '@kokonut/components/kokonutui/caustics-background'
import D07InkBackground from '@kokonut/components/kokonutui/ink-background'
import {ShadowText as D07ShadowText} from '@kokonut/components/kokonutui/shadow-text'
import D07AttractButton from '@kokonut/components/kokonutui/attract-button'
import D07ShapeHero from '@kokonut/components/kokonutui/shape-hero'
import ActivityTerrain from '@kokonut/components/kokonutui/activity-terrain'
import AppleActivityCard from '@kokonut/components/kokonutui/apple-activity-card'
import MetricCard from '@kokonut/components/kokonutui/metric-card'
import UptimeCard from '@kokonut/components/kokonutui/uptime-card'
import LiquidGauge from '@kokonut/components/kokonutui/liquid-gauge'
import {StatusIsland} from '@kokonut/components/kokonutui/status-island'
import ScrollIndex from '@kokonut/components/kokonutui/scroll-index'
import ContactSheet from '@kokonut/components/kokonutui/contact-sheet'
import LightboxGrid from '@kokonut/components/kokonutui/lightbox-grid'
import PageFlip from '@kokonut/components/kokonutui/page-flip'
import TearButton from '@kokonut/components/kokonutui/tear-button'
import HoldButton from '@kokonut/components/kokonutui/hold-button'
import UndoButton from '@kokonut/components/kokonutui/undo-button'
import {AddToCartButton} from '@kokonut/components/kokonutui/cart-button'
import CommandButton from '@kokonut/components/kokonutui/command-button'
import ProfileDropdown from '@kokonut/components/kokonutui/profile-dropdown'
import AIInlineEdit from '@kokonut/components/kokonutui/ai-inline-edit'
import AIModelSelector from '@kokonut/components/kokonutui/ai-model-selector'
import AIToolApproval from '@kokonut/components/kokonutui/ai-tool-approval'
import {AIAutocomplete} from '@kokonut/components/kokonutui/ai-autocomplete'
import AvatarPicker from '@kokonut/components/kokonutui/avatar-picker'
import BoardingPass from '@kokonut/components/kokonutui/boarding-pass'
import CardField from '@kokonut/components/kokonutui/card-field'
import ClipTrimmer from '@kokonut/components/kokonutui/clip-trimmer'
import CurrencyTransfer from '@kokonut/components/kokonutui/currency-transfer'
import DetentDial from '@kokonut/components/kokonutui/detent-dial'
import FocalPointPicker from '@kokonut/components/kokonutui/focal-point-picker'
import MarkingMenu from '@kokonut/components/kokonutui/marking-menu'
import PhotoStraighten from '@kokonut/components/kokonutui/photo-straighten'
import PullCord from '@kokonut/components/kokonutui/pull-cord'
import ReceiptPrinter from '@kokonut/components/kokonutui/receipt-printer'
import SignaturePad from '@kokonut/components/kokonutui/signature-pad'
import StayPicker from '@kokonut/components/kokonutui/stay-picker'
import SyncedTranscript from '@kokonut/components/kokonutui/synced-transcript'
import TeamSelector from '@kokonut/components/kokonutui/team-selector'
import TimezonePlanner from '@kokonut/components/kokonutui/timezone-planner'
import AIAgentLanes from '@kokonut/components/kokonutui/ai-agent-lanes'
import AIMemory from '@kokonut/components/kokonutui/ai-memory'
import AIMessageQueue from '@kokonut/components/kokonutui/ai-message-queue'
import AIRedact from '@kokonut/components/kokonutui/ai-redact'
import React, {useState,useCallback} from 'react'
import {mount,usePreviewMotion} from './mount'
import {kokonutSettings as settings} from './kokonut-catalog.mjs'
import AmountPad from '@kokonut/components/kokonutui/amount-pad'
import TipSelector from '@kokonut/components/kokonutui/tip-selector'
import SeatMap from '@kokonut/components/kokonutui/seat-map'
import SpendingRing from '@kokonut/components/kokonutui/spending-ring'
import SaveButton from '@kokonut/components/kokonutui/save-button'
import AITokenAlternatives from '@kokonut/components/kokonutui/ai-token-alternatives'
import AIDiffReview from '@kokonut/components/kokonutui/ai-diff-review'
import AIBranches from '@kokonut/components/kokonutui/ai-branches'
import SlotPicker from '@kokonut/components/kokonutui/slot-picker'
import LocationPicker from '@kokonut/components/kokonutui/location-picker'
import WidgetGrid, { type WidgetLayoutItem } from '@kokonut/components/kokonutui/bento-grid'
import { MarkerText, Mark } from '@kokonut/components/kokonutui/marker-text'
import SplitFlapText from '@kokonut/components/kokonutui/split-flap-text'
import SwitchButton from '@kokonut/components/kokonutui/switch-button'
import DotField from '@kokonut/components/kokonutui/dot-field'
import SmoothTab from '@kokonut/components/kokonutui/smooth-tab'
function Shell({slug,children,result='Local sample data · no network'}:{slug:string,children:React.ReactNode,result?:string}){
 const {reduced}=usePreviewMotion()
 return <main className="daily-shell kokonut-shell" data-reduced={reduced}><div className="daily-stage koko-stage"><section className="koko-demo" data-kokonut={slug}>{children}</section></div><div className="daily-controls"><output data-koko-result aria-live="polite">{result}</output></div><p className="daily-note">Kokonut UI · local interactive reference</p></main>
}
export function AmountPadDemo(){
 const [result,setResult]=useState('Local amount entry')
 return <Shell slug="amount-pad" result={result}><AmountPad {...settings['amount-pad']} className="koko-widget" onSend={(amount:number)=>setResult('Sent $'+amount.toFixed(2)+' locally')}/></Shell>
}
export function TipSelectorDemo(){
 const [result,setResult]=useState('Local gratuity calculator')
 return <Shell slug="tip-selector" result={result}><TipSelector {...settings['tip-selector']} className="koko-widget" onPay={(total:number)=>setResult('Confirmed $'+total.toFixed(2)+' locally')}/></Shell>
}
export function SeatMapDemo(){
 const [result,setResult]=useState('Choose local seats')
 return <Shell slug="seat-map" result={result}><SeatMap {...settings['seat-map']} className="koko-widget" onChange={(seats:string[])=>setResult('Seats: '+(seats.join(', ')||'none'))} onContinue={(seats:string[],total:number)=>setResult('Reserved '+seats.join(', ')+' · $'+total.toFixed(2)+' locally')}/></Shell>
}
export function SpendingRingDemo(){
 const total=settings['spending-ring'].categories.reduce((sum:number,category:{amount:number})=>sum+category.amount,0)
 const formatted=new Intl.NumberFormat('en-US',{style:'currency',currency:settings['spending-ring'].currency}).format(total)
 return <Shell slug="spending-ring" result={'Total '+formatted}><SpendingRing {...settings['spending-ring']} className="koko-widget"/></Shell>
}
export function SaveCollectionDemo(){
 const [result,setResult]=useState('No local save')
 return <Shell slug="save-button" result={result}><SaveButton {...settings['save-button']} className="koko-widget" onSave={(id:string)=>setResult('Saved to '+id)} onMove={(id:string)=>setResult('Moved to '+id)} onRemove={()=>setResult('Removed local save')}/></Shell>
}
export function TokenAlternativesDemo(){
 return <Shell slug="ai-token-alternatives"><AITokenAlternatives {...settings['ai-token-alternatives']} className="koko-widget" compose={()=>['Choose ',{slot:'tone'},' for the local launch.']}/></Shell>
}
export function DiffReviewDemo(){
 const [result,setResult]=useState('Review local code examples')
 return <Shell slug="ai-diff-review" result={result}><AIDiffReview {...settings['ai-diff-review']} className="koko-widget" onDecision={(path:string,decision:string)=>setResult(path+': '+decision)}/></Shell>
}
export function ConversationBranchesDemo(){
 return <Shell slug="ai-branches"><AIBranches {...settings['ai-branches']} className="koko-widget" reply={(prompt:string)=>'Local reply: '+prompt}/></Shell>
}
export function SlotPickerDemo(){
 const [result,setResult]=useState('Choose a local appointment')
 return <Shell slug="slot-picker" result={result}><SlotPicker {...settings['slot-picker']} className="koko-widget" onBook={(slot:{date:string,start:number,minutes:number})=>setResult('Booked '+slot.date+' '+slot.start+' for '+slot.minutes+' min locally')}/></Shell>
}
export function LocationPickerDemo(){
 const [result,setResult]=useState('Choose a local curb')
 return <Shell slug="location-picker" result={result}><LocationPicker {...settings['location-picker']} className="koko-widget" onConfirm={(pickup:{address:string})=>setResult('Pickup: '+pickup.address+' · local demo')}/></Shell>
}
// Local adapters contain no remote service, upload, payment or model request.
const daily05Art='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600"><rect width="900" height="600" fill="#d3e2dc"/><circle cx="660" cy="160" r="105" fill="#d59654"/><path d="M0 520 270 130 470 410 660 260 900 540V600H0" fill="#315e63"/><path d="M160 600 400 280 560 600" fill="#688b7b"/><rect x="90" y="410" width="110" height="150" rx="20" fill="#e6c7a2"/></svg>')
function Daily05Shell({slug,result='',children}:{slug:string;result?:string;children:React.ReactNode}){const{reduced}=usePreviewMotion();return <main className="daily-shell kokonut-shell daily05-shell" data-reduced={reduced} data-daily05={slug}><div className="daily-stage daily05-stage"><section className="daily05-content" data-kokonut={slug}>{children}</section></div><output className="daily05-result" aria-live="polite">{result}</output><p className="daily-note">Local data · no external services</p></main>}
const localFlight={airline:'Local Air',number:'LA205',from:{code:'AAA',city:'Local North',time:'12:30'},to:{code:'BBB',city:'Local South',time:'14:00'},date:'05 Nov 2026',gate:'A10',boards:'12:00',seat:'4B',group:'2',passenger:'Local Guest',status:'on-time' as const}
const localNight=(date:string)=>({price:50,blocked:date==='2026-11-07'})
const localPlanDate=new Date('2026-11-05T12:00:00Z')
const localPeople=[{id:'north',name:'North colleague',city:'New York',timeZone:'America/New_York',workStart:9,workEnd:17},{id:'south',name:'South colleague',city:'London',timeZone:'Europe/London',workStart:9,workEnd:17}]
const localMembers=[{id:'a',name:'Ari Local'},{id:'b',name:'Bo Local'},{id:'c',name:'Cam Local'}]
const localSegments=[{id:'one',speaker:'Ari',start:0,end:4,text:'A local transcript follows the current word.'},{id:'two',speaker:'Bo',start:4,end:8,text:'Choose a word to seek its exact time.'}]
const localLanes=[{id:'lead',name:'Local lead',steps:[{tool:'think' as const,label:'Plan locally',start:0,end:1,result:'Two tasks planned'},{tool:'write' as const,label:'Combine results',start:2,end:3,result:'Local summary ready'}]},{id:'helper',name:'Local helper',steps:[{tool:'read' as const,label:'Read fixture',start:1,end:2,result:'Local fixture only'}],summary:'Fixture reviewed'}]
const localRemember=(text:string)=>({reply:'Saved locally: '+text,memory:{text,group:'Local'}})
const localRespond=(text:string)=>({steps:['Read local text','Prepare local answer'],reply:'Local response: '+text})
function signatureSvg(text:string){const safe=text.replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]!));return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 100"><text x="12" y="65" font-family="cursive" font-size="32">'+safe+'</text></svg>'}
export function Daily05AvatarDemo(){const[result,setResult]=useState('Choose a local avatar');const changed=useCallback((v:{seed:string})=>setResult('Avatar seed: '+v.seed),[]);return <Daily05Shell slug="avatar-picker" result={result}><AvatarPicker defaultValue={{displayName:'Local Guest',variant:0}} onChange={changed} onComplete={v=>setResult('Confirmed avatar: '+v.seed)} name="local-avatar" className="daily05-widget"/></Daily05Shell>}
export function Daily05BoardingDemo(){const[changed,setChanged]=useState(false);return <Daily05Shell slug="boarding-pass" result={changed?'Gate changed to B12':'Original gate A10'}><BoardingPass flight={{...localFlight,...(changed?{gate:'B12',boards:'12:30',status:'gate-change' as const,note:'Local gate update'}:{})}} className="daily05-widget"/><button className="demo-button" onClick={()=>setChanged(v=>!v)}>Change local gate</button></Daily05Shell>}
export function Daily05CardDemo(){const[result,setResult]=useState('Test card only');return <Daily05Shell slug="card-field" result={result}><CardField amount={48} testMode={false} onPay={()=>setResult('Local test payment accepted')} className="daily05-widget"/></Daily05Shell>}
export function Daily05ClipDemo(){const[result,setResult]=useState('');const changed=useCallback((v:{start:number;end:number})=>setResult('Kept range: '+v.start.toFixed(1)+'–'+v.end.toFixed(1)),[]);return <Daily05Shell slug="clip-trimmer" result={result}><ClipTrimmer src={daily05Art} alt="Local geometric landscape" duration={12} defaultRange={{start:2,end:9}} minLength={1} onRangeChange={changed} className="daily05-widget"/></Daily05Shell>}
export function Daily05TransferDemo(){const[status,setStatus]=useState<'processing'|'completed'|'failed'>('processing');return <Daily05Shell slug="currency-transfer" result={'Transfer state: '+status}><CurrencyTransfer from={{amount:100,currency:'USD',bank:'Local Bank',last4:'1111'}} to={{amount:92,currency:'EUR',bank:'Local Bank',name:'Local Guest',last4:'2222'}} rate={.92} txnId="LOCAL-205" timestamp="12:00" status={status} onRetry={()=>setStatus('processing')} className="daily05-widget"/><div className="daily05-controls"><button className="demo-button" onClick={()=>setStatus('completed')}>Complete local transfer</button><button className="demo-button" onClick={()=>setStatus('failed')}>Fail local transfer</button></div></Daily05Shell>}
export function Daily05DetentDemo(){const[value,setValue]=useState(21);return <Daily05Shell slug="detent-dial" result={'Temperature: '+value.toFixed(1)}><DetentDial label="Local temperature" value={value} onValueChange={setValue} min={16} max={30} step={.5} size={210} className="daily05-widget"/></Daily05Shell>}
export function Daily05FocalDemo(){const[result,setResult]=useState('');const changed=useCallback((v:{x:number;y:number})=>setResult('Focal point: '+v.x.toFixed(2)+','+v.y.toFixed(2)),[]);return <Daily05Shell slug="focal-point-picker" result={result}><FocalPointPicker src={daily05Art} alt="Local focal landscape" imageRatio={1.5} defaultValue={{x:.5,y:.5}} crops={[{label:'Square',ratio:1},{label:'Banner',ratio:2.5}]} onValueChange={changed} className="daily05-widget"/></Daily05Shell>}
export function Daily05MarkingDemo(){const[result,setResult]=useState('Choose a local direction');return <Daily05Shell slug="marking-menu" result={result}><MarkingMenu onSelect={v=>setResult('Selected: '+v.label)} className="daily05-widget"/></Daily05Shell>}
export function Daily05StraightenDemo(){const[result,setResult]=useState('');const changed=useCallback((v:number)=>setResult('Correction: '+v.toFixed(1)+' degrees'),[]);return <Daily05Shell slug="photo-straighten" result={result}><PhotoStraighten src={daily05Art} alt="Local tilted landscape" tilt={4.2} aspectRatio={1.5} onAngleChange={changed} className="daily05-widget"/></Daily05Shell>}
export function Daily05CordDemo(){const[checked,setChecked]=useState(true);return <Daily05Shell slug="pull-cord" result={'Desk lamp: '+(checked?'on':'off')}><PullCord checked={checked} onCheckedChange={setChecked} label="Local desk lamp" className="daily05-widget"/></Daily05Shell>}
export function Daily05ReceiptDemo(){const[result,setResult]=useState('Ready to print locally');return <Daily05Shell slug="receipt-printer" result={result}><ReceiptPrinter merchant="Local ceramics" order="#205" date="05 Nov 2026" items={[{name:'Local cup',price:12,quantity:2}]} tax={0} autoPrint={false} onPrint={()=>setResult('Printed local receipt')} onTear={()=>setResult('Torn local receipt')} className="daily05-widget"/></Daily05Shell>}
export function Daily05SignatureDemo(){const[svg,setSvg]=useState<string|null>(null);const[canDraw]=useState(()=>!!document.createElement('canvas').getContext('2d'));return <Daily05Shell slug="signature-pad" result={svg?'SVG signature generated locally':'Signature empty'}>{canDraw?<SignaturePad label="Local signature" onChange={setSvg} className="daily05-widget"/>:<label>Canvas unavailable · typed signature<input aria-label="Typed signature" onChange={event=>setSvg(event.target.value?signatureSvg(event.target.value):null)}/></label>}<details><summary>Signature SVG output</summary><textarea aria-label="Signature SVG" readOnly value={svg||''}/></details></Daily05Shell>}
export function Daily05StayDemo(){const[result,setResult]=useState('Choose at least two available nights');return <Daily05Shell slug="stay-picker" result={result}><StayPicker month="2026-11" getNight={localNight} minNights={2} onReserve={v=>setResult('Reserved locally: '+v.checkIn+' to '+v.checkOut+' $'+v.total)} className="daily05-widget"/></Daily05Shell>}
export function Daily05TranscriptDemo(){const[result,setResult]=useState('');const changed=useCallback((v:number)=>setResult('Time: '+v.toFixed(1)),[]);return <Daily05Shell slug="synced-transcript" result={result}><SyncedTranscript title="Local transcript · simulated playback" segments={localSegments} duration={8} onTimeChange={changed} className="daily05-widget"/></Daily05Shell>}
export function Daily05TeamDemo(){const[count,setCount]=useState(3);return <Daily05Shell slug="team-selector" result={'Seats: '+count+' · monthly $'+count*8}><TeamSelector members={localMembers} value={count} onChange={setCount} min={1} max={6} pricePerSeat={8} className="daily05-widget"/></Daily05Shell>}
export function Daily05TimezoneDemo(){const[result,setResult]=useState('');const changed=useCallback((v:unknown)=>setResult('Meeting: '+JSON.stringify(v)),[]);return <Daily05Shell slug="timezone-planner" result={result}><TimezonePlanner people={localPeople} date={localPlanDate} defaultStart={540} defaultDuration={60} onChange={changed} className="daily05-widget"/></Daily05Shell>}
export function Daily05LanesDemo(){return <Daily05Shell slug="ai-agent-lanes" result="Local simulated tools only"><AIAgentLanes task="Review two local fixtures" lanes={localLanes} answer="Both local fixtures reviewed" className="daily05-widget"/></Daily05Shell>}
export function Daily05MemoryDemo(){return <Daily05Shell slug="ai-memory" result="Local memory only · no model"><AIMemory title="Local memory demo" initialMemories={[]} suggestions={['I prefer morning meetings']} remember={localRemember} className="daily05-widget"/></Daily05Shell>}
export function Daily05QueueDemo(){return <Daily05Shell slug="ai-message-queue" result="Local queue only · no model"><AIMessageQueue title="Local task queue" initialPrompt="Review local fixture" initialQueue={['Add local tests','Keep local labels']} respond={localRespond} stepMs={700} className="daily05-widget"/></Daily05Shell>}
export function Daily05RedactDemo(){return <Daily05Shell slug="ai-redact" result="Masked data stays local · no model"><AIRedact title="Local redaction demo" defaultValue="Contact Local Guest at local@example.test." names={['Local Guest']} respond={masked=>'Local echo: '+masked} className="daily05-widget"/></Daily05Shell>}

function Daily06Shell({slug,children,result='Local data only'}:{slug:string,children:React.ReactNode,result?:string}){
 const {reduced}=usePreviewMotion();return <main className="daily-shell daily06-shell kokonut-shell" data-reduced={reduced}><div className="daily-stage koko-stage"><section className="koko-demo daily06-demo" data-kokonut={slug}>{children}</section></div><div className="daily-controls"><output data-koko-result aria-live="polite">{result}</output></div><p className="daily-note">Local interactive study · no network service</p></main>
}
export function Daily06ActivityTerrainDemo(){const fallback=!document.createElement('canvas').getContext('2d');return <Daily06Shell slug="activity-terrain">{fallback?<section aria-label="Activity data fallback"><h2>Local activity</h2><table><tbody>{settings['activity-terrain'].data.map((value:number,i:number)=><tr key={i}><th>Day {i+1}</th><td>{value}</td></tr>)}</tbody></table></section>:<ActivityTerrain {...settings['activity-terrain']} className="daily06-widget"/>}</Daily06Shell>}
function useDaily06Compact(){const [compact,setCompact]=useState(()=>innerHeight<330);React.useEffect(()=>{const changed=()=>setCompact(innerHeight<330);window.addEventListener('resize',changed);return()=>window.removeEventListener('resize',changed)},[]);return compact}
export function Daily06AppleActivityCardDemo(){const [extra,setExtra]=useState(false);const compact=useDaily06Compact();return <Daily06Shell slug="apple-activity-card" result={extra?'Local goals advanced':'Local goals baseline'}><AppleActivityCard {...settings['apple-activity-card']} activities={settings['apple-activity-card'].activities.map((a:any,i:number)=>({...a,size:compact?128-i*42:a.size,current:a.current+(extra?80:0)}))} className="daily06-widget"/><button className="demo-button" onClick={()=>setExtra(v=>!v)}>Advance local goals</button></Daily06Shell>}
export function Daily06MetricCardDemo(){return <Daily06Shell slug="metric-card"><MetricCard {...settings['metric-card']} className="daily06-widget"/></Daily06Shell>}
export function Daily06UptimeCardDemo(){return <Daily06Shell slug="uptime-card"><UptimeCard {...settings['uptime-card']} className="daily06-widget"/></Daily06Shell>}
export function Daily06LiquidGaugeDemo(){const [value,setValue]=useState(35);return <Daily06Shell slug="liquid-gauge" result={'Capacity: '+value+' L'}><LiquidGauge {...settings['liquid-gauge']} value={value} onValueChange={setValue} className="daily06-widget"/></Daily06Shell>}
export function Daily06StatusIslandDemo(){const [tasks,setTasks]=useState<any[]>([{id:'local-task',label:'Local draft export',detail:'No file written',status:'running',progress:.4}]);return <Daily06Shell slug="status-island" result={tasks[0]?.status||'No local task'}><StatusIsland tasks={tasks} dismissAfter={0} className="daily06-widget"/><button className="demo-button" onClick={()=>setTasks([{id:'local-task',label:'Local draft export',detail:'Local result ready',status:'done',progress:1}])}>Finish local task</button><button className="demo-button" onClick={()=>setTasks([{id:'local-task',label:'Local draft export',detail:'No file written',status:'running',progress:.4}])}>Restart local task</button></Daily06Shell>}
export function Daily06ScrollIndexDemo(){return <Daily06Shell slug="scroll-index"><ScrollIndex {...settings['scroll-index']} className="daily06-widget"><article style={{paddingBottom:600}}>{["Introduction","Selection","Motion","Accessibility","Shipping"].map((title,i)=><section key={title} style={{minHeight:240}}><h2 style={{fontSize:22,fontWeight:650,marginBottom:16}}>{title}</h2><p>Local field note {i+1}. Use the heading rail to move through this article. Controls preserve keyboard access and readable final states.</p></section>)}</article></ScrollIndex></Daily06Shell>}
export function Daily06ContactSheetDemo(){const [result,setResult]=useState('No local frames exported');return <Daily06Shell slug="contact-sheet" result={result}><ContactSheet {...settings['contact-sheet']} className="daily06-widget" onExport={(ids:number[])=>setResult('Local frame picks: '+ids.join(', '))}/></Daily06Shell>}
export function Daily06LightboxGridDemo(){return <Daily06Shell slug="lightbox-grid"><LightboxGrid {...settings['lightbox-grid']} className="daily06-widget"/></Daily06Shell>}
export function Daily06PageFlipDemo(){const [spread,setSpread]=useState(0);return <Daily06Shell slug="page-flip" result={'Local spread: '+spread}><PageFlip onSpreadChange={setSpread} className="daily06-widget" pages={['Local Field Notes','Observe','Collect','Arrange','Refine','Complete'].map((t,i)=><article key={t} className="daily06-page"><small>0{i+1} / LOCAL STUDY</small><h2>{t}</h2><p>Paper, geometry and readable content.</p><div style={{background:['#c7d2fe','#fde68a','#99f6e4'][i%3]}}/></article>)}/></Daily06Shell>}
export function Daily06TearButtonDemo(){const [done,setDone]=useState(false);return <Daily06Shell slug="tear-button" result={done?'Local draft archived':'Local draft unchanged'}><TearButton {...settings['tear-button']} onConfirm={()=>setDone(true)} className="daily06-widget"/></Daily06Shell>}
export function Daily06HoldButtonDemo(){const [done,setDone]=useState(false);return <Daily06Shell slug="hold-button" result={done?'Confirmed locally':'No local action'}><HoldButton {...settings['hold-button']} onHoldComplete={()=>setDone(true)}>Hold to confirm locally</HoldButton></Daily06Shell>}
export function Daily06UndoButtonDemo(){const [result,setResult]=useState('Local draft unchanged');return <Daily06Shell slug="undo-button" result={result}><UndoButton {...settings['undo-button']} onAction={()=>setResult('Local archive pending')} onUndo={()=>setResult('Local draft restored')} onCommit={()=>setResult('Local archive committed')}/></Daily06Shell>}
export function Daily06AddToCartButtonDemo(){const [q,setQ]=useState(0);return <Daily06Shell slug="cart-button" result={'Local quantity: '+q}><AddToCartButton {...settings['cart-button']} quantity={q} onQuantityChange={setQ}/></Daily06Shell>}
export function Daily06CommandButtonDemo(){const [count,setCount]=useState(0);return <Daily06Shell slug="command-button" result={'Local commands: '+count}><CommandButton {...settings['command-button']} onClick={()=>setCount(n=>n+1)}>Run local command</CommandButton><label>Typing field<input aria-label="Local typing field"/></label></Daily06Shell>}
function StaticAccountControls({accountId,status,theme,onAccount,onStatus,onTheme,onSignOut}:{accountId:string,status:string,theme:string,onAccount:(id:string)=>void,onStatus:(x:string)=>void,onTheme:(x:string)=>void,onSignOut:()=>void}){
 const held=React.useRef<number|null>(null);
 const finish=(stamp:number)=>{if(held.current!==null&&stamp-held.current>=settings['profile-dropdown'].holdDuration)onSignOut();held.current=null;};
 return <section data-native-account className="daily06-native-account"><h2>Account controls</h2><label>Account<select aria-label="Account" value={accountId} onChange={e=>onAccount(e.target.value)}>{settings['profile-dropdown'].accounts.map((a:any)=><option key={a.id} value={a.id}>{a.name}</option>)}</select></label><label>Status<select aria-label="Status" value={status} onChange={e=>onStatus(e.target.value)}><option value="online">Online</option><option value="away">Away</option><option value="busy">Do not disturb</option></select></label><label>Theme<select aria-label="Theme" value={theme} onChange={e=>onTheme(e.target.value)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></label><button className="demo-button" onKeyDown={e=>{if([' ','Enter'].includes(e.key)&&!e.repeat){e.preventDefault();held.current=e.timeStamp;}}} onKeyUp={e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();finish(e.timeStamp);}}} onPointerDown={e=>{held.current=e.timeStamp;e.currentTarget.setPointerCapture(e.pointerId);}} onPointerUp={e=>finish(e.timeStamp)} onPointerCancel={()=>held.current=null} onBlur={()=>held.current=null}>Hold to sign out locally</button></section>
}
export function Daily06ProfileDropdownDemo(){const [result,setResult]=useState('Local Guest selected'),[accountId,setAccountId]=useState('personal'),[status,setStatus]=useState<'online'|'away'|'busy'>('online'),[theme,setTheme]=useState<'light'|'dark'|'system'>('system');const {reduced}=usePreviewMotion();const chooseStatus=(x:string)=>{setStatus(x as any);setResult('Status: '+x)},chooseTheme=(x:string)=>{setTheme(x as any);setResult('Theme: '+x)};React.useEffect(()=>{const media=matchMedia('(prefers-color-scheme: dark)'),previous=document.documentElement.classList.contains('dark');const apply=()=>document.documentElement.classList.toggle('dark',theme==='dark'||theme==='system'&&media.matches);apply();media.addEventListener('change',apply);return()=>{media.removeEventListener('change',apply);document.documentElement.classList.toggle('dark',previous)}},[theme]);const account=(id:string)=>{setAccountId(id);setResult('Account: '+settings['profile-dropdown'].accounts.find((a:any)=>a.id===id).name)};return <Daily06Shell slug="profile-dropdown" result={result}>{reduced?<StaticAccountControls accountId={accountId} status={status} theme={theme} onAccount={account} onStatus={chooseStatus} onTheme={chooseTheme} onSignOut={()=>setResult('Signed out locally')}/>:<ProfileDropdown {...settings['profile-dropdown']} defaultAccountId={accountId} status={status} theme={theme} onAccountChange={a=>account(a.id)} onStatusChange={chooseStatus} onThemeChange={chooseTheme} onSignOut={()=>setResult('Signed out locally')}/>}</Daily06Shell>}
export function Daily06AIInlineEditDemo(){return <Daily06Shell slug="ai-inline-edit" result="Local deterministic rewrite · no model"><AIInlineEdit {...settings['ai-inline-edit']} rewrite={(text,instruction,attempt)=>'Clear local revision '+(attempt+1)+': '+text.replace(/useful/g,'concise')} className="daily06-widget"/></Daily06Shell>}
export function Daily06AIModelSelectorDemo(){const [value,setValue]=useState({model:'fast',effort:'low'});return <Daily06Shell slug="ai-model-selector" result={'Local selection: '+value.model+'/'+value.effort}><AIModelSelector {...settings['ai-model-selector']} value={value} onChange={setValue} className="daily06-widget"/></Daily06Shell>}
export function Daily06AIToolApprovalDemo(){const [calls,setCalls]=useState<any[]>([{id:'local-review',tool:'read_file',title:'Review local fixture',input:{file:'draft.txt'},reason:'Local approval state demo; nothing is read',state:'approval-requested'}]);return <Daily06Shell slug="ai-tool-approval" result={'Local tool state: '+calls[0].state}><AIToolApproval calls={calls} onRespond={(id,approved)=>setCalls(calls.map(c=>({...c,state:approved?'output-available':'output-denied',output:approved?['Local fixture approved; no command executed']:[]})))} className="daily06-widget"/></Daily06Shell>}
export function Daily06AIAutocompleteDemo(){const [text,setText]=useState('');return <Daily06Shell slug="ai-autocomplete" result={'Local text: '+text}><AIAutocomplete {...settings['ai-autocomplete']} value={text} onValueChange={setText} suggest={text=>text.trim()&&!text.endsWith('local completion.')?' local completion.':null} className="daily06-widget"/></Daily06Shell>}

// New studies keep styles scoped in the component so unrelated exports stay byte-identical.
const daily07Style=`@media(prefers-reduced-motion:reduce){.daily07-deck-overlay,.daily07-deck-overlay [style*="opacity"]{opacity:1!important;transform:none!important}}.daily07-bg[data-graphics-fallback=true]{background-image:repeating-linear-gradient(105deg,#f1f5f9 0,#fff 18px,#cbd5e1 38px,#f8fafc 58px)}.daily07-deck-overlay{position:fixed;inset:8px;padding:8px}.daily07-deck-overlay [role=dialog]{max-height:100%!important}.daily07-deck-overlay [role=dialog]>div:first-child{max-height:35vh}html[data-static=true] .daily07-deck-overlay{opacity:1!important}.daily07-bg>div.relative{min-height:0!important;height:100%;padding:16px!important}html[data-static=true] .daily07-deck-overlay,html[data-static=true] .daily07-deck-overlay [style*="opacity"]{opacity:1!important;transform:none!important}.daily07-shell[data-reduced=true] [data-kokonut=particle-button] button[data-status]{width:auto!important}.daily07-shell[data-reduced=true] [data-kokonut=particle-button] [data-label]{opacity:1!important;filter:none!important;transform:none!important}.daily07-shell[data-reduced=true] [data-status=success] [data-label]:not([data-label=success]),.daily07-shell[data-reduced=true] [data-status=error] [data-label]:not([data-label=error]),.daily07-shell[data-reduced=true] [data-status=pending] [data-label]:not([data-label=pending]),.daily07-shell[data-reduced=true] [data-status=idle] [data-label]:not([data-label=idle]){display:none!important}.daily07-shell{padding:8px}.daily07-shell .daily-stage{grid-template-columns:minmax(0,1fr);align-items:start;padding:4px;min-height:0}.daily07-sample{width:100%;min-width:0;max-width:620px;display:flex;flex-direction:column;align-items:center;gap:8px}.daily07-sample>*{max-width:100%;min-width:0}.daily07-magnet{margin:34px}.daily07-sample .daily07-widget{width:min(100%,420px)}.daily07-sample>.daily07-bg{position:relative;width:100%;height:clamp(110px,calc(100vh - 90px),350px);min-height:0!important;padding:0!important;overflow:hidden;border-radius:12px}.daily07-bg h1,.daily07-bg h2,.daily07-bg [data-ink-title]{font-size:clamp(26px,6vw,60px)!important;line-height:1.1}.daily07-physics{font-size:clamp(28px,9vw,60px);width:100%;padding:8px 10px}.daily07-physics>div{font-size:clamp(28px,9vw,60px)}.daily07-sample .daily07-flip{width:clamp(72px,calc(45vh - 48px),190px)}.daily07-face{height:100%;padding:12px;display:flex;flex-direction:column;justify-content:center;background:#fff7ed;border:1px solid #fed7aa;border-radius:12px;font-size:clamp(11px,3vw,18px)}.daily07-deck{min-height:0!important;padding:8px!important}.daily07-deck>section{width:clamp(70px,calc(60vh - 75px),180px)!important}.daily07-deck-overlay [role=dialog]{max-height:calc(100vh - 16px);overflow:hidden}.daily07-nav-pages{height:70px;overflow:auto;border:1px solid #ddd;border-radius:8px}.daily07-nav-pages>section{min-height:70px;padding:8px;font-size:12px}.daily07-compact-toggle{font-size:11px;padding:5px 10px;border:1px solid #ccc;border-radius:8px}.daily07-sample .daily07-player{width:min(100%,390px);padding:10px}.daily07-player>[class*=flex]{gap:8px}.daily07-player [data-now-playing-disc]{max-width:100%}@media(max-height:280px){.daily07-player [data-now-playing-disc]{width:58px;height:58px}.daily07-player .size-28{width:58px;height:58px}.daily07-player{font-size:11px}.daily07-physics{padding:0}.daily07-physics>div{font-size:28px}.daily07-bg h1,.daily07-bg h2{font-size:28px!important}}`;
function Daily07Shell({slug,children,result='Local interactive study',physical=false}:{slug:string,children:React.ReactNode,result?:string,physical?:boolean}){
 const {reduced}=usePreviewMotion();const [generation,setGeneration]=useState(0);const [graphicsFailed,setGraphicsFailed]=useState(false);const sectionRef=React.useRef<HTMLElement>(null)
 React.useEffect(()=>{const section=sectionRef.current;if(!section||!physical)return;const sync=()=>setGraphicsFailed(!!section.querySelector('[data-graphics-fallback=true]'));sync();const observer=new MutationObserver(sync);observer.observe(section,{subtree:true,attributes:true,attributeFilter:['data-graphics-fallback']});return()=>observer.disconnect()},[physical,generation,reduced])
 return <main className="daily-shell daily07-shell" data-reduced={reduced}><style>{daily07Style}</style><div className="daily-stage"><section ref={sectionRef} data-kokonut={slug} className="daily07-sample" key={physical?String(reduced)+'-'+generation:undefined}>{children}</section></div><div className="daily-controls"><output data-koko-result aria-live="polite">{graphicsFailed?'Static reference':result}</output>{physical&&<button className="daily07-compact-toggle" onClick={()=>setGeneration(g=>g+1)}>Reset study</button>}</div><p className="daily-note">{graphicsFailed?'Graphics unavailable · static reference':physical&&reduced?'Static study · motion reduced':'Local study · no network service'}</p></main>
}

export function Daily07ActionSearchBarDemo(){const [result,setResult]=useState('Choose a local command');return <Daily07Shell slug="action-search-bar" result={result}><D07ActionSearchBar {...settings['action-search-bar']} className="daily07-widget" onSelect={(item:any)=>setResult('Selected: '+item.label)}/></Daily07Shell>}
export function Daily07BellButtonDemo(){const [subscribed,setSubscribed]=useState(false);return <Daily07Shell slug="bell-button" result={subscribed?'Following: 129':'Following: 128'}><D07BellButton {...settings['bell-button']} subscribed={subscribed} onSubscribedChange={setSubscribed}/></Daily07Shell>}
export function Daily07CardFlipDemo(){const [flipped,setFlipped]=useState(false);return <Daily07Shell slug="card-flip" result={flipped?'Ticket back visible':'Ticket front visible'}><D07CardFlip {...settings['card-flip']} className="daily07-flip" flipped={flipped} onFlippedChange={setFlipped} front={<div className="daily07-face"><strong>LOCAL PASS</strong><p>Front · Studio entry</p></div>} back={<div className="daily07-face"><strong>ENTRY 42</strong><p>Back · Row A / Seat 7</p></div>}/></Daily07Shell>}
export function Daily07CardStackDemo(){const [result,setResult]=useState('Cycle the product deck');return <Daily07Shell slug="card-stack" result={result}><D07CardStack {...settings['card-stack']} className="daily07-widget daily07-deck" onChange={(card:any)=>setResult('Top: '+card.title)} onAction={(card:any)=>setResult('Chosen: '+card.title)}/></Daily07Shell>}
export function Daily07CarouselCardsDemo(){const [result,setResult]=useState('Choose or save a local scene');return <Daily07Shell slug="carousel-cards" result={result}><D07CarouselCards {...settings['carousel-cards']} className="daily07-widget" onSelect={(item:any)=>setResult('Chosen: '+item.title)} onToggleFavorite={(id:string,saved:boolean)=>setResult((saved?'Saved: ':'Removed: ')+id)}/></Daily07Shell>}
export function Daily07LiquidGlassCardDemo(){const [result,setResult]=useState('Track: Local study A');return <Daily07Shell slug="liquid-glass-card" result={result}><D07NowPlaying {...settings['liquid-glass-card']} className="daily07-player" onTrackChange={(index:number)=>setResult('Track: '+settings['liquid-glass-card'].tracks[index].title)}/></Daily07Shell>}
export function Daily07LiquidSliderDemo(){const [value,setValue]=useState(35);return <Daily07Shell slug="liquid-slider" result={'Blend: '+value+'%'}><D07LiquidSlider {...settings['liquid-slider']} value={value} onValueChange={setValue} className="daily07-widget"/></Daily07Shell>}
export function Daily07MorphicNavbarDemo(){const [compact,setCompact]=useState(false);return <Daily07Shell slug="morphic-navbar" result={compact?'Compact local navigation':'Expanded local navigation'}><button className="daily07-compact-toggle" onClick={()=>setCompact(v=>!v)}>Toggle compact navigation</button><D07MorphicNavbar {...settings['morphic-navbar']} compact={compact}/><div className="daily07-widget daily07-nav-pages"><section id="local-home">Local home overview</section><section id="local-notes">Local notes workspace</section><section id="local-work">Local work portfolio</section></div></Daily07Shell>}
export function Daily07ParticleButtonDemo(){
 const [fail,setFail]=useState(false),[pending,setPending]=useState(false),[result,setResult]=useState('No local save yet');const operation=React.useRef<{resolve:()=>void,reject:(error:Error)=>void,fail:boolean}|null>(null)
 const finish=()=>{const active=operation.current;if(!active)return;operation.current=null;setPending(false);if(active.fail)active.reject(new Error('Local rejected fixture'));else active.resolve()}
 return <Daily07Shell slug="particle-button" result={result}><label><input type="checkbox" checked={fail} disabled={pending} onChange={e=>setFail(e.target.checked)}/> Simulate local rejection</label><D07ParticleButton {...settings['particle-button']} onClick={()=>new Promise<void>((resolve,reject)=>{operation.current={resolve,reject,fail};setPending(true)})} onSuccess={()=>setResult('Local save succeeded')} onError={()=>setResult('Local save rejected')}>Save local draft</D07ParticleButton>{pending&&<button className="daily07-compact-toggle" onClick={finish}>Finish local save</button>}</Daily07Shell>
}
export function Daily07CradleTextDemo(){return <Daily07Shell slug="cradle-text" physical><D07CradleText {...settings['cradle-text']} className="daily07-physics"/></Daily07Shell>}
export function Daily07PluckedTextDemo(){return <Daily07Shell slug="plucked-text" physical><D07PluckedText {...settings['plucked-text']} className="daily07-physics"/></Daily07Shell>}
export function Daily07SwooshTextDemo(){return <Daily07Shell slug="swoosh-text" physical><D07SwooshText {...settings['swoosh-text']} className="daily07-physics"/></Daily07Shell>}
export function Daily07DrapeBackgroundDemo(){return <Daily07Shell slug="drape-background" physical><D07DrapeBackground {...settings['drape-background']} className="daily07-bg">{null}</D07DrapeBackground></Daily07Shell>}
export function Daily07HalftoneBackgroundDemo(){return <Daily07Shell slug="halftone-background" physical><D07HalftoneBackground {...settings['halftone-background']} className="daily07-bg">{null}</D07HalftoneBackground></Daily07Shell>}
export function Daily07RainGlassBackgroundDemo(){return <Daily07Shell slug="rain-glass-background" physical><D07RainGlassBackground {...settings['rain-glass-background']} className="daily07-bg">{null}</D07RainGlassBackground></Daily07Shell>}
export function Daily07CausticsBackgroundDemo(){return <Daily07Shell slug="caustics-background" physical><D07CausticsBackground {...settings['caustics-background']} className="daily07-bg">{null}</D07CausticsBackground></Daily07Shell>}
export function Daily07InkBackgroundDemo(){return <Daily07Shell slug="ink-background" physical><D07InkBackground {...settings['ink-background']} className="daily07-bg">{null}</D07InkBackground></Daily07Shell>}
export function Daily07ShadowTextDemo(){return <Daily07Shell slug="shadow-text" physical><D07ShadowText {...settings['shadow-text']} className="daily07-physics">SHADE</D07ShadowText></Daily07Shell>}
export function Daily07AttractButtonDemo(){const [n,setN]=useState(0);return <Daily07Shell slug="attract-button" result={'Local actions: '+n}><D07AttractButton {...settings['attract-button']} containerClassName="daily07-magnet" onClick={()=>setN(n=>n+1)} className="demo-button">Align filings</D07AttractButton></Daily07Shell>}
export function Daily07ShapeHeroDemo(){return <Daily07Shell slug="shape-hero" physical><D07ShapeHero {...settings['shape-hero']} className="daily07-bg" as="h2" actions={null}/></Daily07Shell>}

function Day10Kokonut({ children, result }: { children: React.ReactNode; result?: string }) {
  const { reduced } = usePreviewMotion()
  return <main className="day10-demo" data-reduced={reduced}>{children}{result && <output>{result}</output>}</main>
}

export function Daily10WidgetGridDemo() {
  const { reduced } = usePreviewMotion()
  const config = settings['bento-grid']
  const items = React.useMemo(() => config.items.map(title => ({ id: title, title, defaultSpan: 2, render: (size: string) => <small>{size.toUpperCase()} view</small> })), [config])
  const [layout, setLayout] = useState<WidgetLayoutItem[]>(() => items.map(item => ({ id: item.id, span: 2 })))
  return <Day10Kokonut result={layout.map(item => item.id + ' ' + item.span).join(' · ')}>
    <WidgetGrid still={reduced} className="day10-bento" items={items} layout={layout} rowHeight={config.rowHeight} onLayoutChange={setLayout} />
  </Day10Kokonut>
}

export function Daily10MarkerTextDemo() {
  const [show, setShow] = useState(false)
  const [drawn, setDrawn] = useState(false)
  return <Day10Kokonut result={drawn ? 'Annotations drawn' : 'Study notes'}>
    <MarkerText className="day10-markers" show={show} gap={settings['marker-text'].gap} onDrawn={() => setDrawn(true)}>
      <Mark>Review the draft</Mark> before <Mark type="circle">Friday</Mark>, then send the <Mark type="box">final notes</Mark>.
    </MarkerText>
    <button className="day10-control" onClick={() => { setDrawn(false); setShow(!show) }}>{show ? 'Hide annotations' : 'Draw annotations'}</button>
  </Day10Kokonut>
}

export function Daily10SplitFlapTextDemo() {
  const [index, setIndex] = useState(0)
  const config = settings['split-flap-text']
  return <Day10Kokonut>
    <div className="day10-flaps"><SplitFlapText text={config.lines[index]} length={config.length} /></div>
    <button className="day10-control" onClick={() => setIndex(1 - index)}>Change board message</button>
  </Day10Kokonut>
}

export function Daily10SwitchButtonDemo() {
  const [theme, setTheme] = useState('light')
  return <Day10Kokonut result={'Local theme: ' + theme}>
    <div className="day10-theme"><span>Local reading surface</span><SwitchButton size="default" reveal showLabel onThemeChange={setTheme} /></div>
  </Day10Kokonut>
}

export function Daily10DotFieldDemo() {
  const { reduced } = usePreviewMotion()
  return <Day10Kokonut>
    <DotField key={String(reduced)} className="day10-dot-field" {...settings['dot-field']}><span>Touch the dot field</span></DotField>
  </Day10Kokonut>
}

export function Daily10SmoothTabDemo() {
  const config = settings['smooth-tab']
  const [value, setValue] = useState(config.defaultTabId)
  return <Day10Kokonut>
    <style>{'.day10-tabs [role=tabpanel] { min-height: 88px; padding: 12px; }'}</style>
    <SmoothTab className="day10-tabs" label="Local panels" value={value} onChange={setValue} items={config.titles.map(title => ({ id: title.toLowerCase(), title, content: <p>{title} panel</p> }))} />
  </Day10Kokonut>
}

mount({'bento-grid':Daily10WidgetGridDemo, 'marker-text':Daily10MarkerTextDemo, 'split-flap-text':Daily10SplitFlapTextDemo, 'switch-button':Daily10SwitchButtonDemo, 'dot-field':Daily10DotFieldDemo, 'smooth-tab':Daily10SmoothTabDemo,"action-search-bar":Daily07ActionSearchBarDemo,"bell-button":Daily07BellButtonDemo,"card-flip":Daily07CardFlipDemo,"card-stack":Daily07CardStackDemo,"carousel-cards":Daily07CarouselCardsDemo,"liquid-glass-card":Daily07LiquidGlassCardDemo,"liquid-slider":Daily07LiquidSliderDemo,"morphic-navbar":Daily07MorphicNavbarDemo,"particle-button":Daily07ParticleButtonDemo,"cradle-text":Daily07CradleTextDemo,"plucked-text":Daily07PluckedTextDemo,"swoosh-text":Daily07SwooshTextDemo,"drape-background":Daily07DrapeBackgroundDemo,"halftone-background":Daily07HalftoneBackgroundDemo,"rain-glass-background":Daily07RainGlassBackgroundDemo,"caustics-background":Daily07CausticsBackgroundDemo,"ink-background":Daily07InkBackgroundDemo,"shadow-text":Daily07ShadowTextDemo,"attract-button":Daily07AttractButtonDemo,"shape-hero":Daily07ShapeHeroDemo,"activity-terrain":Daily06ActivityTerrainDemo,"apple-activity-card":Daily06AppleActivityCardDemo,"metric-card":Daily06MetricCardDemo,"uptime-card":Daily06UptimeCardDemo,"liquid-gauge":Daily06LiquidGaugeDemo,"status-island":Daily06StatusIslandDemo,"scroll-index":Daily06ScrollIndexDemo,"contact-sheet":Daily06ContactSheetDemo,"lightbox-grid":Daily06LightboxGridDemo,"page-flip":Daily06PageFlipDemo,"tear-button":Daily06TearButtonDemo,"hold-button":Daily06HoldButtonDemo,"undo-button":Daily06UndoButtonDemo,"cart-button":Daily06AddToCartButtonDemo,"command-button":Daily06CommandButtonDemo,"profile-dropdown":Daily06ProfileDropdownDemo,"ai-inline-edit":Daily06AIInlineEditDemo,"ai-model-selector":Daily06AIModelSelectorDemo,"ai-tool-approval":Daily06AIToolApprovalDemo,"ai-autocomplete":Daily06AIAutocompleteDemo,'avatar-picker':Daily05AvatarDemo,'boarding-pass':Daily05BoardingDemo,'card-field':Daily05CardDemo,'clip-trimmer':Daily05ClipDemo,'currency-transfer':Daily05TransferDemo,'detent-dial':Daily05DetentDemo,'focal-point-picker':Daily05FocalDemo,'marking-menu':Daily05MarkingDemo,'photo-straighten':Daily05StraightenDemo,'pull-cord':Daily05CordDemo,'receipt-printer':Daily05ReceiptDemo,'signature-pad':Daily05SignatureDemo,'stay-picker':Daily05StayDemo,'synced-transcript':Daily05TranscriptDemo,'team-selector':Daily05TeamDemo,'timezone-planner':Daily05TimezoneDemo,'ai-agent-lanes':Daily05LanesDemo,'ai-memory':Daily05MemoryDemo,'ai-message-queue':Daily05QueueDemo,'ai-redact':Daily05RedactDemo,'amount-pad':AmountPadDemo,'tip-selector':TipSelectorDemo,'seat-map':SeatMapDemo,'spending-ring':SpendingRingDemo,'save-button':SaveCollectionDemo,'ai-token-alternatives':TokenAlternativesDemo,'ai-diff-review':DiffReviewDemo,'ai-branches':ConversationBranchesDemo,'slot-picker':SlotPickerDemo,'location-picker':LocationPickerDemo})
