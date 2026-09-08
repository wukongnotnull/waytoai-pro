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
    lede: '粉絲、學員、同行散落在別人的產品裡。規則一變，關係就斷。你可以加入官方社群，也可以自己開一份。',
    items: [
      { title: '人在別人家裡', body: '關係存在別人的帳號體系裡，一改規則就帶走。' },
      { title: '規則說變就變', body: '平台改推薦、改分成、改封禁，社群跟著晃。' },
      { title: '想自己辦，又太重', body: '從零搭一套太重。官方社群不用備機器，自託管一條命令就能跑。' },
    ],
  },
  official: {
    kicker: '官方社群',
    title: '官方社群平台',
    lede: '不用自己備機器。加入niukx.waytoai.cn上的官方實例，先認識人，再決定要不要自己開一份。',
    items: [
      { title: '打開就能進', body: '瀏覽器訪問官方實例即可。不用備伺服器，也不用跑Docker。' },
      { title: '官方聚場', body: '連接1000+位牛人是願景。這裡是官方社群，不是你自己掛卷跑的那份。' },
      { title: '與自託管分開', body: '官網社群和自託管實例互不冒充。人在官方，資料在官方；自己開的，寫進你的卷。' },
    ],
  },
  capabilities: {
    kicker: '能力',
    title: '社群該有的事，都在這一套裡',
    items: [
      { title: '私域社群', body: '專屬會員空間，沉澱高價值用戶，建立品牌私域流量池。' },
      { title: '知識付費', body: '課程、專欄、直播打賞，多種形式實現知識變現。' },
      { title: '粉絲圈', body: 'KOL、創作者與粉絲深度互動，打造專屬粉絲陣地。' },
      { title: '垂直社群', body: '行業、興趣、地域等多維度聚合，精準連接同路人。' },
      { title: '輕電商', body: '社群內嵌商品、訂單、支付，內容與交易無縫打通。' },
      { title: '即時社交', body: '即時訊息、群聊、@提醒，提升社群活躍與黏性。' },
    ],
  },
  install: {
    kicker: '安裝',
    title: '一條命令，跑起你的網路',
    hubCaption: '海外或網路能順暢訪問Docker Hub時：',
    cnCaption: '國內伺服器建議用阿里雲鏡像，通常更快：',
    hint: '限制容器記憶體用-m 2g，機器寬裕可改成-m 4g。帶上docker.sock，以後就能在後台一鍵升級；去掉也能用，按Docker Hub手動升級。檢查更新走公開latest.json。',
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
      { q: '必須自己有伺服器嗎？', a: '進入社群不用。自託管需要一台能跑Docker的機器：Docker 20+，2核 / 2GB / 20GB（鏡像約800MB），放行80。' },
      { q: '「1000位牛人」是現在的人數嗎？', a: '不是。那是願景，不是統計。' },
      { q: '資料在哪裡？', a: '自託管在你掛載的卷裡。進入社群則使用niukx.waytoai.cn上的官方實例。' },
      { q: '初始帳號怎麼拿？', a: '看docker logs sns裡的「自託管初始帳號」，或執行docker exec sns cat /data/initial-admin.txt。第一次會建立兩個管理員：跨租戶超級管理員superadmin，以及預設社群的admin。登入後請盡快改密碼。' },
      { q: '怎麼升級？', a: '資料在sns-data卷裡，刪容器不會丟。安裝時帶上docker.sock，可用超級管理員在「系統版本」一鍵升級，系統會自動選Docker Hub或阿里雲更快的一邊。也可以按Docker Hub的國內/海外命令手動升級。檢查更新走公開latest.json。' },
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
