import { fileURLToPath } from 'node:url'
import { defineConfig } from 'astro/config'
import { flattenLegacyHtmlPage } from './src/site/preserve-legacy-html-page.js'

function preserveLegacyHtmlPage() {
  return {
    name: 'preserve-legacy-html-page',
    hooks: {
      'astro:build:done': ({ dir }) => {
        flattenLegacyHtmlPage(fileURLToPath(dir))
      },
    },
  }
}

export default defineConfig({
  site: 'https://waytoai.cn',
  output: 'static',
  trailingSlash: 'never',
  outDir: 'dist',
  publicDir: 'public',
  srcDir: 'src',
  build: {
    format: 'directory',
    assets: 'assets',
    inlineStylesheets: 'never',
  },
  integrations: [preserveLegacyHtmlPage()],
})
