/* WayToAI sandbox preview adapter; legacy Lucian URLs remain compatible. */
(function () {
  'use strict';
  var previews = new Map();
  function play(record, playing) {
    record.playing = playing;
    if (record.frame.contentWindow) record.frame.contentWindow.postMessage({ type: 'mp-lucian-play', playing: playing, reducedMotion: !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) }, '*');
  }
  window.MP_DOM = {
    update: function (host, el, active, playing, interactive) {
      var record = previews.get(host);
      if (record && (!active || record.id !== el.id)) {
        record.frame.remove(); previews.delete(host); record = null;
      }
      if (!active) return;
      if (!record) {
        var iframe = document.createElement('iframe');
        iframe.className = 'lucian-preview';
        iframe.setAttribute('sandbox', 'allow-scripts');
        iframe.title = 'Web Motion — ' + el.name.en;
        iframe.src = el.previewUrl ? el.previewUrl + (interactive ? '?interactive=1' : '') : '/motion-prompt/lucian/previews/' + el.no + '.html';
        if (!interactive) { iframe.tabIndex = -1; iframe.setAttribute('aria-hidden', 'true'); }
        record = { frame: iframe, id: el.id, playing: playing };
        var current = record;
        iframe.addEventListener('load', function () { play(current, current.playing); });
        previews.set(host, record); host.appendChild(iframe);
      }
      play(record, playing);
    },
    clear: function (host) {
      var record = previews.get(host);
      if (record) { record.frame.remove(); previews.delete(host); }
    },
  };
})();
