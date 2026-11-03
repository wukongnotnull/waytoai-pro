import React, { useState } from 'react'
import { mount } from './mount'
import { affectuiSettings as settings } from './affectui-catalog.mjs'
import { DecisionInbox } from '@affectui/components/decision-inbox-clean'
import { EmailDraft } from '@affectui/components/email-draft-clean'
import { SmartRecommendation } from '@affectui/components/smart-recommendation-clean'
import { CommentThread } from '@affectui/components/comment-thread-clean'
import { ToolCallCard } from '@affectui/components/tool-call-card-clean'
import { MessageActions, MessageText } from '@affectui/components/message-actions-clean'
import { FilterMenu } from '@affectui/components/filter-menu-clean'
import { NotificationStack } from '@affectui/components/notification-stack-clean'
import { TipsPanel } from '@affectui/components/tips-panel-clean'
import { LayerStack } from '@affectui/illustrations/layer-stack'

// Long cards remain at readable size inside a real, independently scrollable preview.
// Reset remounts the actual component rather than changing its internal DOM.
function Preview({ body: Body, title }: { body: React.ComponentType; title: string }) {
  const [epoch, setEpoch] = useState(0)
  return <main className="affectui-shell" style={{ height: '100%', width: '100%', overflow: 'auto', padding: 12, boxSizing: 'border-box', fontFamily: 'Inter, sans-serif', fontSize: 13 }}>
    <div className="daily-stage" style={{ width: '100%', maxWidth: 520, margin: '0 auto', display: 'block', padding: 0, overflow: 'visible', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10 }}><button type="button" onClick={() => setEpoch(value => value + 1)}>Reset sample</button></div>
      <Body key={epoch} />
      <p className="daily-note" style={{ margin: '12px 0 0', fontSize: 10, lineHeight: 1.4 }}>{title} · Local sample data only</p>
    </div>
  </main>
}
function Result({ children }: { children: React.ReactNode }) { return <p className="affectui-result" role="status" style={{ margin: '10px 0 0', fontSize: 11, lineHeight: 1.5 }}>{children}</p> }

function DecisionBody() {
  const [answer, setAnswer] = useState('No local decision yet')
  return <><DecisionInbox {...settings['decision-inbox']} onDecide={(decision, choice) => setAnswer(`${decision.id}: ${choice}`)} /><Result>{answer}</Result></>
}
export function DecisionInboxDemo() { return <Preview body={DecisionBody} title="Confirm-and-fold Decision Queue" /> }

function EmailBody() {
  const [result, setResult] = useState('No email is sent by this preview')
  const tones = [
    { id: 'friendly', label: 'Friendly', body: contact => `Hi ${contact.name}, please review the local design notes.` },
    { id: 'short', label: 'Short', body: contact => `${contact.name}: local notes are ready.` },
  ]
  return <><EmailDraft {...settings['email-draft']} tones={tones} onSend={email => setResult(`Simulated send: ${email.to.email}`)} onDiscard={() => setResult('Local draft discarded')} /><Result>{result}</Result></>
}
export function EmailDraftDemo() { return <Preview body={EmailBody} title="Editable Email Draft and Undo Receipt" /> }

function RecommendationBody() {
  const [result, setResult] = useState('No recommendation accepted')
  return <><SmartRecommendation {...settings['smart-recommendation']} onAccept={option => setResult(`Accepted: ${option.id}`)} onUndo={() => setResult('Local acceptance undone')} /><Result>{result}</Result></>
}
export function SmartRecommendationDemo() { return <Preview body={RecommendationBody} title="Signal-ranked Recommendation and Undo" /> }

function ThreadBody() {
  const config = settings['comment-thread']
  const [messages] = useState(() => [
    { id: 'review-request', author: { name: config.currentUserName }, createdAt: Date.now(), text: 'Please review this local sample.' },
    { id: 'review-result', author: { name: config.assistantName, assistant: true }, createdAt: Date.now(), text: 'The sample is ready.', status: 'Two local checks completed', details: ['Checked readable content', 'Checked local sample states'] },
  ])
  return <CommentThread title={config.title} currentUser={{ name: config.currentUserName }} assistant={{ name: config.assistantName, assistant: true }} messages={messages} onReply={text => ({ id: `reply-${Date.now()}`, author: { name: config.assistantName, assistant: true }, createdAt: Date.now(), text: `Local reply: ${text}`, status: 'Local reply prepared', details: ['No network request was made'] })} />
}
export function CommentThreadDemo() { return <Preview body={ThreadBody} title="Reply Thread with Expandable Details" /> }

