export const voleLanding = {
  meta: {
    title: 'Vole CLI — 用 Rust 写的 macOS 清理与监控 CLI',
    description:
      '单一 Rust 二进制 · plan → apply · 默认废纸篓 · 清理、卸载、优化、洞察与监控',
  },
  brandHomeLabel: 'AI之道官网',
  productLabel: 'Vole CLI',
  planPreview: {
    aria: '示例：冻结清理计划预览',
    filename: 'clean.plan.json',
    badge: 'read-only · ttl 15m',
    hint: '先看候选，再决定是否 apply',
    code: `{
  "schema": "vole.plan.v1",
  "action": "clean",
  "destination": "trash",
  "candidates": [
    { "path": "~/Library/Caches/…", "bytes": 4.28e9 },
    { "path": "~/Library/Logs/…", "bytes": 812e6 }
  ],
  "totals": { "candidates": 47, "bytes": 5.32e9 }
}`,
  },
  heroH1: '先预览，再清理',
  heroBadges: ['默认可恢复', '纯 Rust', '531 条规则', '冻结 NDJSON'],
  heroLead: 'Rust 写的 macOS 清理与监控 CLI · 单一二进制 · 默认可恢复 · 协议可编排',
  heroNote: '默认进废纸篓，不偷偷永久删除',
  trustBar: 'macOS 12+ · GPL-3.0 · Developer ID 公证 · Homebrew',
  actions: {
    install: '开始安装',
    github: 'GitHub',
    docs: '查看文档',
    star: '在 GitHub 上星标',
    copyInstall: '复制安装命令',
    copied: '已复制安装命令',
    openReleases: '打开 Releases',
    readProtocol: '阅读协议文档',
    voleMacos: '了解 Vole macOS App',
    installNow: '安装 Vole CLI',
    browseSource: '浏览源码',
  },
  links: {
    github: 'https://github.com/wukongnotnull/vole',
    releases: 'https://github.com/wukongnotnull/vole/releases',
    protocol: 'https://github.com/wukongnotnull/vole/blob/main/docs/protocol.md',
    voleMacos: '/vole-macos/',
    mole: 'https://github.com/tw93/Mole',
  },
  installCommands: `brew tap wukongnotnull/vole https://github.com/wukongnotnull/vole
brew install vole`,
  firstCommand: 'vole clean --plan',
  pain: {
    kicker: '痛点',
    title: '磁盘在胀，但你不敢乱删',
    lede: '缓存、日志、残留分散在 $HOME · 一键清理爽，误伤更疼',
    items: [
      { title: '看不清', body: '几十 GB 到底被谁占了' },
      { title: '不敢动', body: '删了什么、能不能回滚，心里没底' },
      { title: '难编排', body: '脚本和 CI 接不上交互式全家桶' },
    ],
    close: 'Vole CLI：先出候选，你确认再执行 · 默认进废纸篓',
  },
  value: {
    kicker: '卖点',
    title: '为可控性而设计',
    items: [
      {
        title: '先 plan，再 apply',
        body: '默认只出候选 · apply 会重验路径后再动手',
      },
      {
        title: '默认可恢复',
        body: '进废纸篓，不灌水 · 永久删除须显式 --permanent',
      },
      {
        title: '单一 Rust 二进制',
        body: '无 bash 运行时依赖，装上就能跑',
      },
      {
        title: '协议可编排',
        body: '冻结 Plan / Report · CLI 与桌面共用',
      },
    ],
  },
  features: {
    kicker: '功能',
    title: '日常维护，一条链路',
    lede: '看清占用 → 清理 / 卸载 → 有界优化 · 菜单或子命令任选',
    items: [
      {
        cmd: 'clean',
        title: '深度清理',
        body: '531 条 TOML 规则 · 先 --plan，再 --apply',
        tip: '行为可预期',
      },
      {
        cmd: 'uninstall',
        title: '智能卸载',
        body: '清掉 App 与用户域残留 · 同样 plan → apply',
        tip: '不留空壳',
      },
      {
        cmd: 'optimize',
        title: '有界优化',
        body: '无 sudo 主路径 · 做不到的会跳过并说明',
        tip: '跳过有说明',
      },
      {
        cmd: 'analyze',
        title: '磁盘洞察',
        body: '从 $HOME 下钻体积，找真正占位者',
        tip: '洞察先于清理',
      },
      {
        cmd: 'status',
        title: '实时监控',
        body: 'CPU / 内存 / 磁盘概览 · 可 --json',
        tip: '人也读，机器也读',
      },
      {
        cmd: 'history',
        title: '历史与补全',
        body: '操作可回看 · shell 补全与白名单',
        tip: '可审计',
      },
    ],
  },
  safety: {
    kicker: '安全',
    title: '破坏性操作，故意不顺手',
    lede: '「安全优先」写在默认行为里，不写在免责声明末尾',
    items: [
      { strong: '路径校验', text: '删除前重过保护清单与白名单' },
      { strong: 'plan → apply', text: '过期或路径变了就重验' },
      { strong: '默认可恢复', text: '进废纸篓 · 永久删除要 --permanent' },
      { strong: '口径诚实', text: '不把进废纸篓夸成已释放磁盘' },
      { strong: '操作日志', text: 'vole history 可回看' },
    ],
    close: '不确定时宁可不删，也不扩大范围',
  },
  howto: {
    kicker: '用法',
    title: '三步：看清 → 确认 → 执行',
    steps: [
      { strong: '预览', text: 'vole clean --plan，不出手' },
      { strong: '确认', text: '看 plan，排除不该动的路径' },
      { strong: '执行', text: 'vole clean --apply <plan.json>（默认废纸篓）' },
    ],
    note: '也可以直接运行 vole，进交互菜单',
  },
  install: {
    kicker: '安装',
    title: '装上，先跑一次预览',
    pathLabel: 'Homebrew（推荐）',
    alt: '预编译包 · 源码构建（Rust 1.97+）',
    afterLabel: '安装后建议',
  },
  desktop: {
    kicker: '桌面',
    title: '同一套协议，长出原生界面',
    body: 'vole-macos：SwiftUI + vole sidecar · Clean MVP 走 plan → apply',
    note: '目前聚焦清理流 · 完整桌面流还在路上',
    window: {
      aria: 'vole-macos 界面示意',
      title: 'vole-macos',
      badge: 'SwiftUI · sidecar',
      stage: 'Clean',
      metric: '47 candidates · 5.32 GB',
      status: 'plan ready · destination trash',
      action: 'Apply → Trash',
    },
  },
  compare: {
    kicker: '对比',
    title: '同源安全基因，不同侧重',
    summary: '查看对比表',
    lede: '共享保护路径与安全语义 · 实现与交付形态不同',
    headers: { dim: '维度', vole: 'Vole CLI', mole: 'Mole' },
    rows: [
      { dim: '实现', vole: '纯 Rust 单一二进制', mole: 'Bash + Go' },
      { dim: '清理模型', vole: 'plan / apply + 废纸篓', mole: 'dry-run + 深度流水线' },
      { dim: '依赖', vole: '无第三方 CLI', mole: '部分场景需额外工具' },
      { dim: '编排', vole: '冻结协议 / 桌面 sidecar', mole: '成熟全家桶更全' },
    ],
    close: '要可控可脚本 → Vole CLI · 要最全流水线 → Mole · 可并存',
    attributionBefore: '规则与安全语义源自 ',
    attributionLink: 'tw93/Mole',
    attributionAfter: ' · Vole CLI 独立衍生，不隶属 Mole',
  },
  faq: {
    kicker: 'FAQ',
    title: '常见问题',
    items: [
      {
        q: '会误删重要文件吗？',
        a: '有保护清单与白名单；apply 会重验。默认废纸篓。不确定就只跑 --plan。',
      },
      {
        q: '默认是永久删除吗？',
        a: '不是。永久删除必须显式 --permanent，且仅与 --apply 联用。',
      },
      {
        q: '和 CleanMyMac 一类有何不同？',
        a: '开源本地 CLI，强调可审计计划与可声明规则，不是封闭一键话术。',
      },
      {
        q: '需要联网或账号吗？',
        a: '清理与监控本地完成，不依赖云账号。',
      },
      {
        q: '规则能改吗？',
        a: '可以。TOML 规则可禁用，也可用 VOLE_RULES_DIR 自管。',
      },
      {
        q: '权限不够会怎样？',
        a: '跳过并提示，不静默扩大删除范围。',
      },
      {
        q: '可以写脚本对接吗？',
        a: '可以。--json / --json-stream 对齐冻结协议。',
      },
      {
        q: '许可证是什么？',
        a: 'GPL-3.0。Fork 请改名，并注明来源于 Mole / Vole。',
      },
    ],
  },
  close: {
    title: '少一点冲动，多一点把握',
    lead: '先跑 vole clean --plan，看清候选再决定',
  },
  footer: {
    backHome: '返回官网',
    tagline: 'VOLE · GPL-3.0 · © 悟空非空也 · macOS 12+',
  },
}
