import { lstatSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { extname, join } from 'node:path'

const NOISE = /^(?:\.DS_Store|\._.*|Thumbs\.db|\.gitkeep)$/i
const PROJECT_DIR = /^(?:src|scripts|docs|deploy|node_modules|coverage)$/i
const PROJECT_FILE = /^(?:AGENTS\.md|CLAUDE\.md|README(?:\..*)?|package(?:-lock)?\.json|(?:pnpm-lock|yarn|bun|composer)\.lock(?:b)?|pnpm-lock\.yaml|(?:astro|vite|vitest|webpack|next)\.config\..*|tsconfig(?:\..*)?\.json)$/i
const PRIVATE_EXTENSION = /\.(?:map|astro|vue|svelte|tsx?|jsx|scss|sass|less|pem|key|p12|pfx|sql|sqlite3?|db|bak|backup|old|orig|save|swp|swo|zip|7z|tar|tgz|gz|bz2|xz)$/i
const TEXT_EXTENSIONS = new Set(['.html', '.js', '.mjs', '.cjs', '.css', '.json', '.svg', '.txt', '.xml', '.webmanifest', '.md', '.yaml', '.yml'])
const SECRET_PATTERNS = [
  /-----BEGIN (?:[A-Z0-9]+ )*PRIVATE KEY-----/,
  /\bgh[pousr]_[A-Za-z0-9]{36,}\b|\bgithub_pat_[A-Za-z0-9_]{40,}\b/,
  /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/,
  /\bsk-(?:proj-|svcacct-)?[A-Za-z0-9_-]{32,}\b/,
  /["']?\b(?:api[_-]?key|client[_-]?secret|access[_-]?token|secret[_-]?key|password)\b["']?\s*[:=]\s*["'][A-Za-z0-9_+\/=.-]{20,}["']/i,
]

function walk(root, visit, prefix = '') {
  for (const name of readdirSync(join(root, prefix))) {
    const relative = prefix ? `${prefix}/${name}` : name
    const path = join(root, relative)
    const stat = lstatSync(path)
    visit({ name, relative, path, stat })
    if (stat.isDirectory()) walk(root, visit, relative)
  }
}

// Clean only known junk; do not hide a leak by silently deleting risk files.
export function cleanArtifactNoise(root) {
  walk(root, ({ name, path, stat }) => {
    if (stat.isFile() && NOISE.test(name)) rmSync(path)
  })
}

export function assertSafeArtifact(root) {
  if (!lstatSync(root).isDirectory() || lstatSync(root).isSymbolicLink()) {
    throw new Error('unsafe artifact: root must be a real directory')
  }
  const problems = []
  let fileCount = 0
  walk(root, ({ name, relative, path, stat }) => {
    const reject = reason => problems.push(`${relative}: ${reason}`)
    if (stat.isSymbolicLink()) return reject('symlink')
    if (!stat.isDirectory() && !stat.isFile()) return reject('special file')
    if (name.startsWith('.') && relative !== '.well-known') reject('hidden file or directory')
    if (stat.isDirectory() && PROJECT_DIR.test(name)) reject('project directory')
    if (/^design-system(?:\.html)?(?:\/|$)/i.test(relative)) reject('development-only page')
    if (!stat.isFile()) return
    fileCount += 1
    if (PROJECT_FILE.test(name) || PRIVATE_EXTENSION.test(name) || name.endsWith('~')) reject('source, config, credential or backup file')
    if (!TEXT_EXTENSIONS.has(extname(name).toLowerCase())) return
    const content = readFileSync(path, 'utf8')
    if (/(?:\/\/[#@]|\/\*[#@])\s*sourceMappingURL\s*=/.test(content)) reject('source map reference (external or inline)')
    if (SECRET_PATTERNS.some(pattern => pattern.test(content))) reject('possible secret; inspect locally, rotate if exposed')
  })
  if (!fileCount) problems.push('empty artifact')
  if (problems.length) throw new Error(`unsafe artifact:\n${problems.join('\n')}`)
  return fileCount
}
