/* Runs before the deferred directory scripts, including their failure paths. */
export function galleryLoadingBootstrap() {
  'use strict';
  var host = document.getElementById('mp-grid-loading');
  if (!host || !window.WayToAILoading) return;
  var loading = window.WayToAILoading.mount(host, { kind: 'cards', retry: function () { location.reload(); } });
  var finished = false;
  function resourceError(event) {
    if (event.target && event.target.matches && event.target.matches('script[data-mp-script]')) loading.fail();
  }
  function initializationError(event) {
    if (event.filename && event.filename.indexOf('/motion-prompt/assets/') !== -1) loading.fail();
  }
  function detach() {
    document.removeEventListener('error', resourceError, true);
    window.removeEventListener('error', initializationError);
  }
  document.addEventListener('error', resourceError, true);
  window.addEventListener('error', initializationError);
  window.MP_GALLERY_LOADING = {
    fail: function () { if (!finished) loading.fail(); },
    ready: function () {
      if (finished) return;
      finished = true; loading.ready(); host.hidden = true; detach();
    }
  };
  window.addEventListener('pagehide', function () { detach(); loading.destroy(); }, { once: true });
}
