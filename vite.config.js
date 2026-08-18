import { defineConfig } from 'vite'
import { resolve } from 'path'
import { mkdirSync, writeFileSync } from 'fs'
import { buildHomeHtml } from './src/pages/build-home.js'
import { detectLocaleFromPath } from './src/i18n/paths.js'
import { LOCALES } from './src/i18n/locales.js'
import { localePath } from './src/i18n/paths.js'
import { buildChronoBeeLanding } from './src/pages/chronobee/build-landing.js'
import { buildChronoBeePrivacy } from './src/pages/chronobee/build-privacy.js'
import { buildChronoBeeSupport } from './src/pages/chronobee/build-support.js'
import { buildVoleLanding } from './src/pages/vole/build-landing.js'
import { buildWukongCodeLanding } from './src/pages/wukong-code/build-landing.js'
import { buildQnotoLanding } from './src/pages/qnoto/build-landing.js'
import { buildHomeSeo } from './src/seo/home-seo.js'
import { toSitemapXml } from './src/seo/sitemap.js'

function localeFromHtmlContext(ctx) {
  const file = ctx.filename?.replace(/\\/g, '/') ?? ''
  if (file.includes('/zh-TW/')) return 'zh-TW'
  if (file.includes('/en/')) return 'en'
  const path = ctx.path || ''
  if (path.includes('/zh-TW')) return 'zh-TW'
  if (path.includes('/en')) return 'en'
  return detectLocaleFromPath(path || '/')
}

function chronobeePagesForLocale(locale) {
  return [
    { path: localePath(locale, '/chronobee/'), html: buildChronoBeeLanding(locale) },
    { path: localePath(locale, '/chronobee/privacy/'), html: buildChronoBeePrivacy(locale) },
    { path: localePath(locale, '/chronobee/support/'), html: buildChronoBeeSupport(locale) },
  ]
}

function allChronoBeePages() {
  return LOCALES.flatMap(chronobeePagesForLocale)
}

function normalizeRequestPath(urlPath) {
  let bare = (urlPath || '/').split('?')[0].split('#')[0] || '/'
  if (bare.endsWith('/index.html')) bare = bare.slice(0, -'/index.html'.length) || '/'
  else if (bare.endsWith('.html')) bare = bare.slice(0, -5)
  if (!bare.startsWith('/')) bare = `/${bare}`
  return bare === '/' ? '/' : bare.replace(/\/+$/, '')
}

function distIndexRel(pagePath) {
  const rel = pagePath.replace(/^\//, '').replace(/\/+$/, '')
  return rel ? `${rel}/index.html` : 'index.html'
}

function matchChronoBeeRequest(urlPath) {
  return allChronoBeePages().find((page) => matchesEmittedPath(urlPath, page.path))?.html ?? null
}

function emitChronoBeeI18nPlugin() {
  return {
    name: 'emit-chronobee-i18n',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const html = matchChronoBeeRequest(req.url || '/')
        if (!html) return next()
        res.statusCode = 200
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(html)
      })
    },
    closeBundle() {
      const outDir = resolve(__dirname, 'dist')
      for (const page of allChronoBeePages()) {
        const full = resolve(outDir, distIndexRel(page.path))
        mkdirSync(resolve(full, '..'), { recursive: true })
        writeFileSync(full, page.html, 'utf8')
      }
      writeFileSync(resolve(outDir, 'sitemap.xml'), toSitemapXml(), 'utf8')
    },
  }
}

function volePagesForLocale(locale) {
  return [{ path: localePath(locale, '/vole/'), html: buildVoleLanding(locale) }]
}

function allVolePages() {
  return LOCALES.flatMap(volePagesForLocale)
}

function matchVoleRequest(urlPath) {
  return allVolePages().find((page) => matchesEmittedPath(urlPath, page.path))?.html ?? null
}

function emitVoleI18nPlugin() {
  return {
    name: 'emit-vole-i18n',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const html = matchVoleRequest(req.url || '/')
        if (!html) return next()
        res.statusCode = 200
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(html)
      })
    },
    closeBundle() {
      const outDir = resolve(__dirname, 'dist')
      for (const page of allVolePages()) {
        const full = resolve(outDir, distIndexRel(page.path))
        mkdirSync(resolve(full, '..'), { recursive: true })
        writeFileSync(full, page.html, 'utf8')
      }
    },
  }
}

function matchesEmittedPath(urlPath, pagePath) {
  return normalizeRequestPath(urlPath) === normalizeRequestPath(pagePath)
}

function matchVoleMacosRedirect(urlPath) {
  for (const locale of LOCALES) {
    if (matchesEmittedPath(urlPath, localePath(locale, '/vole-macos/'))) {
      return localePath(locale, '/vole/')
    }
  }
  return null
}

