import Collapse from 'bootstrap/js/dist/collapse'
import Dropdown from 'bootstrap/js/dist/dropdown'
import Modal from 'bootstrap/js/dist/modal'

// Data-API registers on import. Keep the bindings live so Rollup cannot drop them.
void [Collapse, Dropdown, Modal]
import { initSite } from '../script.js'
import { initPortrait } from '../components/portrait/index.js'

export function initHome(backToTopLabel) {
  const label =
    backToTopLabel ?? document.getElementById('home-root')?.dataset.backToTop
  initSite({ backToTopLabel: label })
  initPortrait(document.querySelector('.hero-portrait'))
}
