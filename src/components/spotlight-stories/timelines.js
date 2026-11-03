import { qnotoTimeline } from './qnoto.timeline.js'
import { blockhoopsTimeline } from './blockhoops.timeline.js'
import { panguTimeline } from './pangu.timeline.js'
import { creationTimelines } from './creation.timelines.js'
import { toolsTimelines } from './tools.timelines.js'
import { platformsTimelines } from './platforms.timelines.js'

const timelines = { ...creationTimelines, ...toolsTimelines, ...platformsTimelines, qnoto: qnotoTimeline, blockhoops: blockhoopsTimeline, pangu: panguTimeline }

export function getSpotlightStoryTimeline(id) {
  return timelines[id]
}
