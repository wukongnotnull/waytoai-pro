/* Owns scheduling only. The gallery controller owns visibility, time and drawing. */
(function () {
  'use strict';
  window.MP_PLAYBACK = {
    create: function (options) {
      var pending = null, last = null;
      function invalidate() {
        if (pending === null && options.isVisible()) pending = options.request(tick);
      }
      function sync() {
        if (!options.isVisible()) {
          if (pending !== null) options.cancel(pending);
          pending = null; last = null;
        } else invalidate();
      }
      function tick(now) {
        pending = null;
        if (!options.isVisible()) { last = null; return; }
        var dt = last === null ? 0 : Math.max(0, Math.min((now - last) / 1000, 0.1));
        last = now;
        options.draw(dt);
        if (options.shouldAnimate()) invalidate();
        else last = null;
      }
      return { invalidate: invalidate, sync: sync };
    },
  };
})();
