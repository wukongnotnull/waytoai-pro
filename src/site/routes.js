import { detectLocaleFromPath, stripLocalePrefix } from '../i18n/paths.js'
import { PAGES, listPageInstances, pageLocales } from './registry.js'

export { redirectStubHtml } from './registry.js'

export function pathFromSlug(slug) {
  if (slug == null || slug === '') return '/'
  const joined = Array.isArray(slug) ? slug.join('/') : String(slug)
  return `/${joined.replace(/^\/+|\/+$/g, '')}`
}

function registryBare(path) {
  if (path === '/design-system.html') return '/design-system.html'
  return path.replace(/\/+$/, '') || '/'
}

export function matchPage(pathname) {
  const locale = detectLocaleFromPath(pathname)
  const bare = stripLocalePrefix(pathname)
  const page = PAGES.find((candidate) => registryBare(candidate.path) === bare)
  if (!page) return null
  if (!pageLocales(page).includes(locale)) return null
  return { page, locale }
}

export function astroStaticPaths() {
  return listPageInstances()
    .filter((entry) => entry.page.id !== 'design-system' && entry.path !== '/')
    .map((entry) => ({
      params: { slug: entry.path.replace(/^\//, '') },
      props: { pageId: entry.page.id, locale: entry.locale },
    }))
}
