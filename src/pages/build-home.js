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
import { brand, navLinks } from '../data/nav.js'
import { services } from '../data/services.js'
import { products } from '../data/products.js'
import { membershipSteps } from '../data/membership-steps.js'
import { stats } from '../data/stats.js'
import { techItems } from '../data/tech.js'
import { icpHtml, socialLinks } from '../data/social.js'

/** Pure HTML assembler for home — used by client mount and Vite prerender. */
export function buildHomeHtml() {
  const aboutInner = `
        <div class="container">
            <div class="row align-items-center">
                ${renderSectionHeader({
                  title: '关于AI之道',
                  subtitle: '专注人工智能技术学习与应用',
                })}
            </div>
            <div class="row align-items-center">
                <div class="col-lg-6">
                    <div class="about-content">
                        <h3>我们的使命</h3>
                        <p>畅学 AI ， <strong>AI之道</strong> 致力于为职场赋能。 </p>
                        <h3>我们的愿景</h3>
                        <p>成为职场精英的智能伙伴，掌控未来，从 <strong>AI之道</strong> 开始。</p>
                        <div class="stats-row">
                            ${stats.map(renderStatItem).join('\n')}
                        </div>
                    </div>
                </div>
                <div class="col-lg-6">
                    <div class="about-image">
                        <div class="tech-grid">
                            ${techItems.map((label) => renderTechItem({ label })).join('\n')}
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
                  title: '我们的服务',
                  subtitle: '全方位AI解决方案',
                  showDivider: true,
                })}
            </div>
            <div class="row">
                ${services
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
                  title: '核心产品',
                  subtitle: '创新AI产品矩阵',
                  showDivider: true,
                })}
            </div>
            <a class="chronobee-spotlight" href="/chronobee/">
                <div class="chronobee-spotlight-tape" aria-hidden="true">
                    <span class="cb-seg-a"></span>
                    <span class="cb-seg-b"></span>
                    <span class="cb-seg-c"></span>
                    <span class="cb-seg-d"></span>
                    <span class="cb-seg-b"></span>
                    <span class="cb-seg-e"></span>
                </div>
                <div class="chronobee-spotlight-copy">
                    <p class="chronobee-spotlight-kicker">新品</p>
                    <h3>Chrono Bee</h3>
                    <p>记录时间去向，复盘每一天。本地优先的跨端时间记录工具。</p>
                    <span class="chronobee-spotlight-cta">了解 Chrono Bee →</span>
                </div>
            </a>
            <div class="row">
                ${products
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
                  title: '成为会员',
                  subtitle: '如何成为官网会员',
                  showDivider: true,
                })}
            </div>
            <div class="row">
                <div class="col-lg-10 mx-auto">
                    <div class="membership-steps">
                        ${membershipSteps.map(renderStepCard).join('\n')}
                    </div>
                </div>
            </div>
            <div class="row mt-5">
                <div class="col-lg-4 text-center">
                    <i class="fab fa-weixin fa-2x mb-3"></i>
                    <h5>微信联系</h5>
                    <p>悟空非空也<br>vme99520</p>
                </div>
                <div class="col-lg-4 text-center">
                    <i class="fas fa-users fa-2x mb-3"></i>
                    <h5>会员群</h5>
                    <p>飞书端精英群<br>群友交流</p>
                </div>
                <div class="col-lg-4 text-center">
                    <i class="fas fa-crown fa-2x mb-3"></i>
                    <h5>会员权益</h5>
                    <p>全站内容访问<br>专属服务支持</p>
                </div>
            </div>
        </div>`

  return `
    ${renderNavbar({ brand, links: navLinks })}
    ${renderHero({
      titleHtml: '探索<span class="text-gradient">AI之道</span>',
      subtitle: '全网最强科普AI知识的专享网站',
      descriptionHtml:
        '<strong>悟空非空也</strong>的粉丝专享网站，帮助粉丝快速高效地学习和应用 AI 技术。',
      actions: [
        { variant: 'primary', href: '#contact', label: '成为会员', size: 'lg' },
        {
          variant: 'outline',
          href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
          label: '飞书端知识库',
          size: 'lg',
          target: '_blank',
        },
      ],
    })}
    ${renderSectionShell({ id: 'about', className: 'py-5', innerHtml: aboutInner })}
    ${renderSectionShell({ id: 'services', innerHtml: servicesInner })}
    ${renderSectionShell({ id: 'products', className: 'py-5', innerHtml: productsInner })}
    ${renderSectionShell({ id: 'contact', innerHtml: contactInner })}
    ${renderFooter({ icpHtml, socialLinks })}
`
}
