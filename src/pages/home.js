import { mount } from '../components/mount.js'
import { initSite } from '../script.js'
import { buildHomeHtml } from './build-home.js'

mount('#app', buildHomeHtml())
initSite()
