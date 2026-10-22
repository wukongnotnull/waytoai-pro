import { common as commonZhCN } from './zh-CN/common.js'
import { wukongGitGraphLanding as landingZhCN } from './zh-CN/wukong-git-graph-landing.js'
import { common as commonZhTW } from './zh-TW/common.js'
import { wukongGitGraphLanding as landingZhTW } from './zh-TW/wukong-git-graph-landing.js'
import { common as commonEn } from './en/common.js'
import { wukongGitGraphLanding as landingEn } from './en/wukong-git-graph-landing.js'
import { DEFAULT_LOCALE } from './locales.js'

const TABLE = {
  'zh-CN': { common: commonZhCN, wukongGitGraphLanding: landingZhCN },
  'zh-TW': { common: commonZhTW, wukongGitGraphLanding: landingZhTW },
  en: { common: commonEn, wukongGitGraphLanding: landingEn },
}

export function getWukongGitGraphMessages(locale) {
  return TABLE[locale] ?? TABLE[DEFAULT_LOCALE]
}
