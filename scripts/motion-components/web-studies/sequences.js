scenes.set('switch-travel', (g, s, p) => {
  const route = [[195,194],[358,195],[658,195],[729,314],[567,407],[320,407],[195,194]]
  const q = s.t * 6, index = Math.min(5, Math.floor(q))
  const f = ease(q - index)
  const [a,b] = route.slice(index, index + 2)
  const x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f) - Math.sin(f * Math.PI) * 46
  grid(g, 40, p.grid)
  rect(g, 124, 166, 120, 58, index ? p.accent : p.soft, 28)
  rect(g, 315, 188, 342, 17, p.soft, 8)
  const fill = clamp((s.t * 6 - 1) * 1.02)
  rect(g, 315, 188, 342 * fill, 17, p.accent, 8)
  text(g, `${Math.round(fill * 100)}%`, 310 + 342 * fill, 151, 23, p.ink, { align: 'center' })
  const note = progress(s.t, .37, .13)
  g.globalAlpha = note
  rect(g, 599, 271, 249, 73, p.back, 12)
  text(g, 'Signal received', 622, 308, 22, p.ink)
  const keys = progress(s.t, .58, .15)
  g.globalAlpha = keys
  rect(g, 248, 368, 358, 85, p.back, 13)
  for (let i = 0; i < 7; i++) rect(g, 267 + i * 45, 389, 35, 37, i === 6 ? p.accent : p.soft, 5)
  g.globalAlpha = 1
  dot(g, x, y, 16, '#eff4f7')
})

scenes.set('cloud-relay', (g, s, p) => {
  const t = progress(s.t, .21, .56)
  const mid = [483,214]
  const a = [251,348], b = [747,348]
  title(g, p, 'Continue elsewhere', 'The same local draft transfers to a second device.')
  const path = [a,[333,348],[333,244],mid,[663,244],[663,348],b]
  line(g, path, p.grid, 4)
  rect(g, 94, 267, 198, 126, p.back, 13)
  rect(g, 159, 395, 70, 10, p.grid, 4)
  rect(g, 701, 242, 124, 207, p.back, 17)
  rect(g, 727, 264, 73, 7, p.grid, 3)
  dot(g, 457, 210, 47, p.soft); dot(g, 500, 207, 55, p.soft); dot(g, 539, 222, 38, p.soft)
  rect(g, 426, 214, 151, 34, p.soft)
  const q = Math.min(path.length - 1.001, t * (path.length - 1))
  const [i,j] = path.slice(Math.floor(q), Math.floor(q) + 2)
  const f = q % 1
  rect(g, lerp(i[0], j[0], f) - 33, lerp(i[1], j[1], f) - 20, 66, 40, p.accent2, 9)
  text(g, t > .97 ? 'Ready' : 'Draft', t > .97 ? 765 : 193, 304, 20, p.ink, { align: 'center' })
  text(g, `${Math.round(t * 100)}%`, 481, 467, 27, p.ink, { align: 'center' })
})

scenes.set('orbit-phrases', (g, s, p) => {
  const center = s.pointer || [480,271]
  const words = ['Maybe?', 'What next?', 'Wait a little', 'Try this', 'If we…', 'Start here']
  const angle = s.t * TAU
  const paths = words.map((_,i)=>{
    const q = angle + i * TAU / words.length
    return {i, z: Math.sin(q), x: lerp(center[0],480,.65) + Math.cos(q) * 301, y: lerp(center[1],271,.65) + Math.sin(q) * 129}
  }).sort((a,b)=>a.z-b.z)
  g.save();g.translate(480,271);g.scale(1,.43);arc(g,0,0,305,0,TAU,p.grid,3);g.restore()
  for (const {i,z,x,y} of paths) {
    g.globalAlpha=lerp(.39,1,(z+1)/2)
    tag(g, words[i], x-54,y-16,z > 0 ? p.accent : p.back,z > 0 ? p.white : p.ink)
  }
  g.globalAlpha=1
  dot(g, 480,271,31,p.accent2)
})

scenes.set('file-zones', (g, s, p) => {
  title(g, p, 'Local change → recorded revision', 'Follow one file through three distinct states.')
  const route = [179,480,780]
  const arrived = progress(s.t,.07,.74)
  const index = arrived < .5 ? 0 : 1
  const f = ease((arrived - index * .5) * 2)
  const x = lerp(route[index],route[index+1],f)
  const labels = ['Working copy','Staged','Recorded']
  route.forEach((cx,i)=>{
    rect(g,cx-116,167,232,239,i === (arrived < .4 ? 0 : arrived < .76 ? 1 : 2) ? p.soft : p.back,18)
    text(g,labels[i],cx,207,23,p.ink,{align:'center'})
  })
  for (let i=0;i<route.length-1;i++) line(g, [[route[i]+114,293],[route[i+1]-114,293]],p.accent,4)
  rect(g,x-88,270-41*Math.sin(f*Math.PI),176,67,p.accent2,12)
  text(g,'harbor.txt',x,304-41*Math.sin(f*Math.PI),21,p.white,{align:'center',font:'monospace'})
})

