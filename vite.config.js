import { defineConfig } from 'vite'
import { resolve } from 'path'
import { buildHomeHtml } from './src/pages/build-home.js'

function prerenderHomePlugin() {
  return {
    name: 'prerender-home',
    transformIndexHtml(html, ctx) {
      const file = ctx.filename?.replace(/\\/g, '/') ?? ''
      const isHome =
        file.endsWith('/index.html') ||
        ctx.path === '/' ||
        ctx.path === '/index.html' ||
        ctx.path === './index.html'
      if (!isHome || !html.includes('id="app"')) return html
      return html.replace(
        /<div id="app"><\/div>/,
        `<div id="app">${buildHomeHtml()}</div>`
      )
    },
  }
}

export default defineConfig({
  root: 'src',
  base: './',
  publicDir: resolve(__dirname, 'public'),
  plugins: [prerenderHomePlugin()],
  build: {
    outDir: resolve(__dirname, 'dist'),
    assetsDir: 'assets',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html'),
        designSystem: resolve(__dirname, 'src/design-system.html'),
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
})
