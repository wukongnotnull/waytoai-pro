export const niukxLanding = {
  meta: {
    title: 'NiukX — 讓每個人擁有自己的社交網路',
    description: '想開社群，或加入別人的社群。也可以把NiukX裝到自己的雲伺服器上，搭一份自己的社群平台。',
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
  -m 2g \\
  -v sns-data:/data \\
  -v /var/run/docker.sock:/var/run/docker.sock \\
  --restart unless-stopped \\
  wukongnotnull/sns:latest`,
  installCommandCn: `docker run -d \\
  --name sns \\
  -p 80:80 \\
  -m 2g \\
  -v sns-data:/data \\
  -v /var/run/docker.sock:/var/run/docker.sock \\
  --restart unless-stopped \\
  crpi-6hpz6udbnjhvzeit.cn-shanghai.personal.cr.aliyuncs.com/wukongnotnull/sns:latest`,
  hero: {
    eyebrow: 'NiukX',
    title: '連接1000+位牛人',
    lead: '讓每個人擁有自己的社交網路',
    constellationAlt: '',
  },
  pain: {
    kicker: '痛點',
    title: '社交關係不該鎖在別人的平台裡',
    lede: '粉絲、學員、同行散落在別人的產品裡。規則一變，關係就斷。你可以在官方平台上開社群或加入別人的，也可以自己搭一份平台。',
    items: [
      { title: '人在別人家裡', body: '關係存在別人的帳號體系裡，一改規則就帶走。' },
      { title: '規則說變就變', body: '平台改推薦、改分成、改封禁，社群跟著晃。' },
      { title: '想自己辦，又太重', body: '從零搭一套太重。官方平台不用備機器。要自己的平台，把軟體裝到你的雲伺服器上就行。' },
    ],
  },
  official: {
    kicker: '官方社群',
    title: '官方社群平台',
    lede: '不用自己備機器。在官方平台上，你可以新建社群，也可以加入別人的社群。',
    items: [
      { title: '打開就能用', body: '用瀏覽器打開即可。不用租雲伺服器，也不用自己安裝。' },
      { title: '新建或加入', body: '想自己辦，就開一個社群。想進別人的，加入就行。' },
      { title: '和自己搭的分開', body: '官方平台上的社群，和你在自己伺服器上搭的，互不相通。' },
    ],
  },
  capabilities: {
    kicker: '能力',
    title: '社群該有的事，都在這一套裡',
    items: [
      { title: '私域社群', body: '專屬會員空間。誰能進、誰能看，由你定。人留下，關係也留下。' },
      { title: '知識付費', body: '課程、專欄、直播打賞都在社群裡，內容可以直接賣給會員。' },
      { title: '粉絲圈', body: '創作者開自己的圈子，粉絲關注、互動、打賞都在同一塊陣地上。' },
      { title: '垂直社群', body: '按行業、興趣、地域建社群，同路人聚在一起。' },
      { title: '輕電商', body: '商品上架、下單、收款都在社群裡，不用把人趕到外面。' },
      { title: '即時社交', body: '私訊、群聊、@提醒，訊息是即時的。' },
    ],
  },
  install: {
    kicker: '安裝',
    title: '一條命令，在你的雲伺服器上跑起來',
    hubCaption: '雲伺服器能順暢訪問Docker Hub時，用這條：',
    cnCaption: '國內雲伺服器建議用阿里雲這條，通常更快：',
  },
  trust: {
    kicker: '信任',
    title: '兩條路，互不相通',
    items: [
      '自己搭的平台，人和帖子都留在你的雲伺服器上。',
      '官方平台和你自己搭的平台分開，互不相通。',
      '怎麼更新可以公開查到。本頁不編造收費套餐。',
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: '常見問題',
    items: [
      { q: '必須自己有伺服器嗎？', a: '在官方平台上開社群或加入別人的，不用。自己搭平台，需要一台雲伺服器，能跑Docker：2核 / 2GB / 20GB（軟體包大約800MB），放行80埠。' },
      { q: '資料在哪裡？', a: '官方平台上的，在官方這邊。自己搭的，在你的雲伺服器上。' },
      { q: '初始帳號怎麼拿？', a: '自己搭好後，第一次會有兩個管理員帳號：管整個平台的superadmin，以及預設社群的admin。登入後請馬上改密碼。看運行記錄裡的「自託管初始帳號」，或執行docker exec sns cat /data/initial-admin.txt。' },
      { q: '怎麼升級？', a: '自己搭的，人和資料還在。安裝時如果帶上了docker.sock，可在後台「系統版本」一鍵升級，系統會選更快的下載源。也可以按上面兩條命令換新版本。' },
      { q: '和微信群有什麼不同？', a: '官方平台上，社群開在這個平台裡。自己搭的，平台和資料都在你的雲伺服器上。都不是把微信裡的人搬過來。' },
      { q: '收費嗎？', a: '公開安裝路徑按說明使用。本頁不承諾商業服務、不編造價格。' },
    ],
  },
  close: {
    kicker: '下一步',
    title: '社交網路，可以是你的。',
    lead: '要開社群或加入別人的，用官方平台。要自己的平台，把軟體裝到你的雲伺服器上。',
  },
  footer: {
    backHome: '返回首頁',
    tagline: 'NiukX · 悟空非空也',
  },
}
