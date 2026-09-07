export const niukxLanding = {
  meta: {
    title: 'NiukX — 让每个人拥有自己的社交网络',
    description: '连接 1000 位牛人是愿景。进入社区，或用 Docker 在自己的机器上跑起一份社交网络。',
  },
  brandHomeLabel: 'AI之道',
  productLabel: 'NiukX',
  actions: {
    enter: '进入社区',
    selfHost: '一键自托管',
    goInstall: '去安装',
    copyCommand: '复制命令',
    copied: '已复制',
    openGithub: '打开 GitHub',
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
    eyebrow: 'SELF-HOSTED SOCIAL',
    title: '连接 1000 位牛人',
    lead: '让每个人拥有自己的社交网络',
    trust: 'Docker · 2核4G · 数据在你的机器上',
    constellationAlt: '',
  },
  pain: {
    kicker: '痛点',
    title: '社交关系不该锁在别人的平台里',
    lede: '粉丝、学员、同行散落在别人的产品里。规则一变，关系就断。你该有一份自己能带走的网络。',
    items: [
      { title: '人在别人家里', body: '关系存在别人的账号体系里，你带不走。' },
      { title: '规则说变就变', body: '平台改推荐、改分成、改封禁，社区跟着晃。' },
      { title: '想自己办，又太重', body: '从零搭一套社区，成本和运维都不值。' },
    ],
  },
  capabilities: {
    kicker: '能力',
    title: '社区该有的事，放在你自己的网上',
    items: [
      { title: '私域社区', body: '给会员一个只属于你们的空间。人留下，关系也留下。' },
      { title: '知识付费', body: '课程、专栏、打赏，内容可以直接变成收入。' },
      { title: '粉丝圈', body: '创作者和粉丝在同一块阵地上说话，不用绕去别的应用。' },
      { title: '垂直社区', body: '按行业、兴趣或地域聚在一起，找得到同路人。' },
      { title: '轻电商', body: '商品、订单、支付就在社区里，不用把人赶到外面。' },
      { title: '即时社交', body: '消息、群聊、提醒，让社区是活的。' },
    ],
  },
  paths: {
    kicker: '两条路',
    title: '先来看看，或自己跑起来',
    joinTitle: '进入社区',
    joinBody: '先到牛人社区看看。',
    hostTitle: '拥有自己的网络',
    hostBody: '一条命令跑起你的实例。',
  },
  howto: {
    kicker: '用法',
    title: '三步，把社区跑在自己的机器上',
    note: 'Docker 20+，2 核 / 4GB / 20GB，放行 80。',
    steps: [
      { strong: '跑起来', text: '执行安装区的 docker run。' },
      { strong: '拿账号', text: 'docker logs sns 里找「自托管初始账号」，或读 /data/initial-admin.txt。会有 admin 与 super_admin。' },
      { strong: '打开', text: '前台 http://<公网IP>/ ，后台 http://<公网IP>/admin/ 。首次约 1–2 分钟。' },
    ],
  },
  install: {
    kicker: '安装',
    title: '一条命令，跑起你的网络',
    hint: '更完整的环境变量、升级与备份见 Docker Hub。检查更新走公开 latest.json。',
  },
  trust: {
    kicker: '信任',
    title: '数据在你的机器上',
    items: [
      '自托管写进你挂的 Docker 卷。',
      '官网社区与自托管实例分开，互不冒充。',
      '更新清单公开可查。本页不编造许可证或付费套餐。',
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: '常见问题',
    items: [
      { q: '必须自己有服务器吗？', a: '进入社区不用。自托管需要一台能跑 Docker 的机器：20+，2 核 / 4GB / 20GB，放行 80。' },
      { q: '「1000 位牛人」是现在的人数吗？', a: '不是。那是愿景，不是统计。' },
      { q: '数据在哪里？', a: '自托管在你挂载的卷里。进入社区则使用 niukx.waytoai.cn 上的官方实例。' },
      { q: '初始账号怎么拿？', a: '看 docker logs sns 或容器内 /data/initial-admin.txt。' },
      { q: '怎么升级？', a: '按 Docker Hub 与公开 latest.json 换镜像。页面不承诺无人值守升级。' },
      { q: '和微信群有什么不同？', a: '你拥有实例和数据，规则在你这边。' },
      { q: '收费吗？', a: '公开安装路径按仓库说明使用。本页不承诺商业 SLA、不编造价格。' },
    ],
  },
  close: {
    kicker: '下一步',
    title: '社交网络，可以是你的。',
    lead: '先到社区里走走，或在自己的机器上跑一份。',
  },
  footer: {
    backHome: '返回首页',
    tagline: 'NiukX · 悟空非空也',
  },
}
