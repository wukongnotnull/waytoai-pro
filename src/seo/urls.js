import { localePath } from '../i18n/paths.js'
import { SITE_ORIGIN } from './site.js'

export function absoluteUrl(locale, path = '/') {
  const rel = localePath(locale, path)
  return `${SITE_ORIGIN}${rel}`
}
