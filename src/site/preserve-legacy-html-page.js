import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

export function flattenLegacyHtmlPage(dirPath) {
  const nested = join(dirPath, 'design-system.html', 'index.html')
  if (!existsSync(nested)) return
  const html = readFileSync(nested)
  rmSync(join(dirPath, 'design-system.html'), { recursive: true })
  writeFileSync(join(dirPath, 'design-system.html'), html)
}
