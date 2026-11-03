import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

export function contentVersion(content) {
  return createHash('sha256').update(content).digest('hex').slice(0, 12)
}

export function versionedPublicAsset(path) {
  const source = new URL(`../../public${path}`, import.meta.url)
  // Astro relocates render chunks; prerender still runs from the project root.
  const bytes = readFileSync(existsSync(source) ? source : resolve(process.cwd(), 'public', path.slice(1)))
  return `${path}?v=${contentVersion(bytes)}`
}
