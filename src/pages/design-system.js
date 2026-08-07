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

/* L1 原语色板 */
const palette = [
  ['--swatch-ivory-light', '浅阶 / 深色字'],
  ['--swatch-ivory-medium', '页面底'],
  ['--swatch-ivory-dark', '次级表面'],
  ['--swatch-oat', '暖色调底'],
  ['--swatch-manilla', '马尼拉黄'],
  ['--swatch-kraft', '牛皮纸棕'],
  ['--swatch-clay', '品牌主色'],
  ['--swatch-accent', '强调色'],
  ['--swatch-cloud-light', '表面 hover'],
  ['--swatch-cloud-medium', '弱化（深底）'],
  ['--swatch-slate-light', '弱化文字'],
  ['--swatch-slate-medium', '深色次表面'],
  ['--swatch-slate-dark', '主文字 / 深底'],
]

/* L2 语义层（随主题变化） */
const semantic = [
  ['--background', '区块底'],
  ['--surface', '次级表面'],
  ['--card', '卡片实底'],
  ['--text', '主文字'],
  ['--text-muted', '弱化文字'],
  ['--border', '描边'],
  ['--accent', '装饰强调'],
  ['--accent-strong', '文字可用强调'],
]

const themes = [
  ['theme-light', '浅色（默认）', 'ivory-medium 底 + slate 文字 · surface 为 ivory-dark'],
  ['theme-dark', '深色反转', 'slate 底 + ivory 文字 · 官网 #about 已挂'],
  ['theme-tinted', '暖色调', 'oat 底 + slate 文字 · 13.3:1'],
  ['theme-clay', '品牌色带', 'clay 底 + slate 文字 · 5.9:1（仅短文案）'],
]

const swatchGrid = (tokens) => `<div class="ds-swatch-grid">
    ${tokens
      .map(
        ([token, label]) => `<div class="ds-swatch">
      <div class="ds-swatch-color" style="background: var(${token})"></div>
      <div class="ds-swatch-meta">${token}<br>${label}</div>
    </div>`
      )
      .join('')}
  </div>`

