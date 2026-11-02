import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve, isAbsolute, dirname } from 'node:path'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'

function relativePath(path) {
  if (!path || isAbsolute(path) || path.split(/[\\/]/).some(p => p === '..' || p === '.git')) throw new Error('Invalid locked input path: ' + path)
  return path
}

// Preflight every input before the caller can write vendor output. Worktrees are
// checked for mistakes, but the actual source bytes always come from Git objects.
export function withPinnedInputs(lock, directories, run, { root = process.cwd() } = {}) {
  const localFiles = {}
  for (const [id, input] of Object.entries(lock.files)) {
    let bytes
    try { bytes = readFileSync(resolve(root, relativePath(input.path))) }
    catch (error) { throw new Error('Missing or invalid locked file ' + id + ': ' + input.path, { cause: error }) }
    if (createHash('sha256').update(bytes).digest('hex') !== input.sha256) throw new Error('SHA-256 mismatch for ' + id + ': ' + input.path)
    localFiles[id] = bytes
  }
  for (const [id, source] of Object.entries(lock.sources)) {
    const dir = directories[id]
    const git = args => {
      try { return execFileSync('git', ['--no-replace-objects', ...args], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim() }
      catch (error) { throw new Error('Cannot verify source ' + id + ': ' + dir, { cause: error }) }
    }
    if (!dir || git(['rev-parse', 'HEAD']) !== source.ref) throw new Error('Source ' + id + ' expected locked commit: ' + source.ref)
    if (git(['status', '--porcelain', '--untracked-files=all', '--ignore-submodules=none'])) throw new Error('Source ' + id + ' is dirty; use a clean dedicated checkout')
    source.paths.forEach(relativePath)
  }
  const temp = mkdtempSync(join(tmpdir(), 'motion-pinned-inputs-'))
  try {
    const snapshots = {}
    for (const [id, source] of Object.entries(lock.sources)) {
      const snapshot = join(temp, id)
      mkdirSync(snapshot)
      const git = args => execFileSync('git', ['--no-replace-objects', ...args], { cwd: directories[id], maxBuffer: 32 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] })
      const entries = git(['ls-tree', '-rz', '--full-tree', source.ref, '--', ...source.paths]).toString().split('\0').filter(Boolean)
      if (!entries.length) throw new Error('No locked files for ' + id)
      for (const entry of entries) {
        const [metadata, ...nameParts] = entry.split('\t'), path = relativePath(nameParts.join('\t'))
        const [mode, type, oid] = metadata.split(' ')
        if (type !== 'blob' || !['100644', '100755'].includes(mode)) throw new Error('Unsupported locked file for ' + id + ': ' + path)
        const target = join(snapshot, path)
        mkdirSync(dirname(target), { recursive: true })
        // Read raw blobs, avoiding worktree filters and archive export attributes.
        writeFileSync(target, git(['cat-file', 'blob', oid]), { mode: mode === '100755' ? 0o755 : 0o644 })
      }
      for (const path of source.paths) if (!existsSync(join(snapshot, path))) throw new Error('Missing locked path for ' + id + ': ' + path)
      snapshots[id] = snapshot
    }
    return run(snapshots, localFiles)
  } finally {
    rmSync(temp, { recursive: true, force: true })
  }
}
