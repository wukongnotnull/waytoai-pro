import { translateSpiderText } from './messages.js'

export function showFailure(root, message) {
  root.dataset.ready = 'false'
  root.querySelector('.scene-loading')?.remove()
  const stage = root.querySelector('#stage')
  let notice = stage.querySelector('.gl-error')
  if (!notice) {
    notice = document.createElement('p')
    notice.className = 'gl-error'
    notice.setAttribute('role', 'status')
    stage.append(notice)
  }
  notice.textContent = translateSpiderText(root.dataset.locale, message)
  root.querySelectorAll('button, #dial').forEach(control => {
    if (control.id === 'manualBtn' || control.closest('#spiderManual')) return
    control.setAttribute('aria-disabled', 'true')
    if (control.tagName === 'BUTTON') control.disabled = true
    else control.setAttribute('tabindex', '-1')
  })
}
