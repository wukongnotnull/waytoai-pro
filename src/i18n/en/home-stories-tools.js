export const toolsStories = {
  'git-graph': {
    label: 'Wukong Git Graph: trace branches and merges from commit history, then select a commit to inspect its changed files. Read-only throughout.',
    sample: 'Illustrated demo', product: 'Wukong Git Graph',
    steps: ['Many commits. Unclear connections.', 'Trace the nodes and branches.', 'Select a commit. Inspect its files.', 'Read branches and merges in one graph.'],
    history: 'Commit history', changes: 'Changed files', readonly: 'Read-only', selected: 'Selected commit',
  },
  tape: {
    label: 'Chrono Bee: start timing the current task, place the recorded block on today’s timeline, then review categories to see where time went. Local-first.',
    sample: 'Illustrated demo', product: 'Chrono Bee',
    steps: ['A scattered day. Where did time go?', 'Choose a task. Start the timer.', 'Place the recorded time in today.', 'Review categories. See your day.'],
    today: 'Today', focus: 'Focus', learn: 'Learn', rest: 'Rest', review: 'Your time', local: 'Local-first',
  },
  'plan-apply': {
    label: 'Vole: scan scattered files, preview a cleanup plan and keep the project, then apply the reviewed plan to move candidates into recoverable trash.',
    sample: 'Illustrated demo', product: 'Vole',
    steps: ['Scattered files. Scan candidates.', 'Create a plan. Inspect each item.', 'Keep the project. Review the plan.', 'Apply the reviewed plan. Recoverable.'],
    plan: 'Preview plan', candidates: 'Candidates', keep: 'Keep project', reviewed: 'Reviewed', apply: 'Apply plan', recoverable: 'Recoverable',
  },
  'engineering-pipeline': {
    label: 'Wukong Code: clarify the same export task, specify acceptance, watch its test fail before implementation, then pass that same test and review the result.',
    sample: 'Illustrated demo', product: 'Wukong Code',
    steps: ['A vague request. Clarify the goal.', 'Write a spec with checkable criteria.', 'See the failure. Implement the fix.', 'Same test passes. Review and verify.'],
    task: 'Export file', acceptance: 'Readable file · tested', fail: 'FAIL', pass: 'PASS', reviewed: 'Review + verify',
  },
}
