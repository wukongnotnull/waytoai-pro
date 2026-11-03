import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

export function motionTextEncoding() {
  return {
    name: 'motion-prompt-text-encoding',
    hooks: {
      'astro:config:setup': ({ updateConfig }) => {
        updateConfig({ vite: { plugins: [{
          name: 'motion-prompt-text-encoding',
          configureServer(server) {
            server.middlewares.use((req, res, next) => {
              if (/^\/motion-prompt\/.*\.txt$/.test(req.url?.split('?')[0] || '')) {
                res.setHeader('Content-Type', 'text/plain; charset=utf-8')
              }
              next()
            })
          },
        }] } })
      },
      'astro:build:done': ({ dir }) => {
        // Astro's static preview ignores user Vite plugins. Mark only built text
        // so it also decodes correctly on hosts that omit an HTTP charset.
        const root = fileURLToPath(new URL('motion-prompt/', dir))
        const bom = Buffer.from('\ufeff')
        function markText(directory) {
          for (const entry of readdirSync(directory, { withFileTypes: true })) {
            const file = join(directory, entry.name)
            if (entry.isDirectory()) markText(file)
            else if (entry.isFile() && entry.name.endsWith('.txt')) {
              const bytes = readFileSync(file)
              if (!bytes.subarray(0, bom.length).equals(bom)) writeFileSync(file, Buffer.concat([bom, bytes]))
            }
          }
        }
        if (existsSync(root)) markText(root)
      },
    },
  }
}
