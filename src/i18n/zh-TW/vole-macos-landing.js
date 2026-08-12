export const voleMacosLanding = {
  meta: {
    title: 'Vole for macOS｜先看再清，放心釋放 Mac 空間',
    description:
      'Vole 幫你找出快取、日誌、解除安裝殘留、安裝包和建置垃圾，清理前先預覽，勾選後再執行，預設移入廢紙簍，安全、透明、開源',
  },
  brandHomeLabel: 'AI之道官網',
  productLabel: 'Vole for macOS',
  mascotAlt: 'Vole 品牌吉祥物',
  screenshots: {
    hero: {
      src: '/images/vole-macos/candidates.png',
      alt: 'Vole 清理候選介面：勾選後再清理',
      caption: '先預覽，再勾選，最後清理',
    },
  },
  heroH1: ['讓 Mac 輕一點，', '讓每一次刪除都放心一點'],
  heroLead: '先預覽、再勾選、再清理，不替你亂刪，只幫你找出來',
  trustBar: '支援 Apple Silicon 與 Intel · Developer ID 簽名 · Apple 公證',
  actions: {
    download: '免費下載',
    github: '查看原始碼',
    downloadFull: '免費下載 Vole',
    browseSource: '在 GitHub 查看',
  },
  links: {
    github: 'https://github.com/wukongnotnull/vole-macos',
    releases: 'https://github.com/wukongnotnull/vole-macos/releases',
  },
  pain: {
    kicker: '痛點',
    title: '空間滿了，卻不知道該刪什麼？',
    lede: '真正難清理的，往往不是桌面上的大檔案',
    body: '它們可能是悄悄膨脹的快取、早已解除安裝的 App 殘留、散落在磁碟裡的安裝包，或佔據數十 GB 的專案建置檔案，手動找，費時，隨便刪，怕出錯，交給不透明的工具，又不放心',
    close: 'Vole 給你第三種選擇：看清楚，再清理',
  },
  value: {
    kicker: '核心價值',
    title: ['清理工具，', '不該讓人提心吊膽'],
    items: [
      {
        title: '先預覽，不盲刪',
        body: '掃描完成後，所有候選項先列給你看，刪什麼、不刪什麼，你逐項決定',
      },
      {
        title: '預設可復原',
        body: '個人檔案預設移入廢紙簍，手滑刪錯，還有反悔的機會',
      },
      {
        title: '權限有邊界',
        body: '需要系統權限時，Vole 會明確說明，未授權的路徑會跳過，不會假裝清理成功',
      },
      {
        title: '操作可追溯',
        body: '每次清理都有記錄，做過什麼、處理了什麼，隨時可以回看',
      },
    ],
  },
  features: {
    kicker: '功能',
    title: '一隻 Vole，理清 Mac 的每個角落',
    items: [
      { title: '清理', body: '找出快取、日誌與常見殘留，讓日常清理簡單、清楚' },
      { title: '解除安裝', body: '不只移走 App，也盡可能找出散落在使用者目錄中的關聯檔案' },
      { title: '優化', body: '執行範圍明確的系統維護任務，讓 Mac 保持清爽狀態' },
      { title: '淨化', body: '定位陳舊的專案建置物，幫開發者找回被開發快取吞掉的空間' },
      { title: '安裝包', body: '快速找出已經「落灰」的 .dmg、.pkg 等安裝檔案' },
      { title: '分析', body: '看清哪個目錄最佔空間、大檔案藏在哪裡，不再靠猜' },
      { title: '狀態', body: '一眼了解 CPU、記憶體、磁碟與整機健康情況' },
      { title: '歷史', body: '回看清理與刪除記錄，讓每一次操作都有跡可循' },
    ],
  },
  safety: {
    kicker: '安全',
    title: '安全不是一句口號，而是預設行為',
    items: [
      { strong: '先展示再刪', text: '不會掃描完就直接刪除' },
      { strong: '勾選後執行', text: '由你確認再清理，不擅自動手' },
      { strong: '預設廢紙簍', text: '不預設永久刪除' },
      { strong: '危險路徑保護', text: '不隨意擴大刪除範圍' },
      { strong: '權限誠實', text: '不足時明確跳過，不給虛假成功' },
      { strong: '歷史可回看', text: '清理結果有跡可循' },
    ],
    close: 'Vole 的目標不是「刪得最多」，而是讓你在釋放空間時，依然清楚發生了什麼',
  },
  privacy: {
    kicker: '隱私與開源',
    title: '你的檔案，不需要離開你的 Mac',
    body: '日常掃描與清理在本地完成，Vole 不靠上傳你的檔案來判斷什麼該刪，專案程式碼公開可查，清理邏輯與安全邊界不必藏在黑盒裡',
    badges: ['本地執行', '開源透明', '無背景偷偷上傳'],
    badgesAria: '隱私特性',
  },
  audience: {
    kicker: '適用族群',
    title: '如果你也這樣使用 Mac，Vole 正適合你',
    items: [
      '磁碟經常告急，卻不知道空間去了哪裡',
      '解除安裝過很多 App，擔心殘留越積越多',
      '經常使用 Xcode、Rust、Node.js 等開發工具',
      '想清理 Mac，但拒絕把決定權交給「一鍵加速」',
      '在意隱私，希望清理過程盡量留在本地',
      '喜歡開源軟體，也重視簡單好用的圖形介面',
    ],
  },
  compare: {
    kicker: '主張',
    title: '少一點黑盒，多一點掌控',
    items: [
      { before: '不是掃描完直接刪，', after: '而是先把候選交給你' },
      { before: '不是預設永久清除，', after: '而是盡可能保留復原機會' },
      { before: '不是索取權限後沉默執行，', after: '而是把跳過與結果說清楚' },
    ],
    close: '真正的乾淨，不只是騰出空間，也是心裡有底',
  },
  faq: {
    kicker: 'FAQ',
    title: '常見問題',
    items: [
      {
        q: 'Vole 會自動刪除檔案嗎？',
        a: '不會，Vole 會先展示掃描結果，由你勾選並確認後再清理',
      },
      {
        q: '刪錯了還能復原嗎？',
        a: '個人檔案預設移入廢紙簍，可從廢紙簍復原，只有主動選擇永久刪除時，檔案才不會進入廢紙簍',
      },
      {
        q: '為什麼需要「完全磁碟取用」？',
        a: 'macOS 會保護部分使用者目錄，授予完全磁碟取用後，Vole 才能更完整地掃描這些位置；不開啟也可以使用，但結果可能較少',
      },
      {
        q: '一定要啟用 Root 特權輔助程式嗎？',
        a: '不需要，它只用來處理部分系統路徑，不啟用時，Vole 會跳過這些路徑並明確提示',
      },
      {
        q: 'Vole 會上傳我的檔案嗎？',
        a: '日常掃描和清理在本地完成，不會在背景偷偷上傳你的檔案',
      },
      {
        q: 'Vole 收費嗎？',
        a: 'Vole 是遵循 GPL-3.0 授權的開源專案，可免費下載和使用',
      },
    ],
  },
  close: {
    kicker: '下一步',
    title: '該輕裝上陣了',
    lead: '不用再猜空間去了哪裡，也不用在「磁碟已滿」和「不敢亂刪」之間反覆糾結，打開 Vole，看清楚，選明白，放心清',
    note: '適用於 macOS · Universal 版本同時支援 Apple Silicon 與 Intel',
  },
  footer: {
    backHome: '返回官網',
    tagline: 'VOLE FOR MACOS · GPL-3.0 · © 悟空非空也 · Universal',
  },
}
