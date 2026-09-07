export const home = {
  meta: {
    title: 'AI之道｜悟空非空也粉丝专享的AI学习与产品',
    description:
      '悟空非空也出品：AI学习与会员服务，以及Qnoto、Chrono Bee、Vole、Wukong Code、灵感绘与NiukX',
  },
  brand: 'AI之道',
  nav: [
    { href: '#home', label: '首页' },
    { href: '#about', label: '关于' },
    {
      label: '产品',
      children: [
        {
          path: '/qnoto/',
          label: 'Qnoto',
          description: '随手记，快速记',
          tone: 'qnoto',
        },
        {
          path: '/chronobee/',
          label: 'Chrono Bee',
          description: '时间记录与复盘',
          tone: 'chrono',
        },
        {
          path: '/vole/',
          label: 'Vole',
          description: 'macOS清理：CLI与App',
          tone: 'vole',
        },
        {
          path: '/wukong-code/',
          label: 'Wukong Code',
          description: '编程智能体工程工作流',
          tone: 'wukong',
        },
        {
          path: '/image-inspirer/',
          label: '灵感绘',
          description: '1538个图片提示词案例',
          tone: 'inspirer',
        },
        {
          path: '/niukx/',
          label: 'NiukX',
          description: '让每个人拥有自己的社交网络',
          tone: 'niukx',
        },
      ],
    },
    { href: '#services', label: '服务' },
    { href: '#contact', label: '会员' },
    { href: 'https://niukx.waytoai.cn/waytoai', label: '社区' },
  ],
  hero: {
    titleHtml: '探索<span class="text-gradient">AI之道</span>',
    subtitle: '粉丝专享的AI学习与产品站',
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
    missionTitle: '使命',
    missionHtml: '畅学AI，为职场赋能',
    visionTitle: '愿景',
    visionHtml: '掌控未来，从<strong>AI之道</strong>开始',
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
        icon: 'comments',
        title: '1v1咨询答疑服务',
        description: '学习和落地卡住，直接问专家',
        modalTarget: '#qywxModal',
      },
      {
        icon: 'users',
        title: '私域飞书群服务',
        description: '进群交流，和同好一起学',
        href: 'https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=17fu40ee-44f2-4bf1-bddd-cc76cce37296',
      },
      {
        icon: 'user-shield',
        title: '游客专区和会员专区',
        description: '课程、文档、案例，游客和会员都能看',
        href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
      },
      {
        icon: 'newspaper',
        title: 'AI最新资讯',
        description: '定期更新，跟上AI新动态',
        href: 'https://codecity.feishu.cn/wiki/W8dEwBOeWifsjCkX1PQcMaiBnUh',
      },
      {
        icon: 'graduation-cap',
        title: 'AI通识课程',
        description: '新手入门，把概念和应用讲清楚',
        href: 'https://codecity.feishu.cn/wiki/V7MFwOZa1iLnTzkZfiBc7i15nkb',
      },
      {
        icon: 'chalkboard-user',
        title: 'AI职业规划与实战',
        description: '从业者分享实战，帮你规划职业',
      },
    ],
  },
  products: {
    title: '核心产品',
    subtitle: '创新AI产品矩阵',
    spotlights: [
      {
        kicker: '新品',
        title: 'Qnoto',
        description: '鼠标移到刘海，笔记立刻展开，本机Markdown速记',
        cta: '了解Qnoto →',
        path: '/qnoto/',
        visual: 'notch-hover',
      },
      {
        kicker: '新品',
        title: 'Chrono Bee',
        description: '记录时间去向，复盘每一天，本地优先的跨端时间记录工具',
        cta: '了解Chrono Bee →',
        path: '/chronobee/',
        visual: 'tape',
      },
      {
        kicker: '新品',
        title: 'Vole',
        description: '先看清，再动手，macOS CLI与App哪里都能用',
        cta: '了解Vole →',
        path: '/vole/',
        visual: 'plan-apply',
      },
      {
        kicker: '新品',
        title: 'Wukong Code',
        description: '让编程智能体遵循设计、TDD、评审与验证，完成可靠的软件工程交付',
        cta: '了解Wukong Code →',
        path: '/wukong-code/',
        visual: 'engineering-pipeline',
      },
      {
        kicker: '新品',
        title: '灵感绘',
        description: '1538个案例，看得见、学得会、改得了',
        cta: '了解灵感绘 →',
        path: '/image-inspirer/',
        visual: 'prompt-board',
      },
      {
        kicker: '新品',
        title: 'NiukX',
        description: '连接1000位牛人是愿景，进入社区，或自己跑一份社交网络',
        cta: '了解NiukX →',
        path: '/niukx/',
        visual: 'constellation',
      },
    ],
    items: [
      {
        icon: 'database',
        title: 'AI之道知识库',
        description: '粉丝专享的AI / AGI知识库',
        href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
        features: ['游客专区', '会员专区', '其他专区'],
      },
      {
        icon: 'robot',
        title: 'AI之道小助手',
        description: 'AI之道知识库配套小助手，智能检索和AI科普',
        features: ['最新AI资讯', '检索知识库', '智能分析总结'],
      },
      {
        icon: 'users',
        title: 'AI之道社群',
        description: '汇聚一堂探讨AI前沿技术、行业应用、发展趋势',
        href: 'https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=17fu40ee-44f2-4bf1-bddd-cc76cce37296',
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
        contentHtml: `<p>点击<a href="https://codecity.feishu.cn/wiki/HYjHwRBg2ibgt1kmpEOcscWYnLb" target="_blank" style="color: #0071e3; text-decoration: none;" data-umami-event="cta-membership-terms">链接</a>，阅读 <strong>官网会员</strong> 享受的所有权益和须知</p>`,
      },
      {
        step: 2,
        contentHtml: `<p class="qrcode-copy">微信号：<span class="qrcode-id">vme99520</span>，扫码添加好友，备注：<strong>付费入会</strong></p>
                                    <img src="/image/qywx.webp" alt="微信二维码" width="104" height="104">`,
      },
      {
        step: 3,
        contentHtml: `<p>成为 <strong>悟空非空也</strong> 好友后，主动邀请你加入 <strong>飞书端会员群</strong>，进群成功后，自动开通 <strong>会员所有权限</strong></p>`,
      },
      {
        step: 4,
        contentHtml: `<p>恭喜成为官网会员，享受官网所有内容和服务，现在开始你的<strong>AI学习之旅</strong>吧</p>`,
      },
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
