import { socialLinkDefs } from '../data/social.js'
import { htmlLang } from '../i18n/locales.js'
import { SITE_ORIGIN } from './site.js'
import { absoluteUrl } from './urls.js'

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

export function buildFaqPageLd(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('buildFaqPageLd requires a non-empty items array')
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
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
