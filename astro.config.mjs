import { fileURLToPath } from 'node:url'
import { defineConfig } from 'astro/config'
import { buildSafety } from './src/site/build-safety.js'
import { motionTextEncoding } from './src/site/motion-prompt/text-encoding.js'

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
  vite: {
    build: { sourcemap: false },
    plugins: [{
      name: 'blockhoops-three-version',
      enforce: 'pre',
      resolveId(source, importer) {
        if (source === 'three' && importer?.includes('/node_modules/three-blockhoops/')) {
          return fileURLToPath(new URL('./node_modules/three-blockhoops/build/three.module.js', import.meta.url))
        }
      },
    }],
  },
  integrations: [motionTextEncoding(), buildSafety()],
})
