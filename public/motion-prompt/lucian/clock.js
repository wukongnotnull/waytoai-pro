/* WayToAI preview clock. Freeze JS timers, RAF and CSS animations together. */
(function () {
  'use strict';
  var nativeRAF = window.requestAnimationFrame.bind(window);
  // Readiness follows the committed preview content, independent of its frozen animation clock.
  var root = document.documentElement, reported = '', renderAttempt = 0;
  function report(status) {
    if (reported === status) return;
    reported = status;
    parent.postMessage({ type: 'mp-preview-status', status: status }, '*');
  }
  function statusChanged() {
    if (reported === 'failed') {
      if (root.dataset && root.dataset.previewStatus !== 'failed') root.dataset.previewStatus = 'failed';
      return;
    }
    var status = root.dataset && root.dataset.previewStatus, attempt = ++renderAttempt;
    if (status === 'failed') { report('failed'); return; }
    if (status === 'ready') nativeRAF(function () { nativeRAF(function () {
      if (attempt === renderAttempt && reported !== 'failed' && root.dataset.previewStatus === 'ready') report('ready');
    }); });
  }
  function failed() { if (root.dataset) root.dataset.previewStatus = 'failed'; report('failed'); }
  if (window.MutationObserver) new MutationObserver(statusChanged).observe(root, { attributes: true, attributeFilter: ['data-preview-status'] });
  window.addEventListener('error', failed, true);
  window.addEventListener('unhandledrejection', failed);
  var now = performance.now.bind(performance), last = now(), time = 0, serial = 0;
  var tasks = new Map(), rafs = new Map(), paused = true, pending = false;
  Object.defineProperty(performance, 'now', { value: function () { return time; } });
  // Bundled animation drivers timestamp starts with this freezeable clock.
  // WAAPI still uses the document's native timeline, including load/pause gaps.
  window.MP_PREVIEW_CLOCK = { toNativeTime: function (value) {
    var timeline = document.timeline && document.timeline.currentTime;
    return Number.isFinite(value) && Number.isFinite(timeline) ? value + timeline - time : value;
  } };
  window.setTimeout = function (fn, delay) {
    var args = Array.prototype.slice.call(arguments, 2), id = ++serial;
    tasks.set(id, { fn: fn, args: args, due: time + Math.max(0, +delay || 0), interval: 0 }); return id;
  };
  window.setInterval = function (fn, delay) {
    var id = window.setTimeout.apply(window, arguments); tasks.get(id).interval = Math.max(1, +delay || 1); return id;
  };
  window.clearTimeout = window.clearInterval = function (id) { tasks.delete(id); };
  window.requestAnimationFrame = function (fn) { var id = ++serial; rafs.set(id, fn); return id; };
  window.cancelAnimationFrame = function (id) { rafs.delete(id); };
  function schedule() { if (!paused && !pending) { pending = true; nativeRAF(tick); } }
  function tick() {
    pending = false;
    if (paused) return;
    var current = now(); time += Math.min(current - last, 100); last = current;
    var frame = Array.from(rafs.entries()); rafs.clear();
    frame.forEach(function (pair) { try { pair[1](time); } catch (e) { failed(); console.error(e); } });
    Array.from(tasks.entries()).forEach(function (pair) {
      var id = pair[0], task = pair[1];
      if (!tasks.has(id) || task.due > time) return;
      if (task.interval) task.due = time + task.interval; else tasks.delete(id);
      try { if (typeof task.fn === 'function') task.fn.apply(window, task.args); } catch (e) { failed(); console.error(e); }
    });
    schedule();
  }
  function setPlaying(playing) {
    paused = !playing; last = now();
    document.documentElement.classList.toggle('paused', paused);
    document.getAnimations().forEach(function (a) { if (paused) a.pause(); else a.play(); });
    schedule();
  }
  window.addEventListener('message', function (event) {
    if (event.source !== parent || !event.data || event.data.type !== 'mp-lucian-play') return;
    setPlaying(!!event.data.playing);
  });
  document.documentElement.classList.add('paused');
})();
