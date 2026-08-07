export const voleLanding = {
  meta: {
    title: 'Vole — 用 Rust 写的 macOS 清理与监控 CLI',
    description:
      '单一 Rust 二进制。清理、卸载、优化、磁盘洞察与实时监控。plan → apply 两阶段，默认进废纸篓。531 条可声明规则，协议可编排。',
  },
  brandHomeLabel: 'AI之道官网',
  productLabel: 'Vole',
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
    { "path": "~/Library/Caches/…", "bytes": 4283910120 },
    { "path": "~/Library/Logs/…", "bytes": 812044288 },
    { "path": "…/orphan.app support", "bytes": 190521344 }
  ],
  "totals": { "candidates": 47, "bytes": 5316474752 }
}`,
  },
  heroH1: '先预览，再清理。Mac 空间，干干净净交回来。',
  heroBadges: ['默认可恢复', '纯 Rust', '531 条规则', '冻结 NDJSON'],
  heroLead:
    '用 Rust 实现的 macOS 清理与监控 CLI。单一二进制 · 类型安全 · 默认可恢复 · 协议可编排。',
  heroNote:
    '默认移入废纸篓，不偷偷永久删除。需要自动化时，同一套冻结协议也能喂给脚本和桌面端。',
  trustBar: 'macOS 12+ · GPL-3.0 · Developer ID 签名公证 · Homebrew 一键装',
  actions: {
    install: '开始安装',
    docs: '查看文档',
    star: '在 GitHub 上星标',
    copyInstall: '复制安装命令',
    copied: '已复制安装命令',
    openReleases: '打开 Releases',
    readProtocol: '阅读协议文档',
    voleMacos: '了解 vole-macos',
    installNow: '安装 Vole',
    browseSource: '浏览源码',
  },
  links: {
    github: 'https://github.com/wukongnotnull/vole',
    releases: 'https://github.com/wukongnotnull/vole/releases',
    protocol: 'https://github.com/wukongnotnull/vole/blob/main/docs/protocol.md',
    voleMacos: 'https://github.com/wukongnotnull/vole-macos',
    mole: 'https://github.com/tw93/Mole',
  },
  installCommands: `brew tap wukongnotnull/vole https://github.com/wukongnotnull/vole
