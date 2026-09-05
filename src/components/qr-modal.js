import { escapeAttr, escapeHtml } from './html.js'

export function renderQrModal({
  id,
  title,
  body,
  imageSrc,
  qrAlt,
  close = '关闭',
  imageWidth = 144,
  imageHeight = 144,
}) {
  const labelId = `${id}Label`
  return `<div class="modal fade" id="${escapeAttr(id)}" tabindex="-1" aria-labelledby="${escapeAttr(labelId)}" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="${escapeAttr(labelId)}">${escapeHtml(title)}</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="${escapeAttr(close)}"></button>
                </div>
                <div class="modal-body">
                     <p>${escapeHtml(body)}</p>
                     <img src="${escapeAttr(imageSrc)}" alt="${escapeAttr(qrAlt)}" width="${imageWidth}" height="${imageHeight}" loading="lazy">
                </div>
            </div>
        </div>
    </div>`
}
