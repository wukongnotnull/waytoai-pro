import { fileURLToPath } from 'node:url'
import { assertSafeArtifact, cleanArtifactNoise } from '../../scripts/lib/artifact-safety.mjs'

export function buildSafety() {
  return {
    name: 'publication-safety',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command === 'dev') {
          injectRoute({ pattern: '/design-system.html', entrypoint: './src/dev/design-system.astro' })
        }
      },
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir)
        cleanArtifactNoise(root)
        logger.info(`artifact safety: ${assertSafeArtifact(root)} files checked`)
      },
    },
  }
}
