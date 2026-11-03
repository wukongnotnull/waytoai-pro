import { escapeAttr, escapeHtml } from '../html.js'

/** An original thought experiment, not a recording or a real distillation output. */
export function renderPanguStory(copy) {
  return `<div class="spotlight-story story-pangu" id="story-pangu" data-spotlight-story="pangu" role="img" aria-label="${escapeAttr(copy.label)}">
    <div class="story-pangu__presentation" aria-hidden="true">
      <span class="story-pangu__sample">${escapeHtml(copy.sample)}</span>
      <div class="story-pangu__scene">
        <svg class="story-pangu__table" viewBox="0 0 600 360" focusable="false">
          <path class="story-pangu__table-edge" d="M36 108 381 36 573 252 221 336 36 125Z"/>
          <path class="story-pangu__table-top" d="m36 108 345-72 192 199-352 84Z"/>
          <path class="story-pangu__table-rule" d="m66 137 345-72M92 165l344-72M120 195l343-73M148 225l342-73M177 256l340-74"/>
        </svg>
        <div class="story-pangu__material" data-story-part="material">
          <div class="story-pangu__paper-back"></div>
          <div class="story-pangu__paper">
            <span class="story-pangu__folio">01 / 03</span>
            <strong>${escapeHtml(copy.materialTitle)}</strong>
            <div class="story-pangu__passages">${copy.materialWords.map((word, index) => `<span class="story-pangu__passage story-pangu__passage--${index + 1}" data-pangu-source-index="${index}">${escapeHtml(word)}${index === 0 || index === 2 ? `<i class="story-pangu__reading" data-story-part="${index === 0 ? 'reading' : 'reading-route'}"></i>` : ''}</span>`).join('')}</div>
          </div>
        </div>
        <div class="story-pangu__model" data-story-part="model">
          <div class="story-pangu__model-binding"><span>◈</span><span>${escapeHtml(copy.skill)}</span><span>03</span></div>
          <p class="story-pangu__framework">${escapeHtml(copy.framework)}</p>
          <div class="story-pangu__decision">
            <div class="story-pangu__evidence">${[0, 2].map((sourceIndex, index) => `<span class="story-pangu__extract" data-story-part="extract-${index + 1}" data-pangu-source-index="${sourceIndex}">${escapeHtml(copy.materialWords[sourceIndex])}</span>`).join('')}</div>
            <p class="story-pangu__rule" data-story-part="rule">${escapeHtml(copy.rule)}</p>
            <p class="story-pangu__boundary" data-story-part="boundary"><span>↳</span> ${escapeHtml(copy.boundary)}</p>
            <i class="story-pangu__rule-focus" data-story-part="rule-focus"></i>
          </div>
          <span class="story-pangu__model-notch"></span>
        </div>
        <div class="story-pangu__question" data-story-part="question"><span>?</span><p>${escapeHtml(copy.question)}</p></div>
        <svg class="story-pangu__invocation" data-story-part="invoke" viewBox="-120 0 620 280" preserveAspectRatio="xMidYMid meet" focusable="false">
          <path data-pangu-invoke-compact d="M0 130V249H166V198"/>
          <path d="m154 210 12-12 12 12"/>
          <rect x="20" y="234" width="150" height="32" rx="5"/>
          <path d="m28 249 5 5 8-11"/>
          <text x="47" y="257">${escapeHtml(copy.skill)}</text>
        </svg>
        <div class="story-pangu__map" data-story-part="map">
          <svg viewBox="0 0 500 280" focusable="false">
            <path class="story-pangu__map-side" d="m24 123 271-97 190 96v17L214 253 24 141Z"/>
            <path class="story-pangu__map-top" d="m24 123 271-97 190 96-271 114Z"/>
            <g class="story-pangu__map-grid">
              <path d="m69 107 190 95M115 91l189 92M160 74l189 91M205 58l189 88M250 42l189 85M62 143l271-99M100 166l272-103M138 188l272-106M176 211 448 101"/>
            </g>
            <g class="story-pangu__map-blocks">
              <path class="story-pangu__building-face" d="m127 94 32-12 27 14v29l-32 12-27-14Z"/>
              <path class="story-pangu__building-roof" d="m127 94 32-12 27 14-32 12Z"/>
              <path d="m154 108 0 29M135 107l9 5m19 3 13-5"/>
              <path class="story-pangu__building-face" d="m320 78 25-9 27 13v23l-25 10-27-14Z"/>
              <path class="story-pangu__building-roof" d="m320 78 25-9 27 13-25 10Z"/>
              <path d="m347 92 0 23"/>
            </g>
            <g class="story-pangu__old-road" data-story-part="route-old"><path d="m100 150 305-32"/></g>
            <g class="story-pangu__new-road" data-story-part="route-new-1" data-pangu-reroute><path d="M218 138 L166 198"/></g>
            <g class="story-pangu__new-road" data-story-part="route-new-2" data-pangu-reroute><path d="M166 198 L325 179"/></g>
            <g class="story-pangu__new-road" data-story-part="route-new-3" data-pangu-reroute><path d="M325 179 L405 118"/></g>
            <g data-pangu-origin class="story-pangu__origin"><ellipse cx="100" cy="150" rx="12" ry="6"/><circle cx="100" cy="150" r="3"/><path d="M77 169h45"/><text x="77" y="185">01</text></g>
            <g class="story-pangu__blocked" data-story-part="blocked">
              <path class="story-pangu__barrier-top" d="m236 109 13-5 35 19-13 5Z"/>
              <path class="story-pangu__barrier-face" d="m236 109 35 19v28l-35-19Z"/>
              <path class="story-pangu__barrier-side" d="m271 128 13-5v27l-13 6Z"/>
              <path class="story-pangu__barrier-cross" d="m247 123 14 19m-14-12 14 5"/>
              <text x="257" y="91" text-anchor="middle">${escapeHtml(copy.blocked)}</text>
            </g>
            <g class="story-pangu__goal" data-pangu-goal>
              <ellipse cx="405" cy="118" rx="17" ry="8"/>
              <path d="M405 117V68l29 10-29 11"/>
              <text x="399" y="55" text-anchor="middle">${escapeHtml(copy.goal)}</text>
            </g>
            <g class="story-pangu__traveler" data-story-part="traveler">
              <ellipse cx="100" cy="150" rx="9" ry="4"/>
              <path d="M94 143v-10l6-4 6 4v10l-6 4Z"/>
              <circle cx="100" cy="126" r="6"/>
            </g>
          </svg>
          <span class="story-pangu__reached" data-story-part="reached"><span>↗</span>${escapeHtml(copy.reroute)}</span>
        </div>
      </div>
      <div class="story-captions story-pangu__captions">${copy.steps.map((step, index) => `<p class="story-caption story-pangu__caption story-pangu__caption--${index + 1}" data-story-part="caption-${index + 1}"><span>0${index + 1}</span>${escapeHtml(step)}</p>`).join('')}</div>
    </div>
  </div>`
}
