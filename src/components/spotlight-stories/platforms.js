import { escapeHtml } from '../html.js'
import { renderStoryFrame } from './frame.js'

const svg = scene => `<svg viewBox="0 0 600 320" preserveAspectRatio="xMidYMid meet" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">${scene}</svg>`
const label = (x, y, text, detail = false, anchor = 'start') => `<text class="${detail ? 'plat-detail' : 'plat-label'}" x="${x}" y="${y}" text-anchor="${anchor}">${escapeHtml(text)}</text>`

function person(part, className, attribute) {
  return `<g class="plat-person plat-motion ${className}" ${attribute}${part ? ` data-story-part="${part}"` : ''}>
    <circle class="plat-paper" cy="-1" r="17"/><path class="plat-person-hair" d="M-17-3q1-23 27-13l7 12-12-5-22 6Z"/>
    <path class="plat-person-body" d="M-24 51v-17q2-18 24-18t24 18v17Z"/><path d="M-11 33v18M11 33v18"/>
  </g>`
}

function niukx(copy) {
  return renderStoryFrame('niukx', copy, svg(`
    <g class="plat-environment" data-platform-environment><ellipse cx="300" cy="282" rx="253" ry="24"/><path d="M40 174h42M519 174h42M300 20v22"/></g>
    <g class="nx-connections" data-story-part="connections" data-platform-result>
      <path d="M100 80 180 108M500 80 420 108M100 235 180 220M500 235 420 220"/>
      <circle cx="100" cy="80" r="24"/><circle cx="500" cy="80" r="24"/><circle cx="100" cy="235" r="24"/><circle cx="500" cy="235" r="24"/>
      ${label(300, 306, copy.joinLabel, true, 'middle')}
    </g>
    <g data-niukx-space>
      <g class="nx-room" data-story-part="room"><rect class="plat-paper" x="180" y="64" width="240" height="186" rx="12"/><path d="M180 116h240"/>${label(300, 102, copy.communityTitle, false, 'middle')}</g>
      <g class="nx-post plat-motion" data-story-part="post"><rect class="plat-paper" width="220" height="58" rx="6"/><path class="plat-accent" d="M0 0h220"/>${label(110, 38, copy.topicTitle, false, 'middle')}</g>
      <g class="nx-reply-one plat-motion" data-story-part="reply-1"><path class="plat-paper" d="M0 0h100v40H21L9 50V40H0Z"/>${label(50, 29, copy.replyLabel, true, 'middle')}</g>
      <g class="nx-reply-two plat-motion" data-story-part="reply-2"><path class="plat-paper" d="M0 0h108v40H96v10L84 40H0Z"/><path class="plat-check" d="m19 21 7 7 15-17M59 20h29M73 6v28"/></g>
    </g>
    ${person('person-1', 'nx-person-one', 'data-niukx-person="1"')}
    ${person('person-2', 'nx-person-two', 'data-niukx-person="2"')}
    ${person('person-3', 'nx-person-three', 'data-niukx-person="3"')}
    ${person('person-4', 'nx-person-four', 'data-niukx-person="4"')}
    <g class="nx-flow plat-motion plat-transient" data-story-part="flow"><circle class="plat-accent-fill" r="6"/></g>
  `))
}

