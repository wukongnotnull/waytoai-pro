import { ArrowUp, CornerUpLeft, CornerUpRight, FilePlus, Search, Download } from 'lucide-react'
import DirectionCard from '@animata/animata/widget/direction-card'
import ExpenseTracker from '@animata/animata/widget/expense-tracker'
import SleepTracker from '@animata/animata/widget/sleep-tracker'
import LEDBoard from '@animata/animata/card/led-board'
import CollabCard from '@animata/animata/card/collab-card'
import { WebHooks } from '@animata/animata/card/WebHooks-card'
import InteractiveGrid from '@animata/animata/background/interactive-grid'
import RippleButton from '@animata/animata/button/ripple-button'
import { AnimatedTimeline } from '@animata/animata/progress/animatedtimeline'
import DoubleUnderline from '@animata/animata/text/double-underline'
import SpeedDial from '@animata/animata/fabs/speed-dial'
import DiscloseImage from '@animata/animata/image/disclose-image'
import Expandable from '@animata/animata/carousel/expandable'
import TransitionList from '@animata/animata/list/transition-list'
import {fiftyAnimataDemos} from './fifty-animata'
import VpnConnection from '@animata/animata/widget/vpn-widget'
import React, { useEffect, useState } from 'react'
import { Home, Activity, Settings } from 'lucide-react'
import { mount, usePreviewMotion } from './mount'
import { animataSettings as settings } from './animata-catalog.mjs'
import WaterTracker from '@animata/animata/widget/water-tracker'
import SurveyCard from '@animata/animata/card/survey-card'
import ReminderScheduler from '@animata/animata/card/reminder-scheduler'
import CalendarWidget from '@animata/animata/widget/calendar-widget'
import LiveScoreWidget from '@animata/animata/card/score-card'
import TeamClock from '@animata/animata/widget/team-clock'
import GooeyTabs from '@animata/animata/tabs/gooey-tabs'
import SiblingFocusNav from '@animata/animata/container/sibling-focus-nav'
import RingChart from '@animata/animata/graphs/ring-chart'
import BoidsEcosystem from '@animata/animata/background/boids-ecosystem'

function Preview({ body: Body, name }: { body: React.ComponentType; name: string }) {
  const [epoch, setEpoch] = useState(0)
  const { reduced } = usePreviewMotion()
  return <main className="animata-shell" data-reduced={reduced}>
    <div className="animata-toolbar"><span>{name}</span><button type="button" onClick={() => setEpoch(value => value + 1)}>Reset sample</button></div>
    <div className="daily-stage animata-stage"><Body key={epoch} /></div>
    <p className="daily-note">Local sample data · keyboard and pointer controls</p>
  </main>
}
function Result({ children }: { children: React.ReactNode }) { return <p className="animata-result" role="status">{children}</p> }
function avatar(label: string, color: string) {
  return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${color}"/><text x="32" y="42" text-anchor="middle" fill="white" font-size="32" font-family="sans-serif">${label}</text></svg>`)
}

function WaterBody() {
  const [intake, setIntake] = useState(settings['water-tracker'].defaultIntake)
  return <div className="animata-water"><WaterTracker {...settings['water-tracker']} intake={intake} onIntakeChange={setIntake} /><Result>Intake: {intake} / 2000 ml</Result></div>
}
export function WaterTrackerDemo() { return <Preview body={WaterBody} name="Water-goal level" /> }

function SurveyBody() {
  const data = settings['survey-card']
  return <div className="animata-survey"><SurveyCard {...data} /><p className="animata-hint">Focus or hover to reveal the supplied tally</p></div>
}
export function SurveyCardDemo() { return <Preview body={SurveyBody} name="Vote proportions" /> }

