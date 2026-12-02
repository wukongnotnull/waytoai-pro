export function readParentState(event, parent) {
  if (event.source !== parent || event.data?.type !== 'mp-lucian-play') return null
  return {playing: event.data.playing === true, reduced: event.data.reducedMotion === true}
}
export function playbackAllowed(state, hidden, reduced, manuallyPaused) {
  return state.playing && !state.reduced && !hidden && !reduced && !manuallyPaused
}
