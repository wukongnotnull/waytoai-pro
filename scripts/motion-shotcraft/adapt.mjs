// Reviewed local presentation changes; upstream geometry and frame timing stay intact.
export function adapt(text, path) {
  text = text.replace(/npx skills add Vincentwei1021\/video-shotcraft/g, 'Explore motion-prompt')
    .replace(/github\.com\/Vincentwei1021\/video-shotcraft/gi, 'motion-prompt')
    .replace(/video[- ]shotcraft/gi, 'motion-prompt')
    .replace(/\bshotcraft\b/gi, 'motion-prompt')
    .replace(/Frame motion\b/gi, 'Explore motion').replace(/Craft the shot\./gi, 'Frame by frame.')
    .replace(/Cinematic product videos, crafted by your agent\. From screenshot to showreel\./g, 'Motion studies, composed frame by frame. Explore timing and rhythm.')
    .replace(/Cinematic product videos,\\ncrafted by your agent\./g, 'Motion studies,\\ncomposed frame by frame.')
    .replace(/\.png\b/g, '.svg')
    .replaceAll('洇', '晕') // Equivalent common wording supported by the site's local CJK subsets.
  const copy = {
    'AGENT SKILL · BUILT ON REMOTION':'MOTION STUDIES · FRAME BY FRAME',
    'Agent skill for Claude Code and Codex, rendered with Remotion.':'Motion studies for timing, rhythm, and composition.',
    'Cinematic product videos, crafted by your agent.':'Motion studies, composed frame by frame.',
    'Describe the promo. Your agent storyboards every shot.':'Explore the composition. Observe each frame.',
    'Direct the film. Let the agent shoot it.':'Observe the scene. Explore its movement.',
    'Direct the film.\\nLet the agent shoot it.':'Observe the scene.\\nExplore its movement.',
    'Export a JianYing draft for the final pass with the team.':'Explore the sequence and review the final composition.',
    'Open the edit as a JianYing draft':'Explore the composition on the timeline',
    'Export JianYing project':'Explore the timeline','Export JianYing draft':'Explore the sequence',
    'JIANYING EXPORT':'TIMELINE STUDY','JianYing export':'Timeline study',
    'For Claude Code & Codex':'For motion studies','Claude Code & Codex':'Timing & composition',
    'One prompt to a finished promo.':'From composition to motion.',
    'One skill to do it all.':'One place to explore it all.','One skill to':'One place to',
    'Ships a 1080p promo with beat-synced cuts and film-grade SFX.':'A 1080p composition with frame-based transitions and rhythm.',
    'Ships with the skill today.':'Explore the sequence frame by frame.',
    'Shot recipes and camera moves, crafted by your agent.':'Motion studies and camera movement, composed frame by frame.',
    'Up to a week back on every promo.':'Explore timing in every composition.',
    '// shot recipes for your agent':'// frame-based motion studies',
    'Your ___ agent':'Your ___ canvas','Agent skill':'Motion study',
    'CRAFT THE SHOT':'EXPLORE MOTION','FRAME MOTION / CRAFT SHOTS':'TIMING / COMPOSITION',
    'Craft\\nthe shot.':'Explore\\nthe frame.','Craft the ':'Explore the ',
    "'Craft.'":"'Motion.'","'Craft'":"'Motion'","'CRAFT'":"'MOTION'",
    'Prepared by the motion-prompt agent':'A motion-prompt study',
  }
  for(const [before,after] of Object.entries(copy))text=text.replaceAll(before,after)
  if(path.endsWith('/KaraokeFillSync.tsx'))text=text.replace("'FRAME'", "'EXPLORE'")
  if(path.endsWith('/LineCarryTransition.tsx'))text=text.replace('FRAME<br />MOTION','EXPLORE<br />MOTION')
  // This scene assembles the original mark from independent rectangles rather
  // than using the shared mark component. Preserve its morph/drop timing while
  // assembling a neutral four-bar symbol throughout, including before lockup.
  if(path.endsWith('/InputMorphsIntoLogo.tsx')){
    text=text.replace('w: 26 * U, h: 96 * U','w: 18 * U, h: 96 * U')
      .replace(/const PIECES: Piece\[\] = \[[\s\S]*?\n\];/,`const PIECES: Piece[] = [
  {x:-9*U,y:0,w:18*U,h:70*U,color:MARK_INK},
  {x:17*U,y:0,w:18*U,h:45*U,color:MARK_INK},
  {x:43*U,y:0,w:18*U,h:96*U,color:MARK_CUT},
];`)
      .replace('<path d={MARK_PATHS.frame} fill={MARK_INK} />','<path d="M20 16h18v96H20Z M46 29h18v70H46Z M72 41.5h18v45H72Z" fill={MARK_INK} /><path d="M98 16h18v96H98Z" fill={MARK_CUT} />')
      .replace('M92 48h28L84 84H56l36-36Z','M64 24L112 64L64 104Z')
  }
  if(path.endsWith('/LetterspaceMaterialize.tsx'))text=text.replace("const GLYPHS: Record<string, { w: number; d: string }> = {",`const GLYPHS: Record<string, { w: number; d: string }> = {
  // Local glyphs needed by motion-prompt; same baseline and single-line style.
  m: { w: 62, d: 'M 5 59 L 5 22 M 5 36 C 5 18 30 18 30 36 L 30 59 M 30 36 C 30 18 57 18 57 36 L 57 59' },
  n: { w: 41, d: 'M 5 59 L 5 22 M 5 38 C 5 27 12 22 20.5 22 C 30 22 36 27 36 37 L 36 59' },
  p: { w: 46, d: 'M 5 22 L 5 64 M 5 40.5 A 18.5 18.5 0 0 1 42 40.5 A 18.5 18.5 0 0 1 5 40.5' },`)
  if (path.endsWith('/Brand.tsx')) {
    text = text.replace('M16 16h96v26H42v44h70v26H16V16Z', 'M16 64L48 24V104Z')
      .replace('M92 48h28L84 84H56l36-36Z', 'M64 24L112 64L64 104Z')
    text = text.slice(0, text.indexOf('export const PITCH =')) + `export const PITCH = {
  en: {
    motto: 'Explore motion, frame by frame.',
    taglines: ['Explore motion, frame by frame.', 'A study in timing and composition.', 'Follow the rhythm.', 'From layout to motion.', 'Observe. Pause. Replay.', 'Every frame tells a story.', 'A collection of motion studies.', 'Explore the next transition.'],
    features: ['Motion studies', 'Interface layouts', 'Camera movement', 'Rhythm', 'Transitions', 'Timeline', 'Frame controls', 'Reference code'],
    praise: ['A study in rhythm.', 'Watch the timing.', 'Follow the composition.', 'Replay the movement.', 'Explore the details.'],
    works: 'Interactive motion studies · motion-prompt',
  },
  zh: {
    motto: '逐帧探索动效。',
    taglines: ['逐帧探索动效。', '观察时序与构图。', '感受运动节奏。', '从布局到动态。', '观察、暂停、重播。', '探索下一次转场。'],
    features: ['动效示例', '界面布局', '镜头运动', '节奏', '转场', '时间轴', '帧控制', '参考代码'],
    praise: ['观察运动节奏。', '跟随构图变化。', '重播每一段运动。', '探索画面细节。'],
    works: '可控动效示例 · motion-prompt',
  },
} as const;\n`
  }
  return text
}