function ReminderBody() {
  const config = settings['reminder-scheduler']
  const [repeating, setRepeating] = useState(config.initialRepeating)
  const [interval, setInterval] = useState(config.initialInterval)
  return <div className="animata-reminder"><ReminderScheduler isRepeating={repeating} toggleRepeating={() => setRepeating(value => !value)} repeatInterval={interval} setRepeatInterval={setInterval} daysOfWeek={config.daysOfWeek} /><Result>Repeating: {repeating ? interval : 'off'}</Result></div>
}
export function ReminderSchedulerDemo() { return <Preview body={ReminderBody} name="Repeat schedule" /> }

function CalendarBody() { return <div className="animata-calendar"><CalendarWidget {...settings['calendar-widget']} /></div> }
export function CalendarWidgetDemo() { return <Preview body={CalendarBody} name="Date rail and events" /> }

function ScoreBody() {
  const config = settings['score-card']
  return <div className="animata-score"><LiveScoreWidget {...config} homeTeam={{ ...config.homeTeam, logo: avatar('N', '#4338ca') }} awayTeam={{ ...config.awayTeam, logo: avatar('S', '#0f766e') }} /></div>
}
export function ScoreCardDemo() { return <Preview body={ScoreBody} name="Local goal update" /> }

function TeamBody() {
  const config = settings['team-clock']
  return <div className="animata-team"><TeamClock {...config} users={config.users.map((user, index) => ({ ...user, pfp: avatar(user.name[0], index ? '#0f766e' : '#4338ca') }))} /></div>
}
export function TeamClockDemo() { return <Preview body={TeamBody} name="Relative team offsets" /> }

function GooeyBody() {
  const config = settings['gooey-tabs']
  const [active, setActive] = useState(config.defaultActiveIndex)
  const icons = [Home, Activity, Settings]
  return <div className="animata-gooey"><GooeyTabs defaultActiveIndex={config.defaultActiveIndex} activeIndex={active} onActiveIndexChange={setActive} intensity={config.intensity} contrast={config.contrast} lightness={config.lightness}>
    <GooeyTabs.List aria-label="Workspace tabs">{config.labels.map((label, index) => {
      const Icon = icons[index]
      return <GooeyTabs.Tab key={label} color={['bg-indigo-600', 'bg-emerald-600', 'bg-rose-600'][index]} label={label}><GooeyTabs.Icon><Icon /></GooeyTabs.Icon><GooeyTabs.Label>{label}</GooeyTabs.Label></GooeyTabs.Tab>
    })}</GooeyTabs.List>
  </GooeyTabs><div className="animata-tab-panel" role="tabpanel" aria-label={config.labels[active]}>{config.labels[active]} workspace</div></div>
}
export function GooeyTabsDemo() { return <Preview body={GooeyBody} name="Gooey icon-label tabs" /> }

function SiblingBody() {
  const config = settings['sibling-focus-nav']
  const [mode, setMode] = useState<'opacity' | 'blur'>('opacity')
  const [active, setActive] = useState('Overview')
  return <div className="animata-sibling"><SiblingFocusNav mode={mode} spacingAxis="y" aria-label="Preview navigation" className="animata-sibling-links">{config.labels.map(label => <SiblingFocusNav.Link key={label} href={'#local-' + label.toLowerCase()} aria-current={active === label ? 'page' : undefined} onClick={event => { event.preventDefault(); setActive(label) }}>{label}</SiblingFocusNav.Link>)}</SiblingFocusNav>
    <button type="button" onClick={() => setMode(value => value === 'opacity' ? 'blur' : 'opacity')}>Mode: {mode}</button><Result>Current section: {active}</Result>
  </div>
}
export function SiblingFocusNavDemo() { return <Preview body={SiblingBody} name="Sibling focus navigation" /> }

