/* WayToAI sandbox preview adapter; legacy Lucian URLs remain compatible. */
(function () {
  'use strict';
  var previews = new Map();
  function play(record, playing) {
    var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    record.playing = playing;
    if (record.sentPlaying === playing && record.sentReduced === reduced) return;
    record.sentPlaying = playing; record.sentReduced = reduced;
    if (record.frame.contentWindow) record.frame.contentWindow.postMessage({ type: 'mp-lucian-play', playing: playing, reducedMotion: reduced }, '*');
  }
  function remove(host, record) {
    clearTimeout(record.timer);
    record.frame.remove();
    if (record.loading) record.loading.destroy();
    previews.delete(host);
  }
  window.addEventListener('message', function (event) {
    if (!event.data || event.data.type !== 'mp-preview-status') return;
    previews.forEach(function (record) {
      if (event.source !== record.frame.contentWindow || record.status === 'failed') return;
      if (event.data.status !== 'ready' && event.data.status !== 'failed') return;
      record.status = event.data.status; clearTimeout(record.timer);
      if (record.loading) record.loading[record.status === 'ready' ? 'ready' : 'fail']();
      window.dispatchEvent(new Event('mp-preview-settled'));
    });
  });
  window.MP_DOM = {
    status: function (host) { var record = previews.get(host); return record && record.status; },
    update: function (host, el, active, playing, interactive) {
      var record = previews.get(host);
      if (record && (!active || record.id !== el.id || record.interactive !== !!interactive)) {
        remove(host, record); record = null;
      }
      if (!active) return;
      if (!record) {
        var iframe = document.createElement('iframe');
        iframe.className = 'lucian-preview';
        iframe.setAttribute('sandbox', 'allow-scripts');
        iframe.title = 'Web Motion — ' + el.name.en;
        iframe.src = el.previewUrl ? el.previewUrl + (interactive ? '?interactive=1' : '') : '/motion-prompt/lucian/previews/' + el.no + '.html';
        if (!interactive) { iframe.tabIndex = -1; iframe.setAttribute('aria-hidden', 'true'); }
        record = { frame: iframe, id: el.id, playing: playing, interactive: !!interactive, loading: null, status: 'loading' };
        var current = record;
        // A slow frame retains its own retry/feedback but cannot block the queue.
        record.timer = setTimeout(function () {
          if (previews.get(host) !== current || current.status !== 'loading') return;
          current.status = 'slow'; window.dispatchEvent(new Event('mp-preview-settled'));
        }, 10000);
        if (window.WayToAILoading) record.loading = window.WayToAILoading.mount(host, { kind: 'media', retry: interactive ? function () {
          if (previews.get(host) !== current) return;
          remove(host, current);
          window.MP_DOM.update(host, el, true, current.playing, interactive);
        } : undefined });
        iframe.addEventListener('load', function () { if (previews.get(host) === current) { current.sentPlaying = undefined; play(current, current.playing); } });
        iframe.addEventListener('error', function () {
          if (previews.get(host) !== current) return;
          current.status = 'failed'; clearTimeout(current.timer);
          if (current.loading) current.loading.fail();
          window.dispatchEvent(new Event('mp-preview-settled'));
        });
        previews.set(host, record); host.appendChild(iframe);
      }
      play(record, playing);
    },
    clear: function (host) {
      var record = previews.get(host);
      if (record) remove(host, record);
    },
  };
})();
