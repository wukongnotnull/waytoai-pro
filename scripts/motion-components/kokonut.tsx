import React, {useState} from 'react'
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
mount({'amount-pad':AmountPadDemo,'tip-selector':TipSelectorDemo,'seat-map':SeatMapDemo,'spending-ring':SpendingRingDemo,'save-button':SaveCollectionDemo,'ai-token-alternatives':TokenAlternativesDemo,'ai-diff-review':DiffReviewDemo,'ai-branches':ConversationBranchesDemo,'slot-picker':SlotPickerDemo,'location-picker':LocationPickerDemo})
