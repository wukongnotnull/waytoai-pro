export const qnotoLanding = {
  meta: {
    title: 'Qnoto — 随手记，快速记',
    description:
      '鼠标移到 MacBook 刘海，笔记立刻展开。本机 Markdown 速记，无需账号，不联网也能用。',
  },
  brandHomeLabel: 'AI之道官网',
  productLabel: 'Qnoto',
  notchAria: '示意：鼠标移到刘海，速记面板展开',
  notchMeta: ['悬停刘海', '⌥⌘N'],
  notchLine: '想到什么，马上写下来。',
  heroEyebrow: 'Qnoto，就是 Quick Note',
  heroH1: '随手记，快速记。',
  heroLead: '鼠标移到 MacBook 刘海，笔记立刻展开。想到什么，马上写下来。',
  heroTrust: '适用于 macOS 14 及以上，Apple Silicon 与 Intel 均支持',
  heroShots: {
    switcher: '切换预览',
    placeholder: '产品截图占位',
    panel: { label: '速记面板' },
    notes: { label: '多笔记' },
  },
  heroDemo: {
    aria: '交互演示：悬停刘海展开速记面板',
    notchLabel: '刘海，悬停展开',
    switcher: '切换笔记',
    addNote: '新建笔记',
    startTyping: '开始输入…',
    hover: '悬停',
    click: '点击',
    osMenu: ['访达', '文件', '编辑', '显示', '前往', '窗口', '帮助'],
    osTime: '23:27',
    tourType: [
      '# 悬停即开',
      '想到什么，马上写下来。',
      '',
      '## 本机速记',
      '- [x] 本地 `Markdown`',
      '- [ ] 不用账号',
      '- **停笔即存**，退出也不丢',
      '- *离线也能用*',
      '',
      '> 鼠标移到刘海，笔记立刻展开。',
    ].join('\n'),
    notes: [
      { label: '闪念', body: '# 想到什么，马上写下来。' },
      { label: '待办', body: '- [ ] 买咖啡\n- [ ] 把链接存下来' },
      { label: '会议', body: '**停笔即存。** 退出也不丢。' },
    ],
  },
  actions: {
    download: '免费下载',
    pro: '了解更多',
    upgradePro: '了解 Pro',
    downloadNow: '免费下载 Qnoto',
  },
  placeholder: {
    time: '占位',
    title: '占位',
    body: '待补充',
  },
  pain: {
    kicker: '痛点',
    title: '灵感不该浪费在打开软件的路上',
    lede: '一个念头闪过，你要切窗口、找应用、选笔记本、再开始写。等这几步走完，那句话已经忘了。',
    close: 'Qnoto 把速记放在你眼睛已经在看的地方——屏幕顶部的刘海。打开它，只需要把鼠标移上去。',
  },
  howto: {
    kicker: '用法',
    title: '三步上手',
    steps: [
      { strong: '打开', text: '鼠标悬停刘海，或按 ⌥⌘N，面板从顶部滑出。' },
      { strong: '写', text: '直接输入。Markdown、待办、链接、截图，都能立刻记下。' },
      { strong: '收起', text: '移开鼠标，面板消失，内容已经存好。' },
    ],
  },
  features: {
    kicker: '功能',
    title: '快到没有等待',
    lede: '悬停即开，全局快捷键随处呼出。菜单栏一个 Q，不占 Dock，不抢注意力。',
    items: [
      {
        time: '刘海',
        title: '写 Markdown，像写普通文字',
        body: '标题、加粗、列表、待办、引用，工具栏一点即成。光标离开就自动渲染，回到那行又能改源码。待办方框点一下就打勾。',
      },
      {
        time: '多笔记',
        title: '一次开多条，随时切回',
        body: '顶部圆点切换笔记，光标和滚动位置都在原地。截图可以直接粘贴进正文。',
      },
      {
        time: '自动保存',
        title: '不用记得保存',
        body: '停笔即存，隐藏和退出前再存一遍。强制退出、覆盖安装，内容照样在。',
      },
    ],
  },
  data: {
    kicker: '数据',
    title: '笔记在你的电脑里，不在别人的服务器上',
    lede: '无需注册账号，不联网也能用。',
    bullets: [
      '每条笔记就是一个 .md 文件，任何编辑器都能打开',
      '存放位置自己选，默认在「文档」文件夹',
      '不再需要的笔记先归档，确认后才真正删除',
    ],
  },
  privacy: {
    kicker: '隐私',
    title: '笔记在你的电脑里，不在别人的服务器上',
    lede: '无需注册账号，不联网也能用。',
    bullets: [
      '每条笔记就是一个 .md 文件，任何编辑器都能打开',
      '存放位置自己选，默认在「文档」文件夹',
      '不再需要的笔记先归档，确认后才真正删除',
    ],
  },
  pro: {
    kicker: 'Pro',
    title: 'Qnoto Pro（占位）',
    lead: '这一段稍后补上。',
    items: [
      { strong: '占位', text: '待补充' },
      { strong: '占位', text: '待补充' },
      { strong: '占位', text: '待补充' },
      { strong: '占位', text: '待补充' },
    ],
  },
  personalize: {
    kicker: '个性化',
    title: '写得舒服最重要',
    body: '深色、浅色、跟随系统，随手切换。界面支持中文与 English。编辑区字体和字号可调。',
  },
  requirements: {
    kicker: '系统要求',
    title: '装上就能用',
    headers: { item: '项目', detail: '说明' },
    rows: [
      { item: '系统', detail: 'macOS 14 及以上' },
      { item: '芯片', detail: 'Apple Silicon 与 Intel' },
      { item: '安装', detail: '下载 DMG，拖进「应用程序」' },
      { item: '网络', detail: '不需要' },
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: '常见问题',
    items: [
      {
        q: '我的 Mac 没有刘海，能用吗？',
        a: '可以。面板会贴着屏幕顶部中央展开。',
      },
      {
        q: '笔记会上传到云端吗？',
        a: '不会。Qnoto 没有账号，也不联网，所有内容只存在本机。',
      },
      {
        q: '能同时开很多条笔记吗？',
        a: '面板最多同时打开 7 条，保持清爽。写完的笔记归档收起，随时可以恢复。',
      },
      {
        q: '换编辑器还能看我的笔记吗？',
        a: '能。它们本来就是标准 Markdown 文件。',
      },
    ],
  },
  close: {
    title: '让记录快过遗忘',
    lead: 'Quick Note. Quick Mind.',
  },
  footer: {
    navAria: '相关页面',
    support: '技术支持',
    privacy: '隐私政策',
    backHome: '返回官网',
    tagline: 'Qnoto · 随手记，快速记',
  },
}
