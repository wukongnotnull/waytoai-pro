export const niukxLanding = {
  meta: {
    title: 'NiukX — 让每个人拥有自己的社交网络',
    description: '连接1000位牛人是愿景。进入社区，或用Docker在自己的机器上跑起一份社交网络。',
  },
  brandHomeLabel: 'AI之道',
  productLabel: 'NiukX',
  actions: {
    enter: '官方社区平台',
    selfHost: '一键自托管',
    copyCommand: '复制命令',
    copied: '已复制',
    openGithub: '打开GitHub',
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
    title: '连接1000+位牛人',
    lead: '让每个人拥有自己的社交网络',
    constellationAlt: '',
  },
  pain: {
    kicker: '痛点',
    title: '社交关系不该锁在别人的平台里',
    lede: '粉丝、学员、同行散落在别人的产品里。规则一变，关系就断。你可以加入官方社区，也可以自己开一份。',
    items: [
      { title: '人在别人家里', body: '关系存在别人的账号体系里，一改规则就带走。' },
      { title: '规则说变就变', body: '平台改推荐、改分成、改封禁，社区跟着晃。' },
      { title: '想自己办，又太重', body: '从零搭一套太重。官方社区不用备机器，自托管一条命令就能跑。' },
    ],
  },
  official: {
    kicker: '官方社区',
    title: '官方社区平台',
    lede: '不用自己备机器。加入niukx.waytoai.cn上的官方实例，先认识人，再决定要不要自己开一份。',
    items: [
      { title: '打开就能进', body: '浏览器访问官方实例即可。不用备服务器，也不用跑Docker。' },
      { title: '官方聚场', body: '连接1000+位牛人是愿景。这里是官方社区，不是你自己挂卷跑的那份。' },
      { title: '与自托管分开', body: '官网社区和自托管实例互不冒充。人在官方，数据在官方；自己开的，写进你的卷。' },
    ],
  },
  capabilities: {
    kicker: '能力',
    title: '社区该有的事，都在这一套里',
    items: [
      { title: '私域社区', body: '专属会员空间，沉淀高价值用户，建立品牌私域流量池。' },
      { title: '知识付费', body: '课程、专栏、直播打赏，多种形式实现知识变现。' },
      { title: '粉丝圈', body: 'KOL、创作者与粉丝深度互动，打造专属粉丝阵地。' },
      { title: '垂直社区', body: '行业、兴趣、地域等多维度聚合，精准连接同路人。' },
      { title: '轻电商', body: '社区内嵌商品、订单、支付，内容与交易无缝打通。' },
      { title: '即时社交', body: '实时消息、群聊、@提醒，提升社区活跃与粘性。' },
    ],
  },
  install: {
    kicker: '安装',
    title: '一条命令，跑起你的网络',
    hubCaption: '海外或网络能顺畅访问Docker Hub时：',
    cnCaption: '国内服务器建议用阿里云镜像，通常更快：',
    hint: '限制容器内存用-m 2g，机器宽裕可改成-m 4g。带上docker.sock，以后就能在后台一键升级；去掉也能用，按Docker Hub手动升级。检查更新走公开latest.json。',
  },
  trust: {
    kicker: '信任',
    title: '两条路，互不冒充',
    items: [
      '自托管写进你挂的Docker卷。',
      '官网社区与自托管实例分开，互不冒充。',
      '更新清单公开可查。本页不编造许可证或付费套餐。',
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: '常见问题',
    items: [
      { q: '必须自己有服务器吗？', a: '进入社区不用。自托管需要一台能跑Docker的机器：Docker 20+，2核 / 2GB / 20GB（镜像约800MB），放行80。' },
      { q: '「1000位牛人」是现在的人数吗？', a: '不是。那是愿景，不是统计。' },
      { q: '数据在哪里？', a: '自托管在你挂载的卷里。进入社区则使用niukx.waytoai.cn上的官方实例。' },
      { q: '初始账号怎么拿？', a: '看docker logs sns里的「自托管初始账号」，或执行docker exec sns cat /data/initial-admin.txt。第一次会创建两个管理员：跨租户超级管理员superadmin，以及默认社区的admin。登录后请尽快改密码。' },
      { q: '怎么升级？', a: '数据在sns-data卷里，删容器不会丢。安装时带上docker.sock，可用超级管理员在「系统版本」一键升级，系统会自动选Docker Hub或阿里云更快的一边。也可以按Docker Hub的国内/海外命令手动升级。检查更新走公开latest.json。' },
      { q: '和微信群有什么不同？', a: '自托管时，实例和数据在你这边。进入社区则是加入官方实例，不是把微信关系搬过来。' },
      { q: '收费吗？', a: '公开安装路径按仓库说明使用。本页不承诺商业SLA、不编造价格。' },
    ],
  },
  close: {
    kicker: '下一步',
    title: '社交网络，可以是你的。',
    lead: '要人，进社区。要自己的实例，在机器上跑一份。',
  },
  footer: {
    backHome: '返回首页',
    tagline: 'NiukX · 悟空非空也',
  },
}