function RingsBody() {
  const config = settings['ring-chart']
  const [alternate, setAlternate] = useState(false)
  const rings = config.rings.map((ring, index) => ({ ...ring, progress: alternate ? config.alternateProgress[index] : ring.progress }))
  return <div className="animata-rings"><RingChart size={config.size} width={config.width} gap={config.gap} rings={rings} /><button type="button" onClick={() => setAlternate(value => !value)}>Goals: {alternate ? 'afternoon' : 'morning'}</button><Result>Progress: {rings.map(ring => ring.progress + '%').join(' / ')}</Result></div>
}
export function RingChartDemo() { return <Preview body={RingsBody} name="Concentric goal progress" /> }

function FlockBody() {
  const config = settings['boids-ecosystem']
  const { reduced } = usePreviewMotion()
  const [canvasAvailable, setCanvasAvailable] = useState(true)
  const [count, setCount] = useState(config.count)
  const [attract, setAttract] = useState(false)
  useEffect(() => { try { setCanvasAvailable(!!document.createElement('canvas').getContext('2d')) } catch { setCanvasAvailable(false) } }, [])
  const fallback = reduced || !canvasAvailable
  return <div className="animata-flock"><div className="animata-flock-stage" data-fallback={fallback} data-count={count} data-attract={attract}>
    {fallback ? <svg role="img" aria-label="Static flock diagram" viewBox="0 0 320 160">{Array.from({ length: count }, (_, index) => {
      const x = 16 + (index * 47) % 288, y = 15 + (index * 29) % 130
      return <path key={index} d="M6 0 -4 3 -4 -3 Z" fill={config.palette[index % config.palette.length]} transform={`translate(${x} ${y}) rotate(${attract ? Math.atan2(80 - y, 160 - x) * 180 / Math.PI : (index * 23) % 360})`} />
    })}</svg> : <BoidsEcosystem count={count} background={config.background} palette={config.palette} cursorRadius={config.cursorRadius} agentShape="triangle" attractors={attract ? [config.attractor] : []} />}
  </div><div className="animata-flock-controls"><button type="button" onClick={() => setAttract(value => !value)}>Center attractor: {attract ? 'on' : 'off'}</button><button type="button" onClick={() => setCount(value => value === config.count ? config.alternateCount : config.count)}>Flock: {count}</button></div><Result>{fallback ? 'Static flock diagram' : 'Live flock simulation'} · {count} agents · Center attractor {attract ? 'on' : 'off'}</Result></div>
}
export function BoidsEcosystemDemo() { return <Preview body={FlockBody} name="Neighbor-aligned flock" /> }

export function VpnDailyDemo(){const [connected,setConnected]=useState(false);const {reduced}=usePreviewMotion();return <main className="animata-shell" data-daily-new="true" data-reduced={reduced}><div className="daily-stage animata-stage"><VpnConnection {...settings['vpn-widget']} className="local-vpn" connected={connected} onConnectedChange={setConnected}/></div><Result>Local simulated connection: {connected?'connected':'disconnected'}</Result></main>}

function Day10Animata({ children, result }: { children: React.ReactNode; result?: string }) {
  const { reduced } = usePreviewMotion()
  return <main className="day10-demo" data-reduced={reduced}>{children}{result && <output>{result}</output>}</main>
}
function day10Artwork(index: number) {
  const palettes = [['#1b2440', '#7168a3', '#ffc78a'], ['#123d51', '#4291a4', '#ffe1a3'], ['#173a38', '#5a8f77', '#eac78f']]
  const [sky, ground, sun] = palettes[index % palettes.length]
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 180"><rect width="360" height="180" fill="'+sky+'"/><circle cx="240" cy="58" r="28" fill="'+sun+'"/><path d="M0 154 93 72 197 135 260 101 360 151V180H0Z" fill="'+ground+'"/></svg>'
  return 'data:image/svg+xml,' + encodeURIComponent(svg)
}

