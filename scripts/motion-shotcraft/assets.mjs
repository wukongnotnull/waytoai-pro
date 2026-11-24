// Original SVG interface illustrations. No upstream raster images are copied or
// edited. Coordinates follow the locked layout data so camera targets still land.
export function createAssets(layout) {
  const assets={}
  const text=(x,y,value,size=18,fill='#383b3d')=>`<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="${size}" fill="${fill}">${String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')}</text>`
  const rect=(x,y,w,h,fill='#fff',r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
  const svg=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${rect(0,0,w,h,'#f7f6f2',0)}${body}</svg>`
  const titles=['Motion library','Composition study','Timing curves','Layer choreography','Color and rhythm','Interface movement','Spatial transitions','Typography study','Frame explorer','Layout experiments']
  const card=(w,h,i)=>rect(0,0,w,h,'#fff')+rect(16,16,w-32,h*.46,['#d8e6e4','#e7dfd1','#dce1ec'][i%3])+Array.from({length:7},(_,j)=>rect(30+j*(w-70)/7,h*.43-(j*13+i*7)%70,12,22+(j*13+i*7)%70,'#678a88',3)).join('')+text(22,h*.63,titles[i%10],19)+text(22,h*.75,'Frame-based design exploration',12,'#777a79')+rect(22,h-37,74,20,'#e7efeb',5)+text(29,h-23,'STUDY '+String(i+1).padStart(2,'0'),10)+text(w-73,h-23,'30 FPS',10)
  const nav=rect(0,0,1920,61,'#fff',0)+text(40,39,'motion-prompt',23)+text(408,38,'Explore',15)+text(520,38,'Collections',15)+text(1370,38,'Reference library',14,'#737773')
  let empty=nav+text(408,110,'Motion collections',24)+rect(408,130,1016,44,'#eeede8')+text(430,158,'Search motion studies',16,'#8c8d86')
  for(const [i,s] of layout.projects.sections.entries())if(i)empty+=text(s.x,s.y+15,['','Composition','Camera & layout','Typography','Experiments'][i],16)
  let full=empty
  layout.projects.cards.forEach((c,i)=>{const body=card(c.w,c.h,i);assets[c.file]=svg(c.w,c.h,body);full+=`<g transform="translate(${c.x} ${c.y})">${body}</g>`})
  assets['card4-hires.svg']=svg(1072,936,`<g transform="scale(3)">${card(357.328125,312,3)}</g>`)
  assets['projects-full.svg']=svg(1920,layout.projects.pageH,full)
  assets['projects-empty.svg']=svg(1920,layout.projects.pageH,empty)
  assets['nav.svg']=svg(1920,61,nav)
  const rows=layout.detail.rows.map((r,i)=>rect(r.x,r.y,r.w,r.h-8)+text(r.x+24,r.y+36,'0'+(i+1)+'  '+titles[i],20)+text(r.x+24,r.y+66,'Composition, timing, and source reference',14,'#85877c')).join('')
  assets['detail-full.svg']=svg(1920,layout.detail.pageH,nav+text(408,170,'Layer choreography',40)+text(408,220,'A study in movement and composition',19)+`<g transform="translate(408 270)">${card(1104,340,3)}</g>`+rows)
  let papers=nav+text(408,155,'Motion notes',34)
  layout.papers.cards.forEach((r,i)=>{const body=rect(0,0,r.w,r.h)+text(25,48,titles[i],25)+text(25,90,'Design notes · frame sequences · visual studies',17,'#747873')+rect(25,126,r.w-90,8,'#e5e9e4')+rect(25,150,r.w-200,8,'#e5e9e4')+text(25,198,'READ THE STUDY',12);assets['paper'+(i+1)+'.svg']=svg(r.w,r.h,body);papers+=`<g transform="translate(${r.x} ${r.y})">${body}</g>`})
  assets['papers-full.svg']=svg(1920,layout.papers.pageH,papers)
  assets['wbr-full.svg']=svg(1920,1080,nav+rect(0,61,208,1019,'#edeee7',0)+rect(1632,61,288,1019,'#edeee7',0)+layout.wbr.blocks.map((r,i)=>text(r.x,r.y+20,i===0?'Motion design notebook':r.tag==='h2'?'Study '+i:'Observe the rhythm, then explore the next frame.',r.tag==='h1'?27:r.tag==='h2'?20:16)).join(''))
  layout.float.forEach((r,i)=>assets[r.file]=svg(r.w,r.h,rect(0,0,r.w,r.h,'#fff')+text(8,Math.min(29,r.h-2),['Filter','Search motion studies','Composition','12 studies · 30 FPS'][i],Math.min(15,r.h-2))))
  return assets
}
