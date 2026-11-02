import {readFileSync} from 'node:fs'
import {it,expect} from 'vitest'
const config=readFileSync(new URL('../../../deploy/nginx/waytoai-pro.conf',import.meta.url),'utf8')
it('allows only the gallery pages to embed their own dedicated previews',()=>{
 const map=config.match(/map \$request_uri \$motion_prompt_frames\s*\{([\s\S]*?)\}/)
 expect(map).not.toBeNull()
 const rows=[...map[1].matchAll(/(default|~\S+)\s+"([^"]+)";/g)]
 const resolve=url=>rows.find(row=>row[1]!=='default'&&new RegExp(row[1].slice(1)).test(url))?.[2]||rows.find(row=>row[1]==='default')[2]
 for(const path of ['/motion-prompt','/motion-prompt?q=modal','/en/motion-prompt','/zh-TW/motion-prompt/index.html'])expect(resolve(path)).toBe('https://waytoai.cn/motion-prompt/lucian/previews/ https://waytoai.cn/motion-prompt/components/previews/')
 for(const path of ['/','/en','/vole','/motion-prompt-other','/motion-prompt/assets/site.js','/motion-prompt/lucian/previews/201.html','/motion-prompt/components/previews/velora--file-drop.html'])expect(resolve(path)).toBe("'none'")
})