brew install vole`,
  firstCommand: 'vole clean --plan',
  pain: {
    kicker: '痛点',
    title: '磁盘在胀，但你不敢乱删。',
    lede: '缓存、日志、已卸应用残留、开发工具垃圾——它们分散在 $HOME 与系统边角。一键清理很爽，误伤偏好、密钥或工作目录更疼。',
    items: [
      { title: '看不清', body: '「到底谁占了这几十 GB？」目录层层叠叠，直觉经常错。' },
      { title: '不敢动', body: '黑盒清理：删了什么、能不能回滚，心里没底。' },
      { title: '难编排', body: '想用脚本 / CI / 自家工具链接清理流程，却卡在交互式全家桶。' },
    ],
    close: 'Vole 的答案很简单：先给出候选与体积，你确认后再执行；默认进废纸篓，口径诚实可审计。',
  },
  value: {
    kicker: '卖点',
    title: '为可控性而设计，而不是为点击率。',
    items: [
      {
        title: '先 plan，再 apply',
        body: '清理 / 卸载 / 优化默认只产出候选。apply 视 plan 为不可信输入，TTL + 路径重验后再动手。',
      },
      {
        title: '默认可恢复',
        body: '默认进废纸篓，而不是直接永久删除。报告区分 trashed_bytes / deleted_bytes，不灌水。',
      },
      {
        title: '单一 Rust 二进制',
        body: '不依赖 bash 运行时，也不要求用户额外安装 fd / jq / sqlite3。装上就能跑。',
      },
      {
        title: '协议可编排',
        body: '冻结 NDJSON / Plan / Report：CLI、脚本与未来桌面 app 共用同一编排层。',
      },
    ],
  },
  features: {
    kicker: '功能',
    title: '日常维护，一条命令链路走完。',
    lede: '从看清占用，到清掉该清的，再到卸载残留与有界优化——交互菜单或子命令任选。',
    items: [
      {
        cmd: 'clean',
        title: '深度清理：扫得到，也说得出删什么。',
        body: '扫描缓存、日志、残留与用户域孤儿应用数据。531 条高价值规则以 TOML 声明——可 diff、可禁用、可回归。先 --plan 预览，再 --apply 执行。',
        tip: '规则数据化，行为可预期。',
      },
      {
        cmd: 'uninstall',
        title: '卸掉 App，连同藏在用户域的尾巴。',
        body: '移除应用本体，并清理 Application Support、Caches、Preferences、LaunchAgents 等用户域残留。同样走 plan → apply。',
        tip: '卸载不该只剩一个空壳图标。',
      },
      {
        cmd: 'optimize',
        title: '有界维护，不装神秘黑科技。',
        body: '缓存重建、偏好修复、LaunchServices、sqlite vacuum、Dock 等无 sudo 主路径任务。做不到的长尾会跳过并写明原因。',
        tip: '优化有边界，跳过有说明。',
      },
      {
        cmd: 'analyze',
        title: '目录体积下钻，找出真正的占位者。',
        body: '从 $HOME 或指定路径开始下钻；硬链接去重、折叠目录、并行遍历。',
        tip: '洞察先于清理。',
      },
      {
        cmd: 'status',
        title: '健康面板，人类可读，机器也可读。',
        body: 'CPU / 内存 / 磁盘等实时概览。需要脚本时加 --json 或 --json-stream。',
        tip: '同一工具，服务眼睛也服务自动化。',
      },
      {
        cmd: 'history',
        title: '做过的事留痕，终端补全跟上手。',
        body: 'vole history 审计操作；shell 补全降低记命令成本。白名单可持久化。',
        tip: '可审计，可跳过噪音。',
      },
    ],
  },
  safety: {
    kicker: '安全',
    title: '破坏性操作最怕的是「顺手」。Vole 故意不顺手。',
    lede: '本地系统维护会动到真文件。Vole 把「安全优先」写进默认行为，而不是写进免责声明末尾。',
    items: [
      { strong: '路径校验', text: '删除前重新过保护清单与白名单' },
      { strong: 'plan → apply', text: 'apply 不信任旧 plan；过期或路径变了就重验' },
      { strong: '默认可恢复', text: '进废纸篓；需要永久删除须显式 --permanent' },
      { strong: '口径诚实', text: '报告不把「进废纸篓」夸成「已释放磁盘」' },
      { strong: '操作日志', text: 'vole history 可回看' },
    ],
    close: '高风险或不确定时，Vole 会跳过、拒绝或要求更强确认——宁可少删，也不扩大删除范围。',
  },
  howto: {
    kicker: '用法',
    title: '三步：看清 → 确认 → 执行。',
    steps: [
      {
        strong: '预览',
        text: 'vole clean --plan（或卸载 / 优化的 --plan）产出候选与体积，不改动文件。',
      },
      { strong: '确认', text: '看 plan、勾白名单、排除不该动的路径。' },
      {
        strong: '执行',
        text: 'vole clean --apply <plan.json>。默认进废纸篓；要永久删除再加 --permanent。',
      },
    ],
    note: '日常入口也可以是交互菜单：终端里直接运行 vole。',
  },
  install: {
    kicker: '安装',
    title: '安装，然后先跑一次预览。',
    pathLabel: 'Homebrew（推荐）',
    alt: '预编译包（Developer ID 签名 + 公证）· 源码构建（Rust 1.97+）',
    afterLabel: '安装后第一行建议',
  },
  desktop: {
    kicker: '桌面',
    title: '同一套协议，正在长出原生界面。',
    body: 'vole-macos 是配套的 SwiftUI 客户端：内嵌 vole sidecar，Clean MVP 支持 plan → 勾选 → apply，默认废纸篓。本地运行，需完全磁盘访问（FDA）。',
    note: '图形端目前聚焦清理流；卸载 / 优化 / 状态等桌面完整流仍在后续里程碑。',
  },
  compare: {
    kicker: '对比',
    title: '和 Mole 同源安全基因，不同产品侧重。',
    summary: '查看对比表',
    lede: '共享保护路径、白名单、操作日志等安全语义；实现与交付形态不同。',
    headers: { dim: '维度', vole: 'Vole', mole: 'Mole' },
    rows: [
      { dim: '实现', vole: '纯 Rust 单一二进制', mole: 'Bash + Go 混合' },
      {
        dim: '清理模型',
        vole: '--plan / --apply + 默认废纸篓',
        mole: '--dry-run + 深度清理流水线',
      },
      { dim: '依赖', vole: '无第三方 CLI 依赖', mole: '部分场景推荐额外工具' },
      {
        dim: '编排',
        vole: '冻结 NDJSON / Plan，桌面 sidecar 同构',
        mole: '成熟全家桶更全',
      },
    ],
    close: '要可控、可脚本、现代化单一二进制 → 选 Vole。要最全成熟流水线 → 用 Mole。两者可以并存。',
    attributionBefore: '清理规则知识、路径保护与安全校验语义源自 ',
    attributionLink: 'tw93/Mole',
    attributionAfter: '。Vole 是独立衍生项目，不隶属于 Mole。',
  },
  faq: {
    kicker: 'FAQ',
    title: '常见问题',
    items: [
      {
        q: '会不会误删重要文件？',
        a: '删除前走保护清单与白名单；apply 会重验。默认进废纸篓。仍不确定时，只跑 --plan，不要 --apply。',
      },
      {
        q: '默认是不是永久删除？',
        a: '不是。默认废纸篓；永久删除必须显式 --permanent，且仅与 --apply 联用。',
      },
      {
        q: '和 CleanMyMac 一类商业清理软件有何不同？',
        a: 'Vole 是开源 GPL-3.0 的本地 CLI（及配套原生桌面端方向），强调可审计计划、可声明规则与机器可读协议，而不是封闭的一键营销话术。',
      },
      {
        q: '需要联网或账号吗？',
        a: '清理与监控在本地完成。安装可通过 Homebrew 或 GitHub Releases；使用期不依赖云账号。',
      },
      {
        q: '规则从哪来？能改吗？',
        a: '高价值规则以 TOML 发布（当前 531 条）。可禁用、可自管规则目录（VOLE_RULES_DIR）；行为可 fixture 回归。',
      },
      {
        q: '权限不够会怎样？',
        a: '高风险或无权路径会跳过并给出明确提示，而不是静默扩大删除范围。',
      },
      {
        q: '可以写脚本对接吗？',
        a: '可以。--json / --json-stream 与冻结协议文档对齐，便于脚本与桌面 sidecar 同构编排。',
      },
      {
        q: '许可证是什么？',
        a: 'GPL-3.0。Fork 并做自有产品时请更换名称以免混淆，并注明来源于 Mole / Vole。',
      },
    ],
  },
  close: {
    title: '少删一点冲动，多留一点把握。',
    lead: '装上 Vole，先跑一次 vole clean --plan。看清候选，再决定要不要 apply。',
  },
  footer: {
    navAria: '相关页面',
    github: 'GitHub',
    backHome: '返回官网',
    tagline:
      'VOLE · GPL-3.0 · © 悟空非空也 · macOS 12+ · 独立衍生自 Mole 的清理知识底座，不隶属 Mole',
  },
}
