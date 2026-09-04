import { escapeAttr, escapeHtml } from './html.js'
import { renderIcon } from './icon.js'

/**
 * A social link's icon is the link's only content, so the icon — not a
 * `title` attribute, which assistive tech treats as a last-resort fallback —
 * has to carry the accessible name. An untitled link would be announced as
 * just "link", so fail the build rather than ship one.
 */
function renderSocialLink(link) {
  const title = typeof link.title === 'string' ? link.title.trim() : ''
  if (!title) {
    throw new Error(`renderFooter: social link ${link.href} has no title to name it`)
  }
  const icon = renderIcon(link.icon, { label: title })
  if (link.modalTarget) {
    return `<a href="#" class="text-muted" title="${escapeAttr(title)}" data-bs-toggle="modal" data-bs-target="${escapeAttr(link.modalTarget)}">${icon}</a>`
  }
  const targetAttrs = link.href.startsWith('http')
    ? ' target="_blank" rel="noopener noreferrer"'
    : ''
  return `<a href="${escapeAttr(link.href)}"${targetAttrs} class="text-muted" title="${escapeAttr(title)}">${icon}</a>`
}

export function renderFooter({
  icpHtml = '',
  socialLinks = [],
  privacy = null,
  modal = {
    title: '微信公众号',
    body: '微信公众号：wukongnotnull',
    qrAlt: '微信公众号二维码',
    close: '关闭',
  },
}) {
  const social = socialLinks.map(renderSocialLink).join('\n                        ')
  const privacyLink =
    privacy?.href && privacy?.label
      ? `<a href="${escapeAttr(privacy.href)}" class="text-muted text-decoration-none me-3">${escapeHtml(privacy.label)}</a>`
      : ''
  return `<footer class="py-4">
        <div class="container">
            <div class="row align-items-center">
                <div class="col-lg-6">
                    <p class="u-mt-3">
                        ${privacyLink}
                        ${icpHtml}
                    </p>
                </div>
                <div class="col-lg-6 text-end">
                    <div class="social-links">
                        ${social}
                    </div>
                </div>
            </div>
        </div>
    </footer>

    <div class="modal fade" id="wechatModal" tabindex="-1" aria-labelledby="wechatModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="wechatModalLabel">${escapeHtml(modal.title)}</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="${escapeAttr(modal.close)}"></button>
                </div>
                <div class="modal-body">
                     <p>${escapeHtml(modal.body)}</p>
                     <img src="/image/gzh.webp" alt="${escapeAttr(modal.qrAlt)}" width="144" height="144" loading="lazy">
                </div>
            </div>
        </div>
    </div>`
}
