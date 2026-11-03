import { escapeHtml as e } from '../html.js'
import { renderStoryFrame } from './frame.js'

const svg = content => `<svg class="tools-scene" viewBox="0 0 600 320" width="600" height="320" preserveAspectRatio="xMidYMid meet" fill="none" focusable="false">${content}</svg>`
const paper = '<path class="tool-paper" d="M0 0h40l14 14v22H0ZM40 0v14h14"/><path class="tool-rule" d="M10 22h30M10 30h22"/>'

function gitGraph(copy) {
  return renderStoryFrame('git-graph', copy, svg(`
    <path class="tool-ground" d="M25 310H575"/>
    <g class="tg-list" data-story-part="commit-list">
      <rect class="tool-panel" x="35" y="30" width="245" height="258" rx="8"/>
      <text x="55" y="70">${e(copy.history)}</text>
      <path class="tool-rule" d="M55 94H257M95 121h143M95 185h128M95 249h143"/>
      <circle class="tool-node" cx="67" cy="117" r="8"/><circle class="tool-node" cx="67" cy="181" r="8"/><circle class="tool-node" cx="67" cy="245" r="8"/>
      <text class="tool-micro" x="95" y="152">a3e901f</text><text class="tool-micro" x="95" y="216">90bf6d2</text><text class="tool-micro" x="95" y="280">72ef330</text>
    </g>
    <g class="tg-graph" data-story-part="graph">
      <path class="tg-main" d="M80 245V65"/>
      <circle class="tool-node" cx="80" cy="245" r="10"/><circle class="tool-node" cx="80" cy="155" r="10"/><circle class="tool-node" cx="80" cy="65" r="10"/>
      <text class="tool-code" x="35" y="295">main</text><text class="tool-code" x="154" y="295">feature</text>
      <path class="tg-branch" data-story-part="feature-branch" d="M80 245C80 218 220 230 220 200V125"/>
      <circle class="tg-feature-node" data-story-part="feature-node-1" cx="220" cy="200" r="11"/>
      <circle class="tg-feature-node" data-story-part="feature-node-2" cx="220" cy="125" r="11"/>
      <path class="tg-branch" data-story-part="merge-link" d="M220 125C220 86 80 105 80 65"/>
      <g class="tg-selected" data-story-part="commit-selected" data-commit="a3e901f"><circle cx="220" cy="125" r="23"/><path d="M243 125H306"/></g>
    </g>
    <g class="tg-diff" data-story-part="file-diff" data-commit="a3e901f" data-tools-result>
      <rect class="tool-panel" x="310" y="42" width="265" height="221" rx="8"/>
      <text x="330" y="81">${e(copy.changes)}</text>
      <text class="tool-micro" x="330" y="115">${e(copy.selected)}</text>
      <path class="tool-rule" d="M330 132H555"/>
      <text class="tool-code" x="330" y="167">src/nav.js</text>
      <text class="tool-large" x="330" y="210">+12 −4</text>
      <path class="tg-added" d="M330 234h191M330 247h146"/>
    </g>
    <g class="tg-trace" data-story-part="trace-dot"><circle r="7"/></g>
    <text class="tool-note" x="330" y="298" data-readonly>${e(copy.readonly)}</text>
  `))
}

function chronoBee(copy) {
  return renderStoryFrame('chronobee', copy, svg(`
    <text class="tool-title" x="40" y="36">${e(copy.today)}</text>
    <circle class="tc-clock" cx="120" cy="137" r="77"/>
    <path class="tool-rule" d="M120 69v10M188 137h-10M120 205v-10M52 137h10"/>
    <g class="tc-hand" data-story-part="clock-hand"><path d="M120 137V91M120 137l29 14"/></g>
    <g class="tc-scattered" data-story-part="scattered-time">
      <g transform="translate(297 43) rotate(-6)"><rect class="tool-panel" width="134" height="58" rx="5"/><text x="15" y="38">${e(copy.focus)}</text></g>
      <g transform="translate(421 116) rotate(7)"><rect class="tool-panel" width="134" height="58" rx="5"/><text x="15" y="38">${e(copy.learn)}</text></g>
      <g transform="translate(297 186) rotate(-3)"><rect class="tool-panel" width="134" height="58" rx="5"/><text x="15" y="38">${e(copy.rest)}</text></g>
    </g>
    <g class="tc-active" data-story-part="active-task"><text x="120" y="188" text-anchor="middle">${e(copy.focus)}</text></g>
    <g class="tc-time-zero" data-story-part="timer-zero"><rect class="tool-time-cover" x="57" y="110" width="126" height="52"/><text class="tool-large" x="120" y="147" text-anchor="middle">00:00</text></g>
    <g class="tc-time" data-story-part="elapsed-time"><rect class="tool-time-cover" x="57" y="110" width="126" height="52"/><text class="tool-large" x="120" y="147" text-anchor="middle">00:25</text></g>
    <g class="tc-review" data-story-part="time-review" data-tools-result>
      <rect class="tool-panel" x="270" y="42" width="300" height="182" rx="8"/>
      <text class="tool-title" x="290" y="80">${e(copy.review)}</text>
      <text x="290" y="119">${e(copy.focus)}</text><rect class="tc-bar-focus" x="405" y="103" width="140" height="14" rx="3"/>
      <text x="290" y="161">${e(copy.learn)}</text><rect class="tc-bar-learn" x="405" y="145" width="93" height="14" rx="3"/>
      <text x="290" y="203">${e(copy.rest)}</text><rect class="tc-bar-rest" x="405" y="187" width="60" height="14" rx="3"/>
    </g>
    <g data-day-timeline>
      <path class="tool-ground" d="M35 300H570M45 294v12M225 294v12M415 294v12M555 294v12"/>
      <g class="tc-day-edge" data-story-part="day-rest"><rect x="45" y="250" width="130" height="36" rx="4"/><text x="110" y="277" text-anchor="middle">${e(copy.rest)}</text></g>
      <g class="tc-day-edge" data-story-part="day-learn"><rect x="425" y="250" width="130" height="36" rx="4"/><text x="490" y="277" text-anchor="middle">${e(copy.learn)}</text></g>
      <g class="tc-recorded" data-story-part="recorded-block"><rect width="150" height="36" rx="4"/><text x="75" y="27" text-anchor="middle">${e(copy.focus)}</text></g>
    </g>
    <text class="tool-note" x="290" y="32" data-local-first>${e(copy.local)}</text>
  `))
}

