import { renderNavbar } from '../components/navbar.js'
import { renderHero } from '../components/hero.js'
import { renderSectionHeader } from '../components/section-header.js'
import { renderSectionShell } from '../components/section-shell.js'
import { renderServiceCard } from '../components/service-card.js'
import { renderProductCard } from '../components/product-card.js'
import { renderStepCard } from '../components/step-card.js'
import { renderStatItem } from '../components/stat-item.js'
import { renderTechItem } from '../components/tech-item.js'
import { renderFooter } from '../components/footer.js'
import { escapeAttr, escapeHtml } from '../components/html.js'
import { getHomeMessages } from '../i18n/get-home-messages.js'
import { localePath } from '../i18n/paths.js'
import { renderLangSwitcher } from '../i18n/lang-switcher.js'
import { DEFAULT_LOCALE } from '../i18n/locales.js'
import { icpHtml, socialLinkDefs } from '../data/social.js'

function buildNavLinks(home, locale) {
  return home.nav.map((link) => {
    if (Array.isArray(link.children)) {
      return {
        label: link.label,
        children: link.children.map((child) => ({
          label: child.label,
          href: localePath(locale, child.path),
        })),
      }
    }
    return link
  })
}

function buildSocialLinks(home) {
  return socialLinkDefs.map((def) => ({
    ...def,
    title: home.socialTitles[def.titleKey],
  }))
}

/** Pure HTML assembler for home — used by client mount and Vite prerender. */
export function buildHomeHtml(locale = DEFAULT_LOCALE) {
  const { home, common } = getHomeMessages(locale)
  const navLinks = buildNavLinks(home, locale)
  const socialLinks = buildSocialLinks(home)
  const spotlightHref = localePath(locale, home.products.spotlight.path)

  const aboutInner = `
        <div class="container">
            <div class="row align-items-center">
                ${renderSectionHeader({
                  title: home.about.title,
                  subtitle: home.about.subtitle,
                })}
            </div>
            <div class="row align-items-center">
                <div class="col-lg-6">
                    <div class="about-content">
                        <h3>${home.about.missionTitle}</h3>
                        <p>${home.about.missionHtml}</p>
                        <h3>${home.about.visionTitle}</h3>
                        <p>${home.about.visionHtml}</p>
                        <div class="stats-row">
                            ${home.stats.map(renderStatItem).join('\n')}
                        </div>
                    </div>
                </div>
                <div class="col-lg-6">
                    <div class="about-image">
                        <div class="tech-grid">
                            ${home.techItems.map((label) => renderTechItem({ label })).join('\n')}
                        </div>
                    </div>
                </div>
            </div>
        </div>`

  const servicesInner = `
        <div class="services-glow"></div>
        <div class="container">
            <div class="row align-items-center">
                ${renderSectionHeader({
                  title: home.services.title,
                  subtitle: home.services.subtitle,
                  showDivider: true,
                })}
            </div>
            <div class="row">
                ${home.services.items
                  .map(
                    (service) => `<div class="col-lg-4 col-md-6 mb-4">
                    ${renderServiceCard(service)}
                </div>`
                  )
                  .join('\n')}
            </div>
        </div>`

  const productsInner = `
        <div class="container">
            <div class="row align-items-center">
                ${renderSectionHeader({
                  title: home.products.title,
                  subtitle: home.products.subtitle,
                  showDivider: true,
                })}
            </div>
            <a class="chronobee-spotlight" href="${escapeAttr(spotlightHref)}">
                <div class="chronobee-spotlight-tape" aria-hidden="true">
                    <span class="cb-seg-a"></span>
                    <span class="cb-seg-b"></span>
                    <span class="cb-seg-c"></span>
                    <span class="cb-seg-d"></span>
                    <span class="cb-seg-b"></span>
                    <span class="cb-seg-e"></span>
                </div>
                <div class="chronobee-spotlight-copy">
                    <p class="chronobee-spotlight-kicker">${escapeHtml(home.products.spotlight.kicker)}</p>
                    <h3>${escapeHtml(home.products.spotlight.title)}</h3>
                    <p>${escapeHtml(home.products.spotlight.description)}</p>
                    <span class="chronobee-spotlight-cta">${escapeHtml(home.products.spotlight.cta)}</span>
                </div>
            </a>
            <div class="row">
                ${home.products.items
                  .map(
                    (product) => `<div class="col-lg-4 mb-4">
                    ${renderProductCard(product)}
                </div>`
                  )
                  .join('\n')}
            </div>
        </div>`

  const contactInner = `
        <div class="contact-glow"></div>
        <div class="container">
            <div class="row align-items-center">
                ${renderSectionHeader({
                  title: home.membership.title,
                  subtitle: home.membership.subtitle,
                  showDivider: true,
                })}
            </div>
            <div class="row">
                <div class="col-lg-10 mx-auto">
                    <div class="membership-steps">
                        ${home.membership.steps.map(renderStepCard).join('\n')}
                    </div>
                </div>
            </div>
            <div class="row mt-5">
                ${home.membership.contacts
                  .map(
                    (c) => `<div class="col-lg-4 text-center">
                    <i class="${c.icon} fa-2x mb-3"></i>
                    <h5>${c.title}</h5>
                    <p>${c.lines.join('<br>')}</p>
                </div>`
                  )
                  .join('\n')}
            </div>
        </div>`

  return `
    ${renderNavbar({
      brand: home.brand,
      brandHref: localePath(locale, '/'),
      links: navLinks,
      langSwitcherHtml: renderLangSwitcher({
        locale,
        pathname: localePath(locale, '/'),
        labels: common.langSwitcher,
      }),
    })}
    ${renderHero(home.hero)}
    ${renderSectionShell({ id: 'about', className: 'py-5', innerHtml: aboutInner })}
    ${renderSectionShell({ id: 'services', innerHtml: servicesInner })}
    ${renderSectionShell({ id: 'products', className: 'py-5', innerHtml: productsInner })}
    ${renderSectionShell({ id: 'contact', innerHtml: contactInner })}
    ${renderFooter({
      icpHtml,
      socialLinks,
      modal: {
        title: common.footer.wechatModalTitle,
        body: common.footer.wechatModalBody,
        qrAlt: common.footer.wechatQrAlt,
        close: common.footer.close,
      },
    })}
`
}
