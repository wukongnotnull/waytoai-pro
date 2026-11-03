const at = (offset, transform, opacity = 1) => ({ offset, transform, opacity })
const move = (x, y) => `translate(${x}px, ${y}px)`
const rounded = value => Number(value.toFixed(3))
const onCurve = (from, control, to, t) => move(...from.map((value, index) =>
  rounded((1 - t) ** 2 * value + 2 * (1 - t) * t * control[index] + t ** 2 * to[index])))
// The shooter's hand rotates with the arm about the actual shoulder (434, 209).
const shootingHand = degrees => {
  const radians = degrees * Math.PI / 180
  return [rounded(434 + 4 * Math.cos(radians) - 9 * Math.sin(radians)), rounded(209 + 4 * Math.sin(radians) + 9 * Math.cos(radians))]
}
const release = shootingHand(-100)

function player(part, start, end, x, y, anticipation = [0, 0]) {
  return {
    part: `player-${part}`,
    keyframes: [
      at(0, move(0, 0), 0), at(.015, move(0, 0)),
      at(start, move(...anticipation)), at(end, move(x, y)),
      at(.98, move(x, y)), at(.995, move(x, y), 0), at(1, move(0, 0), 0),
    ],
    easing: 'linear',
  }
}

function caption(number, start, end) {
  return {
    part: `caption-${number}`,
    keyframes: [
      { offset: 0, opacity: 0 },
      ...(start > 0 ? [{ offset: start, opacity: 0 }] : []),
      { offset: start + .012, opacity: 1 }, { offset: end - .012, opacity: 1 },
      { offset: end, opacity: 0 }, { offset: 1, opacity: 0 },
    ],
  }
}

