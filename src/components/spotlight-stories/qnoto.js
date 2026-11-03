import { escapeAttr, escapeHtml } from '../html.js'

// The picture is an authored demonstration. It never reads or writes a note.
export function renderQnotoStory(copy) {
  const letters = Array.from(copy.noteText)
  const typed = Array.from({ length: 6 }, (_, index) => {
    const text = letters.slice(Math.floor(index * letters.length / 6), Math.floor((index + 1) * letters.length / 6)).join('')
    return `<span data-story-part="note-type-${index}">${escapeHtml(text)}<i class="qnoto-note-caret" data-story-part="note-caret-${index}"></i></span>`
  }).join('')

  return `<div class="spotlight-story story-qnoto" data-spotlight-story="qnoto" id="story-qnoto" role="img" aria-label="${escapeAttr(copy.label)}">
    <div class="qnoto-scene-meta" aria-hidden="true"><span>${escapeHtml(copy.sample)}</span><span>Qnoto / .md</span></div>
    <div class="story-stage qnoto-stage" aria-hidden="true">
      <svg viewBox="-20 0 640 380" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" fill="none" focusable="false">
        <defs><clipPath id="story-qnoto-pages-clip"><rect x="157" y="99" width="286" height="124" rx="4"/></clipPath></defs>
        <g class="qnoto-camera" data-story-part="scene-camera">
          <rect class="qnoto-monitor" x="27" y="19" width="546" height="278" rx="13"/>
          <rect class="qnoto-desktop" x="36" y="28" width="528" height="260" rx="7"/>
          <path class="qnoto-menu-rule" d="M36 57H564"/>
          <path class="qnoto-os-symbol" d="M52 38h7v7h-7Zm9 0h7v7h-7Zm-9 9h7v7h-7Zm9 0h7v7h-7Z"/>
          <path class="qnoto-menu-lines" d="M82 44h29m12 0h19m12 0h22M464 43h6m4 0h6"/>
          <text class="qnoto-clock" x="539" y="48" text-anchor="end">09:41</text>

          <g class="qnoto-workspace" data-story-part="workspace">
            <rect class="qnoto-window" x="66" y="83" width="470" height="192" rx="8"/>
            <path class="qnoto-window-rule" d="M66 119H536M139 119V275"/>
            <g class="qnoto-window-controls"><circle cx="82" cy="101" r="3"/><circle cx="94" cy="101" r="3"/><circle cx="106" cy="101" r="3"/></g>
            <text class="qnoto-work-title" x="150" y="108">${escapeHtml(copy.workspace)}</text>
            <path class="qnoto-tool-lines" d="M476 101h10m-5-5v10m22-10v10m-5-5h10"/>
            <g class="qnoto-sidebar">
              <rect x="78" y="136" width="48" height="23" rx="4"/>
              <path d="M88 145h8m-8 5h22m-22 27h22m-22 24h22m-22 24h16"/>
              <path class="qnoto-sidebar-mark" d="M79 174h2m-2 24h2m-2 24h2"/>
            </g>
            <path class="qnoto-document-rules" d="M164 146h84m-84 11h49m-49 23h171m-171 12h201m-201 12h135"/>
            <rect class="qnoto-document-stamp" x="433" y="137" width="77" height="56" rx="4"/>
            <path class="qnoto-mini-map" d="m443 181 16-24 18 12 13-21 11 33m-58-24h59m-32-10v34"/>
            <foreignObject class="qnoto-work-copy" data-story-part="workspace-line" x="164" y="211" width="347" height="60"><div class="qnoto-work-line">${escapeHtml(copy.workspaceLine)}</div></foreignObject>
            <g class="qnoto-resume-mark" data-story-part="work-resumed"><path d="m146 236 5 5 9-11"/></g>
            <path class="qnoto-work-caret" data-story-part="work-caret" d="M381 223V246"/>
          </g>

          <path class="qnoto-notch" d="M250 28h100v9a12 12 0 0 1-12 12h-76a12 12 0 0 1-12-12Z"/>
          <circle class="qnoto-camera-lens" cx="326" cy="37" r="2"/>
          <rect class="qnoto-notch-focus" data-story-part="notch-focus" x="246" y="25" width="108" height="28" rx="10"/>
          <g class="qnoto-inspiration" data-story-part="inspiration">
            <path class="qnoto-idea-paper" d="m73 150 165-5 5 65-165 5Z"/>
            <path class="qnoto-bulb" d="M89 177c-9-9 3-22 12-15 6 5 3 11-1 15v5H90Zm2 10h8m-5-35v-5m-15 15-4-3m33 1 4-3"/>
            <foreignObject x="110" y="158" width="122" height="54"><div class="qnoto-idea-text">${escapeHtml(copy.idea)}</div></foreignObject>
          </g>

          <g class="qnoto-note" data-story-part="note-panel">
            <path class="qnoto-note-paper" d="M163 57h274a15 15 0 0 1 15 15v162a12 12 0 0 1-12 12H160a12 12 0 0 1-12-12V72a15 15 0 0 1 15-15Z"/>
            <path class="qnoto-note-rule" d="M148 96H452"/>
            <g class="qnoto-note-dots"><circle cx="171" cy="77" r="3.5"/><circle cx="185" cy="77" r="3.5"/><circle cx="199" cy="77" r="3.5"/></g>
            <text class="qnoto-note-brand" x="300" y="83" text-anchor="middle">Qnoto</text>
            <g class="qnoto-add-action" data-story-part="new-note-action">
              <rect class="qnoto-add-focus" data-story-part="new-note-focus" x="417" y="65" width="24" height="24" rx="5"/>
              <path d="M423 77h12m-6-6v12"/>
            </g>
            <g clip-path="url(#story-qnoto-pages-clip)">
              <g class="qnoto-old-page" data-story-part="old-page">
                <rect class="qnoto-page-paper" x="157" y="100" width="286" height="123" rx="4"/>
                <text class="qnoto-note-title" x="169" y="125">${escapeHtml(copy.noteTitle)}</text>
                <foreignObject x="168" y="136" width="270" height="90"><div class="qnoto-note-writing qnoto-note-retained">${escapeHtml(copy.noteText)}</div></foreignObject>
              </g>
              <g class="qnoto-new-page" data-story-part="new-page">
                <rect class="qnoto-page-paper" x="157" y="100" width="286" height="123" rx="4"/>
                <text class="qnoto-note-title" x="169" y="125">${escapeHtml(copy.noteTitle)}</text>
                <foreignObject x="168" y="136" width="270" height="90"><div class="qnoto-note-writing qnoto-note-typed">${typed}</div></foreignObject>
              </g>
            </g>
            <path class="qnoto-format-tools" d="M170 230h10m-7-4-2 8m6-8-2 8m22-8v8m0-8h3a2 2 0 0 1 0 4h-3m0 0h4a2 2 0 0 1 0 4h-4m23-8-3 8m-3-8h6m-9 8h6m21-8v8m-3-8h6m-6 8h6"/>
            <path class="qnoto-note-fold" d="M426 232h12"/>
          </g>
          <g class="qnoto-pointer" data-story-part="pointer"><path d="m0 0 1 24 6-7 7 11 5-3-7-10 10-2Z"/></g>
        </g>

        <path class="qnoto-file-lead" data-story-part="file-lead" d="M451 260v19q0 23-23 23H268q-18 0-18 20v12"/>
        <g class="qnoto-save-transfer" data-story-part="save-transfer"><path d="M-8-10H4l5 5v15H-8ZM4-10v6h5M-4 2h9M-4 6h6"/></g>
        <g class="qnoto-file-proof" data-story-part="save-proof">
          <rect class="qnoto-proof-paper" x="225" y="310" width="335" height="53" rx="5"/>
          <path class="qnoto-file-icon" d="M240 322h14l7 7v22h-21Zm14 0v8h7"/>
          <path class="qnoto-file-check" data-story-part="file-check" d="m245 341 4 4 7-8"/>
          <text class="qnoto-save-title" x="274" y="333">${escapeHtml(copy.saved)}</text>
          <text class="qnoto-file-name" x="274" y="352">${escapeHtml(copy.file)}</text>
          <text class="qnoto-local-label" x="373" y="352">${escapeHtml(copy.local)}</text>
        </g>
      </svg>
    </div>
    <div class="story-captions qnoto-caption" aria-hidden="true">${copy.steps.map((step, index) => `<span class="story-caption" data-story-part="caption-${index + 1}">${escapeHtml(step)}</span>`).join('')}</div>
  </div>`
}