function voleMacosRedirectHtml(to) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta http-equiv="refresh" content="0;url=${to}"><link rel="canonical" href="https://waytoai.cn${to}"><title>Redirecting</title></head><body><p><a href="${to}">Vole</a></p></body></html>`
}

function emitVoleMacosRedirectPlugin() {
  return {
    name: 'emit-vole-macos-redirect',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const redirect = matchVoleMacosRedirect(req.url || '/')
        if (!redirect) return next()
        res.statusCode = 302
        res.setHeader('Location', redirect)
        res.end()
      })
    },
    closeBundle() {
      const outDir = resolve(__dirname, 'dist')
      for (const locale of LOCALES) {
        const from = localePath(locale, '/vole-macos/')
        const to = localePath(locale, '/vole/')
        const full = resolve(outDir, distIndexRel(from))
        mkdirSync(resolve(full, '..'), { recursive: true })
        writeFileSync(full, voleMacosRedirectHtml(to), 'utf8')
      }
    },
  }
}

function qnotoPagesForLocale(locale) {
  return [{ path: localePath(locale, '/qnoto/'), html: buildQnotoLanding(locale) }]
}

function allQnotoPages() {
  return LOCALES.flatMap(qnotoPagesForLocale)
}

function matchQnotoRequest(urlPath) {
  return allQnotoPages().find((page) => matchesEmittedPath(urlPath, page.path))?.html ?? null
}

function emitQnotoI18nPlugin() {
  return {
    name: 'emit-qnoto-i18n',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const html = matchQnotoRequest(req.url || '/')
        if (!html) return next()
        res.statusCode = 200
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(html)
      })
    },
    closeBundle() {
      const outDir = resolve(__dirname, 'dist')
      for (const page of allQnotoPages()) {
        const full = resolve(outDir, distIndexRel(page.path))
        mkdirSync(resolve(full, '..'), { recursive: true })
        writeFileSync(full, page.html, 'utf8')
      }
    },
  }
}

function wukongCodePagesForLocale(locale) {
  return [
    {
      path: localePath(locale, '/wukong-code/'),
      html: buildWukongCodeLanding(locale),
    },
  ]
}

function allWukongCodePages() {
  return LOCALES.flatMap(wukongCodePagesForLocale)
}

function matchWukongCodeRequest(urlPath) {
  return allWukongCodePages().find((page) => matchesEmittedPath(urlPath, page.path))?.html ?? null
}

function emitWukongCodeI18nPlugin() {
  return {
    name: 'emit-wukong-code-i18n',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const html = matchWukongCodeRequest(req.url || '/')
        if (!html) return next()
        res.statusCode = 200
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(html)
      })
    },
    closeBundle() {
      const outDir = resolve(__dirname, 'dist')
      for (const page of allWukongCodePages()) {
        const full = resolve(outDir, distIndexRel(page.path))
        mkdirSync(resolve(full, '..'), { recursive: true })
        writeFileSync(full, page.html, 'utf8')
      }
    },
  }
}

function prerenderHomePlugin() {
  return {
    name: 'prerender-home',
    transformIndexHtml(html, ctx) {
      const file = ctx.filename?.replace(/\\/g, '/') ?? ''
      const isHome =
        file.endsWith('/index.html') ||
        ctx.path === '/' ||
        ctx.path === '/index.html' ||
        ctx.path === './index.html' ||
        ctx.path === '/en/' ||
        ctx.path === '/en' ||
        ctx.path === '/en/index.html' ||
        ctx.path === '/zh-TW/' ||
        ctx.path === '/zh-TW' ||
        ctx.path === '/zh-TW/index.html'
      if (!isHome || !html.includes('id="app"')) return html
      if (file.includes('design-system')) return html
      const locale = localeFromHtmlContext(ctx)
      let next = html.replace(
        /<!--seo:start-->[\s\S]*?<!--seo:end-->/,
        `<!--seo:start-->\n${buildHomeSeo(locale)}\n<!--seo:end-->`
      )
      return next.replace(
        /<div id="app"><\/div>/,
        `<div id="app">${buildHomeHtml(locale)}</div>`
      )
    },
  }
}

export default defineConfig({
  root: 'src',
  base: '/',
  publicDir: resolve(__dirname, 'public'),
  plugins: [
    prerenderHomePlugin(),
    emitChronoBeeI18nPlugin(),
    emitVoleI18nPlugin(),
    emitVoleMacosRedirectPlugin(),
    emitWukongCodeI18nPlugin(),
    emitQnotoI18nPlugin(),
  ],
  build: {
    outDir: resolve(__dirname, 'dist'),
    assetsDir: 'assets',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html'),
        en: resolve(__dirname, 'src/en/index.html'),
        zhTW: resolve(__dirname, 'src/zh-TW/index.html'),
        designSystem: resolve(__dirname, 'src/design-system.html'),
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
})
