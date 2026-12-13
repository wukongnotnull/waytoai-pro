import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { buildChronoBeeLanding } from './site/chronobee/build-landing.js'
import { buildImageInspirerLanding } from './site/image-inspirer/build-landing.js'
import { buildNiukxLanding } from './site/niukx/build-landing.js'
import { buildQnotoLanding } from './site/qnoto/build-landing.js'
import { buildVoleLanding } from './site/vole/build-landing.js'
import { ANALYTICS_ORIGIN } from './site/analytics.js'
import { buildWukongCodeLanding } from './site/wukong-code/build-landing.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (rel) => readFileSync(resolve(root, rel), 'utf8')

const vhost = read('deploy/nginx/waytoai-pro.conf')
const deployDoc = read('docs/deploy.md')

/** Features this static marketing site never needs. clipboard-write is omitted
 *  on purpose: Image Inspirer and Vole copy install commands with the Clipboard
 *  API. */
export const DENIED_PERMISSIONS = [
  'accelerometer',
  'ambient-light-sensor',
  'autoplay',
  'bluetooth',
  'browsing-topics',
  'camera',
  'clipboard-read',
  'display-capture',
  'encrypted-media',
  'fullscreen',
  'geolocation',
  'gyroscope',
  'hid',
  'identity-credentials-get',
  'idle-detection',
  'interest-cohort',
  'magnetometer',
  'microphone',
  'midi',
  'payment',
  'picture-in-picture',
  'publickey-credentials-create',
  'publickey-credentials-get',
  'screen-wake-lock',
  'serial',
  'sync-xhr',
  'usb',
  'web-share',
  'window-management',
  'xr-spatial-tracking',
]

/** Allowed for this origin only, so native <video> controls can go fullscreen
 *  or picture-in-picture (wukong-animation demo films). */
const SELF_ALLOWED = ['fullscreen', 'picture-in-picture']

export const PERMISSIONS_POLICY = DENIED_PERMISSIONS.map((name) => `${name}=${SELF_ALLOWED.includes(name) ? '(self)' : '()'}`).join(', ')

/** Directives that do not require a nonce/hash refactor of inline scripts or
 *  style attributes. script-src / style-src / default-src stay unset. */
export const CSP_DIRECTIVES = {
  'frame-ancestors': "'self' https://analytics.waytoai.cn",
  'object-src': "'none'",
  'base-uri': "'self'",
  'form-action': "'self'",
  'img-src': "'self' data:",
  'font-src': "'self'",
  'connect-src': "'self' https://analytics.waytoai.cn",
  'frame-src': "'none'",
  'worker-src': "'none'",
  'media-src': "'self'",
}

function braceBlock(source, openAt) {
  let depth = 0
  for (let i = openAt; i < source.length; i += 1) {
    if (source[i] === '{') depth += 1
    else if (source[i] === '}') {
      depth -= 1
      if (depth === 0) return source.slice(openAt + 1, i)
    }
  }
  throw new Error('unclosed nginx block')
}

/** The :443 apex vhost — not the :80 redirect server, which also has location /. */
function apexHttpsServer(conf) {
  const nameAt = conf.indexOf('server_name waytoai.cn;')
  if (nameAt < 0) throw new Error('apex server_name waytoai.cn not found')
  const start = conf.lastIndexOf('server {', nameAt)
  if (start < 0) throw new Error('apex server block not found')
  return braceBlock(conf, conf.indexOf('{', start))
}

function locationBlock(conf, prefix) {
  const server = apexHttpsServer(conf)
  const start = server.search(new RegExp(`location ${prefix.replace('/', '\\/')} \\{`))
  if (start < 0) throw new Error(`location ${prefix} not found on the apex vhost`)
  return braceBlock(server, server.indexOf('{', start))
}

