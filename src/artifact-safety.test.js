import { afterEach, describe, expect, it } from 'vitest'
import { mkdirSync, mkdtempSync, existsSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { assertSafeArtifact, cleanArtifactNoise } from '../scripts/lib/artifact-safety.mjs'

const roots = []
function fixture(files = {}) {
  const root = mkdtempSync(join(tmpdir(), 'artifact-safety-'))
  roots.push(root)
  for (const [path, body] of Object.entries({ 'index.html': '<!doctype html>', ...files })) {
    mkdirSync(dirname(join(root, path)), { recursive: true })
    writeFileSync(join(root, path), body)
  }
  return root
}
afterEach(() => roots.splice(0).forEach(root => rmSync(root, { recursive: true, force: true })))

describe('publication artifact safety', () => {
  it('allows normal public pages, scripts, fonts, license files and downloads', () => {
    const root = fixture({ 'en/index.html': 'English', 'assets/main.123.js': 'console.log(1)',
      'assets/font.woff2': Buffer.from([0, 255]), 'assets/OFL.txt': 'license',
      'downloads/qnoto.dmg': Buffer.from([0, 255]), '.well-known/security.txt': 'Contact: mailto:test@example.org' })
    expect(() => assertSafeArtifact(root)).not.toThrow()
  })

  it.each(['.git/config', '.env.production', 'assets/.env', 'src/index.js', 'node_modules/x/index.js',
    'docs/plan.md', 'package.json', 'package-lock.json', 'astro.config.mjs', 'assets/main.js.map',
    'assets/component.astro', 'assets/component.tsx', 'backup.zip', 'index.html.bak',
    'server.key', 'design-system.html', 'design-system.html/index.html', 'downloads/.gitkeep'])('rejects %s', path => {
    expect(() => assertSafeArtifact(fixture({ [path]: 'test' }))).toThrow(/unsafe artifact/i)
  })

  it.each([
    'console.log(1);\n//# sourceMappingURL=main.js.map',
    '/*# sourceMappingURL=data:application/json;base64,e30= */',
    `const key = "${'ghp_' + 'a'.repeat(36)}"`,
    `const key = "${'AKIA' + 'A'.repeat(16)}"`,
    `const key = "${'sk-proj-' + 'a'.repeat(40)}"`,
    '-----BEGIN PRIVATE KEY-----',
    'const API_KEY = "actual-looking-secret-0123456789"',
  ])('rejects source maps or likely secrets without echoing content (%#)', content => {
    const root = fixture({ 'assets/main.js': content })
    let error
    try { assertSafeArtifact(root) } catch (caught) { error = caught }
    expect(error).toBeInstanceOf(Error)
    expect(error.message).toContain('assets/main.js')
    expect(error.message).not.toContain(content)
  })

  it('rejects symlinks instead of following them', () => {
    const root = fixture()
    symlinkSync(join(root, 'index.html'), join(root, 'linked.html'))
    expect(() => assertSafeArtifact(root)).toThrow(/symlink/)
  })

  it('fails when the artifact is missing, empty, or a symlink', () => {
    const root = fixture()
    expect(() => assertSafeArtifact(join(root, 'absent'))).toThrow()
    mkdirSync(join(root, 'empty'))
    expect(() => assertSafeArtifact(join(root, 'empty'))).toThrow()
    symlinkSync(root, join(root, 'alias'))
    expect(() => assertSafeArtifact(join(root, 'alias'))).toThrow()
  })

  it('cleans only known noise, leaving dangerous files to fail inspection', () => {
    const root = fixture({ '.DS_Store': 'noise', 'images/._photo.png': 'noise',
      'images/Thumbs.db': 'noise', 'downloads/.gitkeep': '', '.env': 'must fail',
      'assets/main.js.map': '{}', 'images/photo.png': Buffer.from([0, 255]) })
    cleanArtifactNoise(root)
    for (const path of ['.DS_Store', 'images/._photo.png', 'images/Thumbs.db', 'downloads/.gitkeep']) {
      expect(existsSync(join(root, path))).toBe(false)
    }
    for (const path of ['.env', 'assets/main.js.map', 'images/photo.png']) {
      expect(existsSync(join(root, path))).toBe(true)
    }
    expect(() => assertSafeArtifact(root)).toThrow()
  })

  it('stops the actual deployment script before SSH when dist is unsafe', () => {
    const root = fixture({ 'dist/index.html': '<html></html>', 'dist/.env': 'private' })
    const scripts = fileURLToPath(new URL('../scripts/', import.meta.url))
    symlinkSync(scripts, join(root, 'scripts'))
    const result = spawnSync('bash', [join(scripts, 'deploy-sync.sh')], {
      cwd: root, encoding: 'utf8',
      env: { ...process.env, DEPLOY_HOST: '', DEPLOY_USER: '', DEPLOY_PATH: '' },
    })
    expect(result.status).not.toBe(0)
    expect(result.stderr).toContain('unsafe artifact')
    expect(result.stderr).toContain('.env: hidden file')
    expect(result.stderr).not.toContain('DEPLOY_HOST is required')
    expect(result.stderr).not.toContain('private')
  })
})
