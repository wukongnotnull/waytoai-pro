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
mount({...fiftyAnimataDemos, 'vpn-widget':VpnDailyDemo, 'water-tracker': WaterTrackerDemo, 'survey-card': SurveyCardDemo, 'reminder-scheduler': ReminderSchedulerDemo, 'calendar-widget': CalendarWidgetDemo, 'score-card': ScoreCardDemo, 'team-clock': TeamClockDemo, 'gooey-tabs': GooeyTabsDemo, 'sibling-focus-nav': SiblingFocusNavDemo, 'ring-chart': RingChartDemo, 'boids-ecosystem': BoidsEcosystemDemo })
