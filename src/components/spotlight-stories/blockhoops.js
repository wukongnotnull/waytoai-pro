import { escapeAttr, escapeHtml } from '../html.js'

// Every miniature is drawn here; this scene does not embed the game runtime.
function building(x, y, width, height, depth = 18) {
  return `<g transform="translate(${x} ${y})" class="bh-building">
    <path class="bh-city-face" d="M0 0V-${height}l${width} -${depth}V-${depth}Z"/>
    <path class="bh-city-side" d="M${width} -${depth}V-${height + depth}l20 11V-7Z"/>
    <path class="bh-city-roof" d="M0 -${height}l${width} -${depth} 20 11 -${width} ${depth}Z"/>
    <path class="bh-city-windows" d="M8 -${height - 13}l${width - 16} -${depth - 6}M8 -${height - 25}l${width - 16} -${depth - 6}M8 -${height - 37}l${width - 16} -${depth - 6}"/>
  </g>`
}

function player(team, number, x, y, finalX, finalY, defense = false) {
  return `<g transform="translate(${x} ${y})" data-story-player="${team}-${number}" data-story-team="${team}">
    <g class="bh-player bh-player-${team}" data-story-part="player-${team}-${number}" style="--bh-player-x:${finalX}px;--bh-player-y:${finalY}px">
      <ellipse class="bh-player-base" cx="0" cy="0" rx="10" ry="3"/>
      <path class="bh-legs" d="M-6 -14l5 -1 1 13 -5 1Z M2 -15l5 1 3 12 -5 1Z"/>
      <path class="bh-shoes" d="M-6 -3l6 1 1 3 -10 -1Z M5 -3l5 1 4 3 -10 -1Z"/>
      <path class="bh-jersey" d="M-7 -29l12 -2 5 18 -16 3 -3 -11Z"/>
      <path class="bh-jersey-side" d="M5 -31l5 3 4 15 -4 0Z"/>
      <path class="bh-arm" d="${defense ? 'M-7 -26l-9 -5 -3 -7 M9 -27l8 -8 0 -5' : 'M-7 -25l-4 9 6 3'}"/>
      <g${team === 'sparks' && number === 3 ? ' data-story-part="shooting-arm" class="bh-shooting-arm"' : team === 'sparks' && number === 2 ? ' data-story-part="receiving-arm" class="bh-receiving-arm"' : ''}>
        ${defense ? '' : `<path class="bh-arm" d="M8 -26l5 3 -1 6"/><circle class="bh-hand" data-story-hand="${team}-${number}" cx="12" cy="-17" r="1.8"/>`}
      </g>
      <path class="bh-head-front" d="M-6 -40l10 -3 1 12 -10 3Z"/>
      <path class="bh-head-side" d="M4 -43l6 4 0 11 -5 -3Z"/>
      <path class="bh-hair" d="M-6 -40l4 -5 10 -2 2 8 -6 -4Z"/>
      <text class="bh-number" x="0" y="-17" text-anchor="middle">${String(number === 1 ? 1 : number * 3).padStart(2, '0')}</text>
    </g>
  </g>`
}

function ball() {
  return `<g class="bh-ball" data-story-part="ball">
    <circle r="6.5"/><path d="M-6 0H6 M0 -6V6 M-4 -5Q3 0-4 5 M4 -5Q-3 0 4 5"/>
  </g>`
}

