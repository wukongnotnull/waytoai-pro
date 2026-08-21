import { getHomeMessages } from '../i18n/get-home-messages.js'
import { renderSeoHead } from './head.js'
import { buildHomeJsonLd } from './json-ld.js'
import { SEO_VERIFICATION_COMMENT } from './site.js'
import { ogImageUrl } from './og-image.js'

export function buildHomeSeo(locale) {
  const { home } = getHomeMessages(locale)
  return renderSeoHead({
    locale,
    path: '/',
    title: home.meta.title,
    description: home.meta.description,
    ogImage: ogImageUrl('home'),
    jsonLd: buildHomeJsonLd(locale),
    extraHead: SEO_VERIFICATION_COMMENT,
  })
}
