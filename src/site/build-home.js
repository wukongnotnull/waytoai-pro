import { escapeAttr, escapeHtml } from '../components/html.js'
import { renderNavbar } from '../components/navbar.js'
import { renderHero } from '../components/hero.js'
import { renderSectionHeader } from '../components/section-header.js'
import { renderSectionShell } from '../components/section-shell.js'
import { renderServiceCard } from '../components/service-card.js'
import { renderProductCard } from '../components/product-card.js'
import { renderProductSpotlight } from '../components/product-spotlight.js'
import { renderStepCard } from '../components/step-card.js'
import { renderStatItem } from '../components/stat-item.js'
import { renderTechItem } from '../components/tech-item.js'
import { renderFooter } from '../components/footer.js'
import { renderQrModal } from '../components/qr-modal.js'
import {
  homeHeroTrackEvent,
  homeProductCardTrackEvent,
  homeServiceTrackEvent,
  homeSpotlightTrackEvent,
} from '../components/umami-event.js'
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
          description: child.description,
          tone: child.tone,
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

/** Home body HTML. Astro layouts inject it at compile time. */
export function buildHomeHtml(locale = DEFAULT_LOCALE) {
  const { home, common } = getHomeMessages(locale)
  const navLinks = buildNavLinks(home, locale)
  const socialLinks = buildSocialLinks(home)
  const aboutInner = `
        <div class="container">
            ${renderSectionHeader({
              title: home.about.title,
              subtitle: home.about.subtitle,
            })}
            <div class="row align-items-center">
                <div class="col-lg-6">
                    <div class="about-content">
                        <div class="about-pillars">
                            <div class="about-pillar">
                                <h3>${home.about.missionTitle}</h3>
                                <p>${home.about.missionHtml}</p>
                            </div>
                            <div class="about-pillar">
                                <h3>${home.about.visionTitle}</h3>
                                <p>${home.about.visionHtml}</p>
                            </div>
                        </div>
                        <div class="stats-row">
                            ${home.stats.map(renderStatItem).join('\n')}
                        </div>
                    </div>
                </div>
                <div class="col-lg-6">
                    <div class="tech-grid">
                        ${home.techItems.map((label) => renderTechItem({ label })).join('\n')}
                    </div>
                </div>
            </div>
        </div>`

  const servicesInner = `
        <div class="container">
            ${renderSectionHeader({
              title: home.services.title,
              subtitle: home.services.subtitle,
              showDivider: true,
            })}
            <div class="row g-3">
                ${home.services.items
                  .map(
                    (service) => `<div class="col-lg-4 col-md-6">
                    ${renderServiceCard({ ...service, trackEvent: homeServiceTrackEvent(service) })}
                </div>`
                  )
                  .join('\n')}
            </div>
        </div>`

  const productsInner = `
        <div class="container">
            ${renderSectionHeader({
              title: home.products.title,
              subtitle: home.products.subtitle,
              showDivider: true,
            })}
            <div class="product-motion-controls">
                <button type="button" class="btn btn-tertiary product-motion-toggle" data-spotlight-toggle hidden aria-pressed="false" data-pause-label="${escapeAttr(home.products.motion.pause)}" data-play-label="${escapeAttr(home.products.motion.play)}">
                    <svg class="product-motion-pause" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5v10M13 5v10"/></svg>
                    <svg class="product-motion-play" viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 9 6-9 6Z"/></svg>
                    <span data-spotlight-toggle-label>${escapeHtml(home.products.motion.pause)}</span>
                </button>
            </div>
            <div class="product-spotlight-grid">
            ${home.products.spotlights
              .map((spotlight) =>
                renderProductSpotlight({
                  ...spotlight,
                  story: home.products.stories[spotlight.visual],
                  href: localePath(locale, spotlight.path),
                  trackEvent: homeSpotlightTrackEvent(spotlight.path),
                })
              )
              .join('\n')}
                ${home.products.items
                  .map((product) => renderProductCard({ ...product, trackEvent: homeProductCardTrackEvent(product) }, home.products.stories))
                  .join('\n')}
            </div>
        </div>`

  const contactInner = `
        <div class="container">
            ${renderSectionHeader({
              title: home.membership.title,
              subtitle: home.membership.subtitle,
              showDivider: true,
            })}
            <div class="membership-steps">
                ${home.membership.steps.map(renderStepCard).join('\n')}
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
      menuLabel: common.navMenu,
    })}
    ${renderHero({
      ...home.hero,
      actions: home.hero.actions.map((action) => ({
        ...action,
        trackEvent: homeHeroTrackEvent(action),
      })),
    })}
    ${renderSectionShell({ id: 'about', className: 'theme-dark', innerHtml: aboutInner })}
    ${renderSectionShell({ id: 'work', innerHtml: productsInner })}
    ${renderSectionShell({ id: 'services', innerHtml: servicesInner })}
    ${renderSectionShell({ id: 'contact', innerHtml: contactInner })}
    ${renderQrModal({
      id: 'qywxModal',
      locale,
      title: common.footer.qywxModalTitle,
      body: common.footer.qywxModalBody,
      imageSrc: '/image/qywx.webp',
      qrAlt: common.footer.qywxQrAlt,
      close: common.footer.close,
    })}
    ${renderFooter({
      locale,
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
