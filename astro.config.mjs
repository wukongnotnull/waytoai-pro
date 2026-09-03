import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'astro/config'

function preserveLegacyHtmlPage() {
  return {
    name: 'preserve-legacy-html-page',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const nested = new URL('design-system.html/index.html', dir)
        if (!existsSync(nested)) return
        const html = readFileSync(nested)
        rmSync(new URL('design-system.html/', dir), { recursive: true })
        writeFileSync(new URL('design-system.html', dir), html)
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
