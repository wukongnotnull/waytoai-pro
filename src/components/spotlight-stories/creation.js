import { escapeHtml } from '../html.js'
import { renderStoryFrame } from './frame.js'

const text = escapeHtml
const svg = content => `<svg class="creation-scene" viewBox="0 0 600 320" width="600" height="320" preserveAspectRatio="xMidYMid meet" fill="none" focusable="false">${content}</svg>`
const orbit = (x, y, part) => `<g transform="translate(${x} ${y})" data-creation-motion="orbit"><ellipse class="creation-guide" rx="76" ry="45"/><ellipse class="creation-guide" rx="45" ry="76" transform="rotate(45)"/><circle class="creation-solid" r="12"/><g class="creation-orbiter" data-story-part="${part}"><circle class="creation-accent-fill" r="13"/><path class="creation-ink" d="M-5 0H5M0-5V5"/></g></g>`

function motionPrompt(copy) {
  return renderStoryFrame('motion-prompt', copy, svg(`
    <rect class="creation-paper" x="360" y="58" width="228" height="236" rx="9"/>
    <text class="creation-key" x="365" y="43">${text(copy.canvas)}</text>
    <g class="creation-initial" data-story-part="mp-blank"><path class="creation-guide" d="M393 92h160v160H393Z M393 92l160 160m0-160L393 252"/><foreignObject x="375" y="218" width="198" height="54"><div class="creation-copy creation-centered">${text(copy.blank)}</div></foreignObject></g>
    <g data-story-part="mp-gallery">
      <rect class="creation-paper" x="12" y="58" width="230" height="236" rx="9"/>
      <text class="creation-key" x="17" y="43">${text(copy.gallery)}</text>
      <rect class="creation-card" x="28" y="77" width="82" height="65" rx="4"/><path class="creation-ink" d="M40 110q12-33 24 0t24 0"/>
      <rect class="creation-card" x="129" y="77" width="95" height="65" rx="4"/><path class="creation-ink" d="M145 95h29v29h-29Zm22 11h37v24h-37Z"/>
      ${orbit(126, 213, 'mp-sample-orbiter')}
    </g>
    <rect class="creation-selection" data-story-part="mp-selection" x="27" y="151" width="199" height="133" rx="6"/>
    <g class="creation-transient" data-story-part="mp-prompt"><path class="creation-paper" d="M193 75h151l23 23v142H193Z M344 75v23h23"/><text class="creation-key" x="208" y="113">${text(copy.prompt)}</text><foreignObject x="208" y="126" width="145" height="79"><div class="creation-copy">${text(copy.pattern)}</div></foreignObject><text class="creation-small" x="208" y="225">2.4 s · orbit</text></g>
    <g class="creation-transient" data-story-part="mp-transfer"><path class="creation-accent-fill" d="M250 238h25l9 9v31h-34Z M275 238v9h9"/><path class="creation-ink" d="M258 256h17m-17 9h12"/></g>
    <g class="creation-result" data-story-part="mp-result">
      ${orbit(474, 175, 'mp-result-orbiter')}
      <text class="creation-key" x="375" y="278">${text(copy.result)}</text>
    </g>
    <g class="creation-result" data-story-part="mp-link"><path class="creation-accent" d="M246 278h100m-13-10 13 10-13 10"/><text class="creation-small" x="261" y="309">${text(copy.handoff)}</text></g>
  `))
}