export function Daily10DirectionCardDemo() {
  const [stop, setStop] = useState(0)
  const { reduced } = usePreviewMotion()
  const config = settings['direction-card']
  const turns = { right: CornerUpRight, left: CornerUpLeft, straight: ArrowUp }
  const ordered = [...config.stops.slice(stop), ...config.stops.slice(0, stop)]
  return <Day10Animata>
    <div className="day10-widget"><DirectionCard key={stop} autoPlay={!reduced} duration={config.duration} directionValues={ordered.map(point => ({ ...point, iconType: turns[point.direction as keyof typeof turns] }))} /></div>
    <button className="day10-control" onClick={() => setStop((stop + 1) % config.stops.length)}>Next turn</button>
  </Day10Animata>
}

export function Daily10ExpenseTrackerDemo() {
  const [week, setWeek] = useState(0)
  const config = settings['expense-tracker']
  return <Day10Animata>
    <div className="day10-widget"><ExpenseTracker spending={config.days.map((day, index) => ({ day, amount: config.weeks[week][index] }))} /></div>
    <button className="day10-control" onClick={() => setWeek(1 - week)}>Change week</button>
  </Day10Animata>
}

export function Daily10SleepTrackerDemo() {
  const [night, setNight] = useState(0)
  const { reduced } = usePreviewMotion()
  const config = settings['sleep-tracker']
  return <Day10Animata result={'Night ' + (night + 1)}>
    <div className="day10-widget"><SleepTracker immediate={reduced} image={day10Artwork(night)} items={config.nights[night].map((progress, index) => ({ progress, label: (index + 1) + ':00', className: 'bg-indigo-500 rounded-t' }))} /></div>
    <button className="day10-control" onClick={() => setNight(1 - night)}>Change night</button>
  </Day10Animata>
}

export function Daily10LEDBoardDemo() {
  const [index, setIndex] = useState(0)
  const { reduced } = usePreviewMotion()
  const word = settings['led-board'].words[index]
  return <Day10Animata result={'Board: ' + word}>
    <div className="day10-led"><LEDBoard word={word} still={reduced} /></div>
    <button className="day10-control" onClick={() => setIndex(1 - index)}>Change letters</button>
  </Day10Animata>
}

export function Daily10CollabCardDemo() {
  const [roster, setRoster] = useState(0)
  const [first, second] = settings['collab-card'].rosters[roster]
  return <Day10Animata>
    <div className="day10-collab"><CollabCard greeting="Hello!" liveLabel="Local editing sample" collaborators={[
      { name: first, pill: 'bg-violet-600', cursor: 'text-violet-500' },
      { name: second, pill: 'bg-rose-600', cursor: 'text-rose-500' },
    ]} /></div>
    <button className="day10-control" onClick={() => setRoster(1 - roster)}>Change collaborators</button>
  </Day10Animata>
}

export function Daily10WebHooksDemo() {
  return <Day10Animata><div className="day10-webhooks"><WebHooks {...settings['webhooks-card']} /></div></Day10Animata>
}

export function Daily10InteractiveGridDemo() {
  const { reduced } = usePreviewMotion()
  return <Day10Animata><InteractiveGrid className="day10-grid" still={reduced}>
    <strong>{settings['interactive-grid'].label}</strong>
  </InteractiveGrid></Day10Animata>
}

export function Daily10RippleButtonDemo() {
  const [clicks, setClicks] = useState(0)
  return <Day10Animata result={'Activated: ' + clicks}>
    <div className="day10-ripple"><RippleButton onClick={() => setClicks(clicks + 1)}>{settings['ripple-button'].label}</RippleButton></div>
  </Day10Animata>
}

export function Daily10AnimatedTimelineDemo() {
  const [selected, setSelected] = useState('None')
  return <Day10Animata result={'Milestone: ' + selected}>
    <AnimatedTimeline className="day10-timeline" events={settings.animatedtimeline.events} onEventClick={event => setSelected(event.title)} styles={{ dotSize: '14px', activeDotColor: '#047857', activeLineColor: '#047857', activeTitleColor: '#047857' }} />
  </Day10Animata>
}

