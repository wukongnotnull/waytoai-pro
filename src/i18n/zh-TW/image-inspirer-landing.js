export const imageInspirerLanding = {
  meta: {
    title: '靈感繪｜1538個圖片提示詞案例',
    description: '1538個圖片提示詞案例，覆蓋13類。看得見、學得會、改得了。',
  },
  brandHomeLabel: 'AI之道',
  productLabel: '靈感繪',
  actions: {
    install: '安裝',
    github: '查看GitHub',
    installFull: '安裝靈感繪',
    copyInstall: '複製命令',
    copied: '已複製',
  },
  links: {
    github: 'https://github.com/wukongnotnull/image-inspirer',
    install: 'https://github.com/wukongnotnull/image-inspirer#快速安装',
  },
  installCommand: 'npx skills add wukongnotnull/image-inspirer',
  hero: {
    eyebrow: '靈感繪.skill',
    title: '看得見、學得會、改得了',
    lead: '1538個案例，覆蓋13類。',
    detail: '每個案例都有成品圖。先看圖，再改成你的。',
    trust: '13類 · 1538案例 · GPT-Image2 · Apache-2.0',
  },
  demo: {
    aria: '搜尋案例並複用的對話示例',
    chrome: 'image-inspirer',
    userLabel: 'user',
    user: '有沒有資訊圖視覺化的案例？',
    skillLabel: 'skill',
    skill: '讀取圖表與資訊視覺化，找到149個案例',
    caseKicker: '案例01 · 9:16',
    caseTitle: '城市生命系統圖譜',
    caseBody: '等距剖面資訊圖，工程白皮書風格。',
  },
  pain: {
    kicker: '痛點',
    title: '提示詞寫得出，圖卻對不上',
    items: [
      '需求沒說清，提示詞已經寫飛。',
      '搜得到圖，找不到帶成品的案例。',
      '類型、主體、風格一糊，出圖就翻車。',
    ],
    close: '1538個案例和避坑方法，裝進Agent就能用。',
  },
  capabilities: {
    kicker: '能力',
    title: '搜尋、啟發、二次創作',
    items: [
      {
        title: '搜案例，直接複用',
        body: '按類型定位，精選帶成品圖的提示詞。',
      },
      {
        title: '先問清楚再畫',
        body: '類型、主體、用途、風格、比例，逐項確認。',
      },
      {
        title: '按案例改一版',
        body: '改主體、標題和約束，不從空白猜。',
      },
      {
        title: '避坑寫進提示詞',
        body: '文字可讀、風格鎖定、參數完整。',
      },
    ],
  },
  categories: {
    kicker: '分類',
    title: '13類，1538個案例',
    lede: '每類都有提示詞和成品圖，按用途搜。',
    totalLabel: '總計',
    items: [
      { name: '海報與排版', count: '344', hint: '商業海報、電影海報、封面' },
      { name: '攝影與寫實', count: '258', hint: '人像、產品、時尚大片' },
      { name: '插畫與藝術', count: '206', hint: '日漫、國風、水彩、科幻' },
      { name: 'UI與介面', count: '161', hint: 'App、網頁、組件、截圖' },
      { name: '圖表與資訊視覺化', count: '149', hint: '資訊圖、流程、拆解' },
      { name: '商品與電商', count: '103', hint: '主圖、詳情頁、產品廣告' },
      { name: '其他應用場景', count: '94', hint: '創意合成、跨界混搭' },
      { name: '人物與角色', count: '65', hint: '角色設定、卡牌、動作' },
      { name: '品牌與標誌', count: '51', hint: 'Logo、品牌視覺、圖示' },
      { name: '場景與敘事', count: '37', hint: '電影感、分鏡、故事畫面' },
      { name: '建築與空間', count: '36', hint: '室內、建築渲染、城市' },
      { name: '文件與出版物', count: '20', hint: '雜誌、菜單、報紙、筆記' },
      { name: '歷史與古風題材', count: '14', hint: '朝代、歷史人物、國潮' },
    ],
  },
  howto: {
    kicker: '怎麼用',
    title: '三種用法',
    steps: [
      {
        strong: '已有明確需求',
        text: '搜類型，複用最近的案例，再改一版。',
      },
      {
        strong: '只有一句「好看」',
        text: '先確認類型、用途和風格，再選方向。',
      },
      {
        strong: '要定製一張圖',
        text: '鎖定主體、標題、比例和約束，再出提示詞。',
      },
    ],
  },
  install: {
    kicker: '安裝',
    title: '裝進你正在用的Agent',
    pathLabel: 'terminal',
    afterLabel: '裝好後，可以直接這樣說',
    alt: '也可以把倉庫地址發給Agent，讓它幫你裝。',
    prompts: [
      '幫我找資訊圖視覺化的案例',
      '生成一個國潮風的海報提示詞',
      '給我一個好看的圖片',
    ],
  },
  principles: {
    kicker: '避坑',
    title: '好提示詞，先寫死這五件事',
    items: [
      { strong: '類型明確', text: '海報、UI、攝影、插畫，先說清品類。' },
      { strong: '主體具體', text: '寫具體的人、物、場景，不要停在「好看」。' },
      { strong: '風格鎖定', text: '寫實、電影感、極簡、國風，風格要指定。' },
      { strong: '參數完整', text: '比例、解析度、構圖，該有的都寫上。' },
      { strong: '文字可讀', text: '畫面裡有字，就必須要求清晰可讀。' },
    ],
  },
  faq: {
    kicker: '問答',
    title: '安裝和使用',
    items: [
      {
        q: '靈感繪是什麼？',
        a: '給Agent用的圖片提示詞技能。按類型搜尋1538個案例，再基於案例改寫。',
      },
      {
        q: '怎麼安裝？',
        a: '用npx skills add wukongnotnull/image-inspirer。也可以把GitHub地址發給Agent。',
      },
      {
        q: '和普通提示詞範本有什麼不同？',
        a: '每個案例都有成品圖，並按類型補上避坑約束。',
      },
      {
        q: '必須連網或註冊帳號嗎？',
        a: '技能和案例在本機。出圖仍看你用的圖像模型，靈感繪不要求額外帳號。',
      },
    ],
  },
  close: {
    kicker: '下一步',
    title: '先看一張圖',
    lead: '看見能成的圖，再改成你的。',
    statement: '看得見、學得會、改得了。',
  },
  footer: {
    backHome: '返回首頁',
    tagline: 'IMAGE INSPIRER · APACHE-2.0 · © 悟空非空也',
  },
}
