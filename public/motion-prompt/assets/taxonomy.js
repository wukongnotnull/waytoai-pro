/* Pure classification and filter state; source packs remain rendering contracts. */
(function () {
  'use strict';
  var D = window.MP_TAXONOMY, C = window.MP_CATALOG;
  function pathNodes(path) {
    var nodes = [], siblings = D.tree;
    (path || []).every(function (slug) {
      var node = siblings.find(function (n) { return n.slug === slug; });
      if (!node) return false;
      nodes.push(node); siblings = node.children || []; return true;
    });
    return nodes;
  }
  function normalize(s) { return String(s || '').normalize('NFKC').toLowerCase().replace(/[‐‑–—_-]/g, ' '); }
  function labels(n) { return Object.values(n.title).join(' ') + ' ' + (n.aliases || []).join(' '); }
  function searchText(el) {
    var a = el.taxonomy;
    return normalize([Object.values(el.name || {}).join(' '), Object.values(el.meaning || {}).join(' '), Object.values(el.summary || {}).join(' '), (el.tags || []).join(' '), pathNodes(a.path).map(labels).join(' '), D.techniques.filter(function (n) { return a.techniques.indexOf(n.slug) >= 0; }).map(labels).join(' '), D.triggers.filter(function (n) { return a.triggers.indexOf(n.slug) >= 0; }).map(labels).join(' ')].join(' '));
  }
  function matches(el, s) {
    var a = el.taxonomy, path = s.path || [];
    if (!path.every(function (slug, i) { return a.path[i] === slug; })) return false;
    var hay = el._taxonomySearch || (el._taxonomySearch = searchText(el));
    return normalize(s.q).split(/\s+/).filter(Boolean).every(function (q) { return hay.indexOf(q) >= 0; });
  }
  function parse(query) {
    var p = new URLSearchParams(String(query || '').replace(/^\?/, ''));
    var path = pathNodes((p.get('category') || '').split('/').filter(Boolean)).map(function (n) { return n.slug; });
    var sort = window.MP_SORT.normalize(p.get('sort'));
    return { path: path, q: p.get('q') || '', sort: sort, seed: sort === 'random' ? window.MP_SORT.normalizeSeed(p.get('seed')) : '' };
  }
  function serialize(s, query) {
    var p = new URLSearchParams(String(query || '').replace(/^\?/, ''));
    ['category', 'motion', 'trigger', 'q', 'pack', 'source', 'sort', 'seed'].forEach(function (k) { p.delete(k); });
    if (s.path.length) p.set('category', s.path.join('/'));
    if (s.q) p.set('q', s.q);
    var sort = window.MP_SORT.normalize(s.sort);
    if (sort !== 'name-asc') p.set('sort', sort);
    if (sort === 'random' && window.MP_SORT.normalizeSeed(s.seed)) p.set('seed', window.MP_SORT.normalizeSeed(s.seed));
    return p.toString() ? '?' + p.toString() : '';
  }
  C.elements.forEach(function (el) {
    var a = D.items[el.id] || ((C.prepared || el.source || el.originalStudy) && el.taxonomy);
    if (!a || pathNodes(a.path).length !== a.path.length) throw new Error('Missing taxonomy: ' + el.id);
    el.taxonomy = a; el.sourceCategory = el.category;
    el.group = a.path[0]; el.category = a.path[1];
  });
  C.groups = D.tree.map(function (node) {
    return { pack: node.slug, title: node.title, categories: (node.children || []).map(function (c) { return Object.assign({ slug: c.slug }, c.title); }), count: C.elements.filter(function (e) { return e.group === node.slug; }).length };
  });
  window.MP_FILTER = { pathNodes: pathNodes, matches: matches, parse: parse, serialize: serialize };
})();
