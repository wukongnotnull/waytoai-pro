/* Local resource feedback. Inlined by the page shell before deferred feature scripts. */
(function () {
  'use strict';
  if (window.WayToAILoading) return;
  var regions = new WeakMap();
  var images = new WeakSet();
  var scenes = new WeakSet(), sceneModuleFailed = false;
  var words = {
    'zh-CN': { loading: '正在加载…', slow: '加载较慢，可继续等待或重试。', error: '加载失败，请重试。', slowPassive: '加载较慢，请稍候。', errorPassive: '暂时无法加载。', retry: '重试' },
    'zh-TW': { loading: '正在載入…', slow: '載入較慢，可繼續等待或重試。', error: '載入失敗，請重試。', slowPassive: '載入較慢，請稍候。', errorPassive: '暫時無法載入。', retry: '重試' },
    en: { loading: 'Loading…', slow: 'Loading is taking longer. Keep waiting or retry.', error: 'Unable to load. Please retry.', slowPassive: 'Loading is taking longer. Please wait.', errorPassive: 'Temporarily unavailable.', retry: 'Retry' }
  };
  function text() { return words[document.documentElement.lang] || words.en; }
  function feedback(kind) {
    var node = document.createElement('div');
    node.className = 'loading-feedback loading-feedback--' + (kind === 'cards' ? 'cards' : 'media');
    node.setAttribute('data-loading-feedback', '');
    var skeleton = document.createElement('div');
    skeleton.className = 'loading-skeleton';
    skeleton.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < (kind === 'cards' ? 6 : 1); i++) {
      var block = document.createElement('span');
      block.className = 'loading-skeleton-block';
      skeleton.appendChild(block);
    }
    var message = document.createElement('p');
    message.className = 'loading-message';
    message.setAttribute('data-loading-message', '');
    message.setAttribute('role', 'status');
    message.setAttribute('aria-live', 'polite');
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'loading-retry';
    button.setAttribute('data-loading-retry', '');
    button.hidden = true;
    node.appendChild(skeleton); node.appendChild(message); node.appendChild(button);
    return node;
  }
  function mount(host, options) {
    options = options || {};
    var previous = regions.get(host);
    if (previous) previous.destroy();
    var disposed = false, sequence = 0, delayTimer, slowTimer, ui;
    var addedClass = !host.classList.contains('has-loading-state');
    host.classList.add('has-loading-state');
    function cancel() { clearTimeout(delayTimer); clearTimeout(slowTimer); }
    function focusHost() {
      if (!ui || !ui.contains(document.activeElement)) return;
      var target = host.closest('a,button,[tabindex]') || host;
      if (!target.hasAttribute('tabindex') && !target.matches('a,button')) {
        target.setAttribute('tabindex', '-1');
        target.addEventListener('blur', function restore() { target.removeAttribute('tabindex'); }, { once: true });
      }
      target.focus({ preventScroll: true });
    }
    function ensureUi() {
      if (ui && ui.parentNode === host) return;
      ui = Array.prototype.find.call(host.children, function (child) { return child.hasAttribute('data-loading-feedback'); }) || feedback(options.kind);
      if (!ui.parentNode) host.appendChild(ui);
      var button = ui.querySelector('[data-loading-retry]');
      if (button) button.addEventListener('click', retry);
    }
    function show(state, detail) {
      if (disposed) return;
      ensureUi();
      var messages = text();
      host.setAttribute('data-loading-state', state);
      var messageKey = state === 'pending' ? 'loading' : state + (typeof options.retry === 'function' ? '' : 'Passive');
      ui.querySelector('[data-loading-message]').textContent = typeof detail === 'string' && detail ? detail : messages[messageKey];
      var button = ui.querySelector('[data-loading-retry]');
      button.textContent = messages.retry;
      button.hidden = state === 'pending' || typeof options.retry !== 'function';
      if (state !== 'pending') host.setAttribute('data-loading-visible', 'true');
      if (state === 'error') host.removeAttribute('aria-busy');
    }
    function reset() {
      if (disposed) return;
      sequence++; cancel(); focusHost();
      host.setAttribute('aria-busy', 'true');
      host.setAttribute('data-loading-visible', 'false');
      show('pending');
      delayTimer = setTimeout(function () { if (!disposed) host.setAttribute('data-loading-visible', 'true'); }, 200);
      slowTimer = setTimeout(function () { show('slow'); }, 10000);
    }
    function fail(detail) { if (!disposed) { sequence++; cancel(); show('error', detail); } }
    function ready() {
      if (disposed || host.getAttribute('data-loading-state') === 'ready') return;
      sequence++; cancel(); focusHost();
      if (ui) { ui.remove(); ui = null; }
      host.setAttribute('data-loading-state', 'ready');
      host.removeAttribute('data-loading-visible');
      host.removeAttribute('aria-busy');
    }
    function retry(event) {
      event.preventDefault(); event.stopPropagation();
      if (disposed || typeof options.retry !== 'function') return;
      reset();
      var attempt = sequence;
      try {
        var result = options.retry();
        if (result && typeof result.then === 'function') result.catch(function () { if (!disposed && sequence === attempt) fail(); });
      } catch (_) { if (sequence === attempt) fail(); }
    }
    function destroy() {
      if (disposed) return;
      disposed = true; sequence++; cancel(); focusHost();
      if (ui) ui.remove();
      host.removeAttribute('aria-busy');
      host.removeAttribute('data-loading-state');
      host.removeAttribute('data-loading-visible');
      if (addedClass) host.classList.remove('has-loading-state');
      if (regions.get(host) === controller) regions.delete(host);
    }
    var controller = { ready: ready, fail: fail, reset: reset, destroy: destroy };
    regions.set(host, controller);
    reset();
    return controller;
  }
  function watchImage(img) {
    if (images.has(img)) return;
    var host = img.closest('[data-loading-image-host]');
    if (!host) return;
    images.add(img);
    var controller, active = false, attempt = 0;
    function start() {
      if (active) return;
      active = true;
      controller = mount(host, { retry: function () {
        attempt++;
        var src = img.getAttribute('src');
        img.removeAttribute('src');
        if (src !== null) img.setAttribute('src', src);
      } });
      if (img.complete) {
        if (img.naturalWidth > 0) controller.ready();
        else controller.fail();
      }
    }
    img.addEventListener('load', function () {
      if (!active) return;
      var token = attempt;
      var decoded;
      try { decoded = img.decode ? img.decode() : Promise.resolve(); }
      catch (_) { decoded = Promise.reject(); }
      Promise.resolve(decoded).then(function () {
        if (token === attempt) { if (img.naturalWidth > 0) controller.ready(); else controller.fail(); }
      }, function () { if (token === attempt) controller.fail(); });
    });
    img.addEventListener('error', function () { if (active) { attempt++; controller.fail(); } });
    if (img.complete && img.naturalWidth > 0) { start(); return; }
    if (window.IntersectionObserver) {
      var observer = new IntersectionObserver(function (entries) {
        if (entries.some(function (entry) { return entry.isIntersecting; })) { observer.disconnect(); start(); }
      }, { rootMargin: '200px' });
      observer.observe(img);
    } else start();
  }
  function scanImages(root) {
    root = root || document;
    if (root.nodeType === 1 && root.matches('img[data-loading-image]')) watchImage(root);
    if (root.querySelectorAll) Array.prototype.forEach.call(root.querySelectorAll('img[data-loading-image]'), watchImage);
  }
  function watchScene(host) {
    if (scenes.has(host)) return;
    scenes.add(host);
    // A real scene can claim a newly rebuilt host before this observer runs.
    if (regions.has(host)) return;
    var controller = mount(host, { kind: 'media', retry: function () { window.location.reload(); } });
    if (sceneModuleFailed) controller.fail();
  }
  function scanResources(root) {
    root = root || document;
    scanImages(root);
    if (root.nodeType === 1 && root.matches('[data-scene-loading-host]')) watchScene(root);
    if (root.querySelectorAll) Array.prototype.forEach.call(root.querySelectorAll('[data-scene-loading-host]'), watchScene);
  }
  // Scene pages have one module entry. Its download can fail before body markup is parsed.
  document.addEventListener('error', function (event) {
    var script = event.target;
    if (!script || !script.matches || !script.matches('script[type="module"][src]')) return;
    sceneModuleFailed = true;
    Array.prototype.forEach.call(document.querySelectorAll('[data-scene-loading-host]'), function (host) {
      var controller = regions.get(host), state = host.getAttribute('data-loading-state');
      if (controller && (state === 'pending' || state === 'slow')) controller.fail();
    });
  }, true);
  window.WayToAILoading = { mount: mount, scanImages: scanImages };
  // Observe streamed body markup: DOMContentLoaded can itself be held by a slow feature module.
  if (window.MutationObserver) new MutationObserver(function (records) {
    records.forEach(function (record) { Array.prototype.forEach.call(record.addedNodes, scanResources); });
  }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { scanResources(); }, { once: true });
  else scanResources();
})();