export function Daily10DoubleUnderlineDemo() {
  const [opened, setOpened] = useState(false)
  return <Day10Animata result={opened ? 'Field notes opened' : 'Field notes closed'}>
    <DoubleUnderline className="day10-underline"><a href="#field-notes" onClick={event => { event.preventDefault(); setOpened(!opened) }}>{settings['double-underline'].label}</a></DoubleUnderline>
  </Day10Animata>
}

export function Daily10SpeedDialDemo() {
  const [action, setAction] = useState('None')
  const icons = [FilePlus, Search, Download]
  const config = settings['speed-dial']
  return <Day10Animata result={'Action: ' + action}>
    <div className="day10-dial"><SpeedDial direction="right" actionButtons={config.labels.map((label, index) => {
      const Icon = icons[index]
      return { label, key: label, icon: <Icon />, action: () => setAction(label) }
    })} /></div>
  </Day10Animata>
}

export function Daily10DiscloseImageDemo() {
  const [vertical, setVertical] = useState(settings['disclose-image'].initialVertical)
  return <Day10Animata>
    <div className="day10-disclose"><DiscloseImage key={String(vertical)} vertical={vertical} src={day10Artwork(0)} alt="Local ridgeline and setting sun" /></div>
    <button className="day10-control" onClick={() => setVertical(!vertical)}>{vertical ? 'Reveal horizontally' : 'Reveal vertically'}</button>
  </Day10Animata>
}

export function Daily10ExpandableDemo() {
  const config = settings.expandable
  return <Day10Animata><style>{'.day10-image-rail [class*="animate-[reveal-up]"] { animation-fill-mode: both; }'}</style><Expandable className="day10-image-rail" autoPlay={config.autoPlay} list={config.titles.map((title, index) => ({ title, image: day10Artwork(index) }))} /></Day10Animata>
}

export function Daily10TransitionListDemo() {
  const [offset, setOffset] = useState(0)
  const { reduced } = usePreviewMotion()
  const tasks = settings['transition-list'].tasks
  const items = tasks.slice(offset).map((task, index) => ({ id: task, name: task, icon: offset + index + 1, type: 'Local', amount: offset + index + 1 }))
  return <Day10Animata result={items.length + ' tasks remaining'}>
    <div className="day10-queue"><TransitionList itemList={items} autoDrain={false} still={reduced} /></div>
    <button className="day10-control" onClick={() => setOffset(items.length ? offset + 1 : 0)}>{items.length ? 'Complete first task' : 'Reset queue'}</button>
  </Day10Animata>
}

mount({'direction-card':Daily10DirectionCardDemo, 'expense-tracker':Daily10ExpenseTrackerDemo, 'sleep-tracker':Daily10SleepTrackerDemo, 'led-board':Daily10LEDBoardDemo, 'collab-card':Daily10CollabCardDemo, 'webhooks-card':Daily10WebHooksDemo, 'interactive-grid':Daily10InteractiveGridDemo, 'ripple-button':Daily10RippleButtonDemo, 'animatedtimeline':Daily10AnimatedTimelineDemo, 'double-underline':Daily10DoubleUnderlineDemo, 'speed-dial':Daily10SpeedDialDemo, 'disclose-image':Daily10DiscloseImageDemo, 'expandable':Daily10ExpandableDemo, 'transition-list':Daily10TransitionListDemo, ...fiftyAnimataDemos, 'vpn-widget':VpnDailyDemo, 'water-tracker': WaterTrackerDemo, 'survey-card': SurveyCardDemo, 'reminder-scheduler': ReminderSchedulerDemo, 'calendar-widget': CalendarWidgetDemo, 'score-card': ScoreCardDemo, 'team-clock': TeamClockDemo, 'gooey-tabs': GooeyTabsDemo, 'sibling-focus-nav': SiblingFocusNavDemo, 'ring-chart': RingChartDemo, 'boids-ecosystem': BoidsEcosystemDemo })
