export const panguDistillLanding = {
  meta: {
    title: '盘古蒸馏 — 从任意对象，提取可运行的思维框架',
    description:
      '给编程Agent用的蒸馏技能。从思想、自我或对话里抽出可运行的思维框架。按仓库说明安装。',
  },
  brandHomeLabel: 'AI之道',
  productLabel: '盘古蒸馏',
  actions: {
    install: '安装',
    github: '查看GitHub',
    installFull: '安装盘古蒸馏',
    openRepo: '打开仓库',
    installRepo: '去仓库安装',
  },
  links: {
    install: 'https://github.com/wukongnotnull/pangu-distill#快速安装',
    github: 'https://github.com/wukongnotnull/pangu-distill',
  },
  hero: {
    eyebrow: '盘古蒸馏',
    title: '从任意对象，提取可运行的思维框架',
    lead: '装到编程Agent里。蒸完是可激活的思维框架Skill，不是摘要。',
    detail: '思想、自我、一段对话，都可以蒸。',
    trust: 'Claude Code · Cursor · Codex · OpenClaw · Gemini CLI · Apache-2.0',
  },
  pain: {
    kicker: '痛点',
    title: '金句和摘要不可运行',
    lede: 'Agent会复述「坚持」，却不会在该判断时按框架走。',
    items: [
      { title: '会复述，不会判断', body: '问到取舍，回答又回到口号。' },
      { title: '有金句，没触发条件', body: '不知道何时该用哪一条。' },
      { title: '有结论，没边界', body: '没写清何时失效，只能假装万能。' },
    ],
    close: '要的不是更好看的摘要，是能按框架思考的Skill。',
  },
  demo: {
    kicker: '演示',
    title: '蒸馏「长期主义」，得到的不是「坚持」',
    lede: '一次完整蒸馏。交付物是带触发条件的心智模型和诚实边界。',
    after: '蒸完按模型判断，不再背「要长期坚持」。',
    transcript: `用户      ❯ 蒸馏「长期主义」

盘古蒸馏  ❯ 蒸馏执行中
            ✓ 七问澄清（思想类 / 决策用途 / 无一手料）
            ✓ 脚本六路采集（著作 / 访谈 / 表达 / 批评 / 决策 / 时间线）
            ✓ 七级提取：形成故事、决策复盘、失败、矛盾
            ✓ 4.5层通过三重验证
            ✓ 独立评分通过（禁止自评）

            产出：可激活的长期主义Skill心智模型（每条带形成故事 / 触发条件）：
            ① 复利只奖励待得住的人
            ② 报价不是信息
            ③ 坚持 ≠ 不改地图（降为启发式）

            诚实边界：没有缓冲时谈十年是自欺；思想蒸馏不等于某位实践者本人`,
  },
  capabilities: {
    kicker: '能力',
    title: '可运行的框架，长这样',
    lede: '每一份Skill都要有这五层。缺诚实边界，等于没蒸完。',
    close: '摘要堆结论。框架告诉你何时拿起、何时放下。',
    items: [
      { title: '身份卡', body: '第一人称：我是谁、从哪来、别人怎么用我。' },
      { title: '心智模型', body: '3–7条。每条有形成故事、触发条件、推理步骤和局限。' },
      { title: '表达DNA', body: '句式、口癖、禁忌词。说话像框架里的人。' },
      { title: '决策框架', body: '默认路径、判断句、可检查的反模式。' },
      { title: '诚实边界', body: '做不到的事、信息缺口、何时不该用。' },
    ],
  },
  install: {
    kicker: '安装',
    title: '按仓库说明安装，然后说一句',
    lede: '步骤以GitHub仓库为准。装好后重启或重新扫描，再说下面任一句。',
    note: '同一份Skill可用于Claude Code、Cursor、Codex、OpenClaw、Gemini CLI。',
    phrases: ['蒸馏「长期主义」', '蒸馏我自己', '蒸馏这段对话'],
  },
  trust: {
    kicker: '信任',
    title: '做法可以核对，不报成绩',
    lede: '采集走脚本。评分不能自己给自己打。',
    close: '本页不公布分数，不编造成品清单，不编造套餐。',
    items: [
      { title: '一手料优先', body: '你给的书、逐字稿、聊天记录优先。网搜只补缺口。' },
      { title: '脚本采集', body: '默认走著作、访谈、表达、批评、决策、时间线。失败要记下。' },
      { title: '诚实边界', body: '写清做不到的事和信息缺口。缺这一层，等于没蒸完。' },
      { title: '禁止自评', body: '答题和评分分开。不能自己写完自己宣布保真。' },
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: '常见问题',
    items: [
      { q: '这是给谁用的？', a: '已经在用可加载Skill的编程Agent的人。' },
      { q: '装完能得到什么？', a: '一份可激活的思维框架Skill，不是摘要或金句。' },
      { q: '怎么安装？', a: '打开GitHub仓库，按「快速安装」操作。本页不列命令。' },
      { q: '装完第一句说什么？', a: '蒸馏「长期主义」。也可以蒸馏我自己，或蒸馏这段对话。' },
      {
        q: '和让Agent「总结一下」有什么不同？',
        a: '总结给摘录。蒸馏给触发条件、推理步骤和失效边界。',
      },
      {
        q: '蒸馏我自己或这段对话，会不会上网补人格？',
        a: '不会。以你提供的材料和这段对话为准。',
      },
      { q: '必须自己准备资料吗？', a: '有一手资料更好。不够会写进诚实边界，不装成完整。' },
      { q: '收费吗？', a: '仓库按Apache-2.0使用。本页不承诺商业服务。' },
      { q: '支持哪些宿主？', a: 'Claude Code、Cursor、Codex、OpenClaw、Gemini CLI。以仓库为准。' },
    ],
  },
  close: {
    kicker: '下一步',
    title: '思维框架，应该能跑。',
    lead: '去仓库按说明安装。装完先蒸馏「长期主义」。',
  },
  footer: {
    backHome: '返回首页',
    tagline: '盘古蒸馏 · 悟空非空也',
    legal: 'Apache-2.0 · © 悟空非空也 · 安装与宿主说明以GitHub仓库为准',
  },
}
