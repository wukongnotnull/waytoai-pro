export const wukongCodeLanding = {
  meta: {
    title: 'Wukong Code｜让编程智能体像工程师一样工作',
    description:
      '面向编程智能体的软件开发方法论，从需求探索、设计规划到TDD、代码评审与最终验证。',
  },
  brandHomeLabel: 'AI之道官网',
  productLabel: 'Wukong Code',
  actions: {
    install: '立即安装',
    github: '查看GitHub',
    installFull: '立即安装Wukong Code',
  },
  links: {
    install:
      'https://github.com/wukongnotnull/wukong-code/blob/main/README.zh-CN.md#支持的智能体与安装方法',
    github: 'https://github.com/wukongnotnull/wukong-code',
    docs: 'https://github.com/wukongnotnull/wukong-code/blob/main/README.zh-CN.md',
  },
  hero: {
    eyebrow: 'Wukong Code',
    title: '让编程智能体像工程师一样工作',
    lead: '面向编程智能体的软件开发方法论。',
    detail:
      '从需求探索、设计规划到TDD、代码评审与最终验证，让AI不只会生成代码，更能完成可靠的软件工程。',
    trust: '26个顶层技能 · 10种开发环境 · 核心零依赖 · MIT开源',
  },
  pipeline: {
    aria: '从需求探索到可靠交付的工程流水线',
    tddStatesAria: 'TDD状态',
    fallback: '未通过则回到对应阶段补充证据',
    stages: [
      {
        key: 'discover',
        title: '需求探索',
        detail: '澄清目标、边界与验收标准',
        output: '需求说明',
      },
      {
        key: 'design',
        title: '设计确认',
        detail: '比较方案并获得确认',
        output: '设计规格',
      },
      {
        key: 'plan',
        title: '实施计划',
        detail: '拆分任务、风险与验证命令',
        output: '实施计划',
      },
      {
        key: 'tdd',
        title: 'TDD',
        detail: 'RED → GREEN → REFACTOR',
        output: '通过测试',
        states: ['RED', 'GREEN', 'REFACTOR'],
      },
      {
        key: 'review',
        title: '代码评审',
        detail: '检查需求符合度与代码质量',
        output: '评审记录',
        status: 'evidence attached',
      },
      {
        key: 'verify',
        title: '最终验证',
        detail: '运行最新测试、构建与复现',
        output: '验证记录',
        status: 'PASS',
      },
      {
        key: 'integrate',
        title: '合并 / PR / 保留分支',
        detail: '由你决定最终集成方式',
        output: '可靠交付',
      },
    ],
  },
  pain: {
    kicker: '痛点',
    title: 'AI写得很快，交付却未必可靠',
    items: [
      '需求还没说清，代码已经生成。',
      'Bug没有定位，修改全靠猜测。',
      '测试还没运行，智能体已经宣布完成。',
    ],
    close:
      'Wukong Code为编程智能体补上缺失的工程流程，让每一次实现都有设计、测试与验证依据。',
  },
  capabilities: {
    kicker: '核心能力',
    title: '把可靠的软件工程变成默认工作方式',
    items: [
      {
        title: '先设计，再编码',
        body: '先澄清目标、比较方案并获得确认，减少方向错误带来的返工。',
      },
      {
        title: '真正的测试驱动开发',
        body: '遵循RED–GREEN–REFACTOR，先看到失败，再完成最小实现。',
      },
      {
        title: '系统化调试',
        body: '先复现问题、收集证据、追踪根因，再提出修复方案。',
      },
      {
        title: '全程评审',
        body: '持续检查需求符合度与代码质量，及时发现实现偏差。',
      },
      {
        title: '验证后再宣布完成',
        body: '没有最新的测试、构建或复现结果，就不把判断当成结论。',
      },
      {
        title: '按任务自动触发',
        body: '无需反复输入特殊提示词，技能会根据上下文选择合适的工作流。',
      },
    ],
  },
  evidence: {
    kicker: '交付证据',
    checksAria: '验证清单',
    title: '从想法到可靠交付',
    lead: '简单任务保持简单，复杂任务获得足够的工程约束。',
    command: '$ wukong run --task feature',
    lines: [
      '需求探索 ........ ✓',
      '设计确认 ........ ✓',
      '实施计划 ........ ✓',
      'TDD（RED）....... ✓',
      'TDD（GREEN）..... ✓',
      '代码评审 ........ ✓  evidence attached',
      '最终验证 ........ ✓  PASS',
      '合并 / PR ........ ready',
    ],
    checks: [
      { label: '单元测试', value: '通过' },
      { label: '集成测试', value: '通过' },
      { label: '代码评审', value: '已完成' },
      { label: '最新构建', value: '通过' },
    ],
  },
  productDesign: {
    kicker: '产品设计',
    title: 'Product Design，也在同一条工作流里',
    lead: '从产品研究、体验审计和视觉探索，到URL或视觉稿转前端，再到Design QA。',
    stages: [
      { label: 'VISUAL EXPLORE', title: '选择设计方向' },
      { label: 'BUILD', title: '实现真实界面' },
      { label: 'DESIGN QA', title: '对比真实渲染' },
    ],
    mockLabel: '视觉稿',
    renderLabel: '真实渲染',
    toggleLabel: '切换对比视图',
    preview: {
      title: '项目看板',
      metric: '交付流程',
      value: '设计 → 实现',
      delta: 'Design QA',
      items: [
        { label: '需求审查', mock: '待整理', render: '已验证' },
        { label: '交互状态', mock: '未标注', render: '已覆盖' },
        { label: '设计检查', mock: '待核对', render: '通过' },
      ],
    },
  },
  compare: {
    kicker: '方法对比',
    title: '不只是提示词模板',
    caption: '普通提示词与Wukong Code的工作方式对比',
    headers: {
      dimension: '维度',
      prompt: '普通提示词',
      wukong: 'Wukong Code',
    },
    rows: [
      {
        dimension: '触发方式',
        prompt: '依赖手动提醒',
        wukong: '根据任务自动触发',
      },
      {
        dimension: '关注范围',
        prompt: '关注代码生成',
        wukong: '覆盖完整交付流程',
      },
      {
        dimension: '调试方式',
        prompt: '调试依赖猜测',
        wukong: '先调查根因',
      },
      {
        dimension: '完成标准',
        prompt: '完成依赖判断',
        wukong: '完成需要验证证据',
      },
    ],
  },
  environments: {
    kicker: '支持环境',
    title: '在你熟悉的环境中使用',
    lead: '核心零依赖，不替项目安装工具，不覆盖仓库已有命令。',
    items: [
      'Antigravity',
      'Claude Code',
      'Codex App',
      'Codex CLI',
      'Cursor',
      'Factory Droid',
      'GitHub Copilot CLI',
      'Kimi Code',
      'OpenCode',
      'Pi',
    ],
  },
  close: {
    kicker: '下一步',
    title: '代码可以快速生成，工程质量不能依靠运气',
    lead: '让智能体在正确的时间做正确的事，让你的判断出现在关键节点。',
    statement:
      'Wukong Code，让AI生成的不只是代码，而是更值得信任的交付。',
  },
  footer: {
    backHome: '返回官网',
    tagline: 'WUKONG CODE · MIT · © 悟空非空也',
  },
}
