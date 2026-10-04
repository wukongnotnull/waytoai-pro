import { socialLinkDefs } from '../data/social.js'
import { htmlLang } from '../i18n/locales.js'
import { SITE_ORIGIN } from './site.js'
import { absoluteUrl } from './urls.js'

export function htmlToPlainText(html) {
  return String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|li|h\d|div|tr)>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

/** Pull existing `<details><summary>` pairs into FAQ JSON-LD. Does not invent Q&A. */
export function faqItemsFromDetailsHtml(html) {
  const items = []
  const re = /<details>\s*<summary>([\s\S]*?)<\/summary>\s*([\s\S]*?)<\/details>/gi
  let match
  while ((match = re.exec(html))) {
    const q = htmlToPlainText(match[1])
    const a = htmlToPlainText(match[2])
    if (q && a) items.push({ q, a })
  }
  return items
}

export function buildOrganizationLd() {
  return {
    '@type': 'Organization',
    name: 'AI之道',
    alternateName: 'WayToAI',
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}/apple-touch-icon.svg`,
    sameAs: socialLinkDefs
      .map((d) => d.href)
      .filter((href) => typeof href === 'string' && href.startsWith('http')),
  }
}

export function buildWebSiteLd(locale) {
  return {
    '@type': 'WebSite',
    name: 'AI之道',
    url: `${SITE_ORIGIN}/`,
    inLanguage: htmlLang(locale),
  }
}

export function buildHomeJsonLd(locale) {
  return {
    '@context': 'https://schema.org',
    '@graph': [buildOrganizationLd(), buildWebSiteLd(locale)],
  }
}

export function buildSoftwareApplicationLd({
  locale,
  path,
  description,
  name,
  applicationCategory = 'LifestyleApplication',
  operatingSystem = 'iOS, iPadOS, macOS',
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    applicationCategory,
    operatingSystem,
    description,
    url: absoluteUrl(locale, path),
    inLanguage: htmlLang(locale),
  }
}

export function buildWebPageLd({ locale, path, title, description }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: absoluteUrl(locale, path),
    inLanguage: htmlLang(locale),
    isPartOf: { '@type': 'WebSite', url: `${SITE_ORIGIN}/` },
  }
}

export function buildFaqPageLd(items, { locale } = {}) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('buildFaqPageLd requires a non-empty items array')
  }
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
  if (locale) data.inLanguage = htmlLang(locale)
  return data
}

export function buildBreadcrumbLd({ locale, crumbs }) {
  if (!Array.isArray(crumbs) || crumbs.length < 2) {
    throw new Error('buildBreadcrumbLd requires at least two crumbs')
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(locale, crumb.path),
    })),
  }
}

export function buildProductPageLd({
  locale,
  path,
  name,
  description,
  applicationCategory,
  operatingSystem,
  brandHomeLabel,
  productLabel,
  faqItems,
}) {
  const jsonLd = [
    buildSoftwareApplicationLd({
      locale,
      path,
      name,
      description,
      applicationCategory,
      operatingSystem,
    }),
    buildBreadcrumbLd({
      locale,
      crumbs: [
        { name: brandHomeLabel, path: '/' },
        { name: productLabel ?? name, path },
      ],
    }),
  ]
  if (faqItems?.length) jsonLd.push(buildFaqPageLd(faqItems, { locale }))
  return jsonLd
}

export function buildDocPageLd({
  locale,
  path,
  title,
  description,
  brandHomeLabel,
  productLabel,
  productPath,
  faqItems,
}) {
  const jsonLd = [
    buildWebPageLd({ locale, path, title, description }),
    buildBreadcrumbLd({
      locale,
      crumbs: [
        { name: brandHomeLabel, path: '/' },
        { name: productLabel, path: productPath },
        { name: title, path },
      ],
    }),
  ]
  if (faqItems?.length) jsonLd.push(buildFaqPageLd(faqItems, { locale }))
  return jsonLd
}

export function renderJsonLdScript(data) {
  const items = Array.isArray(data) ? data : [data]
  return items
    .map((obj) => {
      const json = JSON.stringify(obj).replace(/</g, '\\u003c')
      return `<script type="application/ld+json">${json}</script>`
    })
    .join('\n    ')
}