function spiderTurret(copy) {
  const limbs = [
    ['1', 'M260 198 212 224 168 270', 'M157 270h27', 260, 198],
    ['2', 'M282 179 235 154 186 190', 'M175 190h25', 282, 179],
    ['3', 'M340 198 388 224 432 270', 'M420 270h27', 340, 198],
    ['4', 'M318 179 365 154 414 190', 'M402 190h25', 318, 179],
  ].map(([number, path, foot, x, y]) => `<g class="creation-spider-limb creation-spider-limb--${number}" data-creation-limb="${number}" data-story-part="st-leg-${number}" style="--creation-joint-x:${x}px;--creation-joint-y:${y}px"><path class="creation-limb" d="${path}"/><path class="creation-ink" d="${foot}"/><circle class="creation-joint" cx="${x}" cy="${y}" r="9"/></g>`).join('')
  return renderStoryFrame('spider-turret', copy, svg(`
    <text class="creation-key" x="20" y="37">${text(copy.quadruped)}</text>
    <ellipse class="creation-guide" cx="300" cy="242" rx="191" ry="55"/><path class="creation-guide" d="M72 244h456M300 185v117m-104-84 211 53m-211 0 211-53"/>
    <g data-creation-robot="spider">
      ${limbs}
      <g class="creation-spider-base" data-story-part="st-base"><path class="creation-chassis" d="m235 190 65-26 65 26v30l-65 28-65-28Z"/><path class="creation-ink" d="m235 190 65 30 65-30m-65 30v28"/><circle class="creation-accent-fill" cx="300" cy="206" r="9"/></g>
      <g class="creation-spider-head" data-story-part="st-head">
        <g class="creation-spider-shell" data-story-part="st-shell"><path class="creation-chassis" d="M243 145q3-54 58-57 57 2 62 57v41q-60 31-120 0Z"/><path class="creation-ink" d="M243 145q60 27 120 0M267 118h68m-34 0v35"/><path class="creation-accent" d="M271 119h59m-29 0v25"/><circle class="creation-joint" cx="345" cy="151" r="16"/><path class="creation-chassis" d="m350 139 52-18 14 8-52 23Zm14 13 52-23v20l-52 21Z"/><path class="creation-ink" d="m375 137 29-10m-29 20 29-10m-29 20 29-10"/></g>
        <g class="creation-transient" data-story-part="st-aim"><path class="creation-guide creation-accent" d="M411 126 470 88"/></g>
      </g>
    </g>
    <g class="creation-transient creation-spider-target" data-story-part="st-target"><circle class="creation-accent" cx="470" cy="88" r="23"/><path class="creation-accent" d="M437 88h20m26 0h20M470 55v20m0 26v20"/></g>
    <g class="creation-result" data-story-part="st-guides"><path class="creation-guide" d="M300 77v47m-86 28 35 21m102 0 35-21M263 233l-20 25m94-25 20 25"/><path class="creation-accent" d="m295 83 5-6 5 6m-86 72-5-3 1 7m166-4 5-3-1 7"/></g>
    <text class="creation-key creation-result" data-story-part="st-parts-label" x="354" y="37">${text(copy.parts)}</text>
    <text class="creation-key creation-transient" data-story-part="st-aim-label" x="374" y="302">${text(copy.aim)}</text>
  `))
}

function city(x, y, paper = false) {
  return `<g transform="translate(${x} ${y})"${paper ? ' data-creation-variant="paper-city"' : ''}><path class="creation-card" d="m0 128 86-37 91 45-87 37Z"/><path class="creation-chassis" d="M16 129V67l38-17 31 17v62l-36 17Z M94 131V37l37-16 29 18v92l-36 17Z"/><path class="creation-ink" d="m16 67 33 18 36-18m-36 18v61m45-109 30 18 36-16m-36 16v93M27 92l12 6m-12 10 12 6m67-38 9 5m-9 11 9 5"/>${paper ? '<path class="creation-accent-fill" d="m6 68 48-39 40 38-43 18Z m79-30 47-31 39 32-47 16Z"/><path class="creation-accent" d="M3 158q78-48 176 0"/>' : '<path class="creation-accent" d="m53 50 0-24m77-5V3"/>'}</g>`
}

function imageInspirer(copy) {
  return renderStoryFrame('image-inspirer', copy, svg(`
    <g class="creation-initial" data-story-part="ic-idea"><path class="creation-paper" d="M38 60q-20-35 17-45 17-22 45-7 36-10 50 20 30 19 10 45l-27 8-14 19-2-19H65Z"/><text class="creation-key" x="81" y="57">?</text><foreignObject x="185" y="15" width="260" height="60"><div class="creation-copy">${text(copy.idea)}</div></foreignObject></g>
    <g data-story-part="ic-gallery">
      <text class="creation-key" x="23" y="52">${text(copy.cases)}</text>
      <rect class="creation-paper" x="24" y="85" width="142" height="205" rx="6"/><rect class="creation-paper" x="184" y="85" width="142" height="205" rx="6"/>
      <g data-creation-subject="city"><g transform="translate(34 106) scale(.68)">${city(0, 0)}</g><text class="creation-key" x="42" y="271">${text(copy.subject)}</text></g>
      <path class="creation-card" d="m195 225 37-83 29 43 25-33 28 73Z"/><path class="creation-ink" d="m219 171 13-29 14 22m28 4 12-16 13 27"/><circle class="creation-accent-fill" cx="287" cy="117" r="12"/>
    </g>
    <rect class="creation-selection" data-story-part="ic-selection" x="18" y="79" width="154" height="217" rx="7"/>
    <g class="creation-transient" data-story-part="ic-prompt" data-creation-subject="city"><path class="creation-paper" d="M163 34h177l20 20v235H163Z M340 34v20h20"/><foreignObject x="179" y="57" width="166" height="77"><div class="creation-copy">${text(copy.prompt)}</div></foreignObject><path class="creation-guide" d="M179 139h164m-164 88h164"/><foreignObject class="creation-transient" data-story-part="ic-prompt-before" x="179" y="154" width="166" height="69"><div class="creation-copy">${text(copy.before)}</div></foreignObject><foreignObject class="creation-result" data-story-part="ic-prompt-after" x="179" y="154" width="166" height="69"><div class="creation-copy creation-edited">${text(copy.after)}</div></foreignObject><path class="creation-ink" d="M179 247h124m-124 13h90"/></g>
    <g class="creation-transient" data-story-part="ic-pencil"><path class="creation-accent-fill" d="m294 205 31-38 10 9-32 38-16 7Z"/><path class="creation-ink" d="m294 205 9 9m18-42 10 9"/></g>
    <g class="creation-result" data-story-part="ic-result" data-creation-subject="city"><text class="creation-key" x="369" y="52">${text(copy.result)}</text><rect class="creation-paper" x="365" y="79" width="221" height="217" rx="6"/>${city(386, 110, true)}<path class="creation-accent" d="m375 282 7 7 14-17"/></g>
  `))
}

