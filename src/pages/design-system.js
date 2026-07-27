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
import { brand, navLinks } from '../data/nav.js'
import { icpHtml, socialLinks } from '../data/social.js'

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
      title: '我们的服务',
      subtitle: '全方位AI解决方案',
      showDivider: true,
    })}
  </div>
</section>

<section class="ds-section" id="cards">
  <h2>Cards</h2>
  <div class="ds-card-grid">
    ${renderServiceCard({
      icon: 'fas fa-comments',
      title: '1v1 咨询答疑服务',
      description: '你可以和专家一对一地交流。',
    })}
    ${renderProductCard({
      icon: 'fas fa-database fa-3x',
      title: 'AI之道知识库',
      description: '粉丝专享知识库。',
      features: ['游客专区', '会员专区'],
    })}
    ${renderStepCard({
      step: 1,
      title: '第 1 步',
      contentHtml: '<p>阅读 <strong>官网会员</strong> 权益与须知。</p>',
    })}
    ${renderStatItem({ value: '100+', label: '成功项目' })}
    ${renderTechItem({ label: 'RAG' })}
  </div>
</section>

<section class="ds-section" id="layout">
  <h2>Layout</h2>
  <div class="ds-layout-demo">
    ${renderNavbar({ brand, links: navLinks })}
  </div>
  <div class="ds-layout-demo">
    ${renderHero({
      titleHtml: '探索<span class="text-gradient">AI之道</span>',
      subtitle: '全网最强科普AI知识的专享网站',
      descriptionHtml: '<strong>悟空非空也</strong>的粉丝专享网站。',
      actions: [
        {
          variant: 'primary',
          href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
          label: '飞书端知识库',
          size: 'lg',
          target: '_blank',
        },
        { variant: 'outline', href: '#contact', label: '成为会员', size: 'lg' },
      ],
    })}
  </div>
  <div class="ds-layout-demo">
    ${renderSectionShell({
      id: 'ds-demo-section',
      className: 'py-3',
      innerHtml: '<div class="container"><p class="mb-0">SectionShell 示例内容</p></div>',
    })}
  </div>
  <div class="ds-layout-demo">
    ${renderFooter({ icpHtml, socialLinks })}
  </div>
</section>

<section class="ds-section" id="motion">
  <h2>Motion</h2>
  <p>Hero 使用 <code>fadeInUp</code> + <code>--ease-out-expo</code>。卡片进入视口时由 IntersectionObserver 添加 <code>.is-visible</code>。按钮 hover 使用轻位移与强调阴影；primary 的 <code>::before</code> 必须 <code>z-index: -1</code>。</p>
</section>
`

mount('#ds-root', html)
