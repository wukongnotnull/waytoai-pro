/** A closed visibility window; scene transforms remain product-specific. */
export function show(part, start, end = .985) {
  return { part, keyframes: [
    { offset: 0, opacity: 0 },
    ...(start > 0 ? [{ offset: start, opacity: 0 }] : []),
    { offset: start + .015, opacity: 1 },
    { offset: end - .015, opacity: 1 },
    { offset: end, opacity: 0 },
    ...(end < 1 ? [{ offset: 1, opacity: 0 }] : []),
  ] }
}

export function storySequence(tracks) {
  return { duration: 12000, tracks: [
    ...tracks,
    ...[0, .25, .5, .75].map((start, index) => show(`caption-${index + 1}`, start, start + .235)),
  ] }
}
