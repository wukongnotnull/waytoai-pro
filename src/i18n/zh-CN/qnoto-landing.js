export const qnotoLanding = {
  meta: {
    title: 'Qnoto — 随手记，快速记',
    description:
      '鼠标移到 MacBook 刘海，笔记立刻展开。本机 Markdown 速记，无需账号，不联网也能用。',
  },
  brandHomeLabel: 'AI之道官网',
  productLabel: 'Qnoto',
  heroEyebrow: 'Qnoto，就是 Quick Note',
  heroH1: '快速记，让记录快过遗忘',
  heroLead: '灵感乍现，悬停刘海，快速记下',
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
      '# 笔记在本机',
      '不用账号，不联网。',
      '',
      '## 就是文件',
      '- 一篇一篇 `.md`',
      '- **你来选文件夹**',
      '- *任何编辑器都能打开*',
    ].join('\n'),
    notes: [
      { label: '刘海', body: '# 悬停即开\n⌥⌘N 随时呼出。' },
      { label: '待办', body: '## 待办随手勾\n- [ ] 闪过的任务\n- [x] 点一下就打勾' },
      { label: '保存', body: '**停笔即存**\n隐藏、退出，内容都在。' },
    ],
  },
  actions: {
    download: '免费下载',
    pro: '了解更多',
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
    title: '四步上手',
    steps: [
      { strong: '悬停', text: '鼠标移到刘海，或按 ⌥⌘N。' },
      { strong: '写入', text: '直接打字。待办、截图都能记。' },
      { strong: '自动保存', text: '停笔就存。' },
      { strong: '收起', text: '移开鼠标，面板就收。' },
    ],
  },
  features: {
    kicker: '功能',
    title: '快到没有等待',
    lede: '悬停即开，全局快捷键随处呼出。菜单栏一个 Q，不占 Dock，不抢注意力。',
    items: [
      {
        time: '刘海',
        title: '悬停就打开',
        body: '鼠标移到刘海，或按 ⌥⌘N。没有刘海也行，从屏幕顶上展开。',
      },
      {
        time: '书写',
        title: '写 Markdown，像打字',
        body: '标题、加粗、列表、待办，点一下就有。勾一下就完成。',
      },
      {
        time: '多笔记',
        title: '一次开好几条',
        body: '顶上圆点切换。截图直接粘进来。',
      },
      {
        time: '保存',
        title: '不用按保存',
        body: '停笔就存。关掉也不丢。',
      },
      {
        time: '本机',
        title: '笔记就是文件',
        body: '每篇都是 .md。不用账号，不联网。',
      },
      {
        time: '菜单栏',
        title: '不占 Dock',
        body: '菜单栏一个 Q。写完移开，面板就收起。',
      },
    ],
  },
  data: {
    kicker: '数据',
    title: '笔记在你的电脑里，不在别人的服务器上',
    lede: '无需注册账号，不联网也能用。',
    bullets: [
      '每篇都是 .md，任何编辑器都能打开',
      '文件夹自己选，默认在「文档」',
      '先归档，确认了才删除',
      '没有账号，不会上传',
    ],
  },
  privacy: {
    kicker: '隐私',
    title: '笔记在你的电脑里，不在别人的服务器上',
    lede: '无需注册账号，不联网也能用。',
    bullets: [
      '每篇都是 .md，任何编辑器都能打开',
      '文件夹自己选，默认在「文档」',
      '先归档，确认了才删除',
      '没有账号，不会上传',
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
