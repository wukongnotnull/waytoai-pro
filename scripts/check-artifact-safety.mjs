import { resolve } from 'node:path'
import { assertSafeArtifact } from './lib/artifact-safety.mjs'

try {
  const count = assertSafeArtifact(resolve(process.argv[2] || 'dist'))
  console.log(`artifact safety: ${count} files checked`)
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
