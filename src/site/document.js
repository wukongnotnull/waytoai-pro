import { escapeAttr } from '../components/html.js'
import { fontLinksHtml } from '../i18n/fonts.js'
import { htmlLang } from '../i18n/locales.js'
import { productCssLinks } from '../styles/product-css.js'

export function renderDocument({ locale, seo, cssNames, bodyClass, body }) {
  return `<!DOCTYPE html>
<html lang="${escapeAttr(htmlLang(locale))}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.svg">
  ${seo}
  ${fontLinksHtml(locale)}
  ${productCssLinks(cssNames)}
</head>
<body class="${escapeAttr(bodyClass)}">
  ${body}
</body>
</html>
`
}
