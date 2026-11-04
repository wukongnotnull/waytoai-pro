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

mount({'avatar-picker':Daily05AvatarDemo,'boarding-pass':Daily05BoardingDemo,'card-field':Daily05CardDemo,'clip-trimmer':Daily05ClipDemo,'currency-transfer':Daily05TransferDemo,'detent-dial':Daily05DetentDemo,'focal-point-picker':Daily05FocalDemo,'marking-menu':Daily05MarkingDemo,'photo-straighten':Daily05StraightenDemo,'pull-cord':Daily05CordDemo,'receipt-printer':Daily05ReceiptDemo,'signature-pad':Daily05SignatureDemo,'stay-picker':Daily05StayDemo,'synced-transcript':Daily05TranscriptDemo,'team-selector':Daily05TeamDemo,'timezone-planner':Daily05TimezoneDemo,'ai-agent-lanes':Daily05LanesDemo,'ai-memory':Daily05MemoryDemo,'ai-message-queue':Daily05QueueDemo,'ai-redact':Daily05RedactDemo,'amount-pad':AmountPadDemo,'tip-selector':TipSelectorDemo,'seat-map':SeatMapDemo,'spending-ring':SpendingRingDemo,'save-button':SaveCollectionDemo,'ai-token-alternatives':TokenAlternativesDemo,'ai-diff-review':DiffReviewDemo,'ai-branches':ConversationBranchesDemo,'slot-picker':SlotPickerDemo,'location-picker':LocationPickerDemo})
