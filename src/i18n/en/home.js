export const home = {
  meta: {
    title: 'WayToAI — AI learning for fans | by WuKongNotNull',
    description:
      'Fan-focused AI learning and membership from WuKongNotNull, plus Chrono Bee for time tracking.',
  },
  brand: 'WayToAI',
  nav: [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    {
      label: 'Products',
      children: [
        {
          path: '/chronobee/',
          label: 'Chrono Bee',
          description: 'Time tracking & review',
          tone: 'chrono',
        },
        {
          path: '/vole/',
          label: 'Vole CLI',
          description: 'macOS cleanup CLI',
          tone: 'vole',
        },
        {
          path: '/vole-macos/',
          label: 'Vole macOS App',
          description: 'Cleanup you can see',
          tone: 'vole',
        },
        {
          path: '/wukong-code/',
          label: 'Wukong Code',
          description: 'Engineering workflow for coding agents',
          tone: 'wukong',
        },
      ],
    },
    { href: '#contact', label: 'Membership' },
  ],
  hero: {
    titleHtml: 'Explore <span class="text-gradient">WayToAI</span>',
    subtitle: 'A premium site for learning and applying AI',
    descriptionHtml:
      '<strong>WuKongNotNull</strong>’s fan-exclusive site to learn and apply AI faster.',
    actions: [
      { variant: 'primary', href: '#contact', label: 'Become a Member', size: 'lg' },
      {
        variant: 'outline',
        href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
        label: 'Feishu Knowledge Base',
        size: 'lg',
        target: '_blank',
      },
    ],
  },
  about: {
    title: 'About WayToAI',
    subtitle: 'Focused on learning and applying AI',
    missionTitle: 'Our Mission',
    missionHtml: 'Master AI — <strong>WayToAI</strong> empowers your career.',
    visionTitle: 'Our Vision',
    visionHtml:
      'Be the intelligent partner for professionals — own the future, start with <strong>WayToAI</strong>.',
  },
  stats: [
    { value: '100+', label: 'Projects' },
    { value: '50+', label: 'Partners' },
    { value: '15+ yrs', label: 'Experience' },
  ],
  techItems: ['AGI', 'LLM', 'Agents', 'AI Coding', 'AI Education', 'Custom AI'],
  services: {
    title: 'Our Services',
    subtitle: 'End-to-end AI solutions',
    items: [
      {
        icon: 'fas fa-comments',
        title: '1-on-1 consulting',
        description:
          'Talk one-on-one with experts to solve problems you hit while learning or applying AI.',
      },
      {
        icon: 'fas fa-users',
        title: 'Private Feishu community',
        description:
          'Join a group of AI enthusiasts to discuss, share experience, and learn together.',
      },
      {
        icon: 'fas fa-user-shield',
        title: 'Guest & member zones',
        description:
          'An AI learning library with free and paid courses, docs, and case studies for systematic learning.',
      },
      {
        icon: 'fas fa-newspaper',
        title: 'Latest AI news',
        description:
          'We regularly update AI industry news so you stay on top of trends and developments.',
      },
      {
        icon: 'fas fa-graduation-cap',
        title: 'AI foundations',
        description:
          'Clear beginner-friendly courses covering core AI concepts and practical applications.',
      },
      {
        icon: 'fas fa-chalkboard-teacher',
        title: 'Career-focused teaching',
        description:
          'Industry practitioners share real AI workflows to help you plan and grow your career.',
      },
    ],
  },
  products: {
    title: 'Core Products',
    subtitle: 'An innovative AI product lineup',
    spotlights: [
      {
        kicker: 'New',
        title: 'Chrono Bee',
        description:
          'See where your time goes. Review every day. A local-first, cross-device time tracker.',
        cta: 'Learn about Chrono Bee →',
        path: '/chronobee/',
        visual: 'tape',
      },
      {
        kicker: 'New',
        title: 'Vole CLI',
        description:
          'See what would be removed before you act. macOS cleanup, recoverable by default.',
        cta: 'Learn about Vole CLI →',
        path: '/vole/',
        visual: 'plan-apply',
      },
      {
        kicker: 'New',
        title: 'Vole macOS App',
        description: 'Preview, select, Trash by default. Cleanup you can see.',
        cta: 'Learn about Vole macOS App →',
        path: '/vole-macos/',
        visual: 'preview-select',
      },
      {
        kicker: 'New',
        title: 'Wukong Code',
        description:
          'Guide coding agents through design, TDD, review, and verification for reliable software delivery.',
        cta: 'Learn about Wukong Code →',
        path: '/wukong-code/',
        visual: 'engineering-pipeline',
      },
    ],
    items: [
      {
        icon: 'fas fa-database fa-3x',
        title: 'WayToAI Knowledge Base',
        description: 'A fan-exclusive knowledge base for AI / AGI literacy.',
        features: ['Guest zone', 'Member zone', 'More zones'],
      },
      {
        icon: 'fas fa-robot fa-3x',
        title: 'WayToAI Assistant',
        description: 'Companion assistant for smart search and AI explainers.',
        features: ['Latest AI news', 'Search knowledge base', 'Smart summaries'],
      },
      {
        icon: 'fas fa-users fa-3x',
        title: 'WayToAI Community',
        description: 'Discuss frontier AI, industry use cases, and trends together.',
        features: ['Feishu group', '1-on-1 Q&A'],
      },
    ],
  },
  membership: {
    title: 'Become a Member',
    subtitle: 'How to join',
    steps: [
      {
        step: 1,
        contentHtml: `<p>Open this <a href="https://codecity.feishu.cn/wiki/HYjHwRBg2ibgt1kmpEOcscWYnLb" target="_blank" style="color: #0071e3; text-decoration: none;">link</a> and read the <strong>site membership</strong> benefits and terms.</p>`,
      },
      {
        step: 2,
        contentHtml: `<p class="qrcode-copy">WeChat ID: <span class="qrcode-id">vme99520</span>, scan to add, remark: <strong>paid membership</strong>.</p>
                                    <img src="/image/qywx.webp" alt="WeChat QR code" width="104" height="104">`,
      },
      {
        step: 3,
        contentHtml: `<p>After becoming friends with <strong>WuKongNotNull</strong>, you’ll be invited to the <strong>Feishu member group</strong>. Once you’re in, <strong>full member access</strong> is enabled automatically.</p>`,
      },
      {
        step: 4,
        contentHtml: `<p>Welcome aboard — enjoy full site content and services, and start your <strong>AI learning journey</strong>.</p>`,
      },
    ],
    contacts: [
      { icon: 'fab fa-weixin', title: 'WeChat', lines: ['WuKongNotNull', 'vme99520'] },
      { icon: 'fas fa-users', title: 'Member group', lines: ['Feishu elite group', 'Peer discussion'] },
      { icon: 'fas fa-crown', title: 'Member benefits', lines: ['Full site access', 'Dedicated support'] },
    ],
  },
  socialTitles: {
    wechat: 'WeChat Official Account',
    douyin: 'Douyin',
    xiaohongshu: 'Xiaohongshu',
    bilibili: 'Bilibili',
    github: 'GitHub',
    youtube: 'YouTube',
    zhihu: 'Zhihu',
    twitter: 'X',
  },
}
