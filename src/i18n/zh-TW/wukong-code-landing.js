export const wukongCodeLanding = {
  meta: {
    title: 'Wukong Code｜讓程式設計智能體像工程師一樣工作',
    description:
      '面向程式設計智能體的軟體開發方法論，從需求探索、設計規劃到TDD、程式碼審查與最終驗證。',
  },
  brandHomeLabel: 'AI之道官網',
  productLabel: 'Wukong Code',
  actions: {
    install: '立即安裝',
    github: '查看GitHub',
    installFull: '立即安裝Wukong Code',
  },
  links: {
    install:
      'https://github.com/wukongnotnull/wukong-code/blob/main/README.zh-TW.md#支援的智慧體與安裝方式',
    github: 'https://github.com/wukongnotnull/wukong-code',
    docs: 'https://github.com/wukongnotnull/wukong-code/blob/main/README.zh-CN.md',
  },
  hero: {
    eyebrow: 'Wukong Code',
    title: '讓程式設計智能體像工程師一樣工作',
    lead: '面向程式設計智能體的軟體開發方法論。',
    detail:
      '從需求探索、設計規劃到TDD、程式碼審查與最終驗證，讓AI不只會生成程式碼，更能完成可靠的軟體工程。',
    trust: '26個頂層技能 · 10種開發環境 · 核心零依賴 · MIT開源',
  },
  pipeline: {
    aria: '從需求探索到可靠交付的工程流水線',
    tddStatesAria: 'TDD狀態',
    fallback: '未通過就回到對應階段補充證據',
    stages: [
      {
        key: 'discover',
        title: '需求探索',
        detail: '釐清目標、邊界與驗收標準',
        output: '需求說明',
      },
      {
        key: 'design',
        title: '設計確認',
        detail: '比較方案並取得確認',
        output: '設計規格',
      },
      {
        key: 'plan',
        title: '實施計畫',
        detail: '拆分任務、風險與驗證指令',
        output: '實施計畫',
      },
      {
        key: 'tdd',
        title: 'TDD',
        detail: 'RED → GREEN → REFACTOR',
        output: '通過測試',
        states: ['RED', 'GREEN', 'REFACTOR'],
      },
      {
        key: 'review',
        title: '程式碼審查',
        detail: '檢查需求符合度與程式碼品質',
        output: '審查記錄',
        status: 'evidence attached',
      },
      {
        key: 'verify',
        title: '最終驗證',
        detail: '執行最新測試、建置與重現',
        output: '驗證記錄',
        status: 'PASS',
      },
      {
        key: 'integrate',
        title: '合併 / PR / 保留分支',
        detail: '由你決定最終整合方式',
        output: '可靠交付',
      },
    ],
  },
  pain: {
    kicker: '痛點',
    title: 'AI寫得很快，交付卻未必可靠',
    items: [
      '需求還沒說清楚，程式碼已經生成。',
      'Bug沒有定位，修改全靠猜測。',
      '測試還沒執行，智能體已經宣布完成。',
    ],
    close:
      'Wukong Code為程式設計智能體補上缺失的工程流程，讓每一次實作都有設計、測試與驗證依據。',
  },
  capabilities: {
    kicker: '核心能力',
    title: '把可靠的軟體工程變成預設工作方式',
    items: [
      {
        title: '先設計，再編碼',
        body: '先釐清目標、比較方案並取得確認，減少方向錯誤帶來的返工。',
      },
      {
        title: '真正的測試驅動開發',
        body: '遵循RED–GREEN–REFACTOR，先看到失敗，再完成最小實作。',
      },
      {
        title: '系統化除錯',
        body: '先重現問題、收集證據、追蹤根因，再提出修復方案。',
      },
      {
        title: '全程審查',
        body: '持續檢查需求符合度與程式碼品質，及時發現實作偏差。',
      },
      {
        title: '驗證後再宣布完成',
        body: '沒有最新的測試、建置或重現結果，就不把判斷當成結論。',
      },
      {
        title: '按任務自動觸發',
        body: '不必反覆輸入特殊提示詞，技能會根據上下文選擇合適的工作流程。',
      },
    ],
  },
  evidence: {
    kicker: '交付證據',
    checksAria: '驗證清單',
    title: '從想法到可靠交付',
    lead: '簡單任務保持簡單，複雜任務獲得足夠的工程約束。',
    command: '$ wukong run --task feature',
    lines: [
      '需求探索 ........ ✓',
      '設計確認 ........ ✓',
      '實施計畫 ........ ✓',
      'TDD（RED）....... ✓',
      'TDD（GREEN）..... ✓',
      '程式碼審查 ...... ✓  evidence attached',
      '最終驗證 ........ ✓  PASS',
      '合併 / PR ........ ready',
    ],
    checks: [
      { label: '單元測試', value: '通過' },
      { label: '整合測試', value: '通過' },
      { label: '程式碼審查', value: '已完成' },
      { label: '最新建置', value: '通過' },
    ],
  },
  productDesign: {
    kicker: '產品設計',
    title: 'Product Design，也在同一條工作流程裡',
    lead: '從產品研究、體驗稽核和視覺探索，到URL或視覺稿轉前端，再到Design QA。',
    stages: [
      { label: 'VISUAL EXPLORE', title: '選擇設計方向' },
      { label: 'BUILD', title: '實作真實介面' },
      { label: 'DESIGN QA', title: '對比真實渲染' },
    ],
    mockLabel: '視覺稿',
    renderLabel: '真實渲染',
    toggleLabel: '切換對比檢視',
    preview: {
      title: '專案看板',
      metric: '交付流程',
      value: '設計 → 實作',
      delta: 'Design QA',
      items: [
        { label: '需求審查', mock: '待整理', render: '已驗證' },
        { label: '互動狀態', mock: '未標註', render: '已覆蓋' },
        { label: '設計檢查', mock: '待核對', render: '通過' },
      ],
    },
  },
  compare: {
    kicker: '方法對比',
    title: '不只是提示詞範本',
    caption: '普通提示詞與Wukong Code的工作方式對比',
    headers: {
      dimension: '維度',
      prompt: '普通提示詞',
      wukong: 'Wukong Code',
    },
    rows: [
      {
        dimension: '觸發方式',
        prompt: '依賴手動提醒',
        wukong: '根據任務自動觸發',
      },
      {
        dimension: '關注範圍',
        prompt: '關注程式碼生成',
        wukong: '覆蓋完整交付流程',
      },
      {
        dimension: '除錯方式',
        prompt: '除錯依賴猜測',
        wukong: '先調查根因',
      },
      {
        dimension: '完成標準',
        prompt: '完成依賴判斷',
        wukong: '完成需要驗證證據',
      },
    ],
  },
  environments: {
    kicker: '支援環境',
    title: '在你熟悉的環境中使用',
    lead: '核心零依賴，不替專案安裝工具，不覆蓋儲存庫既有指令。',
    items: [
      'Antigravity',
      'Claude Code',
      'Codex App',
      'Codex CLI',
      'Cursor',
      'Factory Droid',
      'GitHub Copilot CLI',
      'Kimi Code',
      'OpenCode',
      'Pi',
    ],
  },
  close: {
    kicker: '下一步',
    title: '程式碼可以快速生成，工程品質不能依靠運氣',
    lead: '讓智能體在正確的時間做正確的事，讓你的判斷出現在關鍵節點。',
    statement:
      'Wukong Code，讓AI生成的不只是程式碼，而是更值得信任的交付。',
  },
  footer: {
    backHome: '返回官網',
    tagline: 'WUKONG CODE · MIT · © 悟空非空也',
  },
}
