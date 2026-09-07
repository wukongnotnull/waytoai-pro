export const home = {
  meta: {
    title: 'AI之道｜悟空非空也粉絲專享的AI學習與產品',
    description:
      '悟空非空也出品：AI學習與會員服務，以及Qnoto、Chrono Bee、Vole、Wukong Code、靈感繪與NiukX',
  },
  brand: 'AI之道',
  nav: [
    { href: '#home', label: '首頁' },
    { href: '#about', label: '關於' },
    {
      label: '產品',
      children: [
        {
          path: '/qnoto/',
          label: 'Qnoto',
          description: '隨手記，快速記',
          tone: 'qnoto',
        },
        {
          path: '/chronobee/',
          label: 'Chrono Bee',
          description: '時間記錄與複盤',
          tone: 'chrono',
        },
        {
          path: '/vole/',
          label: 'Vole',
          description: 'macOS清理：CLI與App',
          tone: 'vole',
        },
        {
          path: '/wukong-code/',
          label: 'Wukong Code',
          description: '程式設計智能體工程工作流',
          tone: 'wukong',
        },
        {
          path: '/image-inspirer/',
          label: '靈感繪',
          description: '1538個圖片提示詞案例',
          tone: 'inspirer',
        },
        {
          path: '/niukx/',
          label: 'NiukX',
          description: '讓每個人擁有自己的社交網路',
          tone: 'niukx',
        },
      ],
    },
    { href: '#services', label: '服務' },
    { href: '#contact', label: '會員' },
    { href: 'https://niukx.waytoai.cn/waytoai', label: '社區' },
  ],
  hero: {
    titleHtml: '探索<span class="text-gradient">AI之道</span>',
    subtitle: '粉絲專享的AI學習與產品站',
    actions: [
      { variant: 'primary', href: '#contact', label: '成為會員', size: 'lg' },
      {
        variant: 'outline',
        href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
        label: '飛書端知識庫',
        size: 'lg',
        target: '_blank',
      },
    ],
  },
  about: {
    title: '關於AI之道',
    subtitle: '專注人工智慧技術學習與應用',
    missionTitle: '使命',
    missionHtml: '暢學AI，為職場賦能',
    visionTitle: '願景',
    visionHtml: '掌控未來，從<strong>AI之道</strong>開始',
  },
  stats: [
    { value: '100+', label: '成功專案' },
    { value: '50+', label: '合作夥伴' },
    { value: '15+年', label: '行業經驗' },
  ],
  techItems: ['AGI', 'LLM', '智慧體', 'AI程式設計', 'AI教學', 'AI定製'],
  services: {
    title: '我們的服務',
    subtitle: '全方位AI解決方案',
    items: [
      {
        icon: 'comments',
        title: '1v1諮詢答疑服務',
        description: '學習和落地卡住，直接問專家',
        modalTarget: '#qywxModal',
      },
      {
        icon: 'users',
        title: '私域飛書群服務',
        description: '進群交流，和同好一起學',
        href: 'https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=17fu40ee-44f2-4bf1-bddd-cc76cce37296',
      },
      {
        icon: 'user-shield',
        title: '遊客專區和會員專區',
        description: '課程、文檔、案例，遊客和會員都能看',
        href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
      },
      {
        icon: 'newspaper',
        title: 'AI最新資訊',
        description: '定期更新，跟上AI新動態',
        href: 'https://codecity.feishu.cn/wiki/W8dEwBOeWifsjCkX1PQcMaiBnUh',
      },
      {
        icon: 'graduation-cap',
        title: 'AI通識課程',
        description: '新手入門，把概念和應用講清楚',
        href: 'https://codecity.feishu.cn/wiki/V7MFwOZa1iLnTzkZfiBc7i15nkb',
      },
      {
        icon: 'chalkboard-user',
        title: 'AI職業規劃與實戰',
        description: '從業者分享實戰，幫你規劃職業',
      },
    ],
  },
  products: {
    title: '核心產品',
    subtitle: '創新AI產品矩陣',
    spotlights: [
      {
        kicker: '新品',
        title: 'Qnoto',
        description: '滑鼠移到瀏海，筆記立刻展開，本機Markdown速記',
        cta: '了解Qnoto →',
        path: '/qnoto/',
        visual: 'notch-hover',
      },
      {
        kicker: '新品',
        title: 'Chrono Bee',
        description: '記錄時間去向，複盤每一天，本地優先的跨端時間記錄工具',
        cta: '了解Chrono Bee →',
        path: '/chronobee/',
        visual: 'tape',
      },
      {
        kicker: '新品',
        title: 'Vole',
        description: '先看清，再動手，macOS CLI與App哪裡都能用',
        cta: '了解Vole →',
        path: '/vole/',
        visual: 'plan-apply',
      },
      {
        kicker: '新品',
        title: 'Wukong Code',
        description: '讓程式設計智能體遵循設計、TDD、評審與驗證，完成可靠的軟體工程交付',
        cta: '了解Wukong Code →',
        path: '/wukong-code/',
        visual: 'engineering-pipeline',
      },
      {
        kicker: '新品',
        title: '靈感繪',
        description: '1538個案例，看得見、學得會、改得了',
        cta: '了解靈感繪 →',
        path: '/image-inspirer/',
        visual: 'prompt-board',
      },
      {
        kicker: '新品',
        title: 'NiukX',
        description: '連接1000位牛人是願景，進入社群，或自己跑一份社交網路',
        cta: '了解NiukX →',
        path: '/niukx/',
        visual: 'constellation',
      },
    ],
    items: [
      {
        icon: 'database',
        title: 'AI之道知識庫',
        description: '粉絲專享的AI / AGI知識庫',
        href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
        features: ['遊客專區', '會員專區', '其他專區'],
      },
      {
        icon: 'robot',
        title: 'AI之道小助手',
        description: 'AI之道知識庫配套小助手，智慧檢索和AI科普',
        features: ['最新AI資訊', '檢索知識庫', '智慧分析總結'],
      },
      {
        icon: 'users',
        title: 'AI之道社群',
        description: '匯聚一堂探討AI前沿技術、行業應用、發展趨勢',
        href: 'https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=17fu40ee-44f2-4bf1-bddd-cc76cce37296',
        features: ['飛書群', '1v1答疑'],
      },
    ],
  },
  membership: {
    title: '成為會員',
    subtitle: '如何成為官網會員',
    steps: [
      {
        step: 1,
        contentHtml: `<p>點擊<a href="https://codecity.feishu.cn/wiki/HYjHwRBg2ibgt1kmpEOcscWYnLb" target="_blank" style="color: #0071e3; text-decoration: none;" data-umami-event="cta-membership-terms">連結</a>，閱讀 <strong>官網會員</strong> 享受的所有權益和須知</p>`,
      },
      {
        step: 2,
        contentHtml: `<p class="qrcode-copy">微信號：<span class="qrcode-id">vme99520</span>，掃碼添加好友，備註：<strong>付費入會</strong></p>
                                    <img src="/image/qywx.webp" alt="微信二維碼" width="104" height="104">`,
      },
      {
        step: 3,
        contentHtml: `<p>成為 <strong>悟空非空也</strong> 好友後，主動邀請你加入 <strong>飛書端會員群</strong>，進群成功後，自動開通 <strong>會員所有權限</strong></p>`,
      },
      {
        step: 4,
        contentHtml: `<p>恭喜成為官網會員，享受官網所有內容和服務，現在開始你的<strong>AI學習之旅</strong>吧</p>`,
      },
    ],
  },
  socialTitles: {
    wechat: '微信公眾號',
    douyin: '抖音',
    xiaohongshu: '小紅書',
    bilibili: 'B站',
    github: 'GitHub',
    youtube: 'YouTube',
    zhihu: '知乎',
    twitter: 'X',
  },
}
