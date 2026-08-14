export const home = {
  meta: {
    title: 'AI之道｜悟空非空也粉絲專享的AI學習平臺',
    description:
      '悟空非空也出品：AI學習與會員服務，以及時間記錄應用Chrono Bee。',
  },
  brand: 'AI之道官網',
  nav: [
    { href: '#home', label: '首頁' },
    { href: '#about', label: '關於' },
    { href: '#services', label: '服務' },
    {
      label: '產品',
      children: [
        {
          path: '/chronobee/',
          label: 'Chrono Bee',
          description: '時間記錄與複盤',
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
          description: '看得見的Mac清理',
          tone: 'vole',
        },
        {
          path: '/wukong-code/',
          label: 'Wukong Code',
          description: '程式設計智能體工程工作流',
          tone: 'wukong',
        },
      ],
    },
    { href: '#contact', label: '會員' },
  ],
  hero: {
    titleHtml: '探索<span class="text-gradient">AI之道</span>',
    subtitle: '全網最強科普AI知識的專享網站',
    descriptionHtml:
      '<strong>悟空非空也</strong>的粉絲專享網站，幫助粉絲快速高效地學習和應用AI技術。',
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
    missionTitle: '我們的使命',
    missionHtml: '暢學AI，<strong>AI之道</strong>致力於為職場賦能。',
    visionTitle: '我們的願景',
    visionHtml: '成為職場精英的智慧夥伴，掌控未來，從<strong>AI之道</strong>開始。',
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
        icon: 'fas fa-comments',
        title: '1v1諮詢答疑服務',
        description: '你可以和專家一對一地交流，解決你在學習或應用人工智慧時遇到的問題。',
      },
      {
        icon: 'fas fa-users',
        title: '私域飛書群服務',
        description: '在這裡，你可以加入群組，和其他對人工智慧感興趣的人一起討論、分享經驗和學習。',
      },
      {
        icon: 'fas fa-user-shield',
        title: '遊客專區和會員專區',
        description:
          '這是一個有關人工智慧的學習資料庫，裡面有各種各樣免費或者收費的課程、文檔和案例，幫助你更系統地學習AI知識。',
      },
      {
        icon: 'fas fa-newspaper',
        title: 'AI最新資訊',
        description: '我們會定期更新人工智慧領域的最新動態和資訊，讓你隨時了解最新的技術趨勢和行業動向。',
      },
      {
        icon: 'fas fa-graduation-cap',
        title: 'AI通識課程',
        description: '我們提供了簡單易懂的AI基礎課程，適合初學者入門，讓你了解人工智慧的基本概念和應用。',
      },
      {
        icon: 'fas fa-chalkboard-teacher',
        title: '面向職業的教學和分享',
        description: '邀請行業內的專家和從業者分享AI使用經驗，幫助你更好地規劃和發展自己的職業生涯。',
      },
    ],
  },
  products: {
    title: '核心產品',
    subtitle: '創新AI產品矩陣',
    spotlights: [
      {
        kicker: '新品',
        title: 'Chrono Bee',
        description: '記錄時間去向，複盤每一天。本地優先的跨端時間記錄工具。',
        cta: '了解Chrono Bee →',
        path: '/chronobee/',
        visual: 'tape',
      },
      {
        kicker: '新品',
        title: 'Vole CLI',
        description: '先看清會刪什麼，再動手。macOS清理，預設可復原。',
        cta: '了解Vole CLI →',
        path: '/vole/',
        visual: 'plan-apply',
      },
      {
        kicker: '新品',
        title: 'Vole macOS App',
        description: '先預覽、再勾選，預設進廢紙簍。看得見的Mac清理。',
        cta: '了解Vole macOS App →',
        path: '/vole-macos/',
        visual: 'preview-select',
      },
      {
        kicker: '新品',
        title: 'Wukong Code',
        description: '讓程式設計智能體遵循設計、TDD、評審與驗證，完成可靠的軟體工程交付。',
        cta: '了解Wukong Code →',
        path: '/wukong-code/',
        visual: 'engineering-pipeline',
      },
    ],
    items: [
      {
        icon: 'fas fa-database fa-3x',
        title: 'AI之道知識庫',
        description: '全網最牛科普AI / AGI的粉絲專享知識庫。',
        features: ['遊客專區', '會員專區', '其他專區'],
      },
      {
        icon: 'fas fa-robot fa-3x',
        title: 'AI之道小助手',
        description: 'AI之道知識庫配套小助手，智慧檢索和AI科普。',
        features: ['最新AI資訊', '檢索知識庫', '智慧分析總結'],
      },
      {
        icon: 'fas fa-users fa-3x',
        title: 'AI之道社群',
        description: '匯聚一堂探討AI前沿技術、行業應用、發展趨勢。',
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
        contentHtml: `<p>點擊<a href="https://codecity.feishu.cn/wiki/HYjHwRBg2ibgt1kmpEOcscWYnLb" target="_blank" style="color: #0071e3; text-decoration: none;">連結</a>，閱讀 <strong>官網會員</strong> 享受的所有權益和須知。</p>`,
      },
      {
        step: 2,
        contentHtml: `<p class="qrcode-copy">微信號：<span class="qrcode-id">vme99520</span>，掃碼添加好友，備註：<strong>付費入會</strong>。</p>
                                    <img src="/image/qywx.webp" alt="微信二維碼" width="104" height="104">`,
      },
      {
        step: 3,
        contentHtml: `<p>成為 <strong>悟空非空也</strong> 好友後，主動邀請你加入 <strong>飛書端會員群</strong>，進群成功後，自動開通 <strong>會員所有權限</strong>。</p>`,
      },
      {
        step: 4,
        contentHtml: `<p>恭喜成為官網會員，享受官網所有內容和服務，現在開始你的<strong>AI學習之旅</strong>吧。</p>`,
      },
    ],
    contacts: [
      { icon: 'fab fa-weixin', title: '微信聯繫', lines: ['悟空非空也', 'vme99520'] },
      { icon: 'fas fa-users', title: '會員群', lines: ['飛書端精英群', '群友交流'] },
      { icon: 'fas fa-crown', title: '會員權益', lines: ['全站內容訪問', '專屬服務支援'] },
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
