export const home = {
  meta: {
    title: 'WayToAI — AI learning and products for fans | by WuKongNotNull',
    description:
      'Fan-focused AI learning and membership from WuKongNotNull, plus Qnoto, Chrono Bee, Vole, Wukong Code, Image Inspirer, NiukX, Pangu Distill, and Wukong Git Graph',
  },
  brand: 'WayToAI',
  nav: [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    {
      label: 'Products',
      children: [
        {"path": "/wukong-git-graph/", "label": "Wukong Git Graph", "description": "A read-only Git graph for AI coding", "tone": "git-graph"},
        {
          path: '/qnoto/',
          label: 'Qnoto',
          description: 'Jot it down, Fast',
          tone: 'qnoto',
        },
        {
          path: '/chronobee/',
          label: 'Chrono Bee',
          description: 'Time tracking & review',
          tone: 'chrono',
        },
        {
          path: '/vole/',
          label: 'Vole',
          description: 'macOS cleanup: CLI and App',
          tone: 'vole',
        },
        {
          path: '/wukong-code/',
          label: 'Wukong Code',
          description: 'Engineering workflow for coding agents',
          tone: 'wukong',
        },
        {
          path: '/image-inspirer/',
          label: 'Image Inspirer',
          description: '1,538 image-prompt cases',
          tone: 'inspirer',
        },
        {
          path: '/niukx/',
          label: 'NiukX',
          description: 'Let everyone have their own social network',
          tone: 'niukx',
        },
        {
          path: '/pangu-distill/',
          label: 'Pangu Distill, and Wukong Git Graph',
          description: 'Extract runnable thinking frameworks from anything',
          tone: 'pangu',
        },
      ],
    },
    { href: '#services', label: 'Services' },
    { href: '#contact', label: 'Membership' },
    { href: 'https://niukx.waytoai.cn/waytoai', label: 'Community' },
  ],
  hero: {
    titleHtml: 'Explore <span class="text-gradient">WayToAI</span>',
    subtitle: 'A fan-focused site for AI learning and products',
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
    missionTitle: 'Mission',
    missionHtml: 'Master AI, empower the workplace',
    visionTitle: 'Vision',
    visionHtml: 'Own the future, start with <strong>WayToAI</strong>',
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
        icon: 'comments',
        title: '1-on-1 consulting',
        description: 'Stuck learning or shipping? Ask an expert',
        modalTarget: '#qywxModal',
      },
      {
        icon: 'users',
        title: 'Private Feishu community',
        description: 'Join the group and learn with peers',
        href: 'https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=17fu40ee-44f2-4bf1-bddd-cc76cce37296',
      },
      {
        icon: 'user-shield',
        title: 'Guest & member zones',
        description: 'Courses, docs, and cases for guests and members',
        href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
      },
      {
        icon: 'newspaper',
        title: 'Latest AI news',
        description: 'Regular updates on what’s new in AI',
        href: 'https://codecity.feishu.cn/wiki/W8dEwBOeWifsjCkX1PQcMaiBnUh',
      },
      {
        icon: 'graduation-cap',
        title: 'AI foundations',
        description: 'Beginner courses that make ideas and uses clear',
        href: 'https://codecity.feishu.cn/wiki/V7MFwOZa1iLnTzkZfiBc7i15nkb',
      },
      {
        icon: 'chalkboard-user',
        title: 'AI career planning & practice',
        description: 'Practitioners share real work for your career',
      },
    ],
  },
  products: {
    title: 'Core Products',
    subtitle: 'An innovative AI product lineup',
    spotlights: [
      {"kicker": "Codex · Claude Code", "title": "Wukong Git Graph", "description": "Explore commits, branches, and changed files in a clear Git graph, inside Codex or Claude Code.", "cta": "Explore Wukong Git Graph →", "path": "/wukong-git-graph/", "visual": "git-graph", "visualLabel": "A read-only Git graph for AI coding"},
      {
        kicker: 'New',
        title: 'Qnoto',
        description: 'Hover the notch and the note drops in, local Markdown capture',
        cta: 'Learn about Qnoto →',
        path: '/qnoto/',
        visual: 'notch-hover',
      },
      {
        kicker: 'New',
        title: 'Chrono Bee',
        description:
          'See where your time goes, review every day, a local-first, cross-device time tracker',
        cta: 'Learn about Chrono Bee →',
        path: '/chronobee/',
        visual: 'tape',
      },
      {
        kicker: 'New',
        title: 'Vole',
        description: 'See first, then act, macOS CLI and App, wherever you work',
        cta: 'Learn about Vole →',
        path: '/vole/',
        visual: 'plan-apply',
      },
      {
        kicker: 'New',
        title: 'Wukong Code',
        description:
          'Guide coding agents through design, TDD, review, and verification for reliable software delivery',
        cta: 'Learn about Wukong Code →',
        path: '/wukong-code/',
        visual: 'engineering-pipeline',
      },
      {
        kicker: 'New',
        title: 'Image Inspirer',
        description: '1,538 cases. See it. Learn it. Adapt it',
        cta: 'Learn about Image Inspirer →',
        path: '/image-inspirer/',
        visual: 'prompt-board',
      },
      {
        kicker: 'New',
        title: 'NiukX',
        description: 'Start a community or join someone else’s. Or run your own platform on a cloud server.',
        cta: 'See NiukX →',
        path: '/niukx/',
        visual: 'constellation',
      },
      {
        kicker: 'New',
        title: 'Pangu Distill, and Wukong Git Graph',
        description: 'Extract runnable thinking frameworks from anything',
        cta: 'Learn about Pangu Distill →',
        path: '/pangu-distill/',
        visual: 'distill-layers',
      },
    ],
    items: [
      {
        icon: 'database',
        title: 'WayToAI Knowledge Base',
        description: 'A fan-exclusive knowledge base for AI / AGI literacy',
        href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
        features: ['Guest zone', 'Member zone', 'More zones'],
      },
      {
        icon: 'robot',
        title: 'WayToAI Assistant',
        description: 'Companion assistant for smart search and AI explainers',
        features: ['Latest AI news', 'Search knowledge base', 'Smart summaries'],
      },
      {
        icon: 'users',
        title: 'WayToAI Community',
        description: 'Discuss frontier AI, industry use cases, and trends together',
        href: 'https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=17fu40ee-44f2-4bf1-bddd-cc76cce37296',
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
        contentHtml: `<p>Open this <a href="https://codecity.feishu.cn/wiki/HYjHwRBg2ibgt1kmpEOcscWYnLb" target="_blank" style="color: #0071e3; text-decoration: none;" data-umami-event="cta-membership-terms">link</a> and read the <strong>site membership</strong> benefits and terms</p>`,
      },
      {
        step: 2,
        contentHtml: `<p class="qrcode-copy">WeChat ID: <span class="qrcode-id">vme99520</span>, scan to add, remark: <strong>paid membership</strong></p>
                                    <img src="/image/qywx.webp" alt="WeChat QR code" width="104" height="104">`,
      },
      {
        step: 3,
        contentHtml: `<p>After becoming friends with <strong>WuKongNotNull</strong>, you’ll be invited to the <strong>Feishu member group</strong> — once you’re in, <strong>full member access</strong> is enabled automatically</p>`,
      },
      {
        step: 4,
        contentHtml: `<p>Welcome aboard — enjoy full site content and services, and start your <strong>AI learning journey</strong></p>`,
      },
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
