import { defineConfig } from 'astro/config'
import { buildSafety } from './src/site/build-safety.js'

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
  vite: { build: { sourcemap: false } },
  integrations: [buildSafety()],
})
