export const panguDistillLanding = {
  meta: {
    title: '盤古蒸餾 — 從任意對象，提取可運行的思維框架',
    description:
      '給程式設計Agent用的蒸餾技能。從思想、自我或對話裡抽出可運行的思維框架。按倉庫說明安裝。',
  },
  brandHomeLabel: 'AI之道',
  productLabel: '盤古蒸餾',
  actions: {
    install: '安裝',
    github: '查看GitHub',
    installFull: '安裝盤古蒸餾',
    openRepo: '打開倉庫',
    installRepo: '去倉庫安裝',
  },
  links: {
    install: 'https://github.com/wukongnotnull/pangu-distill#快速安装',
    github: 'https://github.com/wukongnotnull/pangu-distill',
  },
  hero: {
    eyebrow: '盤古蒸餾',
    title: '從任意對象，提取可運行的思維框架',
    lead: '裝到程式設計Agent裡。蒸完是可激活的思維框架Skill，不是摘要。',
    detail: '思想、自我、一段對話，都可以蒸。',
    trust: 'Claude Code · Cursor · Codex · OpenClaw · Gemini CLI · Apache-2.0',
  },
  pain: {
    kicker: '痛點',
    title: '金句和摘要不可運行',
    lede: 'Agent會複述「堅持」，卻不會在該判斷時按框架走。',
    items: [
      { title: '會複述，不會判斷', body: '問到取捨，回答又回到口號。' },
      { title: '有金句，沒觸發條件', body: '不知道何時該用哪一條。' },
      { title: '有結論，沒邊界', body: '沒寫清何時失效，只能假裝萬能。' },
    ],
    close: '要的不是更好看的摘要，是能按框架思考的Skill。',
  },
  demo: {
    kicker: '演示',
    title: '蒸餾「長期主義」，得到的不是「堅持」',
    lede: '一次完整蒸餾。交付物是帶觸發條件的心智模型和誠實邊界。',
    after: '蒸完按模型判斷，不再背「要長期堅持」。',
    transcript: `用戶      ❯ 蒸餾「長期主義」

盤古蒸餾  ❯ 蒸餾執行中
            ✓ 七問澄清（思想類 / 決策用途 / 無一手料）
            ✓ 腳本六路採集（著作 / 訪談 / 表達 / 批評 / 決策 / 時間線）
            ✓ 七級提取：形成故事、決策複盤、失敗、矛盾
            ✓ 4.5層通過三重驗證
            ✓ 獨立評分通過（禁止自評）

            產出：可激活的長期主義Skill心智模型（每條帶形成故事 / 觸發條件）：
            ① 複利只獎勵待得住的人
            ② 報價不是資訊
            ③ 堅持 ≠ 不改地圖（降為啟發式）

            誠實邊界：沒有緩衝時談十年是自欺；思想蒸餾不等於某位實踐者本人`,
  },
  capabilities: {
    kicker: '能力',
    title: '可運行的框架，長這樣',
    lede: '每一份Skill都要有這五層。缺誠實邊界，等於沒蒸完。',
    close: '摘要堆結論。框架告訴你何時拿起、何時放下。',
    items: [
      { title: '身份卡', body: '第一人稱：我是誰、從哪來、別人怎麼用我。' },
      { title: '心智模型', body: '3–7條。每條有形成故事、觸發條件、推理步驟和局限。' },
      { title: '表達DNA', body: '句式、口癖、禁忌詞。說話像框架裡的人。' },
      { title: '決策框架', body: '預設路徑、判斷句、可檢查的反模式。' },
      { title: '誠實邊界', body: '做不到的事、資訊缺口、何時不該用。' },
    ],
  },
  install: {
    kicker: '安裝',
    title: '按倉庫說明安裝，然後說一句',
    lede: '步驟以GitHub倉庫為準。裝好後重啟或重新掃描，再說下面任一句。',
    note: '同一份Skill可用於Claude Code、Cursor、Codex、OpenClaw、Gemini CLI。',
    phrases: ['蒸餾「長期主義」', '蒸餾我自己', '蒸餾這段對話'],
  },
  trust: {
    kicker: '信任',
    title: '做法可以核對，不報成績',
    lede: '採集走腳本。評分不能自己給自己打。',
    close: '本頁不公布分數，不編造成品清單，不編造套餐。',
    items: [
      { title: '一手料優先', body: '你給的書、逐字稿、聊天記錄優先。網搜只補缺口。' },
      { title: '腳本採集', body: '預設走著作、訪談、表達、批評、決策、時間線。失敗要記下。' },
      { title: '誠實邊界', body: '寫清做不到的事和資訊缺口。缺這一層，等於沒蒸完。' },
      { title: '禁止自評', body: '答題和評分分開。不能自己寫完自己宣布保真。' },
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: '常見問題',
    items: [
      { q: '這是給誰用的？', a: '已經在用可載入Skill的程式設計Agent的人。' },
      { q: '裝完能得到什麼？', a: '一份可激活的思維框架Skill，不是摘要或金句。' },
      { q: '怎麼安裝？', a: '打開GitHub倉庫，按「快速安裝」操作。本頁不列命令。' },
      { q: '裝完第一句說什麼？', a: '蒸餾「長期主義」。也可以蒸餾我自己，或蒸餾這段對話。' },
      {
        q: '和讓Agent「總結一下」有什麼不同？',
        a: '總結給摘錄。蒸餾給觸發條件、推理步驟和失效邊界。',
      },
      {
        q: '蒸餾我自己或這段對話，會不會上網補人格？',
        a: '不會。以你提供的材料和這段對話為準。',
      },
      { q: '必須自己準備資料嗎？', a: '有一手資料更好。不夠會寫進誠實邊界，不裝成完整。' },
      { q: '收費嗎？', a: '倉庫按Apache-2.0使用。本頁不承諾商業服務。' },
      { q: '支援哪些宿主？', a: 'Claude Code、Cursor、Codex、OpenClaw、Gemini CLI。以倉庫為準。' },
    ],
  },
  close: {
    kicker: '下一步',
    title: '思維框架，應該能跑。',
    lead: '去倉庫按說明安裝。裝完先蒸餾「長期主義」。',
  },
  footer: {
    backHome: '返回首頁',
    tagline: '盤古蒸餾 · 悟空非空也',
    legal: 'Apache-2.0 · © 悟空非空也 · 安裝與宿主說明以GitHub倉庫為準',
  },
}
