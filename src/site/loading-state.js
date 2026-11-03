import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

function sourceFile(path) {
  const source = new URL(`../../${path}`, import.meta.url)
  // Astro relocates server render chunks; prerender still runs from the project root.
  return readFileSync(existsSync(source) ? source : resolve(process.cwd(), path), 'utf8')
}
const runtime = sourceFile('public/assets/loading-state.js')
const styles = sourceFile('src/styles/loading-state.css')

const messages = {
  'zh-CN': { loading: '正在加载…', retry: '重试' },
  'zh-TW': { loading: '正在載入…', retry: '重試' },
  en: { loading: 'Loading…', retry: 'Retry' },
}

export function renderLoadingPlaceholder(locale = 'zh-CN', kind = 'media') {
  const text = messages[locale] || messages.en
  const shape = kind === 'cards' ? 'cards' : 'media'
  const blocks = '<span class="loading-skeleton-block"></span>'.repeat(shape === 'cards' ? 6 : 1)
  return `<div class="loading-feedback loading-feedback--${shape}" data-loading-feedback><div class="loading-skeleton" aria-hidden="true">${blocks}</div><p class="loading-message" data-loading-message role="status" aria-live="polite">${text.loading}</p><button type="button" class="loading-retry" data-loading-retry hidden>${text.retry}</button></div>`
}

export function loadingHeadHtml() {
  return `<style data-loading-styles>${styles}</style><script data-loading-runtime>${runtime}</script><noscript><style>.loading-feedback{display:none!important}</style></noscript>`
}
