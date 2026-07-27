import { escapeAttr, escapeHtml } from './html.js'

const VARIANT_CLASS = {
  primary: 'btn-primary',
  outline: 'btn-outline-light',
}

export function renderButton({
  variant = 'primary',
  href = '#',
  label,
  size,
  target,
  className = '',
}) {
  const variantClass = VARIANT_CLASS[variant] ?? VARIANT_CLASS.primary
  const sizeClass = size ? `btn-${size}` : ''
  const classes = ['btn', variantClass, sizeClass, className].filter(Boolean).join(' ')
  const safeHref = escapeAttr(href)
  const safeLabel = escapeHtml(label)
  const safeClass = escapeAttr(classes)
  const targetAttrs = target
    ? ` target="${escapeAttr(target)}" rel="noopener noreferrer"`
    : ''
  return `<a href="${safeHref}" class="${safeClass}"${targetAttrs}>${safeLabel}</a>`
}
