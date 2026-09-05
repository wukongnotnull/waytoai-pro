import { escapeAttr, escapeHtml } from './html.js'
import { umamiEventAttr } from './umami-event.js'

const VARIANT_CLASS = {
  primary: 'btn-primary',
  outline: 'btn-outline-light',
  tertiary: 'btn-tertiary',
}

export function renderButton({
  variant = 'primary',
  href = '#',
  label,
  size,
  target,
  className = '',
  trackEvent,
}) {
  // Build-time only renderer: an unknown variant is a typo, so fail the build
  // instead of silently rendering a different button.
  if (!Object.hasOwn(VARIANT_CLASS, variant)) {
    throw new Error(
      `renderButton: unknown variant "${variant}" (expected ${Object.keys(VARIANT_CLASS).join(', ')})`
    )
  }
  const variantClass = VARIANT_CLASS[variant]
  const sizeClass = size ? `btn-${size}` : ''
  const classes = ['btn', variantClass, sizeClass, className].filter(Boolean).join(' ')
  const safeHref = escapeAttr(href)
  const safeLabel = escapeHtml(label)
  const safeClass = escapeAttr(classes)
  const targetAttrs = target
    ? ` target="${escapeAttr(target)}" rel="noopener noreferrer"`
    : ''
  return `<a href="${safeHref}" class="${safeClass}"${targetAttrs}${umamiEventAttr(trackEvent)}>${safeLabel}</a>`
}