function addHeaders(block) {
  const headers = {}
  const quoted = [...block.matchAll(/add_header\s+(\S+)\s+"([^"]*)"\s*;/g)]
  for (const match of quoted) headers[match[1]] = match[2]
  const bare = [...block.matchAll(/add_header\s+(\S+)\s+([^\s";]+)\s*;/g)]
  for (const match of bare) {
    if (!(match[1] in headers)) headers[match[1]] = match[2]
  }
  return headers
}

function parseCsp(value) {
  const directives = {}
  for (const part of value.split(';')) {
    const trimmed = part.trim()
    if (!trimmed) continue
    const [name, ...rest] = trimmed.split(/\s+/)
    directives[name] = rest.join(' ')
  }
  return directives
}

function securityHeaders(prefix) {
  return addHeaders(locationBlock(vhost, prefix))
}

const FIRST_PARTY_URL = /^(?:\/|https:\/\/waytoai\.cn\/|[\w./-]+$)/
const EXTERNAL_HOST = /https?:\/\/(?!waytoai\.cn(?:\/|"|'|$))[^"' \s]+/i

function executableScripts(html) {
  return [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter((match) => {
    const attrs = match[1]
    const type = attrs.match(/\btype\s*=\s*["']([^"']+)["']/i)?.[1]
    return !type || /^(?:module|text\/javascript|application\/javascript)$/i.test(type)
  })
}

function stylesheetHrefs(html) {
  return [...html.matchAll(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi)].map((match) => {
    const href = match[0].match(/\bhref=["']([^"']+)["']/i)?.[1]
    if (!href) throw new Error(`stylesheet without href: ${match[0]}`)
    return href
  })
}

function scriptSrcs(html) {
  return executableScripts(html)
    .map((match) => match[1].match(/\bsrc=["']([^"']+)["']/i)?.[1])
    .filter(Boolean)
}

describe('nginx wukong-animation media', () => {
  const server = apexHttpsServer(vhost)
  const at = server.indexOf('location ^~ /media/wukong-animation/ {')
  const block = at < 0 ? '' : braceBlock(server, server.indexOf('{', at))
  it('serves only videos/*.mp4 and posters/*.jpg from the directory outside the site', () => {
    expect(block).toContain('alias /var/www/waytoai-media/wukong-animation/$1/$2;')
    expect(block).toContain('location ~ ^/media/wukong-animation/(videos|posters)/([a-z0-9-]+\\.(?:mp4|jpg))$ {')
    expect(block).toMatch(/return 404;\s*$/)
    expect(block).toContain('add_header Cache-Control "public, max-age=86400";')
    expect(block).toContain('add_header X-Content-Type-Options nosniff;')
  })
})

describe('nginx 404 handling', () => {
  it('serves the Astro 404 page instead of the default stub', () => {
    expect(apexHttpsServer(vhost)).toContain('error_page 404 /404.html;')
  })
})

describe('nginx text encoding', () => {
  it('declares UTF-8 on the existing static location serving Motion Prompt text', () => {
    expect(locationBlock(vhost, '/')).toMatch(/\bcharset\s+utf-8\s*;/)
  })
})

describe('nginx security headers on location / and /assets/', () => {
  const htmlHeaders = securityHeaders('/')
  const assetHeaders = securityHeaders('/assets/')

  it('keeps the headers shipped with deploy hardening', () => {
    for (const headers of [htmlHeaders, assetHeaders]) {
      expect(headers['X-Content-Type-Options']).toBe('nosniff')
      expect(headers['Referrer-Policy']).toBe('strict-origin-when-cross-origin')
      expect(headers['Strict-Transport-Security']).toBe(
        'max-age=31536000; includeSubDomains',
      )
    }
  })

  it('sets the same Permissions-Policy on both locations', () => {
    expect(htmlHeaders['Permissions-Policy']).toBe(PERMISSIONS_POLICY)
    expect(assetHeaders['Permissions-Policy']).toBe(PERMISSIONS_POLICY)
    expect(PERMISSIONS_POLICY).toContain('camera=()')
    expect(PERMISSIONS_POLICY).toContain('geolocation=()')
    expect(PERMISSIONS_POLICY).toContain('microphone=()')
    expect(PERMISSIONS_POLICY).toContain('payment=()')
    expect(PERMISSIONS_POLICY).toContain('usb=()')
    expect(PERMISSIONS_POLICY).toContain('interest-cohort=()')
    expect(PERMISSIONS_POLICY).toContain('browsing-topics=()')
    expect(PERMISSIONS_POLICY).not.toContain('clipboard-write')
  })

  it('strengthens CSP without default-src or script/style hashes', () => {
    for (const headers of [htmlHeaders, assetHeaders]) {
      const csp = parseCsp(headers['Content-Security-Policy'] ?? '')
      for (const [name, value] of Object.entries(CSP_DIRECTIVES)) {
        const mapped = headers === htmlHeaders && { 'frame-src': '$motion_prompt_frames', 'font-src': '$motion_prompt_fonts' }[name]
        expect(csp[name], name).toBe(mapped || value)
      }
      expect(csp['default-src']).toBeUndefined()
      expect(csp['script-src']).toBeUndefined()
      expect(csp['style-src']).toBeUndefined()
    }
  })
})

describe('docs/deploy.md §1.1 lists the headers the next apply must install', () => {
  it('names Permissions-Policy and the extra CSP directives', () => {
    expect(deployDoc).toContain('Permissions-Policy')
    expect(deployDoc).toContain("object-src 'none'")
    expect(deployDoc).toContain("img-src 'self' data:")
    expect(deployDoc).toContain("font-src 'self'")
    expect(deployDoc).toContain("base-uri 'self'")
    expect(deployDoc).toContain("form-action 'self'")
    expect(deployDoc).toContain("connect-src 'self' https://analytics.waytoai.cn")
    expect(deployDoc).toContain("frame-ancestors 'self' https://analytics.waytoai.cn")
  })
})

describe('measured page markup stays compatible with the CSP we can ship', () => {
  const pages = {
    home: read('src/pages/index.astro'),
    designSystem: read('src/dev/design-system.astro'),
    imageInspirer: buildImageInspirerLanding('zh-CN'),
    niukx: buildNiukxLanding('zh-CN'),
    vole: buildVoleLanding('zh-CN'),
    chronobee: buildChronoBeeLanding('zh-CN'),
    qnoto: buildQnotoLanding('zh-CN'),
    wukongCode: buildWukongCodeLanding('zh-CN'),
  }

  it('loads stylesheets and classic scripts from first-party URLs only', () => {
    const astroSources = new Set(['home', 'designSystem'])
    for (const [name, html] of Object.entries(pages)) {
      if (astroSources.has(name)) continue
      for (const href of stylesheetHrefs(html)) {
        expect(href, `${name} stylesheet ${href}`).toMatch(FIRST_PARTY_URL)
        expect(href, `${name} stylesheet ${href}`).not.toMatch(EXTERNAL_HOST)
      }
      for (const src of scriptSrcs(html)) {
        expect(src, `${name} script ${src}`).toMatch(FIRST_PARTY_URL)
        expect(src, `${name} script ${src}`).not.toMatch(EXTERNAL_HOST)
      }
    }
  })

  it('Astro document shells load styles through assetUrl, not a CDN', () => {
    const shells = [
      'src/layouts/BaseLayout.astro',
      'src/layouts/HomeLayout.astro',
      'src/layouts/ProductLayout.astro',
      'src/dev/design-system.astro',
    ]
    for (const rel of shells) {
      const html = read(rel)
      const withoutAnalytics = html.split(ANALYTICS_ORIGIN).join('')
      expect(html, rel).toContain('assetUrl(')
      expect(withoutAnalytics, rel).not.toMatch(EXTERNAL_HOST)
      expect(html, rel).not.toContain('fonts.googleapis.com')
    }
  })

  it('BaseLayout wires the analytics loader module', () => {
    const html = read('src/layouts/BaseLayout.astro')
    expect(html).toContain("from '../site/analytics.js'")
    expect(html).toContain('analyticsLoaderHtml')
    expect(html).toContain('PUBLIC_UMAMI_WEBSITE_ID')
  })

  it('allows analytics.waytoai.cn as the approved metrics origin constant', () => {
    expect(ANALYTICS_ORIGIN).toBe('https://analytics.waytoai.cn')
    expect(new RegExp(String.raw`https://analytics\.waytoai\.cn`).test(`${ANALYTICS_ORIGIN}/script.js`)).toBe(true)
  })

  it('still uses inline executable scripts and style attributes', () => {
    const inlinePages = ['imageInspirer', 'niukx', 'vole', 'chronobee', 'qnoto', 'wukongCode']
    for (const name of inlinePages) {
      const inline = executableScripts(pages[name]).filter(
        (match) => !/\bsrc=/.test(match[1]) && match[2].trim().length > 0,
      )
      expect(inline.length, name).toBeGreaterThan(0)
    }
    expect(read('src/site/home-client.js')).not.toMatch(/<script(?![^>]*src=)[^>]*>/)
    expect(read('src/pages/index.astro')).not.toContain('bootstrap.bundle.min.js')
    expect(buildNiukxLanding('zh-CN') + buildVoleLanding('zh-CN')).toContain(
      'navigator.clipboard',
    )
    expect(read('src/components/footer.js')).toContain('class="u-mt-3"')
    expect(read('src/components/footer.js')).not.toContain('style="margin-top: 12px;"')
    expect(read('src/i18n/zh-CN/home.js')).toContain('style="color: #0071e3;')
    expect(read('src/site/design-system.js')).toMatch(/style="/)
  })

  it('keeps WeChat QR images and Bootstrap hooks on first-party markup', () => {
    expect(read('src/components/footer.js')).toContain("imageSrc: '/image/gzh.webp'")
    expect(read('src/i18n/zh-CN/home.js')).toContain('src="/image/qywx.webp"')
    expect(read('src/components/navbar.js')).toContain('data-bs-toggle="collapse"')
    expect(read('src/components/navbar.js')).toContain('data-bs-toggle="dropdown"')
    expect(read('src/components/footer.js')).toContain('data-bs-toggle="modal"')
  })
})

describe('Motion Prompt CSP path boundaries', () => {
  function mapped(name, uri) {
    const start = vhost.indexOf(`map $request_uri $${name}`)
    if (start < 0) return undefined
    const body = braceBlock(vhost, vhost.indexOf('{', start))
    for (const [, pattern, value] of body.matchAll(/~(\S+)\s+"([^"]+)";/g)) {
      if (new RegExp(pattern).test(uri)) return value
    }
    return body.match(/default\s+"([^"]+)";/)?.[1]
  }
  const frames = 'https://waytoai.cn/motion-prompt/lucian/previews/ https://waytoai.cn/motion-prompt/components/previews/'
  it('allows both preview directories on exact three-language gallery documents', () => {
    for (const prefix of ['', '/en', '/zh-TW']) for (const tail of ['', '?q=files', '/index.html', '/index.html?q=files']) {
      expect(mapped('motion_prompt_frames', `${prefix}/motion-prompt${tail}`)).toBe(frames)
    }
  })
  it('keeps frames denied on non-gallery and lookalike paths', () => {
    for (const path of ['/', '/chronobee', '/motion-prompt-extra', '/motion-prompt/other.html', '/en/motion-prompt/sub', '/motion-prompt/index.html/extra', '/motion-prompt/components/preview.css', '/motion-prompt/components/previews/velora--file-drop.html']) {
      expect(mapped('motion_prompt_frames', path), path).toBe("'none'")
    }
  })
  it('permits embedded fonts only on component preview HTML, including interactive queries', () => {
    for (const suffix of ['', '?interactive=1']) expect(mapped('motion_prompt_fonts', '/motion-prompt/components/previews/velora--file-drop.html'+suffix)).toBe("'self' data:")
    for (const path of ['/', '/motion-prompt', '/en/motion-prompt', '/motion-prompt/components/preview.css', '/motion-prompt/lucian/previews/201.html', '/motion-prompt/components/previews-extra/a.html', '/motion-prompt/components/previews/a.html/extra', '/motion-prompt/components/previews/a.html.js']) {
      expect(mapped('motion_prompt_fonts', path), path).toBe("'self'")
    }
    expect(parseCsp(securityHeaders('/')['Content-Security-Policy'])['font-src']).toBe('$motion_prompt_fonts')
    expect(parseCsp(securityHeaders('/assets/')['Content-Security-Policy'])['font-src']).toBe("'self'")
  })
})
