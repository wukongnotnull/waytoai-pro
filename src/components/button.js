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
  const targetAttr = target ? ` target="${target}"` : ''
  return `<a href="${href}" class="${classes}"${targetAttr}>${label}</a>`
}