export const blockhoopsTimeline = {
  duration: 12000,
  tracks: [
    {
      part: 'camera',
      keyframes: [
        at(0, 'translate(0px, 0px) scale(1)'),
        at(.22, 'translate(0px, 0px) scale(1)'), at(.44, 'translate(-5px, 1px) scale(1.035)'),
        at(.81, 'translate(-5px, 1px) scale(1.035)'), at(.87, 'translate(-4px, .8px) scale(1.028)'),
        at(.93, 'translate(-2px, .4px) scale(1.014)'), at(.98, 'translate(0px, 0px) scale(1)'),
        at(1, 'translate(0px, 0px) scale(1)'),
      ],
    },
    player('sparks-1', .35, .49, 0, 0),
    player('sparks-2', .35, .43, 17, 32),
    player('sparks-3', .525, .585, 53, -37),
    player('sparks-4', .35, .49, 7, 5),
    player('tides-1', .15, .47, 19, 7, [5, -3]),
    player('tides-2', .47, .62, 6, 40),
    player('tides-3', .46, .66, -13, -9),
    player('tides-4', .42, .58, 15, 16),
    {
      part: 'blocked-lane',
      keyframes: [
        { offset: 0, opacity: 0 }, { offset: .075, opacity: 0 }, { offset: .10, opacity: 1 },
        { offset: .29, opacity: 1 }, { offset: .35, opacity: 0 }, { offset: 1, opacity: 0 },
      ],
    },
    {
      part: 'passing-knob',
      keyframes: [
        at(0, 'translateX(28%)', 0), at(.015, 'translateX(28%)'), at(.22, 'translateX(28%)'),
        at(.34, 'translateX(78%)'), at(.98, 'translateX(78%)'), at(.995, 'translateX(78%)', 0), at(1, 'translateX(28%)', 0),
      ],
    },
    {
      part: 'passing-fill',
      keyframes: [
        at(0, 'scaleX(.28)', 0), at(.015, 'scaleX(.28)'), at(.22, 'scaleX(.28)'),
        at(.34, 'scaleX(.78)'), at(.98, 'scaleX(.78)'), at(.995, 'scaleX(.78)', 0), at(1, 'scaleX(.28)', 0),
      ],
    },
    {
      part: 'pointer',
      keyframes: [
        at(0, 'translate(14%, 16px)', 0), at(.15, 'translate(14%, 16px)', 0),
        at(.20, 'translate(28%, -6px)'), at(.22, 'translate(28%, -6px)'),
        at(.34, 'translate(78%, -6px)'), at(.37, 'translate(78%, -6px)'),
        at(.41, 'translate(83%, 10px)', 0), at(1, 'translate(14%, 16px)', 0),
      ],
    },
    { part: 'value-before', keyframes: [{ offset: 0, opacity: 1 }, { offset: .22, opacity: 1 }, { offset: .34, opacity: .4 }, { offset: .98, opacity: .4 }, { offset: 1, opacity: 1 }] },
    { part: 'value-after', keyframes: [{ offset: 0, opacity: .4 }, { offset: .22, opacity: .4 }, { offset: .34, opacity: 1 }, { offset: .98, opacity: 1 }, { offset: 1, opacity: .4 }] },
    {
      part: 'ball',
      keyframes: [
        at(0, move(250, 230), 0), at(.015, move(250, 230)),
        at(.08, move(250, 230)), at(.10, move(251, 241)), at(.12, move(250, 230)),
        at(.17, move(250, 230)), at(.19, move(251, 241)), at(.21, move(250, 230)),
        at(.445, move(250, 230)),
        at(.465, onCurve([250, 230], [274, 173], [331, 180], .33)),
        at(.49, onCurve([250, 230], [274, 173], [331, 180], .67)),
        at(.51, move(331, 180)), at(.60, move(331, 180)),
        at(.625, onCurve([331, 180], [392, 170], [438, 218], .33)),
        at(.655, onCurve([331, 180], [392, 170], [438, 218], .67)),
        at(.68, move(438, 218)), at(.71, move(438, 218)),
        at(.72, move(...shootingHand(-45))), at(.73, move(...release)),
        at(.75, onCurve(release, [443, 110], [485, 149], .25)),
        at(.77, onCurve(release, [443, 110], [485, 149], .5)),
        at(.79, onCurve(release, [443, 110], [485, 149], .75)),
        at(.81, move(485, 149)), at(.98, move(485, 149)),
        at(.995, move(485, 149), 0), at(1, move(250, 230), 0),
      ],
      easing: 'linear',
    },
    {
      part: 'first-pass-trail',
      keyframes: [
        { offset: 0, opacity: 0 }, { offset: .445, opacity: 0 }, { offset: .465, opacity: .8 },
        { offset: .54, opacity: .8 }, { offset: .57, opacity: .24 }, { offset: .98, opacity: .24 },
        { offset: .995, opacity: 0 }, { offset: 1, opacity: 0 },
      ],
    },
    {
      part: 'owner-1',
      keyframes: [
        { offset: 0, opacity: 0 }, { offset: .015, opacity: 1 }, { offset: .435, opacity: 1 },
        { offset: .445, opacity: 0 }, { offset: 1, opacity: 0 },
      ],
    },
    {
      part: 'owner-2',
      keyframes: [
        { offset: 0, opacity: 0 }, { offset: .51, opacity: 0 }, { offset: .52, opacity: 1 },
        { offset: .59, opacity: 1 }, { offset: .60, opacity: 0 }, { offset: 1, opacity: 0 },
      ],
    },
    {
      part: 'second-pass-trail',
      keyframes: [
        { offset: 0, opacity: 0 }, { offset: .60, opacity: 0 }, { offset: .62, opacity: .8 },
        { offset: .70, opacity: .8 }, { offset: .74, opacity: .24 }, { offset: .96, opacity: .24 },
        { offset: .98, opacity: .24 }, { offset: .995, opacity: 0 }, { offset: 1, opacity: 0 },
      ],
    },
    {
      part: 'open-shot',
      keyframes: [
        { offset: 0, opacity: 0 }, { offset: .68, opacity: 0 }, { offset: .69, opacity: 1 },
        { offset: .98, opacity: 1 }, { offset: .995, opacity: 0 }, { offset: 1, opacity: 0 },
      ],
    },
    {
      part: 'shooting-arm',
      keyframes: [
        at(0, 'rotate(0deg)', 0), at(.015, 'rotate(0deg)'), at(.71, 'rotate(0deg)'),
        at(.72, 'rotate(-45deg)'), at(.73, 'rotate(-100deg)'),
        at(.98, 'rotate(-100deg)'), at(.995, 'rotate(-100deg)', 0), at(1, 'rotate(0deg)', 0),
      ],
    },
    {
      part: 'receiving-arm',
      keyframes: [
        at(0, 'rotate(0deg)'), at(.35, 'rotate(0deg)'), at(.39, 'rotate(-24deg)'),
        at(.43, 'rotate(0deg)'), at(1, 'rotate(0deg)'),
      ],
    },
    {
      part: 'shot-trail',
      keyframes: [
        { offset: 0, opacity: 0 }, { offset: .73, opacity: 0 }, { offset: .76, opacity: .9 },
        { offset: .98, opacity: .9 }, { offset: .995, opacity: 0 }, { offset: 1, opacity: 0 },
      ],
    },
    caption(1, 0, .195), caption(2, .215, .36), caption(3, .385, .695),
    { part: 'caption-4', keyframes: [{ offset: 0, opacity: 0 }, { offset: .72, opacity: 0 }, { offset: .732, opacity: 1 }, { offset: .98, opacity: 1 }, { offset: .995, opacity: 0 }, { offset: 1, opacity: 0 }] },
  ],
}
