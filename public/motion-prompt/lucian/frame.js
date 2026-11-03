/* Lucian UX/UI Prompt demo host · MIT © 2026 Seokwoooo.
   WayToAI: isolated single-element preview, local assets, parent playback control. */
(function () {
  'use strict';
  var item = JSON.parse(document.getElementById('lucian-item').textContent);
  var ITEMS = [item], body = document.body, lang = 'en', reel = null;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mobileQ = window.matchMedia('(max-width: 600px)');
  var store = { get: function () { return null; } }, AUTO_KEY = 'unused';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.from((r || document).querySelectorAll(s)); };
  var loc = function (it) { return it; };
    function mountInto(fit, it) {
    var c = loc(it);
    fit.innerHTML = c.html;
    var s = document.createElement('script');
    s.textContent = c.js;
    fit.appendChild(s);
  }
  function unmount(fit) { dropPlayer(fit); fit.innerHTML = ''; fit.removeAttribute('data-k'); }
  // 무대 안쪽 여백을 두고 요소를 배율로 맞춥니다. 요소 루트는 모든 상태에서 크기가 같도록 만들어져 있습니다
  // 폭이 컨테이너를 따르는 요소(is-fluid)는 펼치거나 줄을 더하면 높이가 바뀝니다. 그때마다 배율을 다시 맞춥니다
  var refit = window.ResizeObserver ? new ResizeObserver(function (entries) {
    entries.forEach(function (en) { var f = en.target; if (f._fa && f.isConnected) fitTo(f._fa[0], f, f._fa[1], f._fa[2]); });
  }) : null;
  function fitTo(stage, fit, maxK, padRatio) {
    if (refit && fit.classList.contains('is-fluid')) {
      if (!fit._fa) refit.observe(fit);
      fit._fa = [stage, maxK, padRatio];
    }
    var w = fit.offsetWidth, h = fit.offsetHeight;
    if (!w || !h) return;
    var sw = stage.clientWidth, sh = stage.clientHeight;
    var pad = Math.min(sw, sh) * (padRatio == null ? 0.09 : padRatio);
    var k = Math.min(maxK, (sw - pad * 2) / w, (sh - pad * 2) / h);
    k = Math.max(0, k);
    fit.dataset.k = k.toFixed(3);
    fit.style.transform = 'translate(-50%,-50%) scale(' + k.toFixed(4) + ')';
  }
  var fitTile = function (stage, fit) { fitTo(stage, fit, 1.3); };
  var fitSlide = function (stage, fit) { fitTo(stage, fit, mobileQ.matches ? 1.25 : 1.7, 0.04); };

  // 미리보기 안에서는 링크 이동과 폼 전송이 갤러리 주소를 바꾸지 않게 막고, 시연용 가짜 이벤트가 갤러리로 새지 않게 합니다
  function guardFit(fit) {
    if (fit._guard) return;
    fit._guard = true;
    fit.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a) e.preventDefault(); });
    fit.addEventListener('submit', function (e) { e.preventDefault(); });
    ['pointerdown', 'pointerup', 'pointermove', 'pointerover', 'pointerout', 'pointercancel', 'mousedown', 'mouseup', 'click', 'dblclick', 'contextmenu', 'keydown', 'keyup', 'input', 'change', 'wheel'].forEach(function (type) {
      fit.addEventListener(type, function (e) { if (!e.isTrusted) e.stopPropagation(); });
    });
  }


  var autoOn = (function () { var s = store.get(AUTO_KEY); return s === 'on' ? true : s === 'off' ? false : !reduce.matches; })();
  var players = [];
  var PID = 41;
  // 시연용 포인터는 실제 포인터가 아니어서 setPointerCapture가 예외를 던집니다. 미리보기에서만 조용히 넘깁니다
  ['setPointerCapture', 'releasePointerCapture'].forEach(function (m) {
    var orig = Element.prototype[m];
    if (!orig) return;
    Element.prototype[m] = function (id) { try { return orig.call(this, id); } catch (e) { return undefined; } };
  });
  var origHas = Element.prototype.hasPointerCapture;
  if (origHas) Element.prototype.hasPointerCapture = function (id) { return id === PID ? !!(this._demoCap) : origHas.call(this, id); };
  // 시연 중인 요소는 초점을 가져가지 않습니다. 사용자가 다른 곳에서 입력하던 흐름과 단축키를 지킵니다
  var nativeFocus = HTMLElement.prototype.focus;
  HTMLElement.prototype.focus = function (o) {
    var f = this.closest && this.closest('.g-fit');
    if (f && f._pl && f._pl.on) return undefined;
    return nativeFocus.call(this, o);
  };
  // select()도 초점을 옮기므로, 시연 중에는 초점 없이 글자만 선택합니다
  [HTMLInputElement, HTMLTextAreaElement].forEach(function (C) {
    var nativeSelect = C.prototype.select;
    C.prototype.select = function () {
      var f = this.closest && this.closest('.g-fit');
      if (f && f._pl && f._pl.on) { try { this.setSelectionRange(0, this.value.length); } catch (e) { /* 선택을 못 하는 입력 종류 */ } return undefined; }
      return nativeSelect.call(this);
    };
  });

  function hostOf(fit) { return fit.closest('.g-tile, .g-slide'); }
  // 가짜 포인터로는 CSS :hover, :active가 켜지지 않습니다. 미리보기의 스타일시트에만 같은 규칙을 클래스판으로 하나씩 더해 둡니다
  // (원본 코드는 그대로이므로 복사·다운로드 결과에는 영향이 없습니다)
  function hoverShim(fit) {
    var st = fit.querySelector('style');
    if (!st || !st.sheet || st._shim) return;
    st._shim = true;
    var walk = function (list) {
      for (var i = list.length - 1; i >= 0; i--) {
        var r = list[i];
        if (r.cssRules && !r.selectorText) { walk(r.cssRules); continue; }
        var sel = r.selectorText;
        if (!sel || !/:(hover|active)/.test(sel) || /:not\([^)]*:(hover|active)/.test(sel)) continue;
        var alt = sel.replace(/:hover/g, '.g-hov').replace(/:active/g, '.g-act');
        try { (r.parentRule || st.sheet).insertRule(alt + '{' + r.style.cssText + '}', i + 1); } catch (e) { /* 규칙을 못 넣어도 시연은 계속됩니다 */ }
      }
    };
    try { walk(st.sheet.cssRules); } catch (e) { /* 무시 */ }
  }
  function attachPlayer(fit, idx, kind) {
    dropPlayer(fit);
    var it = ITEMS[idx];
    var P = { fit: fit, stage: fit.parentNode, host: hostOf(fit), idx: idx, kind: kind, steps: it.demo || [], on: false, gen: 0, dirty: false,
      user: false, lastUser: 0, mouseIn: false, vis: false, timers: [], hp: [], ht: null, down: null, muted: [], ghost: null, i: 0 };
    P.root = fit.querySelector(':scope > .ux');
    fit._pl = P;
    guardFit(fit);
    hoverShim(fit);
    var g = P.host.querySelector(':scope > .g-ghost');
    if (!g) { g = document.createElement('span'); g.className = 'g-ghost'; g.setAttribute('aria-hidden', 'true'); P.host.appendChild(g); }
    P.ghost = g;
    players.push(P);
    if (kind === 'tile') playIO.observe(P.stage);
    return P;
  }
  function dropPlayer(fit) {
    var P = fit && fit._pl;
    if (!P) return;
    stopPlayer(P);
    if (P.kind === 'tile') playIO.unobserve(P.stage);
    var i = players.indexOf(P);
    if (i >= 0) players.splice(i, 1);
    fit._pl = null;
  }
  function shouldRun(P) {
    return autoOn && P.vis && !P.user && P.steps.length > 0 && !document.hidden && !$('dialog[open]') &&
      P.fit.isConnected && (P.kind === 'tile' ? body.dataset.view === 'grid' : body.dataset.view === 'reel');
  }
  function syncPlayer(P) {
    var go = shouldRun(P);
    if (go && !P.on) startPlayer(P);
    else if (!go && P.on) stopPlayer(P);
  }
  function syncAll() { players.slice().forEach(syncPlayer); }

  function later(P, gen, ms, fn) {
    var id = setTimeout(function () {
      var k = P.timers.indexOf(id);
      if (k >= 0) P.timers.splice(k, 1);
      if (P.gen === gen && P.on) fn();
    }, ms);
    P.timers.push(id);
  }
  // 시연 중에는 요소의 안내 영역(aria-live)이 반복해서 읽히지 않게 잠시 끕니다
  function mute(P) {
    if (!P.root) return;
    $$('[aria-live], [role="status"], [role="alert"], [role="log"], [role="timer"]', P.root).forEach(function (el) {
      if (el.hasAttribute('data-g-live')) return;
      el.setAttribute('data-g-live', el.getAttribute('aria-live') || '');
      el.setAttribute('aria-live', 'off');
      P.muted.push(el);
    });
  }
  function unmute(P) {
    P.muted.forEach(function (el) {
      var v = el.getAttribute('data-g-live');
      el.removeAttribute('data-g-live');
      if (v) el.setAttribute('aria-live', v); else el.removeAttribute('aria-live');
    });
    P.muted = [];
  }
  function startPlayer(P) {
    P.on = true;
    P.gen += 1;
    var gen = P.gen;
    mute(P);
    if (P.dirty) softReset(P, gen, function () { P.i = 0; runStep(P, gen); });
    else { P.i = 0; runStep(P, gen); }
  }
  function stopPlayer(P) {
    if (!P.on && !P.timers.length) return;
    P.on = false;
    P.gen += 1;
    P.timers.forEach(clearTimeout);
    P.timers = [];
    if (P.raf) cancelAnimationFrame(P.raf);
    // 누르고 있던 시연 포인터는 놓고, 올려 둔 포인터는 빼서 요소가 눌린 채로 남지 않게 합니다
    if (P.down) { var d = P.down; P.down = null; d.el._demoCap = false; fire(P, d.el, 'pointerup', d.x, d.y, true, { button: 0, buttons: 0 }); }
    hoverTo(P, null, 0, 0);
    ghost(P, 'off');
    unmute(P);
    // 처음 상태로 되돌리려고 흐려지던 중에 멈추면 다시 그리는 예약이 취소되므로, 투명한 채로 남지 않게 바로 되살립니다
    if (P.fit.style.opacity === '0') P.fit.style.opacity = '';
  }
  // 처음 상태로 되돌립니다. 안 보일 때는 바로, 보일 때는 잠깐 흐려졌다가 새로 그립니다
  // 화면에 보이지 않을 때는 흐려지는 효과 없이 바로 처음 상태로 되돌려 둡니다. 다시 보일 때 깜빡이지 않습니다
  function quietReset(P) {
    var fit = P.fit;
    if (!fit.isConnected || P.on || fit._pl !== P) return;
    P.gen += 1;
    P.timers.forEach(clearTimeout); P.timers = [];
    fit.innerHTML = '';
    mountInto(fit, ITEMS[P.idx]);
    P.root = fit.querySelector(':scope > .ux');
    P.hp = []; P.ht = null; P.muted = []; P.user = false; P.i = 0;
    hoverShim(fit);
    (P.kind === 'tile' ? fitTile : fitSlide)(P.stage, fit);
    fit.style.transition = ''; fit.style.opacity = '';
    P.dirty = false;
  }
  function softReset(P, gen, done) {
    var fit = P.fit;
    var swap = function () {
      if (P.gen !== gen || !fit.isConnected) return;
      fit.innerHTML = '';
      mountInto(fit, ITEMS[P.idx]);
      P.root = fit.querySelector(':scope > .ux');
      P.hp = []; P.ht = null; P.muted = [];
      hoverShim(fit);
      (P.kind === 'tile' ? fitTile : fitSlide)(P.stage, fit);
      mute(P);
      P.dirty = false;
      fit.style.opacity = '';
      later(P, gen, reduce.matches ? 0 : 380, done);
    };
    if (reduce.matches) { swap(); return; }
    fit.style.transition = 'opacity .28s ease';
    fit.style.opacity = '0';
    later(P, gen, 300, swap);
  }

  // 대상 찾기: 선택자와 순번. 화면에 그려지지 않은 대상은 건너뜁니다
  function target(P, sel, n) {
    if (!P.root) return null;
    if (sel === ':root') return P.root;
    var list;
    try { list = P.root.querySelectorAll(sel); } catch (e) { return null; }
    // 순번이 음수면 뒤에서부터 셉니다(-1은 마지막)
    var el = list[n < 0 ? list.length + n : n || 0];
    if (!el) return null;
    var r = el.getBoundingClientRect();
    return r.width || r.height ? el : null;
  }
  function pointIn(el, fx, fy) {
    var r = el.getBoundingClientRect();
    return { x: r.left + r.width * (fx == null ? 0.5 : fx), y: r.top + r.height * (fy == null ? 0.5 : fy) };
  }
  function fire(P, el, type, x, y, bubbles, extra) {
    var init = { bubbles: bubbles !== false, cancelable: true, composed: true, view: window, clientX: x, clientY: y, screenX: x, screenY: y, button: 0, buttons: P.down ? 1 : 0, detail: 1 };
    if (extra) for (var k in extra) init[k] = extra[k];
    P.actT = performance.now();
    var ev;
    if (type.indexOf('pointer') === 0) {
      init.pointerId = PID; init.pointerType = P.pt || 'mouse'; init.isPrimary = true; init.width = 1; init.height = 1;
      init.pressure = init.buttons ? 0.5 : 0;
      if (type === 'pointermove' && !extra) init.button = -1;
      ev = new PointerEvent(type, init);
    } else ev = new MouseEvent(type, init);
    try { if (type === 'click') holdScroll(function () { el.dispatchEvent(ev); }); else el.dispatchEvent(ev); } catch (e) { /* 요소 처리기 오류는 요소 쪽에서 보고됩니다 */ }
  }
  // 시연 클릭이 라벨에 닿으면 브라우저가 연결된 입력칸으로 초점을 옮깁니다(위의 focus() 막기를 거치지 않는 내장 동작).
  // 이때 반쯤 가려진 타일을 보이려고 페이지(또는 릴)가 위아래로 튀므로, 클릭을 보낸 자리에서 화면이 그려지기 전에 스크롤을 되돌립니다.
  // 사용자가 타일 밖(검색창 등)에 두었던 초점을 빼앗았다면 그것도 돌려줍니다
  function holdScroll(fn) {
    var wx = window.scrollX, wy = window.scrollY, rl = body.dataset.view === 'reel' ? reel : null, rt = rl ? rl.scrollTop : 0;
    var ae = document.activeElement;
    try { fn(); } finally {
      if (window.scrollX !== wx || window.scrollY !== wy) window.scrollTo(wx, wy);
      if (rl && rl.scrollTop !== rt) rl.scrollTop = rt;
      if (ae && ae !== body && ae !== document.activeElement && ae.isConnected && !ae.closest('.g-fit')) nativeFocus.call(ae, { preventScroll: true });
    }
  }
  // 실제 포인터처럼 들어가고 나오는 순서대로 enter/leave, over/out을 보냅니다
  // 맥 커서처럼 요소의 cursor 값에 따라 화살표·손가락·I자로 바꿉니다
  var TEXTY = /^(text|search|email|password|url|tel|number)$/;
  function curOf(el) {
    if (!el || el.nodeType !== 1) return 'arrow';
    var c = getComputedStyle(el).cursor;
    if (c === 'pointer') return 'hand';
    if (c === 'text' || c === 'vertical-text') return 'text';
    if (c !== 'auto') return 'arrow';
    if (el.isContentEditable || el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && TEXTY.test(el.type))) return 'text';
    return el.closest('a[href]') ? 'hand' : 'arrow';
  }
  function setCur(P, kind) { if (P.ghost && P.ghost.getAttribute('data-cur') !== kind) P.ghost.setAttribute('data-cur', kind); }
  function hoverTo(P, el, x, y) {
    var np = [];
    for (var e = el; e && e !== P.fit; e = e.parentElement) np.push(e);
    var op = P.hp || [];
    if (P.ht && P.ht !== el && P.ht.isConnected) fire(P, P.ht, 'pointerout', x, y, true);
    op.forEach(function (o) { if (np.indexOf(o) < 0) { o.classList.remove('g-hov', 'g-act'); if (o.isConnected) fire(P, o, 'pointerleave', x, y, false); } });
    np.forEach(function (o) { o.classList.add('g-hov'); });
    if (el && P.ht !== el) fire(P, el, 'pointerover', x, y, true);
    np.slice().reverse().forEach(function (o) { if (op.indexOf(o) < 0) fire(P, o, 'pointerenter', x, y, false); });
    if (el) fire(P, el, 'pointermove', x, y, true);
    P.hp = np; P.ht = el;
    setCur(P, curOf(el));
  }
  // 시연 포인터: 화면 좌표를 타일(또는 릴스 화면) 안 좌표로 바꿔 그립니다
  function ghost(P, mode, x, y, ms) {
    var g = P.ghost;
    if (!g) return;
    clearTimeout(P.restT);
    if (mode === 'off') { g.classList.remove('is-on', 'is-down'); P.gpos = false; return; }
    // 누른 뒤에는 결과가 가려지지 않게 포인터가 그 자리에서 사라집니다. 다음 동작은 그 자리에서 다시 나타납니다
    if (mode === 'rest') { P.restT = setTimeout(function () { g.classList.remove('is-on', 'is-down'); }, 420); return; }
    if (x != null) {
      P.gpos = true;
      var hr = P.host.getBoundingClientRect();
      g.style.transitionDuration = (reduce.matches ? 0 : (ms == null ? 420 : ms)) + 'ms, 300ms, 160ms';
      g.style.setProperty('--gx', (x - hr.left).toFixed(1) + 'px');
      g.style.setProperty('--gy', (y - hr.top).toFixed(1) + 'px');
    }
    if (mode === 'on') g.classList.add('is-on');
    if (mode === 'down') { g.classList.add('is-on', 'is-down'); g.classList.remove('is-tap'); void g.offsetWidth; g.classList.add('is-tap'); }
    if (mode === 'up') g.classList.remove('is-down');
  }
  function glideTo(P, gen, p, ms, then) {
    setCur(P, 'arrow');
    if (!P.gpos) { var hr = P.host.getBoundingClientRect(); ghost(P, null, hr.left + hr.width * 0.78, hr.top + hr.height * 1.05, 0); }
    // 위치를 먼저 잡은 뒤 다음 프레임에 미끄러지게 합니다
    requestAnimationFrame(function () {
      if (P.gen !== gen) return;
      ghost(P, 'on', p.x, p.y, ms);
      later(P, gen, reduce.matches ? 30 : ms, then);
    });
  }
  function txt(v) { return v && typeof v === 'object' ? (v[lang] || v.ko || '') : String(v == null ? '' : v); }
  function setValue(el, v, type, data) {
    var proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    var d = Object.getOwnPropertyDescriptor(proto, 'value');
    if (d && d.set) d.set.call(el, v); else el.value = v;
    var ev;
    try { ev = new InputEvent('input', { bubbles: true, inputType: type, data: data == null ? null : data }); } catch (e) { ev = new Event('input', { bubbles: true }); }
    el.dispatchEvent(ev);
  }

  // 단계 하나를 실행하고, 끝나면 다음 단계로 넘어갑니다
  function runStep(P, gen) {
    if (P.gen !== gen || !P.on) return;
    if (!P.fit.isConnected) { stopPlayer(P); return; }
    if (P.i >= P.steps.length) {
      P.i = 0;
      later(P, gen, 900, function () { runStep(P, gen); });
      return;
    }
    var st = P.steps[P.i++];
    var op = st[0];
    var next = function (ms) { later(P, gen, ms || 0, function () { runStep(P, gen); }); };
    P.dirty = true;
    if (P.log) P.log.push(op + ' ' + (st[1] || ''));
    if (op === 'wait') { next(st[1]); return; }
    if (op === 'reset') { hoverTo(P, null, 0, 0); ghost(P, 'off'); softReset(P, gen, function () { next(0); }); return; }
    if (op === 'leave') { hoverTo(P, null, 0, 0); ghost(P, 'off'); next(st[1] || 200); return; }
    if (op === 'js') {
      try { new Function('root', st[1])(P.root); } catch (e) { if (P.miss) P.miss.push('js ' + e.message); }
      next(st[2] || 0); return;
    }
    var el = target(P, st[1], st[2]);
    if (!el) { if (P.miss) P.miss.push(op + ' ' + st[1] + ' #' + (st[2] || 0)); next(60); return; }
    var o = (op === 'tap' || op === 'hold' || op === 'hover') ? (st[op === 'hold' ? 4 : 3] || {}) : {};
    P.pt = o.pt || 'mouse';

    if (op === 'tap' || op === 'hold' || op === 'hover') {
      var p = pointIn(el, o.fx, o.fy);
      glideTo(P, gen, p, o.glide == null ? 440 : o.glide, function () {
        if (!el.isConnected) { next(60); return; }
        p = pointIn(el, o.fx, o.fy);
        hoverTo(P, el, p.x, p.y);
        if (op === 'hover') { next(o.after == null ? 300 : o.after); return; }
        ghost(P, 'down', p.x, p.y, 0);
        P.down = { el: el, x: p.x, y: p.y };
        el._demoCap = true;
        P.hp.forEach(function (o) { o.classList.add('g-act'); });
        // {button:2}는 오른쪽 버튼: click 대신 contextmenu를 보냅니다
        var btn = o.button === 2 ? 2 : 0;
        fire(P, el, 'pointerdown', p.x, p.y, true, { button: btn, buttons: btn ? 2 : 1 });
        fire(P, el, 'mousedown', p.x, p.y, true, { button: btn, buttons: btn ? 2 : 1 });
        later(P, gen, op === 'hold' ? st[3] : 110, function () {
          P.down = null; el._demoCap = false;
          P.hp.forEach(function (o2) { o2.classList.remove('g-act'); });
          fire(P, el, 'pointerup', p.x, p.y, true, { button: btn, buttons: 0 });
          fire(P, el, 'mouseup', p.x, p.y, true, { button: btn, buttons: 0 });
          if (btn === 2) fire(P, el, 'contextmenu', p.x, p.y, true, { button: 2, buttons: 0 });
          else if (op === 'tap' || o.click) fire(P, el, 'click', p.x, p.y, true, { button: 0, buttons: 0 });
          ghost(P, 'up');
          ghost(P, 'rest');
          next(o.after == null ? 160 : o.after);
        });
      });
      return;
    }
    if (op === 'glide' || op === 'drag') {
      // [동작, 선택자, 순번, [x0,y0], [x1,y1], 시간(ms), {pt, frame, click}] : 좌표는 대상(또는 frame) 상자 안의 비율입니다
      var a = st[3] || [0.5, 0.5], b = st[4] || [0.5, 0.5], dur = st[5] || 900, oo = st[6] || {};
      P.pt = oo.pt || 'mouse';
      var fr = (oo.frame && target(P, oo.frame, 0)) || el;
      var p0 = pointIn(fr, a[0], a[1]);
      glideTo(P, gen, p0, 440, function () {
        if (!el.isConnected) { next(60); return; }
        var r = fr.getBoundingClientRect();
        var at = function (k) { return { x: r.left + r.width * (a[0] + (b[0] - a[0]) * k), y: r.top + r.height * (a[1] + (b[1] - a[1]) * k) }; };
        var s0 = at(0);
        hoverTo(P, el, s0.x, s0.y);
        if (op === 'drag') {
          ghost(P, 'down', s0.x, s0.y, 0);
          P.down = { el: el, x: s0.x, y: s0.y };
          el._demoCap = true;
          fire(P, el, 'pointerdown', s0.x, s0.y, true, { button: 0, buttons: 1 });
        }
        var t0 = performance.now();
        var tick = function (now) {
          if (P.gen !== gen || !P.on) return;
          var k = Math.min(1, (now - t0) / (reduce.matches ? 1 : dur));
          var e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          var q = at(e);
          ghost(P, null, q.x, q.y, 0);
          if (P.down) { P.down.x = q.x; P.down.y = q.y; }
          fire(P, el, 'pointermove', q.x, q.y, true, { button: -1, buttons: op === 'drag' ? 1 : 0 });
          if (k < 1) { P.raf = requestAnimationFrame(tick); return; }
          if (op === 'drag') {
            P.down = null; el._demoCap = false;
            fire(P, el, 'pointerup', q.x, q.y, true, { button: 0, buttons: 0 });
            ghost(P, 'up');
            ghost(P, 'rest');
            if (oo.click) fire(P, el, 'click', q.x, q.y, true, { button: 0, buttons: 0 });
          }
          next(oo.after == null ? 200 : oo.after);
        };
        P.raf = requestAnimationFrame(tick);
      });
      return;
    }
    if (op === 'key') {
      // [key, 선택자, 순번, 키, 횟수, 간격, {shift,ctrl,meta}]
      var times = st[4] || 1, gap = st[5] || 260, mods = st[6] || {}, n = 0;
      var press = function () {
        var init = { key: st[3], code: st[3].length === 1 ? 'Key' + st[3].toUpperCase() : st[3], bubbles: true, cancelable: true, composed: true,
          shiftKey: !!mods.shift, ctrlKey: !!mods.ctrl, metaKey: !!mods.meta, altKey: !!mods.alt };
        try { el.dispatchEvent(new KeyboardEvent('keydown', init)); el.dispatchEvent(new KeyboardEvent('keyup', init)); } catch (e) { /* 무시 */ }
        n += 1;
        if (n < times) later(P, gen, gap, press); else next(gap);
      };
      press();
      return;
    }
    if (op === 'type') {
      // [type, 선택자, 순번, 글(문자열 또는 {ko,en}), 글자 간격]
      var s = txt(st[3]), per = st[4] || 85, k2 = 0;
      var one = function () {
        if (!el.isConnected) { next(60); return; }
        var ch = s.charAt(k2);
        setValue(el, el.value + ch, 'insertText', ch);
        k2 += 1;
        if (k2 < s.length) later(P, gen, per * (0.7 + Math.random() * 0.6), one); else next(per + 120);
      };
      one();
      return;
    }
    if (op === 'erase') {
      var cnt = st[3] === 'all' || st[3] == null ? el.value.length : st[3], per2 = st[4] || 45, k3 = 0;
      var del = function () {
        if (!el.isConnected || !el.value) { next(120); return; }
        setValue(el, el.value.slice(0, -1), 'deleteContentBackward', null);
        k3 += 1;
        if (k3 < cnt) later(P, gen, per2, del); else next(160);
      };
      del();
      return;
    }
    if (op === 'scroll') {
      // [scroll, 선택자, 순번, 이동량(px, 'end'), 시간] : 손가락으로 쓸어 올리듯 포인터를 움직이며 안쪽을 스크롤합니다
      var from = el.scrollTop, max = el.scrollHeight - el.clientHeight;
      var to = st[3] === 'end' ? max : st[3] === 'top' ? 0 : Math.max(0, Math.min(max, from + st[3]));
      var sd = st[4] || 900, pr = el.getBoundingClientRect(), up = to >= from;
      var g0 = { x: pr.left + pr.width * 0.62, y: pr.top + pr.height * (up ? 0.72 : 0.3) };
      glideTo(P, gen, g0, 420, function () {
        ghost(P, 'down', g0.x, g0.y, 0);
        var s0 = performance.now();
        var tk = function (now) {
          if (P.gen !== gen || !P.on) return;
          var k = Math.min(1, (now - s0) / (reduce.matches ? 1 : sd)), e = 1 - Math.pow(1 - k, 3);
          el.scrollTop = from + (to - from) * e;
          ghost(P, null, g0.x, g0.y + (up ? -1 : 1) * pr.height * 0.4 * e, 0);
          if (k < 1) { P.raf = requestAnimationFrame(tk); return; }
          ghost(P, 'up'); ghost(P, 'rest');
          next(200);
        };
        P.raf = requestAnimationFrame(tk);
      });
      return;
    }
    if (op === 'set') { setValue(el, txt(st[3]), 'insertReplacementText', txt(st[3])); next(st[4] || 120); return; }
    next(0);
  }

  // 사용자가 요소를 직접 만지면 시연을 멈추고, 손을 뗀 뒤 잠시 지나면 처음부터 다시 시연합니다
  function bindTakeover(host) {
    var P = function () { var f = $('.g-fit', host); return f && f._pl; };
    var touch = function (e) {
      if (!e.isTrusted) return;
      var p = P();
      if (!p || !e.target.closest || !e.target.closest('.ux')) return;
      // 시연의 클릭이 라벨을 거쳐 입력칸에 초점을 옮긴 경우는 사용자 조작이 아니므로 초점을 원래 자리로 돌려놓습니다
      // 라디오·체크박스 라벨을 누르면 브라우저가 보내는 input 이벤트도 시연이 만든 것입니다
      if (e.type === 'input' && p.on && performance.now() - (p.actT || 0) < 400) return;
      if (e.type === 'focusin' && p.on && performance.now() - (p.actT || 0) < 400) {
        var back = e.relatedTarget;
        if (back && document.contains(back) && !p.fit.contains(back)) nativeFocus.call(back, { preventScroll: true });
        else if (e.target.blur) e.target.blur();
        return;
      }
      p.lastUser = performance.now();
      if (!p.user) { p.user = true; stopPlayer(p); }
    };
    ['pointerdown', 'keydown', 'input', 'focusin'].forEach(function (type) { host.addEventListener(type, touch, true); });
    host.addEventListener('pointermove', function (e) { var p = P(); if (e.isTrusted && p && p.user) p.lastUser = performance.now(); }, true);
    host.addEventListener('pointerenter', function (e) { var p = P(); if (e.isTrusted && p && e.pointerType === 'mouse') p.mouseIn = true; });
    host.addEventListener('pointerleave', function (e) { var p = P(); if (e.isTrusted && p) { p.mouseIn = false; p.lastUser = Math.max(p.lastUser, performance.now() - 800); } });
  }
  setInterval(function () {
    var now = performance.now();
    players.forEach(function (P) {
      if (!P.user) return;
      var idle = P.kind === 'tile' ? 2600 : 6500;
      if (P.mouseIn || (document.activeElement && P.host.contains(document.activeElement) && document.activeElement !== P.host)) { P.lastUser = Math.max(P.lastUser, now - idle + 1200); return; }
      if (now - P.lastUser > idle) { P.user = false; P.dirty = true; syncPlayer(P); }
    });
  }, 500);
  document.addEventListener('visibilitychange', syncAll);

  // 타일은 60% 이상 보일 때 시연을 시작합니다(긴 타일은 화면 절반 이상)
  var playIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var fit = en.target.firstElementChild, P = fit && fit._pl;
      if (!P) return;
      // 시작은 60% 이상 보일 때, 멈춤은 15% 아래로 가려질 때입니다(가장자리에서 멈췄다 섰다 하지 않게)
      var r = en.intersectionRatio, big = en.intersectionRect.height >= innerHeight * 0.5;
      P.vis = en.isIntersecting && (P.on ? (r >= 0.15 || big) : (r >= 0.6 || big));
      syncPlayer(P);
      // 거의 다 가려졌으면 그 자리에서 되돌려 둡니다. 다시 보일 때 깜빡이지 않습니다
      if (!P.vis && P.dirty && !P.on && r < 0.15) quietReset(P);
    });
  }, { threshold: [0, 0.15, 0.3, 0.6, 0.9] });


  var fit = $('.g-fit');
  mountInto(fit, item);
  fitTile(fit.parentNode, fit);
  attachPlayer(fit, 0, 'tile');
  bindTakeover($('.g-tile'));
  if (document.documentElement.dataset.previewStatus !== 'failed') document.documentElement.dataset.previewStatus = 'ready';
  new ResizeObserver(function () { fitTile(fit.parentNode, fit); }).observe(document.body);
  // Keep demo links and forms inside the preview.
  document.addEventListener('click', function (e) { if (e.target.closest('a[href]')) e.preventDefault(); });
  document.addEventListener('submit', function (e) { e.preventDefault(); });
})();
