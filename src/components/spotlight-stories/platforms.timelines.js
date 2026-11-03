import { show, storySequence } from './sequence.js'

const move = (x, y, scale) => `translate(${x}px, ${y}px)${scale === undefined ? '' : ` scale(${scale})`}`
const at = (offset, transform, opacity = 1) => ({ offset, transform, opacity })

function journey(part, from, to, start, end, fade = .985) {
  return { part, keyframes: [
    at(0, from, 0), at(start, from, 0), at(start + .015, from), at(end, to),
    at(fade - .015, to), at(fade, to, 0), at(1, from, 0),
  ] }
}

function gather(part, from, to) {
  return { part, keyframes: [
    at(0, from, 0), at(.015, from), at(.245, from), at(.44, to),
    at(.97, to), at(.985, to, 0), at(1, from, 0),
  ] }
}

export const platformsTimelines = {
  niukx: storySequence([
    gather('person-1', move(55, 50), move(100, 80)),
    gather('person-2', move(546, 45), move(500, 80)),
    gather('person-3', move(48, 255), move(100, 235)),
    gather('person-4', move(548, 254), move(500, 235)),
    show('room', .25),
    journey('post', move(90, 95, .2), move(190, 130, 1), .49, .58),
    journey('reply-1', move(100, 235, .2), move(190, 200, 1), .61, .68),
    journey('reply-2', move(500, 80, .2), move(302, 200, 1), .68, .75),
    show('connections', .76),
    { part: 'flow', keyframes: [
      at(0, move(100, 235), 0), at(.79, move(100, 235), 0), at(.805, move(100, 235)),
      at(.85, move(180, 220)), at(.91, move(302, 220)), at(.94, move(302, 220)),
      at(.955, move(302, 220), 0), at(1, move(100, 235), 0),
    ] },
  ]),
  knowledge: storySequence([
    show('question', 0, .235),
    journey('source-focus', move(0, 0), move(0, 108), .25, .43),
    journey('open-case', move(40, 191, .2), move(226, 84, 1), .50, .58),
    journey('takeaway', move(337, 148), move(456, 142), .65, .76, .79),
    show('check-1', .78), show('check-2', .82), show('check-3', .86),
  ]),
  community: storySequence([
    show('blocker', 0, .78),
    journey('question', move(20, 183, .2), move(170, 25, 1), .25, .38),
    show('answer', .50),
    journey('action', move(305, 137, .2), move(440, 204, 1), .65, .76),
    show('action-check', .78),
    journey('feedback', move(460, 248, .2), move(20, 105, 1), .84, .92),
    show('practice-fixed', .86),
  ]),
}