function ToolBody() {
  const [status, setStatus] = useState<'error' | 'success'>('error')
  return <><ToolCallCard {...settings['tool-call-card']} className="w-full" status={status} error={status === 'error' ? settings['tool-call-card'].error : undefined} result={status === 'success' ? { checked: true, sample: 'motion-preview', layout: { width: 390, overflow: false }, notes: ['Local result', 'No external tool was called', 'Inspect the full JSON block'] } : undefined} onRetry={() => setStatus('success')} />
    <Result>{status === 'success' ? 'Local retry completed' : 'Local retry available'}</Result></>
}
export function ToolCallCardDemo() { return <Preview body={ToolBody} title="Tool Arguments, Results and Retry" /> }

function ActionsBody() {
  const [versions, setVersions] = useState(['A short local answer.', 'A revised local answer with more detail.'])
  const [version, setVersion] = useState(0)
  const [speaking, setSpeaking] = useState(false)
  const [feedback, setFeedback] = useState('No feedback recorded')
  return <div data-ui-message style={{ background: '#fff', border: '1px solid #e4e4e7', borderRadius: 10, padding: 12 }}>
    <MessageText version={version}><p className="affectui-message-text" style={{ margin: '0 0 12px', lineHeight: 1.6 }}>{versions[version]}</p></MessageText>
    <MessageActions {...settings['message-actions']} text={versions[version]} versions={versions} version={version} onVersionChange={setVersion} onRegenerate={() => { const next = [...versions, `Local generated version ${versions.length + 1}.`]; setVersions(next); setVersion(next.length - 1) }} onFeedback={(kind, reason) => setFeedback(reason ? `${kind}: ${reason}` : kind ?? 'Feedback removed')} speaking={speaking} onSpeak={setSpeaking} />
    <Result>{feedback} · Playback preview {speaking ? 'on' : 'off'} (silent)</Result>
  </div>
}
export function MessageActionsDemo() { return <Preview body={ActionsBody} title="Message Versions and Feedback Reasons" /> }

function FilterBody() {
  const [value, setValue] = useState({})
  return <><FilterMenu {...settings['filter-menu']} onChange={setValue} /><Result>Selected filters: {JSON.stringify(value)}</Result></>
}
export function FilterMenuDemo() { return <Preview body={FilterBody} title="Keyboard Filter Groups and Overflow Chips" /> }

function NoticesBody() {
  const [dismissed, setDismissed] = useState(0)
  return <><NotificationStack {...settings['notification-stack']} onDismiss={() => setDismissed(value => value + 1)} /><Result>Dismissed notices: {dismissed}</Result></>
}
export function NotificationStackDemo() { return <Preview body={NoticesBody} title="Dismissible Depth-stack Notices" /> }

function TipsBody() {
  const [closed, setClosed] = useState(false)
  return closed ? <Result>Local tips closed</Result> : <TipsPanel {...settings['tips-panel']} onClose={() => setClosed(true)} />
}
export function TipsPanelDemo() { return <Preview body={TipsBody} title="Actionable Tip Grid and Completion Count" /> }

function LayersBody() {
  const [picked, setPicked] = useState(0)
  return <><style>{`.affectui-layers .ui-lyr-title{font-size:clamp(11px,calc(14 * var(--u)),14px)}.affectui-layers .ui-lyr-hint{font-size:clamp(9px,calc(12 * var(--u)),12px)}`}</style><LayerStack {...settings['layer-stack']} className="affectui-layers" onChange={setPicked} /><Result>Selected layer: {picked + 1}</Result></>
}
export function LayerStackDemo() { return <Preview body={LayersBody} title="Selectable Exploded Capability Layers" /> }

mount({ 'decision-inbox': DecisionInboxDemo, 'email-draft': EmailDraftDemo, 'smart-recommendation': SmartRecommendationDemo, 'comment-thread': CommentThreadDemo, 'tool-call-card': ToolCallCardDemo, 'message-actions': MessageActionsDemo, 'filter-menu': FilterMenuDemo, 'notification-stack': NotificationStackDemo, 'tips-panel': TipsPanelDemo, 'layer-stack': LayerStackDemo })
