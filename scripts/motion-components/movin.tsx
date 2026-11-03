import React from 'react'
import { mount } from './mount'
import { dailySettings as settings } from './daily-catalog.mjs'
import { HistogramInput } from '@movin/components/inputs/histogram/input-histogram'
import { ConvertInput } from '@movin/components/inputs/convert/input-convert'
import { NaturalDateInput } from '@movin/components/inputs/natural-date/input-natural-date'
import { DomainInput } from '@movin/components/inputs/domain/input-domain'
import { StrengthInput } from '@movin/components/inputs/strength/input-strength'
import { CodeSlotsInput } from '@movin/components/inputs/code-slots/input-code-slots'
import { DateRangeInput } from '@movin/components/inputs/date-range/input-date-range'
import { DialTimeInput } from '@movin/components/inputs/dial-time/input-dial-time'
import { XyPadInput } from '@movin/components/inputs/xy-pad/input-xy-pad'
import { CalcInput } from '@movin/components/inputs/calc/input-calc'
import { ScrubInput } from '@movin/components/inputs/scrub/input-scrub'
import { AngleInput } from '@movin/components/inputs/angle/input-angle'
import { RedactInput } from '@movin/components/inputs/redact/input-redact'
import { TagChipsInput } from '@movin/components/inputs/chips/input-chips'
import { MatchInput } from '@movin/components/inputs/match/input-match'
import { QueryInput } from '@movin/components/inputs/query/input-query'
import { CombinationInput } from '@movin/components/inputs/combination/input-combination'
import { HaikuInput } from '@movin/components/inputs/haiku/input-haiku'

function Shell({children,note}:{children:React.ReactNode,note:string}){return <main className="daily-shell"><div className="daily-stage">{children}</div><p className="daily-note">{note}</p></main>}

export function HistogramInputDemo(){return <Shell note="Price Distribution Range · Local sample data"><div style={{width:'min(100%,280px)'}}><HistogramInput {...settings['histogram']}/></div></Shell>}

export function ConvertInputDemo(){return <Shell note="Animated Unit Conversion · Local sample data"><div style={{width:'min(100%,280px)'}}><ConvertInput {...settings['convert']}/></div></Shell>}

export function NaturalDateInputDemo(){return <Shell note="English Date Chip Flip · Local sample data"><div style={{width:'min(100%,280px)'}}><NaturalDateInput {...settings['natural-date']}/></div></Shell>}

export function DomainInputDemo(){return <Shell note="Keyboard Ghost Domain Completion · Local sample data"><div style={{width:'min(100%,280px)'}}><DomainInput {...settings['domain']}/></div></Shell>}

export function StrengthInputDemo(){return <Shell note="Segmented Password Strength · Local sample data"><div style={{width:'min(100%,280px)'}}><StrengthInput {...settings['strength']}/></div></Shell>}

export function CodeSlotsInputDemo(){return <Shell note="Rolling Code Cells Merge · Local sample data"><div style={{width:'min(100%,280px)'}}><CodeSlotsInput {...settings['code-slots']}/></div></Shell>}

export function DateRangeInputDemo(){return <Shell note="Cross-week Date Range Bands · Local sample data"><div style={{width:'min(100%,280px)'}}><DateRangeInput {...settings['date-range']}/></div></Shell>}

export function DialTimeInputDemo(){return <Shell note="Input-driven Clock Hands · Local sample data"><div style={{width:'min(100%,280px)'}}><DialTimeInput {...settings['dial-time']}/></div></Shell>}

export function XyPadInputDemo(){return <Shell note="Two-axis Trail Pad · Local sample data"><div style={{width:'min(100%,280px)'}}><XyPadInput {...settings['xy-pad']}/></div></Shell>}

export function CalcInputDemo(){return <Shell note="Rolling Arithmetic Result · Local sample data"><div style={{width:'min(100%,280px)'}}><CalcInput {...settings['calc']}/></div></Shell>}

export function ScrubInputDemo(){return <Shell note="Drag-label Number Ruler · Local sample data"><div style={{width:'min(100%,280px)'}}><ScrubInput {...settings['scrub']}/></div></Shell>}

export function AngleInputDemo(){return <Shell note="Snapping Gradient Angle Dial · Local sample data"><div style={{width:'min(100%,280px)'}}><AngleInput {...settings['angle']}/></div></Shell>}

export function RedactInputDemo(){return <Shell note="Live Redaction Wipes · Local sample data"><div style={{width:'min(100%,280px)'}}><RedactInput {...settings['redact']}/></div></Shell>}

export function TagChipsInputDemo(){return <Shell note="Editable Chip Reflow · Local sample data"><div style={{width:'min(100%,280px)'}}><TagChipsInput {...settings['chips']}/></div></Shell>}

export function MatchInputDemo(){return <Shell note="Character-match Bead Chain · Local sample data"><div style={{width:'min(100%,280px)'}}><MatchInput {...settings['match']}/></div></Shell>}

export function QueryInputDemo(){return <Shell note="Structured Query Tokens · Local sample data"><div style={{width:'min(100%,280px)'}}><QueryInput {...settings['query']}/></div></Shell>}

export function CombinationInputDemo(){return <Shell note="Three-step Combination Dial · Local sample data"><div style={{width:'min(100%,280px)'}}><CombinationInput {...settings['combination']}/></div></Shell>}

export function HaikuInputDemo(){return <Shell note="English Haiku Beads and Seal · Local sample data"><div style={{width:'min(100%,280px)'}}><HaikuInput {...settings['haiku']}/></div></Shell>}

mount({'histogram':HistogramInputDemo,'convert':ConvertInputDemo,'natural-date':NaturalDateInputDemo,'domain':DomainInputDemo,'strength':StrengthInputDemo,'code-slots':CodeSlotsInputDemo,'date-range':DateRangeInputDemo,'dial-time':DialTimeInputDemo,'xy-pad':XyPadInputDemo,'calc':CalcInputDemo,'scrub':ScrubInputDemo,'angle':AngleInputDemo,'redact':RedactInputDemo,'chips':TagChipsInputDemo,'match':MatchInputDemo,'query':QueryInputDemo,'combination':CombinationInputDemo,'haiku':HaikuInputDemo})
