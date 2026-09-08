export const niukxLanding = {
  meta: {
    title: 'NiukX — 让每个人拥有自己的社交网络',
    description: '想开社区，或加入别人的社区。也可以把NiukX装到自己的云服务器上，搭一份自己的社区平台。',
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
    lede: '粉丝、学员、同行散落在别人的产品里。规则一变，关系就断。你可以在官方平台上开社区或加入别人的，也可以自己搭一份平台。',
    items: [
      { title: '人在别人家里', body: '关系存在别人的账号体系里，一改规则就带走。' },
      { title: '规则说变就变', body: '平台改推荐、改分成、改封禁，社区跟着晃。' },
      { title: '想自己办，又太重', body: '从零搭一套太重。官方平台不用备机器。要自己的平台，把软件装到你的云服务器上就行。' },
    ],
  },
  official: {
    kicker: '官方社区',
    title: '官方社区平台',
    lede: '不用自己备机器。在官方平台上，你可以新建社区，也可以加入别人的社区。',
    items: [
      { title: '打开就能用', body: '用浏览器打开即可。不用租云服务器，也不用自己安装。' },
      { title: '新建或加入', body: '想自己办，就开一个社区。想进别人的，加入就行。' },
      { title: '和自己搭的分开', body: '官方平台上的社区，和你在自己服务器上搭的，互不相通。' },
    ],
  },
  capabilities: {
    kicker: '能力',
    title: '社区该有的事，都在这一套里',
    items: [
      { title: '私域社区', body: '专属会员空间。谁能进、谁能看，由你定。人留下，关系也留下。' },
      { title: '知识付费', body: '课程、专栏、直播打赏都在社区里，内容可以直接卖给会员。' },
      { title: '粉丝圈', body: '创作者开自己的圈子，粉丝关注、互动、打赏都在同一块阵地上。' },
      { title: '垂直社区', body: '按行业、兴趣、地域建社区，同路人聚在一起。' },
      { title: '轻电商', body: '商品上架、下单、收款都在社区里，不用把人赶到外面。' },
      { title: '即时社交', body: '私信、群聊、@提醒，消息是实时的。' },
    ],
  },
  install: {
    kicker: '安装',
    title: '一条命令，在你的云服务器上跑起来',
    hubCaption: '云服务器能顺畅访问Docker Hub时，用这条：',
    cnCaption: '国内云服务器建议用阿里云这条，通常更快：',
  },
  trust: {
    kicker: '信任',
    title: '两条路，互不相通',
    items: [
      '自己搭的平台，人和帖子都留在你的云服务器上。',
      '官方平台和你自己搭的平台分开，互不相通。',
      '怎么更新可以公开查到。本页不编造收费套餐。',
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: '常见问题',
    items: [
      { q: '必须自己有服务器吗？', a: '在官方平台上开社区或加入别人的，不用。自己搭平台，需要一台云服务器，能跑Docker：2核 / 2GB / 20GB（软件包大约800MB），放行80端口。' },
      { q: '数据在哪里？', a: '官方平台上的，在官方这边。自己搭的，在你的云服务器上。' },
      { q: '初始账号怎么拿？', a: '自己搭好后，第一次会有两个管理员账号：管整个平台的superadmin，以及默认社区的admin。登录后请马上改密码。看运行记录里的「自托管初始账号」，或执行docker exec sns cat /data/initial-admin.txt。' },
      { q: '怎么升级？', a: '自己搭的，人和数据还在。安装时如果带上了docker.sock，可在后台「系统版本」一键升级，系统会选更快的下载源。也可以按上面两条命令换新版本。' },
      { q: '和微信群有什么不同？', a: '官方平台上，社区开在这个平台里。自己搭的，平台和数据都在你的云服务器上。都不是把微信里的人搬过来。' },
      { q: '收费吗？', a: '公开安装路径按说明使用。本页不承诺商业服务、不编造价格。' },
    ],
  },
  close: {
    kicker: '下一步',
    title: '社交网络，可以是你的。',
    lead: '要开社区或加入别人的，用官方平台。要自己的平台，把软件装到你的云服务器上。',
  },
  footer: {
    backHome: '返回首页',
    tagline: 'NiukX · 悟空非空也',
  },
}
