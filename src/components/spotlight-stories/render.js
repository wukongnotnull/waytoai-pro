import { renderQnotoStory } from './qnoto.js'
import { renderBlockhoopsStory } from './blockhoops.js'
import { renderPanguStory } from './pangu.js'
import { creationRenderers } from './creation.js'
import { toolsRenderers } from './tools.js'
import { platformsRenderers } from './platforms.js'

const renderers = {
  ...creationRenderers,
  ...toolsRenderers,
  ...platformsRenderers,
  'notch-hover': renderQnotoStory,
  blockhoops: renderBlockhoopsStory,
  'distill-layers': renderPanguStory,
}

// An explicit localized copy opts in; other component callers stay compatible.
export function renderSpotlightStory(visual, copy) {
  return copy && renderers[visual] ? renderers[visual](copy) : ''
}
