export const previewFrames = ['https://waytoai.cn/motion-prompt/lucian/previews/', 'https://waytoai.cn/motion-prompt/components/previews/']
export const motionCspProbes = [
  ...['', '/en', '/zh-TW'].map(prefix => ({path:prefix+'/motion-prompt',frames:previewFrames,fonts:["'self'"]})),
  {path:'/motion-prompt/lucian/previews/201.html',frames:["'none'"],fonts:["'self'"]},
  {path:'/motion-prompt/components/previews/velora--file-drop.html?interactive=1',frames:["'none'"],fonts:["'self'",'data:']},
  {path:'/motion-prompt/components/preview.css',frames:["'none'"],fonts:["'self'"]},
  {path:'/chronobee',frames:["'none'"],fonts:["'self'"]},
]
// Exact source lists reject missing policy, stale maps, broad origins and drift.
export function motionCspErrors(header, expected) {
  const directives = (header || '').split(';').map(part => part.trim().split(/\s+/))
  return [['frame-src',expected.frames],['font-src',expected.fonts]].filter(([name,values]) => {
    const found = directives.filter(parts => parts[0] === name)
    return found.length !== 1 || JSON.stringify(found[0].slice(1).sort()) !== JSON.stringify([...values].sort())
  }).map(([name]) => name)
}
