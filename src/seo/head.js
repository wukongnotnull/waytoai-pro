import { LOCALES, ogLocale } from '../i18n/locales.js'
import { escapeAttr, escapeHtml } from '../components/html.js'
import { renderHreflangLinks } from './hreflang.js'
import { renderJsonLdScript } from './json-ld.js'
import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from './og-image.js'
import { SITE_NAME, THEME_COLOR, TWITTER_SITE } from './site.js'
import { absoluteUrl } from './urls.js'

function ogImageType(ogImage) {
  if (/\.png(?:$|[?#])/i.test(ogImage)) return 'image/png'
  if (/\.jpe?g(?:$|[?#])/i.test(ogImage)) return 'image/jpeg'
  if (/\.webp(?:$|[?#])/i.test(ogImage)) return 'image/webp'
  return ''
}

export function renderSeoHead({
  locale,
  path,
  title,
  description,
  ogTitle,
  ogDescription,
  ogImage,
  ogImageAlt,
  robots = 'index, follow',
  includeHreflang = true,
  jsonLd,
  extraHead = '',
}) {
  const canonical = absoluteUrl(locale, path)
  const ogT = ogTitle ?? title
  const ogD = ogDescription ?? description
  const card = ogImage ? 'summary_large_image' : 'summary'
  const alternates = includeHreflang
    ? LOCALES.filter((l) => l !== locale)
        .map(
          (l) =>
            `<meta property="og:locale:alternate" content="${escapeAttr(ogLocale(l))}">`
        )
        .join('\n    ')
    : ''

  // Dimensions let a scraper reserve the right box before the image lands, and
  // are what WeChat and Slack use to decide between a large card and a thumbnail.
  // Alt text is what Slack / X show when the image fails, and what a screen
  // reader gets on a pasted card.
  const imageAlt = ogImageAlt ?? title
  const type = ogImage ? ogImageType(ogImage) : ''
  const imageBlock = ogImage
    ? `<meta property="og:image" content="${escapeAttr(ogImage)}">
    <meta property="og:image:alt" content="${escapeAttr(imageAlt)}">
    <meta property="og:image:width" content="${OG_IMAGE_WIDTH}">
    <meta property="og:image:height" content="${OG_IMAGE_HEIGHT}">
    ${type ? `<meta property="og:image:type" content="${escapeAttr(type)}">` : ''}
    <meta name="twitter:image" content="${escapeAttr(ogImage)}">
    <meta name="twitter:image:alt" content="${escapeAttr(imageAlt)}">`
    : ''

  const ld = jsonLd ? renderJsonLdScript(jsonLd) : ''
  const hreflang = includeHreflang ? renderHreflangLinks(path) : ''

  return `<title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeAttr(description)}">
    <meta name="robots" content="${escapeAttr(robots)}">
    <link rel="canonical" href="${escapeAttr(canonical)}">
    ${hreflang}
    <meta property="og:type" content="website">
    <meta property="og:url" content="${escapeAttr(canonical)}">
    <meta property="og:title" content="${escapeAttr(ogT)}">
    <meta property="og:description" content="${escapeAttr(ogD)}">
    <meta property="og:site_name" content="${escapeAttr(SITE_NAME)}">
    <meta property="og:locale" content="${escapeAttr(ogLocale(locale))}">
    ${alternates}
    ${imageBlock}
    <meta name="twitter:card" content="${escapeAttr(card)}">
    <meta name="twitter:site" content="${escapeAttr(TWITTER_SITE)}">
    <meta name="twitter:title" content="${escapeAttr(ogT)}">
    <meta name="twitter:description" content="${escapeAttr(ogD)}">
    <meta name="theme-color" content="${escapeAttr(THEME_COLOR)}">
    ${ld}
    ${extraHead}`.replace(/\n\s*\n/g, '\n')
}