function vole(copy) {
  return renderStoryFrame('vole', copy, svg(`
    <g data-kept-project><rect class="tv-kept" x="25" y="35" width="195" height="89" rx="7"/><text x="37" y="71">${e(copy.keep)}</text><path class="tv-folder" d="M46 88h43l12 10h78v18H46Z"/><text class="tool-micro" x="56" y="113">project/</text></g>
    <path class="tool-ground" d="M25 307H345"/>
    <g class="tv-plan" data-story-part="cleanup-plan">
      <rect class="tool-panel" x="230" y="35" width="340" height="195" rx="8"/>
      <text class="tool-title" x="250" y="75">${e(copy.plan)}</text><text class="tool-code" x="250" y="111">plan.json</text>
      <path class="tool-rule" d="M250 125H550"/><text x="250" y="159">${e(copy.candidates)}</text><text class="tool-code" x="250" y="190">.cache/ · logs/</text>
      <g class="tv-reviewed" data-story-part="plan-reviewed"><path d="m505 88 10 11 22-27"/><text x="250" y="221">${e(copy.reviewed)}</text></g>
    </g>
    <g class="tv-scan" data-story-part="scan-beam"><path d="M25 0H200"/></g>
    <g class="tv-apply" data-story-part="apply-reviewed-plan"><path d="m32 277 9 10 16-21"/><text x="68" y="290">${e(copy.apply)}</text></g>
    <g class="tv-trash" data-trash data-tools-result><path class="tool-panel" d="M380 237h195v49H380Z"/><path class="tv-restore" d="M386 260v-19h19m-19 0 16 16"/><text x="477" y="313" text-anchor="middle">${e(copy.recoverable)}</text></g>
    <g class="tv-file tv-cache" data-story-part="candidate-cache" data-source=".cache/" data-destination="trash" data-recoverable="true">${paper}</g>
    <g class="tv-file tv-logs" data-story-part="candidate-logs" data-source="logs/" data-destination="trash" data-recoverable="true">${paper}</g>
  `))
}

function wukongCode(copy) {
  return renderStoryFrame('wukong-code', copy, svg(`
    <g class="tw-task"><rect class="tool-panel" x="25" y="45" width="175" height="244" rx="8"/><text class="tool-micro" x="43" y="77">01 / TASK</text><foreignObject x="42" y="141" width="143" height="88"><div class="tw-task-copy">${e(copy.task)}</div></foreignObject><g class="tw-question" data-story-part="task-question"><text x="113" y="139" text-anchor="middle">?</text></g></g>
    <g class="tw-spec" data-story-part="acceptance-spec"><rect class="tool-panel" x="225" y="30" width="350" height="72" rx="7"/><text class="tool-micro" x="242" y="59">SPEC</text><text x="242" y="88">${e(copy.acceptance)}</text></g>
    <g class="tw-test" data-test-id="export-file"><rect class="tool-panel" x="225" y="120" width="350" height="105" rx="7"/><text class="tool-code" x="243" y="157">export.test.js</text>
      <g class="tw-fail" data-story-part="test-failed"><path d="m250 180 18 18m-18 0 18-18"/><text class="tool-large" x="294" y="207">${e(copy.fail)}</text></g>
      <g class="tw-pass" data-story-part="test-passed" data-tools-result><path d="m246 187 12 12 24-29"/><text class="tool-large" x="294" y="207">${e(copy.pass)}</text></g>
    </g>
    <g class="tw-implementation" data-story-part="implementation" data-implements="export-file"><rect x="42" y="239" width="141" height="37" rx="4"/><text x="57" y="267">+ file</text></g>
    <g class="tw-review" data-story-part="review-verified"><rect class="tool-panel" x="225" y="246" width="350" height="46" rx="6"/><text x="400" y="278" text-anchor="middle">${e(copy.reviewed)}</text></g>
    <g class="tw-handoff" data-story-part="spec-handoff"><path d="M0 0h15l7 7v21H0ZM15 0v8h7M5 14h11M5 20h8"/></g>
  `))
}

export const toolsRenderers = {
  'git-graph': gitGraph,
  tape: chronoBee,
  'plan-apply': vole,
  'engineering-pipeline': wukongCode,
}
