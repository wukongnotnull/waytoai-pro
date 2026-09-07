export const niukxLanding = {
  meta: {
    title: 'NiukX — 讓每個人擁有自己的社交網路',
    description: '連接1000位牛人是願景。進入社群，或用Docker在自己的機器上跑起一份社交網路。',
  },
  brandHomeLabel: 'AI之道',
  productLabel: 'NiukX',
  actions: {
    enter: '官方社群平台',
    selfHost: '一鍵自託管',
    copyCommand: '複製命令',
    copied: '已複製',
    openGithub: '打開GitHub',
    openDockerHub: 'Docker Hub',
  },
  links: {
    community: 'https://niukx.waytoai.cn',
    github: 'https://github.com/wukongnotnull/NiukX',
    dockerHub: 'https://hub.docker.com/r/wukongnotnull/sns',
    latestJson: 'https://raw.githubusercontent.com/wukongnotnull/NiukX/main/latest.json',
  },
  installCommand: `docker run -d \\
  --name sns \\
  -p 80:80 \\
  -m 4g \\
  -v sns-data:/data \\
  -v /var/run/docker.sock:/var/run/docker.sock \\
  --restart unless-stopped \\
  wukongnotnull/sns:latest`,
  hero: {
    eyebrow: 'NiukX',
    title: '連接1000位牛人',
    lead: '讓每個人擁有自己的社交網路',
    constellationAlt: '',
  },
  pain: {
    kicker: '痛點',
    title: '社交關係不該鎖在別人的平台裡',
    lede: '粉絲、學員、同行散落在別人的產品裡。規則一變，關係就斷。你可以加入官方社群，也可以自己開一份。',
    items: [
      { title: '人在別人家裡', body: '關係存在別人的帳號體系裡，一改規則就帶走。' },
      { title: '規則說變就變', body: '平台改推薦、改分成、改封禁，社群跟著晃。' },
      { title: '想自己辦，又太重', body: '從零搭一套太重。官方社群不用備機器，自託管一條命令就能跑。' },
    ],
  },
  capabilities: {
    kicker: '能力',
    title: '社群該有的事，都在這一套裡',
    items: [
      { title: '私域社群', body: '給會員一個只屬於你們的空間。人留下，關係也留下。' },
      { title: '知識付費', body: '課程、專欄、打賞，內容可以直接變成收入。' },
      { title: '粉絲圈', body: '創作者和粉絲在同一塊陣地上說話，不用繞去別的應用。' },
      { title: '垂直社群', body: '按行業、興趣或地域聚在一起，找得到同路人。' },
      { title: '輕電商', body: '商品、訂單、支付就在社群裡，不用把人趕到外面。' },
      { title: '即時社交', body: '訊息、群聊、提醒，讓社群是活的。' },
    ],
  },
  install: {
    kicker: '安裝',
    title: '一條命令，跑起你的網路',
    hint: '更完整的環境變數、升級與備份見Docker Hub。檢查更新走公開latest.json。',
  },
  trust: {
    kicker: '信任',
    title: '兩條路，互不冒充',
    items: [
      '自託管寫進你掛的Docker卷。',
      '官網社群與自託管實例分開，互不冒充。',
      '更新清單公開可查。本頁不編造授權或付費套餐。',
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: '常見問題',
    items: [
      { q: '必須自己有伺服器嗎？', a: '進入社群不用。自託管需要一台能跑Docker的機器：20+，2核 / 4GB / 20GB，放行80。' },
      { q: '「1000位牛人」是現在的人數嗎？', a: '不是。那是願景，不是統計。' },
      { q: '資料在哪裡？', a: '自託管在你掛載的卷裡。進入社群則使用niukx.waytoai.cn上的官方實例。' },
      { q: '初始帳號怎麼拿？', a: '看docker logs sns或容器內/data/initial-admin.txt。' },
      { q: '怎麼升級？', a: '按Docker Hub與公開latest.json換鏡像。頁面不承諾無人值守升級。' },
      { q: '和微信群有什麼不同？', a: '自託管時，實例和資料在你這邊。進入社群則是加入官方實例，不是把微信關係搬過來。' },
      { q: '收費嗎？', a: '公開安裝路徑按倉庫說明使用。本頁不承諾商業SLA、不編造價格。' },
    ],
  },
  close: {
    kicker: '下一步',
    title: '社交網路，可以是你的。',
    lead: '要人，進社群。要自己的實例，在機器上跑一份。',
  },
  footer: {
    backHome: '返回首頁',
    tagline: 'NiukX · 悟空非空也',
  },
}
