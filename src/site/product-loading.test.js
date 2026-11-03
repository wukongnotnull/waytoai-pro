import { describe, expect, it } from 'vitest'
import { JSDOM } from 'jsdom'
import { renderChronoBeeBody } from './chronobee/build-landing.js'
import { renderVoleBody } from './vole/build-landing.js'
import { renderQnotoBody } from './qnoto/build-landing.js'
import { renderBlockhoopsBody } from './blockhoops/build-landing.js'
import { renderSpiderTurretBody } from './spider-turret/build-landing.js'
import { renderQrModal } from '../components/qr-modal.js'

const doc = html => new JSDOM(html).window.document
for (const locale of ['zh-CN', 'zh-TW', 'en']) {
  describe(`local product loading in ${locale}`, () => {
    it.each([[renderChronoBeeBody, 2], [renderVoleBody, 3], [renderQnotoBody, 2]])('reserves only independently loading product images', (render, count) => {
      const d = doc(render(locale).html)
      expect(d.querySelectorAll('img[data-loading-image]')).toHaveLength(count)
      for (const image of d.querySelectorAll('img[data-loading-image]')) {
        const host = image.closest('[data-loading-image-host]')
        expect(host).not.toBeNull()
        expect(host.querySelector('[data-loading-feedback]')).not.toBeNull()
        expect(Number(image.getAttribute('width'))).toBeGreaterThan(0)
        expect(Number(image.getAttribute('height'))).toBeGreaterThan(0)
      }
      expect(d.querySelector('img[class$="logo"][data-loading-image], .vl-hero-mascot[data-loading-image]')).toBeNull()
      if (render === renderQnotoBody) {
        expect(d.querySelector('.qn-demo-mac > .loading-image > .qn-demo-photo')).not.toBeNull()
        expect(d.querySelector('.qn-demo-lcd > .loading-image > .qn-demo-wallpaper')).not.toBeNull()
        // Each image's feedback belongs below its independently usable sibling
        // layers, even though the feedback itself uses a positive z-index.
        expect(d.querySelector('.qn-demo-mac > .loading-image').style.isolation).toBe('isolate')
        expect(d.querySelector('.qn-demo-lcd > .loading-image').style.isolation).toBe('isolate')
      }
    })
    it.each([renderBlockhoopsBody, renderSpiderTurretBody])('confines 3D loading to its stage', render => {
      const d = doc(render(locale).html)
      const host = d.querySelector('[data-scene-loading-host]')
      expect(host).not.toBeNull()
      expect(host.querySelector('[data-loading-feedback]')).not.toBeNull()
      expect(host.querySelector('button:not([data-loading-retry])')).toBeNull()
      expect(d.querySelector('.scene-loading')).toBeNull()
    })
    it('keeps the QR resource and its retry within a reserved local square', () => {
      const d = doc(renderQrModal({id:'qr', title:'QR', body:'Scan', imageSrc:'/qr.webp', qrAlt:'QR code', locale}))
      const image = d.querySelector('img[data-loading-image]')
      expect(image).not.toBeNull()
      expect(image.closest('[data-loading-image-host]').querySelector('[data-loading-feedback]')).not.toBeNull()
      expect(d.querySelector('button[data-bs-dismiss]')).not.toBeNull()
    })
  })
}
