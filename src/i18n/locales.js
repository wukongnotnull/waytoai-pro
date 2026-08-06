export const DEFAULT_LOCALE = 'zh-CN'
export const LOCALES = ['zh-CN', 'zh-TW', 'en']

export function htmlLang(locale) {
  return locale
}

export function ogLocale(locale) {
  if (locale === 'zh-CN') return 'zh_CN'
  if (locale === 'zh-TW') return 'zh_TW'
  return 'en_US'
}
