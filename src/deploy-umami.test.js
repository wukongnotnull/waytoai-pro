import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (rel) => readFileSync(resolve(root, rel), 'utf8')

describe('umami deploy assets', () => {
  it('compose pins umami+postgres and binds only localhost:3000', () => {
    const yml = read('deploy/umami/docker-compose.yml')
    expect(yml).toMatch(/umami-software\/umami:postgresql/)
    expect(yml).toContain('127.0.0.1:3000:3000')
    expect(yml).toContain('DATABASE_URL')
    expect(yml).toContain('APP_SECRET')
    expect(yml).not.toContain('/var/www/waytoai-pro')
  })

  it('nginx exposes analytics.waytoai.cn as a reverse proxy', () => {
    const conf = read('deploy/nginx/waytoai-pro.conf')
    expect(conf).toContain('server_name analytics.waytoai.cn;')
    expect(conf).toContain('proxy_pass http://127.0.0.1:3000')
  })

  it('keeps deploy/umami/.env out of git', () => {
    expect(read('.gitignore')).toContain('deploy/umami/.env')
  })

  it('documents first-login password change and no public share', () => {
    const readme = read('deploy/umami/README.md')
    expect(readme).toMatch(/password/i)
    expect(readme).toMatch(/public share|公开分享/i)
    expect(readme).toMatch(/IP|ip/)
  })
})
