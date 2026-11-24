/* Motion Prompt — gallery. Plain JS, no dependencies. Reads the build-time
   lightweight catalog, on-demand details and packs registered by runtime.js. */
(function () {
  'use strict';
  var F = window.MP_FILTER, TAX = window.MP_TAXONOMY, SORT = window.MP_SORT;
  var CAT = window.MP_CATALOG, PROMPT = window.MP_PROMPT, MP = window.MotionPrompt;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  if (!CAT || !PROMPT || !MP || !F || !TAX || !SORT || !window.MP_PLAYBACK || !window.MP_DOM) {
    if (window.MP_GALLERY_LOADING) window.MP_GALLERY_LOADING.fail();
    return;
  }

  // ------------------------------------------------------------------ text
  var I18N = JSON.parse(document.getElementById("mp-messages").textContent);
  var GUIDE_UI = JSON.parse(document.getElementById('mp-guide-ui').textContent);

  // ------------------------------------------------------------------ state
  var reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var state = {
    lang: root.lang,
    path: [], q: '', sort: 'name-asc', seed: '',
    playing: !reduceMotion.matches,
    open: null,           // id shown in the detail view
    internalNav: 0,       // history entries this page pushed for the detail view
  };
  var packBy = {}, groupBy = {}, elBy = {}, elByRef = {}, order = [];
  CAT.packs.forEach(function (p) { packBy[p.pack] = p; });
  CAT.groups.forEach(function (p) { groupBy[p.pack] = p; });
  CAT.elements.forEach(function (e, i) { elBy[e.id] = e; elByRef[e.ref] = e; e._i = i; });

  var galleryElements = [];
  CAT.groups.forEach(function (p) {
    var entries = CAT.elements.filter(function (el) { return el.group === p.pack; });
    entries.sort(function (a, b) { return a.name.en.localeCompare(b.name.en, 'en', { sensitivity: 'base' }); });
    galleryElements = galleryElements.concat(entries);
  });
  order = galleryElements.map(function (el) { return el.id; });

  function t(key, vars) {
    var s = I18N[state.lang][key];
    if (s == null) s = I18N.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  function names(el) {
    return { main: el.name[state.lang] || el.name.en, sub: state.lang === 'en' ? '' : el.name.en };
  }
  function h(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') n.className = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  // ------------------------------------------------------------------ packs (the drawing code)
  var ready = {}; // pack -> 'ok' | 'failed'
  var packScripts = {};
  var realPack = MP.pack;
  MP.pack = function (id, factory) { // a pack that throws while setting up must not take the page down
    try { return realPack.call(MP, id, factory); } catch (e) { ready[id] = 'failed'; return null; }
  };
  function loadPack(p) {
    if (p.renderer === 'dom' || ready[p.pack]) return;
    ready[p.pack] = 'loading';
    if (packScripts[p.pack]) packScripts[p.pack].remove();
    var s = document.createElement('script');
    packScripts[p.pack] = s;
    s.src = p.scriptUrl || '/motion-prompt/packs/' + p.pack + '/pack.js';
    var timeout = setTimeout(function () {
      if (packScripts[p.pack] === s && ready[p.pack] === 'loading') { ready[p.pack] = 'slow'; syncPreviews(); }
    }, 10000);
    s.onload = function () {
      clearTimeout(timeout);
      if (packScripts[p.pack] !== s) return;
      var reg = MP.packs[p.pack];
      if (!reg || ready[p.pack] === 'failed') return fail();
      var base = new URL('/motion-prompt/packs/' + p.pack + '/', document.baseURI);
      var fonts = (reg.fonts && reg.fonts.length) ? MP.loadFonts(reg, base) : Promise.resolve();
      // Draw right away with fallback fonts; redraw once the pack's own fonts arrive.
      ready[p.pack] = 'ok'; markDirty(p.pack); syncPreviews();
      fonts.catch(function () {}).then(function () { markDirty(p.pack); });
    };
    s.onerror = fail;
    function fail() {
      clearTimeout(timeout);
      if (packScripts[p.pack] !== s) return;
      ready[p.pack] = 'failed';
      tiles.forEach(function (tl) { if (tl.el.pack === p.pack) breakTile(tl); });
      if (detail.el && detail.el.pack === p.pack) { detail.broken = true; if (detail.loading) detail.loading.fail(); }
      syncPreviews();
    }
    document.head.appendChild(s);
  }

  function retryPack(p) {
    delete ready[p.pack];
    delete MP.packs[p.pack];
    tiles.forEach(function (tl) {
      if (tl.el.pack !== p.pack) return;
      tl.broken = false; tl.painted = false; tl.dirty = true;
      tl.a.classList.remove('is-broken');
      if (tl.loading) tl.loading.reset();
    });
    if (detail.el && detail.el.pack === p.pack) {
      detail.broken = false; detail.painted = false; detail.dirty = true;
      if (detail.loading) detail.loading.reset();
    }
    loadPack(p); syncPreviews();
  }
  function syncCanvasLoading(view, host, active, interactive) {
    if (!active) {
      if (view.loading) view.loading.destroy();
      view.loading = null; return;
    }
    if (!window.WayToAILoading || view.loading || (view.painted && !view.broken)) return;
    view.loading = window.WayToAILoading.mount(host, { kind: 'media', retry: interactive ? function () { retryPack(packBy[view.el.pack]); } : undefined });
    if (view.broken) view.loading.fail();
  }

  // ------------------------------------------------------------------ drawing
  var tiles = [];        // { el, a, canvas, ctx, visible, dirty, offset, broken }
  var detail = { canvas: $('#d-canvas'), ctx: null, scale: 1, dirty: false, el: null, broken: false, painted: false, loading: null, u: 0 };
  var STILL = 0.4; // paused views show this fraction of the loop, where most moves have something on screen
  var clock = 0;
  var playback = window.MP_PLAYBACK.create({
    request: function (fn) { return requestAnimationFrame(fn); },
    cancel: function (id) { cancelAnimationFrame(id); },
    isVisible: function () { return !document.hidden; },
    shouldAnimate: function () {
      if (!state.playing) return false;
      if (state.open) return drawableDetail();
      return tiles.some(function (tl) { return tl.animate && drawableTile(tl); });
    },
    draw: frame,
  });
  function drawableTile(tl) {
    return tl.el.renderer !== 'dom' && tl.visible && !tl.box.hidden && !tl.broken && ready[tl.el.pack] === 'ok';
  }
  function drawableDetail() {
    return detail.el && detail.el.renderer !== 'dom' && !detail.broken && ready[detail.el.pack] === 'ok';
  }
  if (window.MP_SCENE) window.MP_SCENE.ready.then(function () { markDirty(); });
  if (window.MP_CHARACTER) window.MP_CHARACTER.ready.then(function () { markDirty(); });
  // Localized glyph subsets may finish loading after a paused preview was painted.
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function () { markDirty(); });

  function paint(ctx, el, u, scale) {
    var reg = MP.packs[el.pack];
    var cell = reg && reg.cells[+el.no - 1];
    if (!cell) return false;
    var w = el.width, hgt = el.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w * scale, hgt * scale);
    ctx.save();
    if (scale !== 1) ctx.scale(scale, scale);
    try { cell(ctx, w, hgt, u); } catch (e) { ctx.restore(); return false; }
    ctx.restore();
    return true;
  }
  function timeFor(el, offset) {
    var u = (clock + offset * el.cycle) % el.cycle;
    return u < 0 ? u + el.cycle : u;
  }
  function breakTile(tl) {
    if (tl.broken) return;
    tl.broken = true;
    tl.a.classList.add('is-broken');
    if (tl.loading) tl.loading.fail();
  }
  function markDirty(pack) {
    tiles.forEach(function (tl) { if (!pack || tl.el.pack === pack) tl.dirty = true; });
    detail.dirty = true;
    playback.invalidate();
  }
  function frame(dt) {
    if (state.playing) clock += dt;
    if (state.open) { // the gallery is covered: draw only the detail view
      var el = detail.el;
      if (drawableDetail() && (state.playing || detail.dirty)) {
        detail.dirty = false;
        if (state.playing) detail.u = (detail.u + dt) % el.cycle;
        if (!paint(detail.ctx, el, detail.u, detail.scale)) { detail.broken = true; if (detail.loading) detail.loading.fail(); }
        else if (!detail.painted) { detail.painted = true; if (detail.loading) detail.loading.ready(); }
      }
      return;
    }
    for (var i = 0; i < tiles.length; i++) {
      var tl = tiles[i];
      if (!drawableTile(tl)) continue;
      if (!(state.playing && tl.animate) && !tl.dirty) continue;
      tl.dirty = false;
      if (!paint(tl.ctx, tl.el, timeFor(tl.el, tl.offset), 1)) breakTile(tl);
      else if (!tl.painted) { tl.painted = true; if (tl.loading) tl.loading.ready(); }
    }
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var tl = en.target._tile;
      if (!tl) return;
      tl.visible = en.isIntersecting;
      if (tl.visible) tl.dirty = true;
    });
    syncPreviews();
  }, { rootMargin: '80px 0px' }) : null;

  function syncPreviews() {
    var candidates = tiles.filter(function (tl) { return tl.visible && !tl.box.hidden && !state.open && !document.hidden; });
    candidates.sort(function (a, b) { return Number(!!(b.a === document.activeElement || b.hovered)) - Number(!!(a.a === document.activeElement || a.hovered)) || a.el._rank - b.el._rank; });
    var small = window.innerWidth < 600, startLimit = small ? 1 : 2, playLimit = small ? 2 : 4;
    var starting = Object.keys(ready).filter(function (key) { return ready[key] === 'loading'; }).length;
    candidates.forEach(function (tl) { if (tl.el.renderer === 'dom' && window.MP_DOM.status(tl.stage) === 'loading') starting++; });
    tiles.forEach(function (tl) {
      if (candidates.indexOf(tl) >= 0) return;
      tl.animate = false;
      if (tl.queuedLoading) { tl.queuedLoading.destroy(); tl.queuedLoading = null; }
      if (tl.el.renderer === 'dom') window.MP_DOM.clear(tl.stage);
      else syncCanvasLoading(tl, tl.stage, false, false);
    });
    candidates.forEach(function (tl, index) {
      tl.animate = index < playLimit;
      if (tl.el.renderer === 'dom') {
        var mounted = window.MP_DOM.status(tl.stage);
        if (mounted || starting < startLimit) {
          if (!mounted) starting++;
          if (tl.queuedLoading) { tl.queuedLoading.destroy(); tl.queuedLoading = null; }
          window.MP_DOM.update(tl.stage, tl.el, true, state.playing && tl.animate, false);
        } else if (!tl.queuedLoading && window.WayToAILoading) tl.queuedLoading = window.WayToAILoading.mount(tl.stage, { kind: 'media' });
      } else {
        if (!ready[tl.el.pack] && starting < startLimit) { loadPack(packBy[tl.el.pack]); starting++; }
        syncCanvasLoading(tl, tl.stage, true, false);
      }
    });
    var stage = detail.canvas.parentNode;
    if (detail.el && detail.el.renderer === 'dom' && state.open) {
      syncCanvasLoading(detail, stage, false);
      if (window.MP_DOM) window.MP_DOM.update(stage, detail.el, !document.hidden, state.playing && !document.hidden, true);
    } else {
      if (window.MP_DOM) window.MP_DOM.clear(stage);
      if (detail.el && state.open && !document.hidden) loadPack(packBy[detail.el.pack]);
      syncCanvasLoading(detail, stage, !!(detail.el && state.open && !document.hidden), true);
    }
    playback.sync();
  }
  document.addEventListener('visibilitychange', syncPreviews);
  window.addEventListener('mp-preview-settled', syncPreviews);

  // ------------------------------------------------------------------ gallery
  var grid = $('#grid'), allList, more, moreObserver;
  var BATCH = 24, renderLimit = BATCH, resultKey = '', tileById = {};
  var popularity = { scores: {}, status: 'popularEmpty', checkedAt: 0, expiresAt: 0, pending: null, timer: 0 };
  function expirePopularity() {
    if (!popularity.expiresAt || Date.now() < popularity.expiresAt) return false;
    popularity.scores = {}; popularity.status = 'popularUnavailable';
    popularity.expiresAt = 0; popularity.checkedAt = 0;
    return true;
  }
  function applySort() {
    expirePopularity();
    galleryElements.sort(function (a, b) { return SORT.compare(a, b, state.sort, state.seed, popularity.scores); });
    galleryElements.forEach(function (el, i) { el._rank = i; });
    order = galleryElements.map(function (el) { return el.id; });
    $('#sort').value = state.sort;
    if (window.MP_SORT_MENU) window.MP_SORT_MENU.sync();
    $('#reshuffle').hidden = state.sort !== 'random';
    var status = $('#sort-status');
    status.hidden = state.sort !== 'popular';
    status.textContent = status.hidden ? '' : t(popularity.status);
    $$('#mp-language a').forEach(function (a) {
      var url = new URL(a.href);
      url.searchParams.delete('sort'); url.searchParams.delete('seed');
      if (state.sort !== 'name-asc') url.searchParams.set('sort', state.sort);
      if (state.sort === 'random') url.searchParams.set('seed', state.seed);
      a.href = url.href;
    });
  }
  function refreshPopularity() {
    if (state.sort !== 'popular') return;
    if (expirePopularity()) applyFilter();
    if (popularity.pending || Date.now() - popularity.checkedAt < 3600000) return;
    popularity.status = 'popularLoading';
    $('#sort-status').textContent = t(popularity.status);
    popularity.pending = Promise.resolve().then(function () { return window.MP_POPULARITY.load(); }).then(function (snapshot) {
      popularity.checkedAt = Date.now();
      popularity.scores = snapshot ? snapshot.scores : {};
      popularity.expiresAt = snapshot && snapshot.generatedAt ? Date.parse(snapshot.generatedAt) + 7200000 : 0;
      clearTimeout(popularity.timer);
      if (popularity.expiresAt) popularity.timer = setTimeout(function () {
        if (!document.hidden && state.sort === 'popular') { applyFilter(); refreshPopularity(); }
      }, Math.max(1, popularity.expiresAt - Date.now()));
      popularity.status = !snapshot ? 'popularUnavailable' : Object.keys(snapshot.scores).some(function (ref) { return snapshot.scores[ref] > 0; }) ? 'popularReady' : 'popularEmpty';
    }, function () {
      popularity.checkedAt = Date.now(); popularity.expiresAt = 0; popularity.scores = {}; popularity.status = 'popularUnavailable';
    }).then(function () {
      popularity.pending = null;
      if (state.sort === 'popular') applyFilter();
    });
  }
  function buildGrid() {
    if (io) io.disconnect();
    tiles.forEach(function (tl) { if (tl.loading) tl.loading.destroy(); });
    if (window.MP_DOM) tiles.forEach(function (tl) { if (tl.el.renderer === 'dom') window.MP_DOM.clear(tl.stage); });
    tiles = []; tileById = {};
    grid.textContent = '';
    allList = h('div', { class: 'tiles tiles-all', id: 'tiles-all', role: 'list', 'aria-labelledby': 'gallery-h' });
    grid.appendChild(allList);
    CAT.groups.forEach(function (p) {
      var list = h('div', { class: 'tiles', id: 'tiles-' + p.pack, role: 'list', 'aria-labelledby': 'pack-' + p.pack });
      var sec = h('section', { class: 'pack', id: 'group-' + p.pack, 'data-pack': p.pack, 'aria-labelledby': 'pack-' + p.pack }, [
        h('div', { class: 'pack-h', id: 'group-heading-' + p.pack }, [h('h3', { id: 'pack-' + p.pack, text: p.title[state.lang] })]), list,
      ]);
      grid.appendChild(sec);
    });
    more = h('div', { id: 'mp-more', 'aria-hidden': 'true', style: 'height:1px' });
    grid.appendChild(more);
    if (io) {
      moreObserver = new IntersectionObserver(function (entries) {
        if (entries.some(function (en) { return en.isIntersecting; })) appendBatch();
      }, { rootMargin: '600px 0px' });
      moreObserver.observe(more);
    }
    window.addEventListener('scroll', function () {
      if (!io) {
        tiles.forEach(function (tl) { var r = tl.a.getBoundingClientRect(); tl.visible = !tl.box.hidden && r.bottom > -80 && r.top < window.innerHeight + 80; });
        syncPreviews();
        if (!more.hidden && more.getBoundingClientRect().top < window.innerHeight + 600) appendBatch();
      }
    }, { passive: true });
    applyFilter();
  }
  function createTile(el) {
        var nm = names(el);
        var canvas = h('canvas', { width: el.width, height: el.height, 'aria-hidden': 'true' });
        var stage = h('div', { class: 'tile-stage' + (el.renderer === 'dom' ? ' tile-stage-dom' : ''), id: 'preview-' + el.ref, 'data-preview': el.ref, role: 'img', 'aria-label': t('previewLabel', { name: nm.main }), style: 'aspect-ratio:16/9' }, el.renderer === 'dom' ? [] : [canvas]);
        var a = h('a', { class: 'tile', href: '#' + el.ref, 'data-id': el.id, 'aria-label': t('openLabel', { name: nm.main }) }, [
          stage,
          h('div', { class: 'tile-cap' }, [
            h('span', { class: 'tile-name', id: 'title-' + el.ref, text: nm.main }),
            h('span', { class: 'tile-sub', text: nm.sub }),
          ]),
        ]);
        var box = h('div', { class: 'tile-box', id: 'card-' + el.ref, role: 'listitem' }, [a]);
        var tl = { el: el, a: a, box: box, canvas: canvas, stage: stage, ctx: el.renderer === 'dom' ? null : canvas.getContext('2d'), visible: false, dirty: true, broken: false, painted: false, loading: null,
          offset: reduceMotion.matches ? STILL : (el._i * 0.6180339887) % 1 };
        a._tile = tl;
        a.addEventListener('click', function (ev) {
          if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button) return;
          state.internalNav += 1; // the hash change that follows adds one history entry
        });
        if (ready[el.pack] === 'failed') breakTile(tl);
        tiles.push(tl);
        tileById[el.id] = tl;
        a.addEventListener('mouseenter', function () { tl.hovered = true; syncPreviews(); });
        a.addEventListener('mouseleave', function () { tl.hovered = false; syncPreviews(); });
        a.addEventListener('focus', function () {
          if (shown.indexOf(el.id) >= renderLimit - 6) appendBatch();
          syncPreviews();
        });
        a.addEventListener('blur', syncPreviews);
        if (io) io.observe(a);
        return tl;
  }
  function appendBatch() {
    if (state.open || renderLimit >= shown.length) return;
    renderLimit += BATCH;
    renderCards();
  }
  function renderCards() {
    var visibleIds = shown.slice(0, renderLimit), lists = {};
    allList.hidden = !!state.path.length;
    tiles.forEach(function (tl) { tl.box.hidden = visibleIds.indexOf(tl.el.id) < 0; });
    visibleIds.forEach(function (id, index) {
      var tl = tileById[id] || createTile(elBy[id]);
      tl.box.hidden = false;
      tl.box.setAttribute('aria-setsize', String(shown.length));
      tl.box.setAttribute('aria-posinset', String(index + 1));
      var list = state.path.length ? $('#tiles-' + tl.el.group) : allList;
      (lists[list.id] || (lists[list.id] = [])).push(tl);
    });
    Object.keys(lists).forEach(function (id) {
      var list = document.getElementById(id), next = list.firstElementChild;
      lists[id].forEach(function (tl) {
        if (tl.box !== next) {
          if (list.moveBefore && tl.box.isConnected) list.moveBefore(tl.box, next);
          else list.insertBefore(tl.box, next);
        }
        next = tl.box.nextElementSibling;
      });
    });
    $$('.pack', grid).forEach(function (sec) { sec.hidden = !state.path.length || !$('.tile-box:not([hidden])', sec); });
    tiles.forEach(function (tl) {
      if (tl.box.hidden) return;
      var r = tl.a.getBoundingClientRect();
      if (r.width && r.height) tl.visible = r.bottom > -80 && r.top < window.innerHeight + 80;
    });
    more.hidden = renderLimit >= shown.length;
    syncPreviews();
  }

  function matches(el) { return F.matches(el, state); }
  var shown = order.slice();
  function applyFilter() {
    applySort();
    shown = galleryElements.filter(matches).map(function (el) { return el.id; });
    var key = state.path.join('/') + ':' + shown.join(',');
    if (key !== resultKey) {
      renderLimit = BATCH; resultKey = key;
    }
    renderCards();
    $('#empty').hidden = shown.length > 0;
    syncPreviews();
    $('#count').textContent = shown.length === CAT.count ? t('count', { n: CAT.count }) : t('countOf', { n: shown.length, total: CAT.count });
    if (state.open) updateDetailNavigation(elBy[state.open]);
  }

  function chip(label, pressed, small, onClick) {
    var b = h('button', { type: 'button', class: 'chip', 'aria-pressed': pressed ? 'true' : 'false' }, [h('span', { class: 'chip-label', text: label })]);
    if (small) b.appendChild(h('small', { text: small }));
    b.addEventListener('click', onClick);
    return b;
  }
  function label(node) { return node.title[state.lang] || node.title.en; }
  function choosePath(path) { state.path = path; changeFilters(); }
  function buildChips() {
    var active = document.activeElement && document.activeElement.getAttribute('data-filter-key');
    var packs = $('#packs'); packs.textContent = '';
    function pathChip(host, title, path, selected, count) {
      var b = chip(title, selected, count, function () { choosePath(path); });
      b.id = 'filter-' + host.id + '-' + (path.join('--') || 'all');
      b.setAttribute('data-filter-key', 'path:' + path.join('/')); host.appendChild(b);
    }
    pathChip(packs, t('all'), [], !state.path.length, String(CAT.count));
    TAX.tree.forEach(function (node) {
      pathChip(packs, label(node), [node.slug], state.path[0] === node.slug, String(groupBy[node.slug].count));
    });
    var nodes = F.pathNodes(state.path);
    ['#cats', '#subcats'].forEach(function (selector, index) {
      var host = $(selector), parent = nodes[index], prefix = state.path.slice(0, index + 1);
      host.textContent = '';
      var children = parent && parent.children || [];
      host.hidden = children.length <= 1;
      if (host.hidden) return;
      pathChip(host, t('allIn'), prefix, state.path.length === prefix.length, '');
      children.forEach(function (node) { pathChip(host, label(node), prefix.concat(node.slug), state.path[index + 1] === node.slug, ''); });
    });
    if (active) $$('[data-filter-key]').some(function (b) { if (b.getAttribute('data-filter-key') !== active) return false; b.focus({ preventScroll: true }); return true; });
  }
  function saveFilters(replace) {
    var url = location.pathname + F.serialize(state, location.search) + location.hash;
    if (url !== location.pathname + location.search + location.hash) history[replace ? 'replaceState' : 'pushState'](null, '', url);
  }
  function changeFilters(replace) { editingSearch = false; saveFilters(replace); buildChips(); applyFilter(); refreshPopularity(); }

  // ------------------------------------------------------------------ copy
  function copyText(text) {
    function legacy() {
      var ta = h('textarea', { 'aria-hidden': 'true', tabindex: '-1', style: 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0' });
      ta.value = text;
      var host = dlg.open ? dlg : document.body; // inside the modal, the rest of the page is inert
      var back = document.activeElement;
      host.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      host.removeChild(ta);
      if (back && back.focus) back.focus({ preventScroll: true });
      return ok;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, legacy);
    }
    return Promise.resolve(legacy());
  }
  function copyCode(code) {
    // Start the native write during the click, before a slow fetch consumes
    // transient user activation. Only the text/plain data is asynchronous.
    if (navigator.clipboard && navigator.clipboard.write && typeof ClipboardItem === 'function') {
      try {
        var data = code.then(function (text) { return new Blob([text], { type: 'text/plain' }); });
        data.catch(function () {}); // the code/write promises still report failure below
        var item = new ClipboardItem({ 'text/plain': data });
        return navigator.clipboard.write([item]).then(function () { return true; }, function () { return code.then(copyText); });
      } catch (e) { /* Older implementations may reject promise-backed items. */ }
    }
    return code.then(copyText);
  }
  function flash(btn, ok) {
    var msg = t(ok ? 'copied' : 'copyFailed');
    if (!btn._label) btn._label = btn.textContent;
    clearTimeout(btn._timer);
    btn.textContent = msg;
    btn.classList.add('is-done');
    (dlg.open ? $('#d-live') : $('#live')).textContent = msg;
    btn._timer = setTimeout(function () {
      btn.textContent = btn._label; btn._label = null; btn.classList.remove('is-done');
    }, 1600);
  }
  function resetFlash(btn) { clearTimeout(btn._timer); btn._label = null; btn.classList.remove('is-done'); }
  $$('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      copyText($(btn.getAttribute('data-copy')).textContent.trim()).then(function (ok) { flash(btn, ok); });
    });
  });

  // ------------------------------------------------------------------ detail view
  var dlg = $('#detail');
  var codeCache = {};
  var detailCache = {}, detailControllers = {}, detailRequest = 0, detailFeedback = null;
  function fetchDetail(el) {
    if (!detailCache[el.id]) {
      var controller = new AbortController();
      detailControllers[el.id] = controller;
      var timeout = setTimeout(function () { controller.abort(); }, 15000);
      detailCache[el.id] = fetch(el.detailUrl, { signal: controller.signal }).then(function (response) {
        if (!response.ok) throw new Error(String(response.status));
        return response.json();
      }).then(function (data) {
        if (data.id !== el.id || data.ref !== el.ref || !data.spec || !data.name) throw new Error('Invalid detail');
        return data;
      });
      var pending = detailCache[el.id];
      function finish() { clearTimeout(timeout); if (detailControllers[el.id] === controller) delete detailControllers[el.id]; }
      pending.then(finish, function () { finish(); if (detailCache[el.id] === pending) delete detailCache[el.id]; });
    }
    return detailCache[el.id];
  }
  function fetchCode(id, lang) {
    var key = lang + '/' + id;
    if (!codeCache[key]) {
      codeCache[key] = fetch(elBy[id].codeUrl).then(function (r) {
        if (!r.ok) throw new Error(String(r.status));
        return r.text();
      });
      codeCache[key].catch(function () { delete codeCache[key]; });
    }
    return codeCache[key];
  }
  function sizeDetailCanvas() {
    var el = detail.el;
    if (!el || el.renderer === 'dom') return;
    var cssW = detail.canvas.parentNode.clientWidth || el.width;
    var want = Math.ceil(cssW * (window.devicePixelRatio || 1) / el.width);
    // Sharper drawing by scaling the context — only for packs whose code never addresses device pixels.
    var scale = packBy[el.pack].scalable ? Math.max(1, Math.min(3, want)) : 1;
    if (detail.canvas.width !== el.width * scale || detail.canvas.height !== el.height * scale) {
      detail.canvas.width = el.width * scale; detail.canvas.height = el.height * scale;
    }
    detail.scale = scale; detail.dirty = true;
    playback.invalidate();
  }
  function defaultGuide(el) {
    var ui = GUIDE_UI, lang = state.lang;
    var triggers = el.taxonomy.triggers;
    var interactive = triggers.some(function (key) { return key !== 'auto'; });
    // Trigger tags describe interaction, not whether a Canvas drawing moves.
    var moving = el.pack !== 'photo';
    var steps = el.renderer === 'dom' ? triggers.map(function (key) { return ui.triggers[key]; }).filter(Boolean) : [];
    var checks = ui.check.slice();
    if (moving) checks.push(ui.motionCheck);
    if (interactive) checks.push(ui.interactionCheck);
    var intro = el.summary[lang] || el.meaning[lang];
    var specs = el.spec[lang].filter(function (line) { return line !== intro; });
    return {
      intro: intro,
      copyTitle: ui.copyTitle, copyNote: ui.copyNote, copyCode: ui.copyCode,
      sections: [
        steps.length ? { key: 'try', title: ui.tryTitle, items: steps, note: ui.domNote } : { key: 'try', title: ui.tryTitle, text: moving ? ui.watch : ui.static },
        { key: 'use', title: ui.useTitle, text: el.use[lang] },
        { key: 'ask', title: ui.askTitle, quote: el.ask[lang], note: ui.askNote },
        { key: 'check', title: ui.checkTitle, items: checks }
      ].concat(specs.length ? [{ key: 'details', title: ui.detailsTitle, collapsible: true, text: el.appearanceNote, items: specs }] : [])
    };
  }
  function fillGuide(guide, ref) {
    var root = $('#d-guide'); root.textContent = ''; root.hidden = !guide;
    $('#d-standard').hidden = !!guide;
    dlg.classList.toggle('has-guide', !!guide);
    $('#d-prompt-heading').hidden = $('#d-prompt-note').hidden = !guide;
    $('#d-prompt-heading').textContent = guide ? guide.copyTitle : '';
    $('#d-prompt-note').textContent = guide ? guide.copyNote : '';
    if (!guide) return;
    guide.sections.forEach(function (section, index) {
      var titleId = 'd-guide-section-' + index;
      var blockId = 'guide-' + ref + '-' + (section.key || index);
      var block = h(section.collapsible ? 'details' : 'section', { class: 'd-guide-section', id: blockId });
      if (!section.collapsible) block.setAttribute('aria-labelledby', titleId);
      block.appendChild(h(section.collapsible ? 'summary' : 'h3', { id: titleId, text: section.title }));
      if (section.text) block.appendChild(h('p', { text: section.text }));
      if (section.rows) {
        var table = h('table', { id: blockId + '-table', 'aria-labelledby': titleId }, [
          h('thead', null, [h('tr', null, section.columns.map(function (text) { return h('th', { scope: 'col', text: text }); }))]),
          h('tbody', null, section.rows.map(function (row) { return h('tr', null, row.map(function (text, i) { return h(i ? 'td' : 'th', i ? { text: text } : { scope: 'row', text: text }); })); }))
        ]);
        block.appendChild(h('div', { class: 'd-guide-table', id: blockId + '-scroll', tabindex: '0', role: 'region', 'aria-labelledby': titleId }, [table]));
      }
      if (section.items) block.appendChild(h('ul', null, section.items.map(function (text) { return h('li', { text: text }); })));
      if (section.quote) block.appendChild(h('blockquote', { class: 'd-ask', text: section.quote }));
      if (section.note) block.appendChild(h('p', { class: 'd-guide-note', text: section.note }));
      root.appendChild(block);
    });
  }
  function fillDetail(el) {
    var nm = names(el), lang = state.lang;
    var path = F.pathNodes(el.taxonomy.path);
    if (detail.loading) detail.loading.destroy();
    detail.loading = null; detail.painted = false;
    detail.el = el; detail.broken = ready[el.pack] === 'failed';
    var guide = el.guide || defaultGuide(el);
    fillGuide(guide, el.ref);
    var preview = $('#d-preview');
    preview.setAttribute('data-preview', el.ref);
    preview.setAttribute('role', el.renderer === 'dom' ? 'group' : 'img');
    preview.setAttribute('aria-label', t('previewLabel', { name: nm.main }));
    detail.canvas.hidden = el.renderer === 'dom';
    detail.canvas.parentNode.classList.toggle('d-stage-dom', el.renderer === 'dom');
    detail.u = state.playing ? 0 : STILL * el.cycle; // start from the top of the move
    detail.ctx = detail.canvas.getContext('2d');
    detail.canvas.style.aspectRatio = el.width + '/' + el.height;
    $('#d-where').textContent = path.map(label).join(' / ');
    $('#d-name').textContent = nm.main;
    $('#d-sub').textContent = [nm.sub, el.runtime || (el.renderer === 'dom' ? 'HTML / CSS / JavaScript' : t('size', { w: el.width, h: el.height, c: el.cycle }))].filter(Boolean).join(' · ');
    var sourceInfo = $('#d-source');
    if (sourceInfo) {
      var provenance = el.provenance;
      sourceInfo.textContent = ''; sourceInfo.hidden = !provenance;
      if (provenance) {
        sourceInfo.appendChild(h('a', { href:provenance.url, target:'_blank', rel:'noopener', text:provenance.repo }));
        sourceInfo.appendChild(document.createTextNode(' · '));
        if (provenance.reference) {
          var referenceText = { 'zh-CN': '灵感参考', 'zh-TW': '靈感參考', en: 'Inspiration' };
          sourceInfo.appendChild(h('a', { href:provenance.reference, target:'_blank', rel:'noopener', text:referenceText[lang] }));
          sourceInfo.appendChild(document.createTextNode(' · '));
        }
        sourceInfo.appendChild(h('a', { href:provenance.licenseUrl, target:'_blank', rel:'noopener', text:provenance.license }));
      }
    }
    var mean = $('#d-meaning'), ask = $('#d-ask'), askH = $('#d-ask-h');
    mean.textContent = el.meaning ? el.meaning[lang] || el.meaning.en || '' : ''; mean.hidden = !mean.textContent;
    if (guide) mean.textContent = guide.intro;
    ask.textContent = el.ask ? el.ask[lang] || el.ask.en || '' : ''; ask.hidden = askH.hidden = !ask.textContent;
    $('#d-summary').textContent = el.summary[lang];
    $('#d-summary').hidden = !!guide;
    var spec = $('#d-spec'); spec.textContent = '';
    el.spec[lang].forEach(function (s) { spec.appendChild(h('li', { text: s })); });
    $('#d-use').textContent = el.use[lang];
    var tags = $('#d-tags'); tags.textContent = '';
    ['techniques', 'triggers'].forEach(function (key) { TAX[key].forEach(function (n) { if (el.taxonomy[key].indexOf(n.slug) >= 0) tags.appendChild(h('li', { text: label(n) })); }); });
    $('#d-prompt').textContent = PROMPT(el, path.map(label).join(' / '), lang);
    updateDetailNavigation(el);
    resetFlash($('#d-copy-prompt')); resetFlash($('#d-copy-code'));
    $('#d-copy-prompt').textContent = t('copyPrompt'); $('#d-copy-code').textContent = guide ? guide.copyCode : t('copyCode');
    document.title = nm.main + ' | Motion Prompt';
  }
  function updateDetailNavigation(el) {
    var i = shown.indexOf(el.id);
    var list = i >= 0 ? shown : order; // Direct links outside filters navigate the full sorted catalog.
    i = list.indexOf(el.id);
    $('#d-prev').disabled = i <= 0; $('#d-next').disabled = i >= list.length - 1;
    $('#d-prev')._to = list[i - 1]; $('#d-next')._to = list[i + 1];
  }
  var lastFocus = null;
  function openDetail(id) {
    var el = elBy[id];
    if (!el) return closeDetail(true);
    var first = !dlg.open;
    var request = ++detailRequest;
    state.open = id;
    if (location.hash !== '#' + el.ref) history.replaceState(null, '', location.pathname + location.search + '#' + el.ref);
    if (detailFeedback) detailFeedback.destroy();
    detailFeedback = null;
    if (detail.loading) detail.loading.destroy();
    detail.loading = null; detail.el = null;
    window.MP_DOM.clear($('#d-preview'));
    $('#d-name').textContent = names(el).main;
    document.title = names(el).main + ' | Motion Prompt';
    ['#d-sub', '#d-meaning', '#d-summary', '#d-source', '#d-prompt', '#d-guide', '#d-live'].forEach(function (selector) { $(selector).textContent = ''; });
    $('#d-source').hidden = true;
    $('#d-copy-prompt').disabled = $('#d-copy-code').disabled = true;
    $('#d-preview').hidden = $('#d-content').hidden = $('#d-copy-region').hidden = true;
    updateDetailNavigation(el);
    if (first) {
      lastFocus = document.activeElement;
      root.classList.add('modal-open');
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
      $('#d-name').focus({ preventScroll: true });
    }
    dlg.scrollTop = 0;
    syncPreviews();
    function show(full) {
      if (request !== detailRequest || state.open !== id) return;
      if (detailFeedback) { detailFeedback.ready(); detailFeedback.destroy(); detailFeedback = null; }
      $('#d-loading').hidden = true;
      fillDetail(full);
      $('#d-preview').hidden = $('#d-content').hidden = $('#d-copy-region').hidden = false;
      $('#d-copy-prompt').disabled = $('#d-copy-code').disabled = false;
      sizeDetailCanvas(); syncPreviews();
    }
    if (!el.detailUrl) { show(el); return; }
    $('#d-loading').hidden = false;
    if (window.WayToAILoading) detailFeedback = window.WayToAILoading.mount($('#d-loading'), { kind: 'media', retry: function () {
      if (state.open !== id) return;
      if (detailControllers[id]) detailControllers[id].abort();
      delete detailCache[id];
      openDetail(id);
    } });
    fetchDetail(el).then(show, function () {
      if (request === detailRequest && state.open === id && detailFeedback) detailFeedback.fail();
    });
  }
  function closeDetail(silent) {
    if (!state.open && !dlg.open) return;
    var id = state.open;
    detailRequest++;
    if (detailFeedback) { detailFeedback.destroy(); detailFeedback = null; }
    $('#d-loading').hidden = true;
    state.open = null; detail.el = null;
    if (dlg.open) { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
    root.classList.remove('modal-open');
    document.title = t('title');
    markDirty(); syncPreviews();
    if (silent) return;
    var tile = id && $('.tile[data-id="' + id + '"]');
    var back = tile && !tile.parentNode.hidden ? tile : lastFocus;
    if (back && back.focus) back.focus({ preventScroll: true });
  }
  function hashId() {
    var ref = location.hash.slice(1).replace(/^lucian--/, 'web-motion--');
    if (elByRef[ref]) return elByRef[ref].id;
    var m = /^#(L?)(\d{1,3})$/i.exec(location.hash);
    return m ? (m[1] ? 'L' : '') + ('000' + m[2]).slice(-3) : null;
  }
  function syncFromHash() {
    var id = hashId();
    if (id && elBy[id]) openDetail(id);
    else closeDetail(false);
  }
  function requestClose() { // "back" when this page opened the view, otherwise just drop the hash
    if (state.internalNav > 0) { state.internalNav -= 1; history.back(); return; }
    history.replaceState(null, '', location.pathname + location.search);
    syncFromHash();
  }
  function step(id) {
    if (!id) return;
    history.replaceState(null, '', '#' + elBy[id].ref); // moving sideways must not pile up history entries
    openDetail(id);
  }
  window.addEventListener('hashchange', syncFromHash);
  window.addEventListener('popstate', function () { readParams(); $('#q').value = state.q; buildChips(); applyFilter(); refreshPopularity(); syncFromHash(); });
  dlg.addEventListener('cancel', function (ev) { ev.preventDefault(); requestClose(); }); // Esc
  dlg.addEventListener('click', function (ev) { if (ev.target === dlg) requestClose(); }); // backdrop
  $('#d-close').addEventListener('click', requestClose);
  $('#d-prev').addEventListener('click', function () { step(this._to); });
  $('#d-next').addEventListener('click', function () { step(this._to); });
  dlg.addEventListener('keydown', function (ev) {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    var tag = ev.target && ev.target.tagName;
    if (tag === 'PRE' || tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (ev.key === 'ArrowLeft') { ev.preventDefault(); step($('#d-prev')._to); }
    if (ev.key === 'ArrowRight') { ev.preventDefault(); step($('#d-next')._to); }
  });
  $('#d-copy-prompt').addEventListener('click', function () {
    var btn = this, el = detail.el;
    copyText($('#d-prompt').textContent).then(function (ok) {
      flash(btn, ok);
      if (ok && el) window.MP_POPULARITY.trackCopy(el.ref, 'prompt');
    });
  });
  $('#d-copy-code').addEventListener('click', function () {
    var btn = this, el = detail.el;
    if (!el) return;
    copyCode(fetchCode(el.id, state.lang)).then(function (ok) {
      flash(btn, ok);
      if (ok) window.MP_POPULARITY.trackCopy(el.ref, 'code');
    }, function () { flash(btn, false); });
  });
  window.addEventListener('resize', function () { if (state.open) sizeDetailCanvas(); syncPreviews(); });

  // Restore category/search and remove retired source/pack filters.
  function readParams() {
    Object.assign(state, F.parse(location.search));
    if (state.sort === 'random' && !state.seed) state.seed = SORT.createSeed();
    saveFilters(true);
  }

  // ------------------------------------------------------------------ route-localized text and playback
  function applyText() {
    var lang = state.lang;
    root.lang = lang;
    $$('[data-t]').forEach(function (n) { n.textContent = t(n.getAttribute('data-t'), { n: CAT.count }); });
    $$('[data-t-html]').forEach(function (n) { n.innerHTML = t(n.getAttribute('data-t-html')); }); // own strings only
    $$('[data-t-attr]').forEach(function (n) {
      n.getAttribute('data-t-attr').split(',').forEach(function (pair) {
        var kv = pair.split(':'); n.setAttribute(kv[0].trim(), t(kv[1].trim()));
      });
    });
    $$('[data-href-' + lang + ']').forEach(function (a) { a.href = a.getAttribute('data-href-' + lang); });
    $('#d-prev').setAttribute('aria-label', t('prev'));
    $('#d-next').setAttribute('aria-label', t('next'));
    $('#d-close').setAttribute('aria-label', t('close'));
    $('#q').value = state.q;
    if (!state.open) document.title = t('title');
    applyPlay();
  }
  function applyPlay() {
    var b = $('#play'), d = $('#d-play');
    b.setAttribute('aria-pressed', state.playing ? 'true' : 'false');
    b.setAttribute('aria-label', t(state.playing ? 'pauseLabel' : 'playLabel'));
    d.setAttribute('aria-pressed', state.playing ? 'true' : 'false');
    d.setAttribute('aria-label', t(state.playing ? 'pause' : 'play'));
    $('#play-t').textContent = t(state.playing ? 'pause' : 'play');
    syncPreviews();
  }
  function togglePlay() { state.playing = !state.playing; applyPlay(); }
  $('#play').addEventListener('click', togglePlay);
  $('#d-play').addEventListener('click', togglePlay);
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', function () { state.playing = !reduceMotion.matches; applyPlay(); });

  var q = $('#q');
  var editingSearch = false;
  q.addEventListener('input', function () { state.q = q.value; saveFilters(editingSearch); editingSearch = true; applyFilter(); });
  q.addEventListener('blur', function () { editingSearch = false; });
  $('#sort').addEventListener('change', function () {
    state.sort = SORT.normalize(this.value);
    state.seed = state.sort === 'random' ? SORT.createSeed() : '';
    changeFilters();
  });
  $('#reshuffle').addEventListener('click', function () { state.seed = SORT.createSeed(); changeFilters(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) refreshPopularity(); });
  setInterval(function () { if (!document.hidden) refreshPopularity(); }, 3600000);
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== '/' || ev.metaKey || ev.ctrlKey || ev.altKey || dlg.open) return;
    var tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    ev.preventDefault(); q.focus();
  });

  // ------------------------------------------------------------------ start
  readParams();
  var initialDetail = hashId();
  if (initialDetail && elBy[initialDetail]) state.open = initialDetail;
  applyText();
  buildChips();
  buildGrid();
  if (window.MP_GALLERY_LOADING) window.MP_GALLERY_LOADING.ready();
  refreshPopularity();
  playback.invalidate();
  syncFromHash();
  if (state.path.length && !hashId()) $('#gallery').scrollIntoView({ block: 'start' }); // opened by an agent: go straight to the samples
})();
