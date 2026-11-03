/* Gallery sorting is independent of source packs, language and preview state. */
(function () {
  'use strict';
  var modes = ['name-asc', 'name-desc', 'added-desc', 'added-asc', 'updated-desc', 'random', 'popular'];
  function normalize(value) { return modes.indexOf(value) >= 0 ? value : 'name-asc'; }
  function normalizeSeed(value) { return /^[a-z0-9]{1,32}$/i.test(value || '') ? value.toLowerCase() : ''; }
  function createSeed() {
    var words = new Uint32Array(2);
    window.crypto.getRandomValues(words);
    return Array.from(words, function (n) { return n.toString(16).padStart(8, '0'); }).join('');
  }
  function hash(value) {
    var n = 2166136261;
    for (var i = 0; i < value.length; i++) n = Math.imul(n ^ value.charCodeAt(i), 16777619);
    return n >>> 0;
  }
  function compare(a, b, mode, seed, scores) {
    var name = a.name.en.localeCompare(b.name.en, 'en', { sensitivity: 'base' });
    var tie = name || a.ref.localeCompare(b.ref, 'en');
    if (mode === 'name-desc') return -name || a.ref.localeCompare(b.ref, 'en');
    if (mode === 'random') return hash(seed + ':' + a.ref) - hash(seed + ':' + b.ref) || tie;
    if (mode === 'popular') return ((scores || {})[b.ref] || 0) - ((scores || {})[a.ref] || 0) || tie;
    if (mode === 'added-desc' || mode === 'added-asc' || mode === 'updated-desc') {
      var dates = window.MP_CHRONOLOGY || {}, field = mode === 'updated-desc' ? 'updatedAt' : 'addedAt';
      var delta = Date.parse((dates[a.ref] || {})[field]) - Date.parse((dates[b.ref] || {})[field]);
      return (mode === 'added-asc' ? delta : -delta) || tie;
    }
    return tie;
  }
  window.MP_SORT = { modes: modes, normalize: normalize, normalizeSeed: normalizeSeed, createSeed: createSeed, compare: compare };
})();
