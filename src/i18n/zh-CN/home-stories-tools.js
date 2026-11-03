export const toolsStories = {
  'git-graph': {
    label: 'Wukong Git Graph：从提交列表看清分支与合流，选择一个提交查看文件变更，全程只读',
    sample: '剧情示意', product: 'Wukong Git Graph',
    steps: ['提交很多，关系还不清楚', '顺着节点，看清分支', '选中提交，展开文件变更', '分支与合流，一图读懂'],
    history: '提交历史', changes: '文件变更', readonly: '只读查看', selected: '选中提交',
  },
  tape: {
    label: 'Chrono Bee：零散的一天从当前任务开始计时，时间段进入当天时间线，再按类别回看时间去向，本地优先',
    sample: '剧情示意', product: 'Chrono Bee',
    steps: ['一天零散，时间去了哪里', '选定当前任务，开始计时', '记下的时间，归入今天', '回看类别，看清时间去向'],
    today: '今天', focus: '专注', learn: '学习', rest: '休息', review: '时间去向', local: '本地优先',
  },
  'plan-apply': {
    label: 'Vole：扫描散落文件，先预览清理计划并保留项目文件，执行已审阅计划后候选进入可恢复的废纸篓',
    sample: '剧情示意', product: 'Vole',
    steps: ['文件散落，先扫描候选', '生成plan，逐项看清', '保留项目，再审阅计划', '执行已审阅计划，可恢复'],
    plan: '预览计划', candidates: '候选文件', keep: '保留项目', reviewed: '已审阅', apply: '执行计划', recoverable: '可恢复',
  },
  'engineering-pipeline': {
    label: 'Wukong Code：同一个导出任务从模糊需求到明确验收，先看到测试失败，再实现并让同一测试通过，最后评审验证',
    sample: '剧情示意', product: 'Wukong Code',
    steps: ['需求模糊，先明确目标', '写下spec，让验收可检查', '先见失败，再补上实现', '同一测试通过，再评审验证'],
    task: '导出文件', acceptance: '文件可读 · 测试可验', fail: '失败', pass: '通过', reviewed: '评审与验证',
  },
}
