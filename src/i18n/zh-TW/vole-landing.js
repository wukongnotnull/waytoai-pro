export const voleLanding = {
  meta: {
    title: 'Vole CLI — 用 Rust 寫的 macOS 清理與監控 CLI',
    description:
      '單一 Rust 二進位 · plan → apply · 預設廢紙簍 · 清理、解除安裝、優化、洞察與監控',
  },
  brandHomeLabel: 'AI之道官網',
  productLabel: 'Vole CLI',
  planPreview: {
    aria: '示例：凍結清理計畫預覽',
    filename: 'clean.plan.json',
    badge: 'read-only · ttl 15m',
    hint: '先看候選，再決定是否 apply',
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
  heroH1: '先預覽，再清理',
  heroBadges: ['預設可復原', '純 Rust', '531 條規則', '凍結 NDJSON'],
  heroLead: 'Rust 寫的 macOS 清理與監控 CLI · 單一二進位 · 預設可復原 · 協定可編排',
  heroNote: '預設進廢紙簍，不偷偷永久刪除',
  trustBar: 'macOS 12+ · GPL-3.0 · Developer ID 公證 · Homebrew',
  actions: {
    install: '開始安裝',
    github: 'GitHub',
    docs: '查看文件',
    star: '在 GitHub 上星標',
    copyInstall: '複製安裝命令',
    copied: '已複製安裝命令',
    openReleases: '開啟 Releases',
    readProtocol: '閱讀協定文件',
    voleMacos: '了解 Vole macOS App',
    installNow: '安裝 Vole CLI',
    browseSource: '瀏覽原始碼',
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
    kicker: '痛點',
    title: '磁碟在脹，但你不敢亂刪',
    lede: '快取、日誌、殘留分散在 $HOME · 一鍵清理爽，誤傷更疼',
    items: [
      { title: '看不清', body: '幾十 GB 到底被誰佔了' },
      { title: '不敢動', body: '刪了什麼、能不能回滾，心裡沒底' },
      { title: '難編排', body: '腳本和 CI 接不上互動式全家桶' },
    ],
    close: 'Vole CLI：先出候選，你確認再執行 · 預設進廢紙簍',
  },
  value: {
    kicker: '賣點',
    title: '為可控性而設計',
    items: [
      {
        title: '先 plan，再 apply',
        body: '預設只出候選 · apply 會重驗路徑後再動手',
      },
      {
        title: '預設可復原',
        body: '進廢紙簍，不灌水 · 永久刪除須顯式 --permanent',
      },
      {
        title: '單一 Rust 二進位',
        body: '無 bash 執行時依賴，裝上就能跑',
      },
      {
        title: '協定可編排',
        body: '凍結 Plan / Report · CLI 與桌面共用',
      },
    ],
  },
  features: {
    kicker: '功能',
    title: '日常維護，一條鏈路',
    lede: '看清佔用 → 清理 / 解除安裝 → 有界優化 · 選單或子命令任選',
    items: [
      {
        cmd: 'clean',
        title: '深度清理',
        body: '531 條 TOML 規則 · 先 --plan，再 --apply',
        tip: '行為可預期',
      },
      {
        cmd: 'uninstall',
        title: '智慧解除安裝',
        body: '清掉 App 與使用者網域殘留 · 同樣 plan → apply',
        tip: '不留空殼',
      },
      {
        cmd: 'optimize',
        title: '有界優化',
        body: '無 sudo 主路徑 · 做不到的會跳過並說明',
        tip: '跳過有說明',
      },
      {
        cmd: 'analyze',
        title: '磁碟洞察',
        body: '從 $HOME 下鑽體積，找真正佔位者',
        tip: '洞察先於清理',
      },
      {
        cmd: 'status',
        title: '即時監控',
        body: 'CPU / 記憶體 / 磁碟概覽 · 可 --json',
        tip: '人也讀，機器也讀',
      },
      {
        cmd: 'history',
        title: '歷史與補全',
        body: '操作可回看 · shell 補全與白名單',
        tip: '可稽核',
      },
    ],
  },
  safety: {
    kicker: '安全',
    title: '破壞性操作，故意不順手',
    lede: '「安全優先」寫在預設行為裡，不寫在免責聲明末尾',
    items: [
      { strong: '路徑校驗', text: '刪除前重過保護清單與白名單' },
      { strong: 'plan → apply', text: '過期或路徑變了就重驗' },
      { strong: '預設可復原', text: '進廢紙簍 · 永久刪除要 --permanent' },
      { strong: '口徑誠實', text: '不把進廢紙簍誇成已釋放磁碟' },
      { strong: '操作日誌', text: 'vole history 可回看' },
    ],
    close: '不確定時寧可不刪，也不擴大範圍',
  },
  howto: {
    kicker: '用法',
    title: '三步：看清 → 確認 → 執行',
    steps: [
      { strong: '預覽', text: 'vole clean --plan，不出手' },
      { strong: '確認', text: '看 plan，排除不該動的路徑' },
      { strong: '執行', text: 'vole clean --apply <plan.json>（預設廢紙簍）' },
    ],
    note: '也可以直接執行 vole，進互動選單',
  },
  install: {
    kicker: '安裝',
    title: '裝上，先跑一次預覽',
    pathLabel: 'Homebrew（推薦）',
    alt: '預編譯包 · 原始碼建置（Rust 1.97+）',
    afterLabel: '安裝後建議',
  },
  desktop: {
    kicker: '桌面',
    title: '同一套協定，長出原生介面',
    body: 'vole-macos：SwiftUI + vole sidecar · Clean MVP 走 plan → apply',
    note: '目前聚焦清理流 · 完整桌面流還在路上',
    window: {
      aria: 'vole-macos 介面示意',
      title: 'vole-macos',
      badge: 'SwiftUI · sidecar',
      stage: 'Clean',
      metric: '47 candidates · 5.32 GB',
      status: 'plan ready · destination trash',
      action: 'Apply → Trash',
    },
  },
  compare: {
    kicker: '對比',
    title: '同源安全基因，不同側重',
    summary: '查看對比表',
    lede: '共用保護路徑與安全語意 · 實作與交付形態不同',
    headers: { dim: '維度', vole: 'Vole CLI', mole: 'Mole' },
    rows: [
      { dim: '實作', vole: '純 Rust 單一二進位', mole: 'Bash + Go' },
      { dim: '清理模型', vole: 'plan / apply + 廢紙簍', mole: 'dry-run + 深度流水線' },
      { dim: '依賴', vole: '無第三方 CLI', mole: '部分情境需額外工具' },
      { dim: '編排', vole: '凍結協定 / 桌面 sidecar', mole: '成熟全家桶更全' },
    ],
    close: '要可控可腳本 → Vole CLI · 要最全流水線 → Mole · 可並存',
    attributionBefore: '規則與安全語意源自 ',
    attributionLink: 'tw93/Mole',
    attributionAfter: ' · Vole CLI 獨立衍生，不隸屬 Mole',
  },
  faq: {
    kicker: 'FAQ',
    title: '常見問題',
    items: [
      {
        q: '會誤刪重要檔案嗎？',
        a: '有保護清單與白名單；apply 會重驗。預設廢紙簍。不確定就只跑 --plan。',
      },
      {
        q: '預設是永久刪除嗎？',
        a: '不是。永久刪除必須顯式 --permanent，且僅與 --apply 聯用。',
      },
      {
        q: '和 CleanMyMac 一類有何不同？',
        a: '開源本機 CLI，強調可稽核計畫與可宣告規則，不是封閉一鍵話術。',
      },
      {
        q: '需要連網或帳號嗎？',
        a: '清理與監控在本機完成，不依賴雲帳號。',
      },
      {
        q: '規則能改嗎？',
        a: '可以。TOML 規則可停用，也可用 VOLE_RULES_DIR 自管。',
      },
      {
        q: '權限不夠會怎樣？',
        a: '跳過並提示，不靜默擴大刪除範圍。',
      },
      {
        q: '可以寫腳本對接嗎？',
        a: '可以。--json / --json-stream 對齊凍結協定。',
      },
      {
        q: '授權條款是什麼？',
        a: 'GPL-3.0。Fork 請改名，並註明來源於 Mole / Vole。',
      },
    ],
  },
  close: {
    title: '少一點衝動，多一點把握',
    lead: '先跑 vole clean --plan，看清候選再決定',
  },
  footer: {
    backHome: '返回官網',
    tagline: 'VOLE · GPL-3.0 · © 悟空非空也 · macOS 12+',
  },
}
