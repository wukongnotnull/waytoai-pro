import 'bootstrap'
import { mountIfNeeded } from '../components/mount.js'
import { initSite } from '../script.js'
import { buildHomeHtml } from './build-home.js'
import { detectLocaleFromPath } from '../i18n/paths.js'
import { getHomeMessages } from '../i18n/get-home-messages.js'
import { htmlLang } from '../i18n/locales.js'

const locale = detectLocaleFromPath(window.location.pathname)
const { common } = getHomeMessages(locale)

mountIfNeeded('#app', buildHomeHtml(locale))
document.documentElement.lang = htmlLang(locale)

initSite({ backToTopLabel: common.backToTop })
