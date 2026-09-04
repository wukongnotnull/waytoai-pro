import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const shell = readFileSync(resolve(here, 'ds/product-shell.css'), 'utf8')
const chrome = readFileSync(resolve(here, 'ds/skins/product-chrome.css'), 'utf8')
const vole = readFileSync(resolve(here, 'ds/skins/vole-landing.css'), 'utf8')
const imageInspirer = readFileSync(resolve(here, 'ds/skins/image-inspirer-landing.css'), 'utf8')

const faqBlock =
  shell.match(/\/\* =+[\s\S]*?FAQ[\s\S]*?(?=\/\* =+|\.doc-contact)/)?.[0] ?? shell

describe('ds FAQ accordion', () => {
  it('exposes a shared .ds-faq alias beside .doc-faq', () => {
    expect(shell).toMatch(/\.doc-faq\s+\w+,\s*\n\s*\.ds-faq\s+\w+/)
    expect(shell).toContain('.ds-faq summary')
    expect(shell).toContain('.doc-faq summary')
  })

  it('keeps FAQ summary at regular weight', () => {
    expect(shell).toMatch(/\.ds-faq summary[\s\S]*?font-weight:\s*var\(--fw-regular\)/)
  })

  it('does not force nowrap on FAQ summary', () => {
    expect(faqBlock).not.toMatch(/summary[^{]*\{[^}]*white-space:\s*nowrap/)
  })

  it('does not leave product-skin FAQ accordion rules after consolidation', () => {
    expect(chrome).not.toMatch(/\.cb-faq\s+details/)
    expect(vole).not.toMatch(/\.vl-faq-list\s+details/)
    expect(imageInspirer).not.toMatch(/\.ii-faq-list\s+details/)
  })

  it('keeps Chrono Bee support on .doc-faq (alias covers landings via .ds-faq)', async () => {
    const { chronobeeSupport } = await import('../i18n/zh-CN/chronobee-support.js')
    expect(chronobeeSupport.articleHtml).toContain('class="doc-faq"')
  })

  it('restores Image Inspirer title-to-list gap under .ii-faq', () => {
    expect(imageInspirer).toMatch(
      /\.ii-faq\s+\.ds-faq\s*\{[^}]*margin-top:\s*var\(--space-6\)/
    )
  })

  it('restores Chrono Bee / Qnoto first-item spacing on section.ds-faq', () => {
    expect(chrome).toMatch(
      /\.cb-section\.ds-faq\s+details:first-of-type\s*\{[^}]*margin-top:\s*var\(--space-5\)/
    )
  })

  it('keeps Vole landing FAQ answers uncapped', () => {
    expect(vole).toMatch(/\.vl-faq\s+\.ds-faq\s+details\s+p[\s\S]*?max-width:\s*none/)
  })

  it('does not force landing answer type onto support .doc-faq', () => {
    expect(shell).not.toMatch(
      /\.doc-faq details p,\s*\n\.doc-faq details ul,\s*\n\.doc-faq details ol,\s*\n\.ds-faq details p/
    )
    expect(shell).toMatch(/\.ds-faq details p[\s\S]*?font-size:\s*var\(--fs-para-xs\)/)
    expect(shell).toMatch(
      /\.doc-faq details p,\s*\n\.doc-faq details ul,\s*\n\.doc-faq details ol\s*\{[^}]*color:\s*var\(--text-muted\)[^}]*max-width:\s*38rem/
    )
  })
})