const html = `
<section class="ds-section" id="tokens">
  <h2>Tokens</h2>
  <p>三层架构：L1 原语 → L2 语义（主题作用域）→ L3 组件契约。组件 CSS 只允许消费 L2 / L3。规格见 <code>docs/design-system.md</code> §2。</p>

  <h3 class="u-display-xs" style="margin-bottom:var(--space-4)">L1 · 原语色板 <code>--swatch-*</code></h3>
  ${swatchGrid(palette)}

  <h3 class="u-display-xs" style="margin:var(--space-8) 0 var(--space-4)">L2 · 语义层（当前浅色主题）</h3>
  ${swatchGrid(semantic)}
</section>

<section class="ds-section" id="themes">
  <h2>Themes</h2>
  <p>四个主题类，挂在任意容器上即可整段换肤。每块下方色带是该主题作用域内的 <code>--surface</code> / <code>--border</code> / <code>--accent</code>。</p>
  <div class="ds-theme-grid">
    ${themes
      .map(
        ([cls, name, note]) => `<div class="ds-theme-tile ${cls}">
      <h3>${escapeHtml(name)}</h3>
      <p>${escapeHtml(note)}</p>
      <div style="display:flex;gap:var(--space-2);margin-bottom:var(--space-4)">
        <span style="flex:1;height:1.5rem;border-radius:var(--radius-sm);background:var(--surface)"></span>
        <span style="flex:1;height:1.5rem;border-radius:var(--radius-sm);background:var(--border)"></span>
        <span style="flex:1;height:1.5rem;border-radius:var(--radius-sm);background:var(--accent)"></span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:var(--space-2)">
        ${renderButton({ variant: 'primary', href: '#themes', label: 'Primary' })}
        ${renderButton({ variant: 'outline', href: '#themes', label: 'Secondary' })}
      </div>
    </div>`
      )
      .join('')}
  </div>
</section>

<section class="ds-section" id="type">
  <h2>Typography</h2>
  <p>无衬线做标题（Inter），衬线做正文（Source Serif 4），等宽只做元数据（JetBrains Mono）。字号按角色分三族，不用通用尺码。</p>
  <div class="ds-type-sample"><div class="u-display-xxl">Display XXL · 44→72px</div></div>
  <div class="ds-type-sample"><div class="u-display-xl">Display XL · 40→64px</div></div>
  <div class="ds-type-sample"><div class="u-display-l">Display L · 36→48px</div></div>
  <div class="ds-type-sample"><div class="u-display-m">Display M · 28→32px</div></div>
  <div class="ds-type-sample"><div class="u-display-s">Display S · 24px</div></div>
  <div class="ds-type-sample"><p class="u-para-l u-measure-body">Paragraph L · 24px — 正文使用衬线体是刻意的选择，它让页面读起来像出版物而不是控制台。</p></div>
  <div class="ds-type-sample"><p class="u-para-m u-measure-body">Paragraph M · 20px（body 默认）— The quick brown fox jumps over the lazy dog。</p></div>
  <div class="ds-type-sample"><div class="u-detail-m">Detail M · 16px — UI 文字与按钮标签</div></div>
  <div class="ds-type-sample"><div class="u-detail-s u-muted">Detail S · 14px — 弱化说明文字</div></div>
  <div class="ds-type-sample"><div class="u-mono u-caps">Mono · uppercase 元数据</div></div>
</section>

<section class="ds-section" id="buttons">
  <h2>Buttons</h2>
  <p>一个 <code>.btn</code> 基础类 + 变体只重指 6 个 <code>--btn-*</code> 变量。变体不写任何视觉属性，所以并排必然等高。hover 只换颜色，无位移无阴影。</p>
  <div class="ds-specimen-row" style="align-items:center">
    ${renderButton({ variant: 'primary', href: '#buttons', label: '飞书端知识库', size: 'lg' })}
    ${renderButton({ variant: 'outline', href: '#buttons', label: '成为会员', size: 'lg' })}
  </div>
  <div class="ds-specimen-row" style="align-items:center">
    ${renderButton({ variant: 'primary', href: '#buttons', label: 'Primary' })}
    ${renderButton({ variant: 'outline', href: '#buttons', label: 'Secondary' })}
    ${renderButton({ variant: 'tertiary', href: '#buttons', label: 'Tertiary' })}
  </div>
</section>

<section class="ds-section" id="section-header">
  <h2>Section Header</h2>
  <p>分割装饰已从「渐变线 + 钻石图标」改为单条 <code>--border-hover</code> 细线。</p>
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
  <p>服务 / 产品卡统一紧凑纸卡片：内容区内边距 <code>--space-5</code>，字号不变，只收间距。会员步骤卡顶是 Mono 序号；关于区卡片挂在 <code>theme-dark</code> 上演示。</p>
  <div class="ds-card-grid">
    ${renderServiceCard(home.services.items[0])}
    ${renderProductCard(home.products.items[0])}
    ${renderStepCard(home.membership.steps[0])}
    ${renderStatItem(home.stats[0])}
    ${renderTechItem({ label: home.techItems[5] })}
  </div>
  <div class="theme-dark" style="margin-top:var(--space-8);padding:var(--space-6);border-radius:var(--radius-lg)">
    <p class="u-detail-s" style="margin:0 0 var(--space-4);opacity:.8">#about · theme-dark</p>
    <div class="about-content" style="max-width:28rem;margin:0 auto">
      <h3>${escapeHtml(home.about.missionTitle)}</h3>
      <p>${home.about.missionHtml}</p>
      <div class="tech-grid" style="margin-top:var(--space-5)">
        ${home.techItems.slice(0, 3).map((label) => renderTechItem({ label })).join('')}
      </div>
    </div>
  </div>
  <p class="u-detail-m" style="margin:var(--space-8) 0 var(--space-4)">Chrono Bee Spotlight（产品区入口）</p>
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
  <p>栅格沿用 Bootstrap。导航已改为实底 + 底部细线（原毛玻璃移除）；Hero 已移除浮动几何装饰与径向光晕。Showcase 固定 <code>zh-CN</code>。</p>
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
      innerHtml: '<div class="container"><p class="u-para-s mb-0">SectionShell 示例内容</p></div>',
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
  <p>路径式三语：<code>/</code>、<code>/zh-TW/</code>、<code>/en/</code>。本页不参与 locale 路由，仅展示切换器样式与文案目录约定。详见 <code>docs/design-system.md</code> §11。</p>
  <div class="ds-specimen-row" style="align-items:center;gap:var(--space-8)">
    <div>
      <p class="u-detail-xs u-muted mb-2">LangSwitcher（当前简）</p>
      ${langSwitcherHtml}
    </div>
    <div>
      <p class="u-detail-xs u-muted mb-2">LangSwitcher（当前 EN 样例）</p>
      ${renderLangSwitcher({
        locale: 'en',
        pathname: '/en/',
        labels: getHomeMessages('en').common.langSwitcher,
      })}
    </div>
  </div>
  <ul class="u-detail-s u-muted mt-3">
    <li>文案：<code>src/i18n/{zh-CN,zh-TW,en}/</code></li>
    <li>首页消息：<code>getHomeMessages(locale)</code>（不含 Chrono Bee 法律页）</li>
    <li>路径工具：<code>localePath</code> / <code>switchLocalePath</code></li>
  </ul>
</section>

<section class="ds-section" id="motion">
  <h2>Motion</h2>
  <p class="u-para-s u-measure-body">只动 <code>opacity</code> 与 <code>transform</code>。Hero 逐层 <code>fadeInUp</code> + <code>--ease-out-expo</code>；卡片进入视口时由 IntersectionObserver 添加 <code>.is-visible</code>。</p>
  <p class="u-para-s u-measure-body">进场动画默认<strong>不生效</strong>，只在 <code>prefers-reduced-motion: no-preference</code> 下才隐藏元素并播放——这样 <code>reduce</code> 用户看到的是静态可见内容，而不是被 <code>opacity: 0</code> 卡住的空白页。</p>
</section>
`

mount('#ds-root', html)
