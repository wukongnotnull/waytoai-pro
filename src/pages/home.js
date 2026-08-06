import { mount } from '../components/mount.js'
import { initSite } from '../script.js'
import { buildHomeHtml } from './build-home.js'
import { detectLocaleFromPath } from '../i18n/paths.js'
import { getHomeMessages } from '../i18n/get-home-messages.js'
import { htmlLang } from '../i18n/locales.js'

const locale = detectLocaleFromPath(window.location.pathname)
const { home, common } = getHomeMessages(locale)

mount('#app', buildHomeHtml(locale))
document.documentElement.lang = htmlLang(locale)
if (home.meta?.title) document.title = home.meta.title
const desc = document.querySelector('meta[name="description"]')
if (desc && home.meta?.description) desc.setAttribute('content', home.meta.description)

initSite({ backToTopLabel: common.backToTop })
