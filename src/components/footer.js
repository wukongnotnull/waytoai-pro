import { escapeAttr } from './html.js'

function renderSocialLink(link) {
  if (link.modalTarget) {
    return `<a href="#" class="text-muted" title="${escapeAttr(link.title)}" data-bs-toggle="modal" data-bs-target="${escapeAttr(link.modalTarget)}"><i class="${escapeAttr(link.icon)}"></i></a>`
  }
  const targetAttrs = link.href.startsWith('http')
    ? ' target="_blank" rel="noopener noreferrer"'
    : ''
  return `<a href="${escapeAttr(link.href)}"${targetAttrs} class="text-muted" title="${escapeAttr(link.title)}"><i class="${escapeAttr(link.icon)}"></i></a>`
}

export function renderFooter({ icpHtml, socialLinks = [] }) {
  const social = socialLinks.map(renderSocialLink).join('\n                        ')
  return `<footer class="py-4">
        <div class="container">
            <div class="row align-items-center">
                <div class="col-lg-6">
                    <p style="margin-top: 12px;">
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
                    <h5 class="modal-title" id="wechatModalLabel">微信公众号</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body text-center">
                     <p class="mb-3">微信公众号：wukongnotnull</p>
                     <img src="/image/gzh.png" alt="微信公众号二维码" class="img-fluid">
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">关闭</button>
                </div>
            </div>
        </div>
    </div>`
}
