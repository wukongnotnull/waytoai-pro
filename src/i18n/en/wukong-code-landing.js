export const wukongCodeLanding = {
  meta: {
    title: 'Wukong Code | Make coding agents work like engineers',
    description:
      'A software development methodology for coding agents, from discovery and design through TDD, code review, and final verification.',
  },
  brandHomeLabel: 'WayToAI',
  productLabel: 'Wukong Code',
  actions: {
    install: 'Install now',
    github: 'View GitHub',
    installFull: 'Install Wukong Code',
  },
  links: {
    install:
      'https://github.com/wukongnotnull/wukong-code#supported-agents--installation',
    github: 'https://github.com/wukongnotnull/wukong-code',
    docs: 'https://github.com/wukongnotnull/wukong-code/blob/main/README.zh-CN.md',
  },
  hero: {
    eyebrow: 'Wukong Code',
    title: 'Make coding agents work like engineers',
    lead: 'A software development methodology for coding agents.',
    detail:
      'From discovery and design through TDD, code review, and final verification, AI does more than generate code—it completes reliable software engineering work.',
    trust: '26 top-level skills · 10 development environments · zero core dependencies · MIT licensed',
  },
  pipeline: {
    aria: 'Engineering pipeline from discovery to reliable delivery',
    tddStatesAria: 'TDD states',
    fallback: 'A failed check returns work to the stage that needs evidence',
    stages: [
      {
        key: 'discover',
        title: 'Discovery',
        detail: 'Clarify goals, boundaries, and acceptance criteria',
        output: 'Requirements',
      },
      {
        key: 'design',
        title: 'Design approval',
        detail: 'Compare approaches and obtain approval',
        output: 'Design spec',
      },
      {
        key: 'plan',
        title: 'Implementation plan',
        detail: 'Break down tasks, risks, and verification commands',
        output: 'Work plan',
      },
      {
        key: 'tdd',
        title: 'TDD',
        detail: 'RED → GREEN → REFACTOR',
        output: 'Passing tests',
        states: ['RED', 'GREEN', 'REFACTOR'],
      },
      {
        key: 'review',
        title: 'Code review',
        detail: 'Check requirement fit and code quality',
        output: 'Review record',
        status: 'evidence attached',
      },
      {
        key: 'verify',
        title: 'Final verification',
        detail: 'Run fresh tests, builds, and reproductions',
        output: 'Verification record',
        status: 'PASS',
      },
      {
        key: 'integrate',
        title: 'Merge / PR / keep branch',
        detail: 'You choose the final integration path',
        output: 'Reliable delivery',
      },
    ],
  },
  pain: {
    kicker: 'The problem',
    title: 'AI writes fast. Reliable delivery is another matter.',
    items: [
      'The code is generated before the requirement is clear.',
      'The bug is not located, so every change is a guess.',
      'The agent declares success before the tests run.',
    ],
    close:
      'Wukong Code gives coding agents the missing engineering process, so every implementation is grounded in design, tests, and verification.',
  },
  capabilities: {
    kicker: 'Core capabilities',
    title: 'Make reliable software engineering the default',
    items: [
      {
        title: 'Design before coding',
        body: 'Clarify the goal, compare approaches, and obtain approval before implementation.',
      },
      {
        title: 'Real test-driven development',
        body: 'Follow RED–GREEN–REFACTOR: observe the failure, then write the smallest implementation.',
      },
      {
        title: 'Systematic debugging',
        body: 'Reproduce the issue, gather evidence, and trace the root cause before proposing a fix.',
      },
      {
        title: 'Review throughout',
        body: 'Continuously check requirement fit and code quality before drift becomes rework.',
      },
      {
        title: 'Verify before declaring done',
        body: 'Without fresh test, build, or reproduction results, a judgment is not a conclusion.',
      },
      {
        title: 'Triggered by the task',
        body: 'Skills select the right workflow from context without repeated magic phrases.',
      },
    ],
  },
  evidence: {
    kicker: 'Delivery evidence',
    checksAria: 'Verification checklist',
    title: 'From idea to reliable delivery',
    lead: 'Simple tasks stay simple. Complex tasks get the engineering constraints they need.',
    command: '$ wukong run --task feature',
    lines: [
      'discovery ............. ✓',
      'design approval ....... ✓',
      'implementation plan ... ✓',
      'TDD (RED) ............. ✓',
      'TDD (GREEN) ........... ✓',
      'code review ........... ✓  evidence attached',
      'final verification .... ✓  PASS',
      'merge / PR ............ ready',
    ],
    checks: [
      { label: 'Unit tests', value: 'passed' },
      { label: 'Integration tests', value: 'passed' },
      { label: 'Code review', value: 'complete' },
      { label: 'Latest build', value: 'passed' },
    ],
  },
  productDesign: {
    kicker: 'Product design',
    title: 'Product Design belongs in the same workflow',
    lead: 'Move from research, UX audits, and visual exploration to frontend implementation and Design QA.',
    stages: [
      { label: 'VISUAL EXPLORE', title: 'Choose a direction' },
      { label: 'BUILD', title: 'Implement the real interface' },
      { label: 'DESIGN QA', title: 'Compare the rendered result' },
    ],
    mockLabel: 'Visual target',
    renderLabel: 'Rendered result',
    toggleLabel: 'Toggle comparison view',
    preview: {
      title: 'Project dashboard',
      metric: 'Delivery workflow',
      value: 'Design → Build',
      delta: 'Design QA',
      items: [
        { label: 'Requirements review', mock: 'To organize', render: 'Verified' },
        { label: 'Interaction states', mock: 'Unspecified', render: 'Covered' },
        { label: 'Design checks', mock: 'To review', render: 'Passed' },
      ],
    },
  },
  compare: {
    kicker: 'Method comparison',
    title: 'More than a prompt template',
    caption: 'How ordinary prompts and Wukong Code approach software work',
    headers: {
      dimension: 'Dimension',
      prompt: 'Ordinary prompt',
      wukong: 'Wukong Code',
    },
    rows: [
      {
        dimension: 'Trigger',
        prompt: 'Depends on manual reminders',
        wukong: 'Triggers from the task',
      },
      {
        dimension: 'Scope',
        prompt: 'Focuses on code generation',
        wukong: 'Covers the delivery workflow',
      },
      {
        dimension: 'Debugging',
        prompt: 'Relies on guesses',
        wukong: 'Investigates the root cause first',
      },
      {
        dimension: 'Completion',
        prompt: 'Depends on judgment',
        wukong: 'Requires verification evidence',
      },
    ],
  },
  environments: {
    kicker: 'Environments',
    title: 'Use it in the environments you already know',
    lead: 'Zero core dependencies. It does not install tools for your project or overwrite repository commands.',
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
    kicker: 'Next step',
    title:
      'Code can be generated quickly. Engineering quality cannot depend on luck.',
    lead: 'Let agents do the right work at the right time, and keep your judgment at the key decision points.',
    statement:
      'Wukong Code helps AI produce more than code—it produces delivery you can trust.',
  },
  footer: {
    backHome: 'Back to WayToAI',
    tagline: 'WUKONG CODE · MIT · © Wukong NotNull',
  },
}