export function renderBlockhoopsStory(copy) {
  const captions = copy.steps.map((step, index) => `<span class="story-caption bh-caption${index === 3 ? ' bh-caption-result' : ''}" data-story-caption="${index + 1}" data-story-part="caption-${index + 1}">${escapeHtml(step)}</span>`).join('')
  return `<div class="spotlight-story story-blockhoops" id="story-blockhoops" data-spotlight-story="blockhoops" role="img" aria-label="${escapeAttr(copy.label)}">
    <div class="story-stage bh-stage" aria-hidden="true">
      <svg viewBox="0 0 600 360" width="600" height="360" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" fill="none">
        <g data-story-part="camera" class="bh-camera">
          <g class="bh-neighborhood">
            <path class="bh-street" d="M35 184 322 70 577 211 294 333Z"/>
            ${building(64, 151, 32, 61, 13)}
            ${building(121, 127, 31, 46, 12)}
            ${building(177, 103, 33, 61, 13)}
            ${building(224, 84, 27, 43, 11)}
            ${building(461, 138, 34, 74, 14)}
            ${building(511, 166, 24, 48, 10)}
            <path class="bh-city-detail" d="M44 161v-45l14 -6 M43 117l15 -6 M537 179v-46l14 6 M537 138l15 6"/>
            <g class="bh-tree"><path d="M277 75V48 M282 74V52"/><path class="bh-canopy" d="M264 48l11 -19 15 9 -3 18 -16 5Z"/></g>
            <g class="bh-tree"><path d="M553 196v-25"/><path class="bh-canopy" d="M541 166l12 -17 13 9 -2 18 -14 3Z"/></g>
            <g class="bh-stands">
              <path class="bh-stand-top" d="M112 143 276 82 293 91 129 153Z"/>
              <path class="bh-stand-front" d="M129 153 293 91v8L129 161Z"/>
              <path class="bh-stand-top" d="M118 154 282 93l17 9 -164 61Z"/>
              <path class="bh-stand-front" d="M135 163 299 102v8l-164 61Z"/>
              ${[0, 1, 2, 3, 4, 5].map(index => `<g transform="translate(${145 + index * 24} ${143 - index * 9})"><path class="bh-spectator" d="M-4 2l1 -10 6 -2 3 9Z"/><circle class="bh-spectator-head" cy="-14" r="3.5"/><path d="M-2 3l2 5 5 -2"/></g>`).join('')}
            </g>
          </g>
          <path class="bh-platform-front" d="M56 185 296 319v16L56 201Z"/>
          <path class="bh-platform-side" d="M296 319 559 219v16L296 335Z"/>
          <path class="bh-platform-top" d="M56 185 319 85 559 219 296 319Z"/>
          <path class="bh-court-fill" d="M77 186 324 92 538 211 291 305Z"/>
          <g class="bh-court-lines">
            <path d="M77 186 324 92 538 211 291 305Z M201 139 415 258"/>
            <ellipse cx="308" cy="198" rx="36" ry="19" transform="rotate(28 308 198)"/>
            <path d="M107 174l49 28 36 -14 -49 -28Z M473 187l-48 19 49 27 48 -18Z"/>
            <path d="M146 160q91 8 67 68 M472 169q-100 11 -63 73"/>
            <path class="bh-key-fill" d="M91 181l25 -10 49 27 -25 10Z M487 197l35 19 -24 9 -35 -19Z"/>
            <path d="M72 198l24 13 M80 195l24 13 M297 326l15 -6 M319 318l15 -6 M341 310l15 -6"/>
          </g>
          <g class="bh-hoop bh-hoop-distant">
            <path class="bh-support" d="M88 193V119l25 14"/>
            <path class="bh-backboard" d="M105 116l28 15v26l-28 -15Z"/>
            <path class="bh-board-mark" d="M114 130l11 6v10l-11 -6Z"/>
            <ellipse class="bh-rim" cx="128" cy="151" rx="11" ry="4"/>
            <path class="bh-net" d="M118 151l4 12 12 0 5 -12 M122 152l5 11 6 -11"/>
          </g>
          <path class="bh-pass-trail" data-story-part="first-pass-trail" data-story-action="pass" data-pass-from="sparks-1" data-pass-to="sparks-2" d="M250 230Q274 173 331 180"/>
          <path class="bh-pass-trail" data-story-part="second-pass-trail" data-story-action="pass" data-pass-from="sparks-2" data-pass-to="sparks-3" d="M331 180Q392 170 438 218"/>
          <g data-story-part="blocked-lane" class="bh-blocked-lane"><path d="M251 220l26 -8 M266 207l12 12 M278 207l-12 12"/></g>
          <g class="bh-owner-cue" data-story-part="owner-1"><ellipse cx="238" cy="247" rx="16" ry="6"/><path d="M219 247h-5 M257 247h5"/></g>
          <g class="bh-owner-cue" data-story-part="owner-2"><ellipse cx="319" cy="197" rx="16" ry="6"/><path d="M300 197h-5 M338 197h5"/></g>
          <g data-story-part="open-shot" class="bh-open-shot"><ellipse cx="426" cy="235" rx="22" ry="9"/><path d="M407 223l-6 -6 M447 222l7 -6"/></g>
          ${player('sparks', 4, 404, 157, 7, 5)}
          ${player('tides', 4, 441, 168, 15, 16, true)}
          ${player('sparks', 2, 302, 165, 17, 32)}
          ${player('tides', 2, 337, 175, 6, 40, true)}
          ${player('tides', 1, 269, 238, 19, 7, true)}
          ${player('sparks', 1, 238, 247, 0, 0)}
          ${player('sparks', 3, 373, 272, 53, -37)}
          ${player('tides', 3, 408, 272, -13, -9, true)}
          <g class="bh-hoop bh-hoop-near">
            <path class="bh-support" d="M521 227v-76l-25 11"/>
            <path class="bh-hoop-foot" d="M511 226l11 -4 13 7 -11 4Z"/>
            <path class="bh-backboard" d="M477 144l36 19v26l-36 -19Z"/>
            <path class="bh-board-mark" d="M488 158l15 8v11l-15 -8Z"/>
            <ellipse class="bh-rim" cx="488" cy="177" rx="11" ry="4"/>
            <path class="bh-net" d="M477 177l5 14 12 0 5 -14 M481 179l7 12 6 -12"/>
          </g>
          <path class="bh-shot-trail" data-story-part="shot-trail" d="M442.169 203.498Q443 110 485 149"/>
          ${ball()}
          <g class="bh-court-sign" transform="translate(131 259) rotate(29)"><path d="M-5 -15h72v24H-5Z"/><text x="30" y="1" text-anchor="middle">4 × 4</text></g>
          <path class="bh-ground-ticks" d="M45 231l15 8 M58 225l8 4 M513 278l17 -7 M514 286l8 -3"/>
        </g>
      </svg>
    </div>
    <div class="bh-sidebar" aria-hidden="true">
      <div class="bh-header">
        <span class="bh-mode">${escapeHtml(copy.play)}</span><span class="bh-sample">${escapeHtml(copy.sample)}</span>
        <div class="bh-scoreboard"><span class="bh-team bh-team-sparks"><i></i>${escapeHtml(copy.leftTeam)}</span><strong>${escapeHtml(copy.score)}</strong><span class="bh-team bh-team-tides">${escapeHtml(copy.rightTeam)}<i></i></span></div>
      </div>
      <div class="bh-controls">
        <div class="bh-control-heading"><strong>${escapeHtml(copy.passing)}</strong><span class="bh-ai"><i></i>${escapeHtml(copy.ai)}</span></div>
        <div class="bh-slider"><span class="bh-slider-fill" data-story-part="passing-fill"></span><span class="bh-slider-knob" data-story-part="passing-knob"><i></i></span><span class="bh-pointer" data-story-part="pointer"><svg viewBox="0 0 24 28"><path d="M3 2v20l5 -5 4 8 5 -3 -4 -8h7Z"/></svg></span></div>
        <div class="bh-control-scale"><span>${escapeHtml(copy.before)} <span class="bh-value" data-story-part="value-before">0.65</span></span><span><span class="bh-value" data-story-part="value-after">1.55</span> ${escapeHtml(copy.after)}</span></div>
      </div>
    </div>
    <div class="story-captions bh-captions" aria-hidden="true">${captions}</div>
  </div>`
}