function wukongAnimation(copy) {
  const shot = (y, part, art) => `<g transform="translate(232 ${y})" data-story-part="${part}"><rect class="creation-card" width="140" height="52" rx="5"/>${art}</g>`
  const cell = (x, part, art) => `<g transform="translate(${x} 68)" data-story-part="${part}"><rect class="creation-chassis" width="44" height="26" rx="3"/>${art}</g>`
  return renderStoryFrame('wukong-animation', copy, svg(`
    <g class="creation-result" data-story-part="wa-script"><text class="creation-key" x="20" y="46">${text(copy.script)}</text><path class="creation-paper" d="M20 62h158v196H20Z"/><path class="creation-ink" d="M36 96h124M36 122h94M36 148h112M36 174h70"/><path class="creation-accent" d="M36 186v18"/></g>
    <g class="creation-result" data-story-part="wa-arrow1"><path class="creation-accent" d="M190 160h22m-9-9 9 9-9 9"/></g>
    <g class="creation-result" data-story-part="wa-board"><text class="creation-key" x="224" y="46">${text(copy.board)}</text><path class="creation-paper" d="M224 58h156v212H224Z"/></g>
    ${shot(74, 'wa-b1', '<circle class="creation-ink" cx="44" cy="20" r="10"/><path class="creation-ink" d="M68 44l20-18 16 12 16-14"/>')}
    ${shot(136, 'wa-b2', '<ellipse class="creation-ink" cx="70" cy="26" rx="34" ry="15"/><circle class="creation-accent-fill" cx="104" cy="26" r="6"/>')}
    ${shot(198, 'wa-b3', '<path class="creation-ink" d="M30 38q18-28 36 0t36 0"/><circle class="creation-solid" cx="98" cy="16" r="6"/>')}
    <g class="creation-transient" data-story-part="wa-code"><path class="creation-paper" d="M240 92h136v150H240Z"/><text class="creation-small" x="252" y="118">${text(copy.file)}</text><path class="creation-ink" d="M252 132h100M252 154h84M252 176h96M252 198h68"/><path class="creation-accent" d="M354 210l8 8-8 8"/></g>
    <path class="creation-accent creation-transient" data-story-part="wa-scan" d="M228 64v196"/>
    <g class="creation-result" data-story-part="wa-arrow2"><path class="creation-accent" d="M390 160h20m-8-8 8 8-8 8"/></g>
    <g class="creation-result" data-story-part="wa-strip"><text class="creation-key" x="416" y="46">${text(copy.render)}</text><path class="creation-paper" d="M416 58h166v44H416Z"/><path class="creation-guide" d="M422 62h154M422 98h154"/></g>
    ${cell(424, 'wa-f1', '<circle class="creation-ink" cx="14" cy="10" r="5"/><path class="creation-ink" d="M6 22l8-7 6 4 8-6"/>')}
    ${cell(476, 'wa-f2', '<circle class="creation-ink" cx="22" cy="9" r="5"/><path class="creation-ink" d="M6 22l10-8 8 5 10-7"/>')}
    ${cell(528, 'wa-f3', '<circle class="creation-accent-fill" cx="30" cy="10" r="5"/><path class="creation-ink" d="M6 22l12-9 8 5 12-7"/>')}
    <g class="creation-result" data-story-part="wa-result"><path class="creation-paper" d="M416 122h166v150H416Z"/><rect class="creation-card" x="430" y="136" width="138" height="78" rx="4"/><path class="creation-accent-fill" d="m491 160 28 18-28 18Z"/><text class="creation-small" x="430" y="240">${text(copy.format)}</text><text class="creation-small" x="534" y="240">${text(copy.time)}</text><text class="creation-key" x="416" y="300">${text(copy.film)}</text></g>
    <g class="creation-result" data-story-part="wa-check"><path class="creation-accent" d="M544 256l10 10 20-24"/></g>
  `))
}

export const creationRenderers = { features: motionPrompt, 'spider-turret': spiderTurret, 'prompt-board': imageInspirer, 'wukong-animation': wukongAnimation }
