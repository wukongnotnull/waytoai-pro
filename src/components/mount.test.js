// @vitest-environment jsdom
import 'bootstrap'
import { afterEach, describe, expect, it } from 'vitest'
import { renderNavbar } from './navbar.js'
import { mountIfNeeded } from './mount.js'

afterEach(() => {
  document.body.innerHTML = ''
})

describe('mountIfNeeded', () => {
  it('leaves prerendered markup in place', () => {
    document.body.innerHTML = '<div id="app"><nav class="navbar">prerendered</nav></div>'

    mountIfNeeded('#app', '<p>client remount</p>')

    expect(document.querySelector('#app').innerHTML).toContain('prerendered')
    expect(document.querySelector('#app').innerHTML).not.toContain('client remount')
  })

  it('fills an empty container', () => {
    document.body.innerHTML = '<div id="app"></div>'

    mountIfNeeded('#app', '<nav class="navbar">client</nav>')

    expect(document.querySelector('#app').innerHTML).toContain('client')
  })

  it('keeps the product submenu toggleable on prerendered markup', () => {
    document.body.innerHTML = `<div id="app">${renderNavbar({
      brand: 'AI',
      links: [
        {
          label: '产品',
          children: [{ href: '/qnoto/', label: 'Qnoto' }],
        },
      ],
    })}</div>`

    mountIfNeeded('#app', '<p>client remount</p>')
    document.querySelector('[data-bs-toggle="dropdown"]').click()

    expect(document.querySelector('#app').innerHTML).toContain('Qnoto')
    expect(document.querySelector('.dropdown-menu').classList.contains('show')).toBe(true)
  })
})