scenes.set('foldable-sail', (g, s, p) => {
  const fold = s.action ? (s.action % 2 ? .98 : .03) : progress(s.t, .15,.57)
  title(g,p,'Foldable survey craft','The side panels rotate about two hinges; the spine stays aligned.')
  grid(g,44,p.grid)
  const x = 480, y = 290, wing = Math.cos(fold * 1.35) * 264, up= Math.sin(fold * 1.25)*110
  for (const sign of [-1,1]) {
    const inner = x + sign * 38
    poly(g, [[inner,y-33],[inner+sign*wing,y-79-up],[inner+sign*wing,y+42-up],[inner,y+44]], p.accent)
    for (let i=1;i<6;i++) {
      const f=i/6
      line(g, [[inner+sign*wing*f,y-33-(46+up)*f],[inner+sign*wing*f,y+44-(2+up)*f]],p.back,3)
    }
    dot(g,inner,y-2,11,p.accent2)
  }
  poly(g,[[480,159],[521,238],[520,345],[480,409],[441,345],[441,238]],p.back)
  dot(g,480,231,25,p.accent2)
  text(g,`${Math.round(fold*100)}% folded`,480,474,24,p.ink,{align:'center'})
})

scenes.set('expression-token', (g, s, p) => {
  const phase=s.t*4
  const f=phase%1
  const stage=(Math.floor(phase)+s.action)%4
  const y=286-Math.sin(Math.PI*f)*43
  const names=['Listening','Thinking','Ready','Resting']
  const colors=[p.accent,p.accent2,p.accent,p.muted]
  g.fillStyle='#39415b25';g.beginPath();g.ellipse(480,398,90+24*f,14,0,0,TAU);g.fill()
  rect(g,370,y-101,220,205,colors[stage],61)
  dot(g,432,y-18,stage===3?3:10,p.white);dot(g,528,y-18,stage===3?3:10,p.white)
  if (stage===2) arc(g,480,y+16,31,0,Math.PI,p.white,5)
  else if (stage===1) {for(let i=0;i<3;i++)dot(g,456+24*i,y+31,5+2*Math.sin(TAU*(f-i*.22)),p.white)}
  else line(g,[[465,y+26],[495,y+26]],p.white,4)
  text(g,names[stage],480,466,29,p.ink,{align:'center'})
})

scenes.set('concert-canon', (g, s, p) => {
  title(g,p,'Five dancers in canon','The same gesture enters one track after another.')
  for (let i=0;i<5;i++) {
    const t=(s.t+1-i*.08)%1, phase=t*TAU, x=161+159*i, y=285-25*Math.sin(phase)
    const ink=i%2?p.accent2:p.accent
    rect(g,x-63,152,126,293,p.back,10)
    dot(g,x,y-58,20,ink)
    line(g,[[x,y-34],[x,y+42]],ink,11)
    line(g,[[x-48,y-18+34*Math.cos(phase)],[x,y-22],[x+49,y-18-34*Math.cos(phase)]],ink,8)
    line(g,[[x-26,x%2+y+97+Math.sin(phase)*15],[x,y+42],[x+26,y+96-Math.sin(phase)*15]],ink,8)
    rect(g,x-47,417,94*t,5,ink,2)
  }
})

scenes.set('pulse-to-line', (g,s,p)=>{
  grid(g,40,p.grid)
  const at=progress(s.t,.02,.83),fade=progress(s.t,.64,.25)
  const span=848, x=57
  const points=Array.from({length:121},(_,i)=>{
    const q=i/120
    const base=Math.exp(-((q-.37)**2)/.005)*(Math.sin((q-.36)*85)*82)+Math.exp(-((q-.59)**2)/.004)*31
    return [x+span*q,271-base*(1-fade)]
  })
  const shown=points.slice(0,Math.floor(at*120)+1)
  line(g,shown,p.accent,5)
  if(shown.length)dot(g,...shown.at(-1),7,p.accent2)
  text(g, fade>.7?'Rest':'Pulse',480,432,29,p.ink,{align:'center'})
})
