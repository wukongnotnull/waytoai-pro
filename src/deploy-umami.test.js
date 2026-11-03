import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (rel) => readFileSync(resolve(root, rel), 'utf8')

describe('umami deploy assets', () => {
  it('compose pins umami+postgres and binds only localhost:3000', () => {
    const yml = read('deploy/umami/docker-compose.yml')
    expect(yml).toContain('ghcr.io/umami-software/umami:3.3.1')
    expect(yml).not.toContain('postgresql-latest')
    expect(yml).toContain('127.0.0.1:3000:3000')
    expect(yml).toContain('DATABASE_URL')
    expect(yml).toContain('APP_SECRET')
    expect(yml).toContain('DISABLE_TELEMETRY')
    expect(yml).toContain('mem_limit: 512m')
    expect(yml).not.toContain('/var/www/waytoai-pro')
  })

  it('nginx exposes analytics.waytoai.cn as a reverse proxy without access logs', () => {
    const conf = read('deploy/nginx/waytoai-pro.conf')
    expect(conf).toContain('server_name analytics.waytoai.cn;')
    expect(conf).toContain('proxy_pass http://127.0.0.1:3000')
    expect(conf).toMatch(/server_name analytics\.waytoai\.cn;[\s\S]*access_log off/)
  })

  it('keeps deploy/umami/.env out of git', () => {
    expect(read('.gitignore')).toContain('deploy/umami/.env')
  })

  it('documents cert-before-nginx, first-login, and no public share', () => {
    const readme = read('deploy/umami/README.md')
    expect(readme).toMatch(/password/i)
    expect(readme).toMatch(/public share|公开分享/i)
    expect(readme).toMatch(/IP|ip/)
    expect(readme).toContain('/home/ubuntu/umami')
    expect(readme).not.toContain('…/waytoai-pro/deploy/umami')
    expect(readme).toMatch(/certbot certonly[\s\S]*§1\.1|Issue the cert \*\*before\*\*/)
    expect(readme).toContain('before')
    expect(readme).toContain('recorder.js')
    expect(readme).toMatch(/回放|replay/i)
    expect(readme).toContain('0.15')
    expect(readme).toContain('moderate')
  })

  it('shares one PUBLIC_UMAMI_WEBSITE_ID across builds and promotion verification', () => {
    const yml = read('.github/workflows/ci-cd.yml')
    const hits = yml.match(/PUBLIC_UMAMI_WEBSITE_ID: \$\{\{ vars\.PUBLIC_UMAMI_WEBSITE_ID \}\}/g) || []
    expect(hits).toHaveLength(1)
    expect(yml.split('jobs:')[0]).toContain('PUBLIC_UMAMI_WEBSITE_ID: ${{ vars.PUBLIC_UMAMI_WEBSITE_ID }}')
  })
})
