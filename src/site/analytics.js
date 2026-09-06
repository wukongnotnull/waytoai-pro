export const ANALYTICS_ORIGIN = 'https://analytics.waytoai.cn'
export const ANALYTICS_SCRIPT_URL = `${ANALYTICS_ORIGIN}/script.js`
export const ANALYTICS_RECORDER_URL = `${ANALYTICS_ORIGIN}/recorder.js`
export const ANALYTICS_PRODUCTION_HOST = 'waytoai.cn'

export function normalizeWebsiteId(raw) {
  if (typeof raw !== 'string') return null
  const id = raw.trim()
  return id ? id : null
}

export function shouldLoadAnalytics({ websiteId, hostname }) {
  return Boolean(websiteId) && hostname === ANALYTICS_PRODUCTION_HOST
}

/**
 * Inline loader: build may ship the snippet whenever PUBLIC_UMAMI_WEBSITE_ID
 * is set; the browser still no-ops off the production hostname.
 * Tracker is appended first so recorder can call window.umami.getSession().
 */
export function analyticsLoaderHtml({ websiteId }) {
  const id = normalizeWebsiteId(websiteId)
  if (!id) return ''
  const idLit = JSON.stringify(id)
  const srcLit = JSON.stringify(ANALYTICS_SCRIPT_URL)
  const recorderLit = JSON.stringify(ANALYTICS_RECORDER_URL)
  const hostLit = JSON.stringify(ANALYTICS_PRODUCTION_HOST)
  return `<script>
(function () {
  if (location.hostname !== ${hostLit}) return;
  var s = document.createElement('script');
  s.defer = true;
  s.src = ${srcLit};
  s.setAttribute('data-website-id', ${idLit});
  s.setAttribute('data-performance', 'true');
  document.head.appendChild(s);
  var r = document.createElement('script');
  r.defer = true;
  r.src = ${recorderLit};
  r.setAttribute('data-website-id', ${idLit});
  document.head.appendChild(r);
})();
</script>`
}
