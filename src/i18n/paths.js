import { DEFAULT_LOCALE, LOCALES } from './locales.js'

const PREFIXES = LOCALES.filter((l) => l !== DEFAULT_LOCALE)

export function stripTrailingSlash(pathname) {
  const raw = pathname || '/'
  if (raw === '/') return '/'
  return raw.replace(/\/+$/, '') || '/'
}

export function stripLocalePrefix(pathname) {
  const raw = pathname.split('?')[0].split('#')[0] || '/'
  for (const locale of PREFIXES) {
    const prefix = `/${locale}`
    if (raw === prefix || raw === `${prefix}/`) return '/'
    if (raw.startsWith(`${prefix}/`)) {
      const rest = raw.slice(prefix.length)
      return stripTrailingSlash(rest.startsWith('/') ? rest : `/${rest}`)
    }
  }
  return stripTrailingSlash(raw.startsWith('/') ? raw : `/${raw}`)
}

export function detectLocaleFromPath(pathname) {
  const raw = pathname.split('?')[0].split('#')[0] || '/'
  for (const locale of PREFIXES) {
    const prefix = `/${locale}`
    if (raw === prefix || raw === `${prefix}/` || raw.startsWith(`${prefix}/`)) {
      return locale
    }
  }
  return DEFAULT_LOCALE
}

export function localePath(locale, path = '/') {
  let p = path.split('?')[0].split('#')[0] || '/'
  if (!p.startsWith('/')) p = `/${p}`
  p = stripTrailingSlash(p)
  if (locale === DEFAULT_LOCALE) return p
  if (p === '/') return `/${locale}`
  return `/${locale}${p}`
}

export function switchLocalePath(pathname, targetLocale) {
  const bare = stripLocalePrefix(pathname)
  return localePath(targetLocale, bare)
}
