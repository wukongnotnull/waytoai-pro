import { toSitemapXml } from '../seo/sitemap.js'

export function GET() {
  return new Response(toSitemapXml(), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
