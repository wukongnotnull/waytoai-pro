import '../styles/ds-showcase.css'
import { mount } from '../components/mount.js'
import { renderButton } from '../components/button.js'
import { renderSectionHeader } from '../components/section-header.js'
import { renderServiceCard } from '../components/service-card.js'
import { renderProductCard } from '../components/product-card.js'
import { renderStepCard } from '../components/step-card.js'
import { renderStatItem } from '../components/stat-item.js'
import { renderTechItem } from '../components/tech-item.js'
import { renderNavbar } from '../components/navbar.js'
import { renderHero } from '../components/hero.js'
import { renderSectionShell } from '../components/section-shell.js'
import { renderFooter } from '../components/footer.js'
import { escapeAttr, escapeHtml } from '../components/html.js'
import { getHomeMessages } from '../i18n/get-home-messages.js'
import { renderLangSwitcher } from '../i18n/lang-switcher.js'
import { localePath } from '../i18n/paths.js'
import { icpHtml, socialLinkDefs } from '../data/social.js'

const { home, common } = getHomeMessages('zh-CN')

const navLinks = home.nav.map((link) => {
  if (Array.isArray(link.children)) {
    return {
      label: link.label,
      children: link.children.map((child) => ({
        label: child.label,
        href: localePath('zh-CN', child.path),
      })),
    }
  }
  return link
})

const socialLinks = socialLinkDefs.map((def) => ({
  ...def,
  title: home.socialTitles[def.titleKey],
}))

const langSwitcherHtml = renderLangSwitcher({
  locale: 'zh-CN',
  pathname: '/',
  labels: common.langSwitcher,
})

const spotlight = home.products.spotlight
const spotlightHref = localePath('zh-CN', spotlight.path)

const swatches = [
  ['--bg-primary', '主背景'],
  ['--bg-secondary', '次背景'],
  ['--accent', '强调'],
  ['--accent-dark', '强调深'],
  ['--text-primary', '主文字'],
  ['--text-secondary', '次文字'],
  ['--text-muted', '弱化'],
  ['--text-inverse', '反色文字'],
]

const html = `
<section class="ds-section" id="tokens">
  <h2>Tokens</h2>
  <p>来自 <code>_variables.css</code> 的核心色板。</p>
  <div class="ds-swatch-grid">
    ${swatches
      .map(
        ([token, label]) => `<div class="ds-swatch">
      <div class="ds-swatch-color" style="background: var(${token})"></div>
      <div class="ds-swatch-meta">${token}<br>${label}</div>
    </div>`
      )
      .join('')}
  </div>
</section>

<section class="ds-section" id="type">
  <h2>Typography</h2>
  <div class="ds-type-sample"><h1 class="hero-title" style="opacity:1;transform:none;animation:none">探索<span class="text-gradient">AI之道</span></h1></div>
  <div class="ds-type-sample"><h2 class="section-title">区块标题 Section Title</h2></div>
  <div class="ds-type-sample"><p class="section-subtitle" style="margin-bottom:0">区块副标题 Section Subtitle</p></div>
  <div class="ds-type-sample"><p>正文使用 Source Serif 4 / Noto Serif SC，颜色为 <code>--text-secondary</code>。</p></div>
  <div class="ds-type-sample"><code class="mono">等宽：JetBrains Mono</code></div>
</section>

<section class="ds-section" id="buttons">
  <h2>Buttons</h2>
  <p>真实 hover 可交互。Primary 遮罩不得盖住文字。</p>
  <div class="ds-specimen-row">
    ${renderButton({ variant: 'primary', href: '#', label: '飞书端知识库', size: 'lg' })}
    ${renderButton({ variant: 'outline', href: '#', label: '成为会员', size: 'lg' })}
  </div>
</section>

<section class="ds-section" id="section-header">
  <h2>Section Header</h2>
  <div class="row">
    ${renderSectionHeader({
      title: home.services.title,
      subtitle: home.services.subtitle,
      showDivider: true,
    })}
  </div>
</section>

<section class="ds-section" id="cards">
  <h2>Cards</h2>
  <div class="ds-card-grid">
    ${renderServiceCard(home.services.items[0])}
    ${renderProductCard(home.products.items[0])}
    ${renderStepCard(home.membership.steps[0])}
    ${renderStatItem(home.stats[0])}
    ${renderTechItem({ label: home.techItems[5] })}
  </div>
  <p class="mt-4 mb-2">Chrono Bee Spotlight（产品区入口）</p>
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
      <p class="chronobee-spotlight-kicker">${escapeHtml(spotlight.kicker)}</p>
      <h3>${escapeHtml(spotlight.title)}</h3>
      <p>${escapeHtml(spotlight.description)}</p>
      <span class="chronobee-spotlight-cta">${escapeHtml(spotlight.cta)}</span>
    </div>
  </a>
</section>

<section class="ds-section" id="layout">
  <h2>Layout</h2>
  <p>Navbar 含产品下拉与语言切换器样例（Showcase 固定 <code>zh-CN</code>）。</p>
  <div class="ds-layout-demo">
    ${renderNavbar({
      brand: home.brand,
      brandHref: localePath('zh-CN', '/'),
      links: navLinks,
      langSwitcherHtml,
    })}
  </div>
  <div class="ds-layout-demo">
    ${renderHero(home.hero)}
  </div>
  <div class="ds-layout-demo">
    ${renderSectionShell({
      id: 'ds-demo-section',
      className: 'py-3',
      innerHtml: '<div class="container"><p class="mb-0">SectionShell 示例内容</p></div>',
    })}
  </div>
  <div class="ds-layout-demo">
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
  </div>
</section>

<section class="ds-section" id="i18n">
  <h2>i18n</h2>
  <p>路径式三语：<code>/</code>、<code>/zh-TW/</code>、<code>/en/</code>。本页不参与 locale 路由，仅展示切换器样式与文案目录约定。详见 <code>docs/design-system.md</code> §8。</p>
  <div class="ds-specimen-row" style="align-items:center;gap:1.5rem;flex-wrap:wrap">
    <div>
      <p class="mb-2" style="color:var(--text-muted);font-size:var(--fs-sm)">LangSwitcher（当前简）</p>
      ${langSwitcherHtml}
    </div>
    <div>
      <p class="mb-2" style="color:var(--text-muted);font-size:var(--fs-sm)">LangSwitcher（当前 EN 样例）</p>
      ${renderLangSwitcher({
        locale: 'en',
        pathname: '/en/',
        labels: getHomeMessages('en').common.langSwitcher,
      })}
    </div>
  </div>
  <ul class="mt-3" style="color:var(--text-secondary);font-size:var(--fs-sm)">
    <li>文案：<code>src/i18n/{zh-CN,zh-TW,en}/</code></li>
    <li>首页消息：<code>getHomeMessages(locale)</code>（不含 Chrono Bee 法律页）</li>
    <li>路径工具：<code>localePath</code> / <code>switchLocalePath</code></li>
  </ul>
</section>

<section class="ds-section" id="motion">
  <h2>Motion</h2>
  <p>Hero 使用 <code>fadeInUp</code> + <code>--ease-out-expo</code>。卡片进入视口时由 IntersectionObserver 添加 <code>.is-visible</code>。按钮 hover 使用轻位移与强调阴影；primary 的 <code>::before</code> 必须 <code>z-index: -1</code>。</p>
</section>
`

mount('#ds-root', html)
