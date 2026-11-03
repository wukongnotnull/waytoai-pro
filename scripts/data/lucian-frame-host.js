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
  /* UPSTREAM_ENGINE */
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
