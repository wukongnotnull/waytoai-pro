import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import vm from 'node:vm'
import { contentVersion, versionedPublicAsset } from '../content-version.js'
import translations from './detail-translations.json' with { type: 'json' }
import guides from './detail-guides.json' with { type: 'json' }
import guideUi from './detail-guide-ui.json' with { type: 'json' }

export const galleryLocales = ['zh-CN', 'zh-TW', 'en']
const scripts = ['catalog', 'lucian-catalog', 'components-catalog', 'shotcraft-catalog', 'adapter', 'chronology', 'sorting', 'taxonomy-data', 'taxonomy']
const cache = new Map()
const localized = (data, locale) => Object.fromEntries(Object.entries(data).filter(([, value]) => value[locale]).map(([id, value]) => [id, value[locale]]))

// Run the existing, local adaptations at build time. This keeps search and
// content derived from the exact same locked catalogs as the original gallery.
export function galleryData(locale) {
  if (!galleryLocales.includes(locale)) throw new Error('Unknown gallery locale: ' + locale)
  const sources = scripts.map(name => readFileSync(resolve('public/motion-prompt/assets', name + '.js'), 'utf8'))
  const packVersions = readdirSync(resolve('public/motion-prompt/packs')).sort().map(name => '/motion-prompt/packs/' + name + '/pack.js')
    .filter(path => existsSync(resolve('public', path.slice(1)))).map(versionedPublicAsset)
  const fingerprint = contentVersion(sources.join('\n') + JSON.stringify([translations, guides, guideUi, packVersions]))
  const cached = cache.get(locale)
  if (cached?.fingerprint === fingerprint) return cached
  const nodes = {
    'mp-detail-messages': localized(translations, locale),
    'mp-detail-guides': localized(guides, locale),
    'mp-guide-ui': guideUi[locale],
  }
  const context = vm.createContext({ document: { documentElement: { lang: locale }, getElementById: id => nodes[id] ? { textContent: JSON.stringify(nodes[id]) } : null } })
  context.window = context
  sources.forEach((source, i) => vm.runInContext(source, context, { filename: scripts[i] + '.js' }))
  const catalog = context.MP_CATALOG
  const assets = []
  function asset(stem, extension, content) {
    const path = `${locale}/${stem}.${contentVersion(content)}.${extension}`
    const result = { path, url: '/motion-prompt/data/' + path, content, type: extension === 'js' ? 'text/javascript; charset=utf-8' : 'application/json; charset=utf-8' }
    assets.push(result)
    return result
  }
  const elements = catalog.elements.map(original => {
    context.MP_FILTER.matches(original, { q: '', path: [] })
    const full = JSON.parse(JSON.stringify(original))
    delete full._taxonomySearch
    for (const field of ['name', 'meaning', 'ask', 'summary', 'spec', 'use']) {
      if (full[field]) full[field] = { en: full[field].en, [locale]: full[field][locale] }
    }
    const detail = asset(original.ref, 'json', JSON.stringify(full))
    const fields = ['id', 'ref', 'pack', 'no', 'slug', 'renderer', 'width', 'height', 'cycle', 'taxonomy', 'group', 'category', 'previewUrl', 'codeUrl', '_taxonomySearch']
    // Queries match independent whitespace-separated tokens, so repeated words
    // add bytes but cannot change matching (including substrings and CJK).
    const search = [...new Set(original._taxonomySearch.split(/\s+/).filter(Boolean))].join(' ')
    return { ...Object.fromEntries(fields.filter(key => original[key] !== undefined).map(key => [key, original[key]])), _taxonomySearch: search, name: full.name, detailUrl: detail.url }
  })
  const taxonomy = { tree: context.MP_TAXONOMY.tree, techniques: context.MP_TAXONOMY.techniques, triggers: context.MP_TAXONOMY.triggers, items: {} }
  const packs = catalog.packs.map(pack => pack.renderer === 'dom' ? pack : { ...pack, scriptUrl: versionedPublicAsset('/motion-prompt/packs/' + pack.pack + '/pack.js') })
  const index = { prepared: true, count: catalog.count, packs, groups: catalog.groups, elements }
  const entry = asset('index', 'js', 'window.MP_CATALOG=' + JSON.stringify(index) + ';\nwindow.MP_TAXONOMY=' + JSON.stringify(taxonomy) + ';\nwindow.MP_CHRONOLOGY=' + JSON.stringify(context.MP_CHRONOLOGY) + ';\n')
  const result = { fingerprint, entry, assets, index }
  cache.set(locale, result)
  return result
}

export function galleryAssetPaths() {
  return galleryLocales.flatMap(locale => galleryData(locale).assets.map(asset => ({ params: { asset: asset.path }, props: { asset } })))
}
