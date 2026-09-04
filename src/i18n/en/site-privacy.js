export const sitePrivacy = {
  meta: {
    title: 'Site privacy notice',
    description:
      'How the WayToAI site uses self-hosted Umami for visit overviews: what we collect, why, and where it lives',
  },
  brandHomeLabel: 'WayToAI',
  eyebrow: 'Privacy',
  h1: 'Site privacy notice',
  effectiveLabel: 'Effective',
  updatedLabel: 'Updated',
  effectiveDate: '2026-09-04',
  updatedDate: '2026-09-04',
  leadHtml:
    'This notice covers visit analytics on <strong>waytoai.cn</strong> (every language and product page). In-app data for Chrono Bee and other products still follows each product privacy policy.',
  operatorHtml:
    '<strong>Operator:</strong> 悟空非空也 · <strong>Email:</strong> <a href="mailto:1390128154@qq.com">1390128154@qq.com</a>',
  footer: { navAria: 'Related pages', backHome: 'Back to home' },
  footerTag: 'WAYTOAI · PRIVACY',
  articleHtml: `
<h2>1. What we collect</h2>
<p>To see how the site is used, production pages on waytoai.cn load self-hosted <strong>Umami</strong>. The browser reports page path, referrer, and coarse device/browser details to <code>analytics.waytoai.cn</code>. We use that for pageviews, an estimated unique-visitor count, top paths, and referrer mix.</p>
<p>We do <strong>not</strong> build advertising profiles or run cross-site marketing pixels.</p>

<h2>2. Dashboard and subdomain</h2>
<p>The service runs on our server at <code>analytics.waytoai.cn</code>. Viewing reports requires a login; public share links stay off. The collector being reachable is not the same as the dashboard being public.</p>

<h2>3. IP addresses and cookies</h2>
<p>Umami reports <strong>do not store raw IP addresses</strong>. Access logging on the collector vhost is off. The server may use the request address briefly to hash a visitor id or attach a coarse region, without writing the raw address into the operational reports we query.</p>
<p>Umami can run without cookies. There is no consent banner: the script loads only on the production hostname waytoai.cn. Local and preview hosts do not report.</p>

<h2>4. Purpose and retention</h2>
<p>Use is limited to an operational overview and improving the site. Retention follows the Umami admin setting (rolling aggregates, not advertising).</p>

<h2>5. Contact</h2>
<p>Questions or rights requests: <a href="mailto:1390128154@qq.com">1390128154@qq.com</a>.</p>
`,
}
