export const imageInspirerLanding = {
  meta: {
    title: '灵感绘｜1538个实战图片提示词案例',
    description:
      '1538个实战验证的GPT-Image2图片提示词案例，覆盖海报、摄影、插画等13类，看得见、学得会、改得了',
  },
  brandHomeLabel: 'AI之道',
  productLabel: '灵感绘',
  actions: {
    install: '立即安装',
    github: '查看GitHub',
    installFull: '立即安装灵感绘',
    copyInstall: '复制安装命令',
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
    lead: '1538个实战验证的图片提示词案例库，覆盖13类创作场景。',
    detail:
      '不只是提示词模板，更是经过实战验证的创作方法。每个案例都附带成品图参考，让你搜得到、学得会、改得了。',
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
    caseBody: '等距剖面信息图，工程白皮书风格，从天际到基岩剖开一座智慧城市。',
  },
  pain: {
    kicker: '痛点',
    title: '提示词写得出，图却对不上',
    items: [
      '需求还没说清，提示词已经写飞了。',
      '搜遍全网，找不到带成品图的靠谱案例。',
      '类型、主体、风格一模糊，出图就开始翻车。',
    ],
    close:
      '灵感绘把1538个实战案例和避坑方法放进Agent，让每一次出图都有可复用的参考。',
  },
  capabilities: {
    kicker: '核心能力',
    title: '搜索、启发、二次创作',
    items: [
      {
        title: '搜索成功案例，直接复用',
        body: '按类型定位到对应案例库，精选带成品图的提示词，看得见再动手。',
      },
      {
        title: '模糊需求，先问清楚再画',
        body: '类型、主体、用途、风格、比例逐项确认，给出两到三个可走的方向。',
      },
      {
        title: '模板加案例，二次创作',
        body: '基于同类实战案例改写主体、标题和约束，而不是从空白开始猜。',
      },
      {
        title: '避坑写进提示词',
        body: '文字可读、风格锁定、参数完整，按类型补上最容易翻车的约束。',
      },
    ],
  },
  categories: {
    kicker: '分类统计',
    title: '13类，1538个实战案例',
    lede: '每个类型目录都有提示词合集和成品图，按用途直接搜。',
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
    title: '三种用法，按你的清晰程度走',
    steps: [
      {
        strong: '已有明确需求',
        text: '直接搜类型，复用最接近的案例，再按主题改一版。',
      },
      {
        strong: '只有一句「好看」',
        text: '先确认类型、用途和风格，再从两到三个方向里选。',
      },
      {
        strong: '要定制一张图',
        text: '锁定主体、标题、比例和约束，生成可直接出图的提示词。',
      },
    ],
  },
  install: {
    kicker: '安装',
    title: '装进你正在用的Agent',
    pathLabel: 'terminal',
    afterLabel: '装好后，可以直接这样说',
    alt: '也可以把仓库地址发给Agent，让它帮你安装。',
    prompts: [
      '帮我找信息图可视化的案例',
      '生成一个国潮风的海报提示词',
      '给我一个好看的图片',
    ],
  },
  principles: {
    kicker: '避坑指南',
    title: '好提示词，先把这五件事写死',
    items: [
      { strong: '类型明确', text: '海报、UI、摄影、插画，先说清画什么品类。' },
      { strong: '主体具体', text: '写具体的人、物、场景，不要停在「好看」。' },
      { strong: '风格锁定', text: '写实、电影感、极简、国风，风格要指定。' },
      { strong: '参数完整', text: '比例、分辨率、构图，该有的参数都写上。' },
      { strong: '文字可读', text: '画面里有字，就必须要求文字清晰可读。' },
    ],
  },
  faq: {
    kicker: '常见问题',
    title: '安装和使用',
    items: [
      {
        q: '灵感绘是什么？',
        a: '一个给编程智能体用的图片提示词Skill。装上后，Agent可以按类型搜索1538个实战案例，并基于案例二次创作。',
      },
      {
        q: '怎么安装？',
        a: '技术人员用npx skills add wukongnotnull/image-inspirer。也可以把GitHub地址发给Agent，让它对话式安装。',
      },
      {
        q: '和普通提示词模板有什么不同？',
        a: '每个案例都经过实战验证，并附带成品图。Skill还会按类型补上避坑约束，而不是只给你一段可复制的句子。',
      },
      {
        q: '必须联网或注册账号吗？',
        a: 'Skill和案例都在本地仓库。出图仍取决于你使用的图像模型，灵感绘本身不要求额外账号。',
      },
    ],
  },
  close: {
    kicker: '下一步',
    title: '灵感不必从空白开始',
    lead: '先看见能成的图，再改成你要的那一张。',
    statement: '灵感绘，让AI图片生成看得见、学得会、改得了。',
  },
  footer: {
    backHome: '返回首页',
    tagline: 'IMAGE INSPIRER · APACHE-2.0 · © 悟空非空也',
  },
}
