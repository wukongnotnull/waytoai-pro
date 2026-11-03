/* Best-effort copy sampling and validated public popularity snapshots. No credentials. */
(function () {
  'use strict';
  var storageKey = 'motion-prompt:copy-days:v1';
  // Keep memory deduplication and pending calls when this script is evaluated again.
  var state = window.__MP_POPULARITY_COPY_STATE__ || {
    day: '', copies: Object.create(null), inflight: Object.create(null)
  };
  window.__MP_POPULARITY_COPY_STATE__ = state;

  function known(ref) {
    return typeof ref === 'string' && !!(window.MP_CATALOG && window.MP_CATALOG.elements.some(function (el) {
      return (el.ref || el.pack + '--' + el.slug) === ref;
    }));
  }

  function shanghaiDay() {
    // Asia/Shanghai uses UTC+08:00; never depend on the visitor's local timezone.
    return new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
  }

  function readCopies(day) {
    var copies = Object.create(null);
    try {
      var value = JSON.parse(window.localStorage.getItem(storageKey));
      if (value && value.version === 1 && value.day === day && value.copies && !Array.isArray(value.copies)) {
        Object.keys(value.copies).forEach(function (ref) {
          var bits = value.copies[ref];
          if (known(ref) && Number.isInteger(bits) && bits > 0 && bits <= 3) copies[ref] = bits;
        });
      }
    } catch (e) { /* Storage can be unavailable, full or malformed. Copying still works. */ }
    if (state.day !== day) {
      state.day = day;
      state.copies = Object.create(null);
    }
    Object.keys(state.copies).forEach(function (ref) { copies[ref] = (copies[ref] || 0) | state.copies[ref]; });
    return copies;
  }

  async function sendCopy(ref, kind, day) {
    var bit = kind === 'prompt' ? 1 : 2;
    if ((readCopies(day)[ref] || 0) & bit) return false;
    var tracker = window.umami;
    if (!tracker || typeof tracker.track !== 'function') return false;
    // Umami v3.3.1 resolves void, including internally swallowed network errors:
    // https://github.com/umami-software/umami/blob/v3.3.1/src/tracker/index.ts#L360-L411
    // Resolution means an accepted attempt, not a server delivery receipt. Explicit
    // rejection/unavailability remains retryable; no global fetch interception is used.
    await tracker.track('motion-copy', { ref: ref, kind: kind });
    if (shanghaiDay() === day) {
      var copies = readCopies(day);
      copies[ref] = (copies[ref] || 0) | bit;
      state.copies = copies;
      try {
        // Keeping only today's flags bounds and prunes stored sampling history.
        window.localStorage.setItem(storageKey, JSON.stringify({ version: 1, day: day, copies: copies }));
      } catch (e) { /* The shared memory flags still suppress repeated attempts. */ }
    }
    return true;
  }

  async function trackCopy(ref, kind) {
    var key, locked = false;
    try {
      if (window.location.hostname !== 'waytoai.cn' || !known(ref) || (kind !== 'prompt' && kind !== 'code')) return false;
      var day = shanghaiDay();
      key = day + ':' + ref + ':' + kind;
      if (state.inflight[key]) return false;
      state.inflight[key] = true;
      locked = true;
      var send = function () { return sendCopy(ref, kind, day); };
      // Web Locks serialize same-origin tabs; memory locks cover simultaneous calls
      // in browsers without Web Locks. Storage shares completed attempts across routes.
      var locks = window.navigator && window.navigator.locks;
      return locks && typeof locks.request === 'function'
        ? await locks.request('motion-prompt:copy:' + key, send)
        : await send();
    } catch (e) {
      return false;
    } finally {
      if (locked) delete state.inflight[key];
    }
  }

  function validSnapshot(data) {
    if (!data || Array.isArray(data) || data.version !== 1 || data.windowDays !== 30) return null;
    var scores = data.scores;
    if (!scores || typeof scores !== 'object' || Array.isArray(scores)) return null;
    var refs = Object.keys(scores);
    if (!refs.every(function (ref) { return known(ref) && Number.isSafeInteger(scores[ref]) && scores[ref] >= 0; })) return null;
    // Initial static data truthfully distinguishes not-yet-collected data from a
    // failed fetch. A null timestamp is permitted only for this exact empty shape.
    if (data.generatedAt === null && refs.length === 0 && Object.keys(data).length === 4) return data;
    if (typeof data.generatedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(data.generatedAt)) return null;
    var generated = Date.parse(data.generatedAt);
    var canonical = data.generatedAt.indexOf('.') === -1 ? data.generatedAt.slice(0, -1) + '.000Z' : data.generatedAt;
    if (!Number.isFinite(generated) || new Date(generated).toISOString() !== canonical) return null;
    var age = Date.now() - generated;
    if (age < 0 || age > 2 * 60 * 60 * 1000) return null;
    return { version: 1, generatedAt: data.generatedAt, windowDays: 30, scores: scores };
  }

  async function load() {
    var timer;
    try {
      var controller = typeof window.AbortController === 'function' ? new window.AbortController() : null;
      var options = { cache: 'no-store', credentials: 'omit' };
      if (controller) options.signal = controller.signal;
      var timeout = new Promise(function (resolve) {
        timer = window.setTimeout(function () {
          resolve(null);
          if (controller) controller.abort();
        }, 5000);
      });
      var request = window.fetch('/motion-prompt/popularity.json', options).then(async function (response) {
        return response && response.ok ? validSnapshot(await response.json()) : null;
      });
      // The race also bounds body reads and environments whose fetch ignores abort.
      return await Promise.race([request, timeout]);
    } catch (e) { return null; }
    finally { if (timer !== undefined) window.clearTimeout(timer); }
  }

  window.MP_POPULARITY = { trackCopy: trackCopy, load: load };
})();