function knowledge(copy) {
  return renderStoryFrame('knowledge', copy, svg(`
    <g class="plat-environment" data-platform-environment><path d="M16 318h568M208 76v224"/></g>
    <g data-knowledge-access="public">
      <rect class="plat-paper" x="20" y="14" width="174" height="42" rx="21"/>${label(107, 44, copy.publicLabel, true, 'middle')}
      ${copy.categories.map((text, index) => `<g data-knowledge-source="${['course', 'document', 'case'][index]}"><path class="plat-paper" d="M20 ${82 + index * 54}h54l10-7h110v53H20Z"/><path class="plat-muted" d="M36 ${96 + index * 54}h16M36 ${106 + index * 54}h16"/>${label(65, 114 + index * 54, text)}</g>`).join('')}
      <g class="kn-source-focus plat-motion" data-story-part="source-focus"><rect x="16" y="78" width="182" height="54" rx="5"/></g>
    </g>
    <g class="kn-member" data-knowledge-access="member" data-knowledge-locked>
      <rect class="plat-paper" x="20" y="270" width="174" height="42" rx="5"/><rect x="34" y="285" width="22" height="17" rx="2"/><path d="M38 285v-7a7 7 0 0 1 14 0v7"/>${label(67, 300, copy.memberLabel, true)}
    </g>
    <g class="kn-question plat-initial" data-story-part="question"><path class="plat-paper" d="M213 10h224v47H290l-18 14V57h-59Z"/>${label(325, 43, copy.question, true, 'middle')}</g>
    <g class="kn-book plat-motion" data-story-part="open-case" data-platform-result>
      <path class="plat-paper" d="M0 10q48-20 97 0 48-20 97 0v154q-49-16-97 0-49-16-97 0Z"/><path d="M97 10v154"/>
      <rect class="kn-lesson-label" x="12" y="27" width="170" height="49" rx="3"/>${label(97, 62, copy.learnLabel, false, 'middle')}
      <path class="plat-muted" d="M18 96h61M18 119h61M18 142h61M115 96h61M115 119h61M115 142h61"/>
    </g>
    <g class="kn-task" data-platform-result><rect class="plat-paper" x="440" y="78" width="144" height="184" rx="7"/>${label(512, 113, copy.applyLabel, false, 'middle')}
      ${[142, 184, 226].map((y, index) => `<rect class="kn-checkbox" x="456" y="${y}" width="24" height="24" rx="3"/><path class="plat-muted" d="M493 ${y + 12}h73"/><path class="plat-check" data-story-part="check-${index + 1}" d="m460 ${y + 12} 6 7 11-15"/>`).join('')}
    </g>
    <g class="kn-takeaway plat-motion plat-transient" data-story-part="takeaway"><path class="plat-paper" d="M0 0h26l10 10v32H0ZM26 0v10h10"/><path class="plat-check" d="m7 24 6 6 15-17"/></g>
  `))
}

function community(copy) {
  return renderStoryFrame('community', copy, svg(`
    <g class="plat-environment" data-platform-environment><path d="M8 304h584M40 292h111M480 175h104"/></g>
    <g class="cm-practice"><rect class="plat-paper" x="20" y="183" width="137" height="102" rx="6"/><path class="plat-muted" d="M42 205h88M83 229h48M83 251h36"/><rect x="42" y="219" width="25" height="25" rx="3"/>
      <g class="plat-initial" data-story-part="blocker"><path d="m45 222 19 19m0-19-19 19"/></g>
      <path class="plat-check" data-story-part="practice-fixed" data-platform-result d="m46 231 6 7 13-17"/>
    </g>
    ${person('', 'cm-practitioner', 'data-community-person="practitioner"')}
    ${person('', 'cm-peer', 'data-community-person="peer"')}
    <g class="cm-question plat-motion" data-story-part="question"><path class="plat-paper" d="M0 0h228v60H37L16 75V60H0Z"/>${label(114, 39, copy.question, false, 'middle')}</g>
    <g class="cm-answer" data-story-part="answer"><path class="plat-paper" d="M205 105h264v64h-24l15 14-37-14H205Z"/>${label(337, 147, copy.answer, false, 'middle')}</g>
    <g class="cm-action plat-motion" data-story-part="action" data-community-action data-platform-result>
      <path class="plat-paper" d="M0 0h136v96H0Z"/><path class="plat-accent" d="M0 0h136"/>${label(68, 34, copy.action, true, 'middle')}
      <rect x="18" y="55" width="27" height="27" rx="3"/><path class="plat-muted" d="M58 68h59"/><path class="plat-check" data-story-part="action-check" d="m23 67 7 8 14-19"/>
    </g>
    <g class="cm-feedback plat-motion" data-story-part="feedback" data-platform-result><path class="plat-paper" d="M0 0h164v58H99l-17 15V58H0Z"/>${label(82, 39, copy.feedback, false, 'middle')}</g>
  `))
}

export const platformsRenderers = { constellation: niukx, knowledge, community }
