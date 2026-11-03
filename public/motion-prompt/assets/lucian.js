/* WayToAI sandbox preview adapter; legacy Lucian URLs remain compatible. */
(function () {
  'use strict';
  var previews = new Map();
  function play(record, playing) {
    record.playing = playing;
    if (record.frame.contentWindow) record.frame.contentWindow.postMessage({ type: 'mp-lucian-play', playing: playing, reducedMotion: !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) }, '*');
  }
  function remove(host, record) {
    record.frame.remove();
    if (record.loading) record.loading.destroy();
    previews.delete(host);
  }
  window.addEventListener('message', function (event) {
    if (!event.data || event.data.type !== 'mp-preview-status') return;
    previews.forEach(function (record) {
      if (event.source !== record.frame.contentWindow || !record.loading) return;
      if (event.data.status === 'ready') record.loading.ready();
      else if (event.data.status === 'failed') record.loading.fail();
    });
  });
  window.MP_DOM = {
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
        record = { frame: iframe, id: el.id, playing: playing, interactive: !!interactive, loading: null };
        var current = record;
        if (window.WayToAILoading) record.loading = window.WayToAILoading.mount(host, { kind: 'media', retry: interactive ? function () {
          if (previews.get(host) !== current) return;
          remove(host, current);
          window.MP_DOM.update(host, el, true, current.playing, interactive);
        } : undefined });
        iframe.addEventListener('load', function () { if (previews.get(host) === current) play(current, current.playing); });
        iframe.addEventListener('error', function () { if (previews.get(host) === current && current.loading) current.loading.fail(); });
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
