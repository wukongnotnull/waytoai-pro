export const home = {
  meta: {
    title: 'AI之道｜悟空非空也粉丝专享的AI学习平台',
    description:
      '悟空非空也出品：AI学习与会员服务，以及时间记录应用Chrono Bee。',
  },
  brand: 'AI之道官网',
  nav: [
    { href: '#home', label: '首页' },
    { href: '#about', label: '关于' },
    { href: '#services', label: '服务' },
    {
      label: '产品',
      children: [
        {
          path: '/chronobee/',
          label: 'Chrono Bee',
          description: '时间记录与复盘',
          tone: 'chrono',
        },
        {
          path: '/vole/',
          label: 'Vole CLI',
          description: 'macOS清理CLI',
          tone: 'vole',
        },
        {
          path: '/vole-macos/',
          label: 'Vole macOS App',
          description: '看得见的Mac清理',
          tone: 'vole',
        },
        {
          path: '/wukong-code/',
          label: 'Wukong Code',
          description: '编程智能体工程工作流',
          tone: 'wukong',
        },
      ],
    },
    { href: '#contact', label: '会员' },
  ],
  hero: {
    titleHtml: '探索<span class="text-gradient">AI之道</span>',
    subtitle: '全网最强科普AI知识的专享网站',
    descriptionHtml:
      '<strong>悟空非空也</strong>的粉丝专享网站，帮助粉丝快速高效地学习和应用AI技术。',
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
  },
  about: {
    title: '关于AI之道',
    subtitle: '专注人工智能技术学习与应用',
    missionTitle: '我们的使命',
    missionHtml: '畅学AI，<strong>AI之道</strong>致力于为职场赋能。',
    visionTitle: '我们的愿景',
    visionHtml: '成为职场精英的智能伙伴，掌控未来，从<strong>AI之道</strong>开始。',
  },
  stats: [
    { value: '100+', label: '成功项目' },
    { value: '50+', label: '合作伙伴' },
    { value: '15+年', label: '行业经验' },
  ],
  techItems: ['AGI', 'LLM', '智能体', 'AI编程', 'AI教学', 'AI定制'],
  services: {
    title: '我们的服务',
    subtitle: '全方位AI解决方案',
    items: [
      {
        icon: 'fas fa-comments',
        title: '1v1咨询答疑服务',
        description: '你可以和专家一对一地交流，解决你在学习或应用人工智能时遇到的问题。',
      },
      {
        icon: 'fas fa-users',
        title: '私域飞书群服务',
        description: '在这里，你可以加入群组，和其他对人工智能感兴趣的人一起讨论、分享经验和学习。',
      },
      {
        icon: 'fas fa-user-shield',
        title: '游客专区和会员专区',
        description:
          '这是一个有关人工智能的学习资料库，里面有各种各样免费或者收费的课程、文档和案例，帮助你更系统地学习AI知识。',
      },
      {
        icon: 'fas fa-newspaper',
        title: 'AI最新资讯',
        description: '我们会定期更新人工智能领域的最新动态和资讯，让你随时了解最新的技术趋势和行业动向。',
      },
      {
        icon: 'fas fa-graduation-cap',
        title: 'AI通识课程',
        description: '我们提供了简单易懂的AI基础课程，适合初学者入门，让你了解人工智能的基本概念和应用。',
      },
      {
        icon: 'fas fa-chalkboard-teacher',
        title: '面向职业的教学和分享',
        description: '邀请行业内的专家和从业者分享AI使用经验，帮助你更好地规划和发展自己的职业生涯。',
      },
    ],
  },
  products: {
    title: '核心产品',
    subtitle: '创新AI产品矩阵',
    spotlights: [
      {
        kicker: '新品',
        title: 'Chrono Bee',
        description: '记录时间去向，复盘每一天。本地优先的跨端时间记录工具。',
        cta: '了解Chrono Bee →',
        path: '/chronobee/',
        visual: 'tape',
      },
      {
        kicker: '新品',
        title: 'Vole CLI',
        description: '先看清会删什么，再动手。macOS清理，默认可恢复。',
        cta: '了解Vole CLI →',
        path: '/vole/',
        visual: 'plan-apply',
      },
      {
        kicker: '新品',
        title: 'Vole macOS App',
        description: '先预览、再勾选，默认进废纸篓。看得见的Mac清理。',
        cta: '了解Vole macOS App →',
        path: '/vole-macos/',
        visual: 'preview-select',
      },
      {
        kicker: '新品',
        title: 'Wukong Code',
        description: '让编程智能体遵循设计、TDD、评审与验证，完成可靠的软件工程交付。',
        cta: '了解Wukong Code →',
        path: '/wukong-code/',
        visual: 'engineering-pipeline',
      },
    ],
    items: [
      {
        icon: 'fas fa-database fa-3x',
        title: 'AI之道知识库',
        description: '全网最牛科普AI / AGI的粉丝专享知识库。',
        features: ['游客专区', '会员专区', '其他专区'],
      },
      {
        icon: 'fas fa-robot fa-3x',
        title: 'AI之道小助手',
        description: 'AI之道知识库配套小助手，智能检索和AI科普。',
        features: ['最新AI资讯', '检索知识库', '智能分析总结'],
      },
      {
        icon: 'fas fa-users fa-3x',
        title: 'AI之道社群',
        description: '汇聚一堂探讨AI前沿技术、行业应用、发展趋势。',
        features: ['飞书群', '1v1答疑'],
      },
    ],
  },
  membership: {
    title: '成为会员',
    subtitle: '如何成为官网会员',
    steps: [
      {
        step: 1,
        contentHtml: `<p>点击<a href="https://codecity.feishu.cn/wiki/HYjHwRBg2ibgt1kmpEOcscWYnLb" target="_blank" style="color: #0071e3; text-decoration: none;">链接</a>，阅读 <strong>官网会员</strong> 享受的所有权益和须知。</p>`,
      },
      {
        step: 2,
        contentHtml: `<p class="qrcode-copy">微信号：<span class="qrcode-id">vme99520</span>，扫码添加好友，备注：<strong>付费入会</strong>。</p>
                                    <img src="/image/qywx.webp" alt="微信二维码" width="104" height="104">`,
      },
      {
        step: 3,
        contentHtml: `<p>成为 <strong>悟空非空也</strong> 好友后，主动邀请你加入 <strong>飞书端会员群</strong>，进群成功后，自动开通 <strong>会员所有权限</strong>。</p>`,
      },
      {
        step: 4,
        contentHtml: `<p>恭喜成为官网会员，享受官网所有内容和服务，现在开始你的<strong>AI学习之旅</strong>吧。</p>`,
      },
    ],
    contacts: [
      { icon: 'fab fa-weixin', title: '微信联系', lines: ['悟空非空也', 'vme99520'] },
      { icon: 'fas fa-users', title: '会员群', lines: ['飞书端精英群', '群友交流'] },
      { icon: 'fas fa-crown', title: '会员权益', lines: ['全站内容访问', '专属服务支持'] },
    ],
  },
  socialTitles: {
    wechat: '微信公众号',
    douyin: '抖音',
    xiaohongshu: '小红书',
    bilibili: 'B站',
    github: 'GitHub',
    youtube: 'YouTube',
    zhihu: '知乎',
    twitter: 'X',
  },
}
