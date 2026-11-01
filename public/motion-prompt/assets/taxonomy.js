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
    if (s.sources && s.sources.length && s.sources.indexOf(el.pack) < 0) return false;
    if (s.techniques && s.techniques.length && !s.techniques.some(function (slug) { return a.techniques.indexOf(slug) >= 0; })) return false;
    if (s.triggers && s.triggers.length && !s.triggers.some(function (slug) { return a.triggers.indexOf(slug) >= 0; })) return false;
    var hay = el._taxonomySearch || (el._taxonomySearch = searchText(el));
    return normalize(s.q).split(/\s+/).filter(Boolean).every(function (q) { return hay.indexOf(q) >= 0; });
  }
  function known(raw, list) { return String(raw || '').split(',').filter(function (s, i, a) { return list.some(function (n) { return n.slug === s; }) && a.indexOf(s) === i; }); }
  function parse(query) {
    var p = new URLSearchParams(String(query || '').replace(/^\?/, ''));
    var path = pathNodes((p.get('category') || '').split('/').filter(Boolean)).map(function (n) { return n.slug; });
    var sources = [];
    var legacy = { motion: ['motion', 'motion2'], camera: ['camera', 'camera2'], lp: ['lp', 'lp2'], lucian: ['web-motion'] };
    String(p.get('source') || p.get('pack') || '').split(',').forEach(function (pack) {
      (p.has('source') ? [pack] : legacy[pack] || [pack]).forEach(function (id) {
        if (C.packs.some(function (n) { return n.pack === id; }) && sources.indexOf(id) < 0) sources.push(id);
      });
    });
    return { path: path, techniques: known(p.get('motion'), D.techniques), triggers: known(p.get('trigger'), D.triggers), q: p.get('q') || '', sources: sources };
  }
  function serialize(s, query) {
    var p = new URLSearchParams(String(query || '').replace(/^\?/, ''));
    ['category', 'motion', 'trigger', 'q', 'pack', 'source'].forEach(function (k) { p.delete(k); });
    if (s.path.length) p.set('category', s.path.join('/'));
    if (s.techniques.length) p.set('motion', s.techniques.join(','));
    if (s.triggers.length) p.set('trigger', s.triggers.join(','));
    if (s.q) p.set('q', s.q);
    if (s.sources.length) p.set('source', s.sources.join(','));
    return p.toString() ? '?' + p.toString() : '';
  }
  C.elements.forEach(function (el) {
    var a = D.items[el.id];
    if (!a || pathNodes(a.path).length !== a.path.length) throw new Error('Missing taxonomy: ' + el.id);
    el.taxonomy = a; el.sourceCategory = el.category;
    el.group = a.path[0]; el.category = a.path[1];
  });
  C.groups = D.tree.map(function (node) {
    return { pack: node.slug, title: node.title, categories: (node.children || []).map(function (c) { return Object.assign({ slug: c.slug }, c.title); }), count: C.elements.filter(function (e) { return e.group === node.slug; }).length };
  });
  window.MP_FILTER = { pathNodes: pathNodes, matches: matches, parse: parse, serialize: serialize };
})();
