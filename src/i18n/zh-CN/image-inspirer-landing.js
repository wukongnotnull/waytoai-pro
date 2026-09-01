export const imageInspirerLanding = {
  meta: {
    title: '灵感绘｜1538个图片提示词案例',
    description: '1538个图片提示词案例，覆盖13类。看得见、学得会、改得了。',
  },
  brandHomeLabel: 'AI之道',
  productLabel: '灵感绘',
  actions: {
    install: '安装',
    github: '查看GitHub',
    installFull: '安装灵感绘',
    copyInstall: '复制命令',
    copied: '已复制',
  },
  links: {
    github: 'https://github.com/wukongnotnull/image-inspirer',
    install: 'https://github.com/wukongnotnull/image-inspirer#快速安装',
  },
  installCommand: 'npx skills add wukongnotnull/image-inspirer',
  hero: {
    eyebrow: '灵感绘.skill',
    title: '看得见、学得会、改得了',
    lead: '1538个案例，覆盖13类。',
    detail: '每个案例都有成品图。先看图，再改成你的。',
    trust: '13类 · 1538案例 · GPT-Image2 · Apache-2.0',
  },
  demo: {
    aria: '搜索案例并复用的对话示例',
    chrome: 'image-inspirer',
    userLabel: 'user',
    user: '有没有信息图可视化的案例？',
    skillLabel: 'skill',
    skill: '读取图表与信息可视化，找到149个案例',
    caseKicker: '案例01 · 9:16',
    caseTitle: '城市生命系统图谱',
    caseBody: '等距剖面信息图，工程白皮书风格。',
  },
  pain: {
    kicker: '痛点',
    title: '提示词写得出，图却对不上',
    items: [
      '需求没说清，提示词已经写飞。',
      '搜得到图，找不到带成品的案例。',
      '类型、主体、风格一糊，出图就翻车。',
    ],
    close: '1538个案例和避坑方法，装进Agent就能用。',
  },
  capabilities: {
    kicker: '能力',
    title: '搜索、启发、二次创作',
    items: [
      {
        title: '搜案例，直接复用',
        body: '按类型定位，精选带成品图的提示词。',
      },
      {
        title: '先问清楚再画',
        body: '类型、主体、用途、风格、比例，逐项确认。',
      },
      {
        title: '按案例改一版',
        body: '改主体、标题和约束，不从空白猜。',
      },
      {
        title: '避坑写进提示词',
        body: '文字可读、风格锁定、参数完整。',
      },
    ],
  },
  categories: {
    kicker: '分类',
    title: '13类，1538个案例',
    lede: '每类都有提示词和成品图，按用途搜。',
    totalLabel: '总计',
    items: [
      { name: '海报与排版', count: '344', hint: '商业海报、电影海报、封面' },
      { name: '摄影与写实', count: '258', hint: '人像、产品、时尚大片' },
      { name: '插画与艺术', count: '206', hint: '日漫、国风、水彩、科幻' },
      { name: 'UI与界面', count: '161', hint: 'App、网页、组件、截图' },
      { name: '图表与信息可视化', count: '149', hint: '信息图、流程、拆解' },
      { name: '商品与电商', count: '103', hint: '主图、详情页、产品广告' },
      { name: '其他应用场景', count: '94', hint: '创意合成、跨界混搭' },
      { name: '人物与角色', count: '65', hint: '角色设定、卡牌、动作' },
      { name: '品牌与标志', count: '51', hint: 'Logo、品牌视觉、图标' },
      { name: '场景与叙事', count: '37', hint: '电影感、分镜、故事画面' },
      { name: '建筑与空间', count: '36', hint: '室内、建筑渲染、城市' },
      { name: '文档与出版物', count: '20', hint: '杂志、菜单、报纸、笔记' },
      { name: '历史与古风题材', count: '14', hint: '朝代、历史人物、国潮' },
    ],
  },
  howto: {
    kicker: '怎么用',
    title: '三种用法',
    steps: [
      {
        strong: '已有明确需求',
        text: '搜类型，复用最近的案例，再改一版。',
      },
      {
        strong: '只有一句「好看」',
        text: '先确认类型、用途和风格，再选方向。',
      },
      {
        strong: '要定制一张图',
        text: '锁定主体、标题、比例和约束，再出提示词。',
      },
    ],
  },
  install: {
    kicker: '安装',
    title: '装进你正在用的Agent',
    pathLabel: 'terminal',
    afterLabel: '装好后，可以直接这样说',
    alt: '也可以把仓库地址发给Agent，让它帮你装。',
    prompts: [
      '帮我找信息图可视化的案例',
      '生成一个国潮风的海报提示词',
      '给我一个好看的图片',
    ],
  },
  principles: {
    kicker: '避坑',
    title: '好提示词，先写死这五件事',
    items: [
      { strong: '类型明确', text: '海报、UI、摄影、插画，先说清品类。' },
      { strong: '主体具体', text: '写具体的人、物、场景，不要停在「好看」。' },
      { strong: '风格锁定', text: '写实、电影感、极简、国风，风格要指定。' },
      { strong: '参数完整', text: '比例、分辨率、构图，该有的都写上。' },
      { strong: '文字可读', text: '画面里有字，就必须要求清晰可读。' },
    ],
  },
  faq: {
    kicker: '问答',
    title: '安装和使用',
    items: [
      {
        q: '灵感绘是什么？',
        a: '给Agent用的图片提示词技能。按类型搜索1538个案例，再基于案例改写。',
      },
      {
        q: '怎么安装？',
        a: '用npx skills add wukongnotnull/image-inspirer。也可以把GitHub地址发给Agent。',
      },
      {
        q: '和普通提示词模板有什么不同？',
        a: '每个案例都有成品图，并按类型补上避坑约束。',
      },
      {
        q: '必须联网或注册账号吗？',
        a: '技能和案例在本地。出图仍看你用的图像模型，灵感绘不要求额外账号。',
      },
    ],
  },
  close: {
    kicker: '下一步',
    title: '先看一张图',
    lead: '看见能成的图，再改成你的。',
    statement: '看得见、学得会、改得了。',
  },
  footer: {
    backHome: '返回首页',
    tagline: 'IMAGE INSPIRER · APACHE-2.0 · © 悟空非空也',
  },
}
