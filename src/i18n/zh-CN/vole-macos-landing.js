export const voleMacosLanding = {
  meta: {
    title: 'Vole for macOS｜先看再清，放心释放 Mac 空间',
    description:
      'Vole 帮你找出缓存、日志、卸载残留、安装包和构建垃圾。清理前先预览，勾选后再执行，默认移入废纸篓。安全、透明、开源。',
  },
  brandHomeLabel: 'AI之道官网',
  productLabel: 'Vole for macOS',
  mascotAlt: 'Vole 品牌吉祥物',
  guiPreview: {
    aria: '示例：预览勾选后再清理',
    title: 'Vole',
    badge: 'preview · trash',
    stage: 'Clean',
    metric: '47 项候选 · 5.32 GB',
    status: '已勾选 12 项 · 默认进废纸篓',
    rows: [
      { path: '~/Library/Caches/…', size: '4.28 GB', checked: true },
      { path: '~/Library/Logs/…', size: '812 MB', checked: true },
      { path: '~/Downloads/*.dmg', size: '1.1 GB', checked: false },
    ],
    action: '移入废纸篓',
    hint: '先预览，再勾选，最后清理',
  },
  heroH1: '让 Mac 轻一点，让每一次删除都放心一点。',
  heroLead:
    '缓存越积越多，卸载残留散落各处，磁盘空间总在不知不觉中消失。Vole 帮你找出来。先预览，再勾选，最后清理。',
  heroNote: '不替你擅自决定，不用“一键全删”制造焦虑。你的 Mac，清理什么，由你做主。',
  trustBar: '支持 Apple Silicon 与 Intel · Developer ID 签名 · Apple 公证',
  actions: {
    download: '免费下载',
    github: '查看源代码',
    downloadFull: '免费下载 Vole',
    browseSource: '在 GitHub 查看',
    meetCli: '了解 Vole CLI',
  },
  links: {
    github: 'https://github.com/wukongnotnull/vole-macos',
    releases: 'https://github.com/wukongnotnull/vole-macos/releases',
    cli: '/vole/',
  },
  pain: {
    kicker: '痛点',
    title: '空间满了，却不知道该删什么？',
    lede: '真正难清理的，往往不是桌面上的大文件。',
    body: '它们可能是悄悄膨胀的缓存、早已卸载的 App 残留、散落在磁盘里的安装包，或占据数十 GB 的项目构建文件。手动找，费时。随便删，怕出错。交给不透明的工具，又不放心。',
    close: 'Vole 给你第三种选择：看清楚，再清理。',
  },
  value: {
    kicker: '核心价值',
    title: '清理工具，不该让人提心吊胆。',
    items: [
      {
        title: '先预览，不盲删',
        body: '扫描完成后，所有候选项先列给你看。删什么、不删什么，你逐项决定。',
      },
      {
        title: '默认可恢复',
        body: '个人文件默认移入废纸篓。手滑删错，还有反悔的机会。',
      },
      {
        title: '权限有边界',
        body: '需要系统权限时，Vole 会明确说明。未授权的路径会跳过，不会假装清理成功。',
      },
      {
        title: '操作可追溯',
        body: '每次清理都有记录。做过什么、处理了什么，随时可以回看。',
      },
    ],
  },
  features: {
    kicker: '功能',
    title: '一只 Vole，理清 Mac 的每个角落。',
    items: [
      { title: '清理', body: '找出缓存、日志与常见残留，让日常清理简单、清楚。' },
      { title: '卸载', body: '不只移走 App，也尽可能找出散落在用户目录中的关联文件。' },
      { title: '优化', body: '执行范围明确的系统维护任务，让 Mac 保持清爽状态。' },
      { title: '净化', body: '定位陈旧的项目构建物，帮开发者找回被开发缓存吞掉的空间。' },
      { title: '安装包', body: '快速找出已经“落灰”的 .dmg、.pkg 等安装文件。' },
      { title: '分析', body: '看清哪个目录最占空间、大文件藏在哪里，不再靠猜。' },
      { title: '状态', body: '一眼了解 CPU、内存、磁盘与整机健康情况。' },
      { title: '历史', body: '回看清理与删除记录，让每一次操作都有迹可循。' },
    ],
  },
  howto: {
    kicker: '使用流程',
    title: '三步，找回你的磁盘空间。',
    steps: [
      { strong: '扫描', text: '让 Vole 找出值得关注的缓存、残留与大文件。' },
      { strong: '选择', text: '查看路径和大小，只勾选你确认不再需要的内容。' },
      { strong: '清理', text: '确认后执行。个人文件默认进入废纸篓。' },
    ],
    note: '你始终拥有最后决定权。',
  },
  safety: {
    kicker: '安全',
    title: '安全不是一句口号，而是默认行为。',
    items: [
      { strong: '先展示再删', text: '不会扫描完就直接删除' },
      { strong: '默认废纸篓', text: '不默认永久删除' },
      { strong: '危险路径保护', text: '不随意扩大删除范围' },
      { strong: '权限诚实', text: '不足时明确跳过，不给虚假成功' },
      { strong: '历史可回看', text: '清理结果有迹可循' },
    ],
    close: 'Vole 的目标不是“删得最多”，而是让你在释放空间时，依然清楚发生了什么。',
  },
  privacy: {
    kicker: '隐私与开源',
    title: '你的文件，不需要离开你的 Mac。',
    body: '日常扫描与清理在本地完成。Vole 不靠上传你的文件来判断什么该删。项目代码公开可查，清理逻辑与安全边界不必藏在黑盒里。',
    badges: ['本地运行', '开源透明', '无后台偷偷上传'],
  },
  audience: {
    kicker: '适用人群',
    title: '如果你也这样使用 Mac，Vole 正适合你。',
    items: [
      '磁盘经常告急，却不知道空间去了哪里',
      '卸载过很多 App，担心残留越积越多',
      '经常使用 Xcode、Rust、Node.js 等开发工具',
      '想清理 Mac，但拒绝把决定权交给“一键加速”',
      '在意隐私，希望清理过程尽量留在本地',
      '喜欢开源软件，也重视简单好用的图形界面',
    ],
  },
  compare: {
    kicker: '主张',
    title: '少一点黑盒，多一点掌控。',
    items: [
      { before: '不是扫描完直接删，', after: '而是先把候选交给你。' },
      { before: '不是默认永久清除，', after: '而是尽可能保留恢复机会。' },
      { before: '不是索要权限后沉默执行，', after: '而是把跳过与结果说清楚。' },
    ],
    close: '真正的干净，不只是腾出空间，也是心里有底。',
  },
  faq: {
    kicker: 'FAQ',
    title: '常见问题',
    items: [
      {
        q: 'Vole 会自动删除文件吗？',
        a: '不会。Vole 会先展示扫描结果，由你勾选并确认后再清理。',
      },
      {
        q: '删错了还能恢复吗？',
        a: '个人文件默认移入废纸篓，可从废纸篓恢复。只有主动选择永久删除时，文件才不会进入废纸篓。',
      },
      {
        q: '为什么需要“完全磁盘访问”？',
        a: 'macOS 会保护部分用户目录。授予完全磁盘访问后，Vole 才能更完整地扫描这些位置；不开启也可以使用，但结果可能较少。',
      },
      {
        q: '一定要启用 Root 特权助手吗？',
        a: '不需要。它只用于处理部分系统路径。不启用时，Vole 会跳过这些路径并明确提示。',
      },
      {
        q: 'Vole 会上传我的文件吗？',
        a: '日常扫描和清理在本地完成，不会在后台偷偷上传你的文件。',
      },
      {
        q: 'Vole 收费吗？',
        a: 'Vole 是遵循 GPL-3.0 许可证的开源项目，可免费下载和使用。',
      },
    ],
  },
  close: {
    title: '该轻装上阵了。',
    lead: '不用再猜空间去了哪里，也不用在“磁盘已满”和“不敢乱删”之间反复纠结。打开 Vole。看清楚，选明白，放心清。',
    note: '适用于 macOS · Universal 版本同时支持 Apple Silicon 与 Intel',
  },
  footer: {
    backHome: '返回官网',
    tagline: 'VOLE FOR MACOS · GPL-3.0 · © 悟空非空也 · Universal',
  },
}
