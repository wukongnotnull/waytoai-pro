import { show, storySequence } from './sequence.js'

const move = (part, poses) => ({ part, keyframes: poses.map(([offset, transform, opacity]) => ({ offset, transform, ...(opacity === undefined ? {} : { opacity }) })) })

const gitGraph = storySequence([
  show('commit-list', 0, .235), show('graph', .22), show('feature-branch', .285),
  show('feature-node-1', .33), show('feature-node-2', .40), show('commit-selected', .51),
  show('file-diff', .555), show('merge-link', .77),
  move('trace-dot', [
    [0, 'translate(80px, 245px)', 0], [.26, 'translate(80px, 245px)', 0], [.275, 'translate(80px, 245px)', 1],
    [.40, 'translate(220px, 200px)', 1], [.51, 'translate(220px, 125px)', 1], [.72, 'translate(220px, 125px)', 1],
    [.82, 'translate(80px, 65px)', 1], [.85, 'translate(80px, 65px)', 0], [.99, 'translate(80px, 245px)', 0], [1, 'translate(80px, 245px)', 0],
  ]),
])

const chronobee = storySequence([
  show('scattered-time', 0, .235), show('active-task', .25), show('timer-zero', .25, .425), show('elapsed-time', .425),
  show('day-rest', .49), show('day-learn', .65), show('time-review', .77),
  move('clock-hand', [[0, 'rotate(0deg)', 0], [.015, 'rotate(0deg)', 1], [.265, 'rotate(0deg)', 1], [.54, 'rotate(270deg)', 1], [.97, 'rotate(270deg)', 1], [.985, 'rotate(270deg)', 0], [.995, 'rotate(0deg)', 0], [1, 'rotate(0deg)', 0]]),
  move('recorded-block', [
    [0, 'translate(190px, 180px)', 0], [.50, 'translate(190px, 180px)', 0], [.515, 'translate(190px, 180px)', 1],
    [.56, 'translate(210px, 205px)', 1], [.62, 'translate(225px, 236px)', 1], [.70, 'translate(225px, 250px)', 1],
    [.97, 'translate(225px, 250px)', 1], [.985, 'translate(225px, 250px)', 0], [.995, 'translate(190px, 180px)', 0], [1, 'translate(190px, 180px)', 0],
  ]),
])

const candidate = (part, source, target, delay) => move(part, [
  [0, source, 0], [.015, source, 1], [.79 + delay, source, 1], [.83 + delay, 'translate(275px, 233px)', 1],
  [.85 + delay, target, 1], [.97, target, 1], [.985, target, 0], [.995, source, 0], [1, source, 0],
])
const vole = storySequence([
  show('cleanup-plan', .25), show('plan-reviewed', .57), show('apply-reviewed-plan', .75),
  move('scan-beam', [[0, 'translateY(60px)', 0], [.025, 'translateY(60px)', 1], [.20, 'translateY(264px)', 1], [.235, 'translateY(264px)', 0], [.99, 'translateY(60px)', 0], [1, 'translateY(60px)', 0]]),
  candidate('candidate-cache', 'translate(65px, 150px)', 'translate(415px, 247px)', 0),
  candidate('candidate-logs', 'translate(115px, 210px)', 'translate(497px, 247px)', .035),
])

const wukongCode = storySequence([
  show('task-question', 0, .20), show('acceptance-spec', .20), show('test-failed', .39, .70),
  show('implementation', .53), show('test-passed', .70), show('review-verified', .80),
  move('spec-handoff', [
    [0, 'translate(178px, 164px)', 0], [.205, 'translate(178px, 164px)', 0], [.22, 'translate(178px, 164px)', 1],
    [.30, 'translate(230px, 66px)', 1], [.35, 'translate(230px, 66px)', 1], [.42, 'translate(230px, 176px)', 1],
    [.47, 'translate(230px, 176px)', 0], [.99, 'translate(178px, 164px)', 0], [1, 'translate(178px, 164px)', 0],
  ]),
])

export const toolsTimelines = { 'git-graph': gitGraph, chronobee, vole, 'wukong-code': wukongCode }
