import {it,expect} from 'vitest'
import {readFileSync} from 'node:fs'
import {extractProject} from '../motion-automation/patch.mjs'
it('declares every external runtime import in the full Kokonut reference closure',()=>{
 const files=extractProject(readFileSync('public/motion-prompt/code/kokonut--hold-button.txt','utf8'))
 const pkg=JSON.parse(files.get('package.json'))
 for(const [name,text] of files)if(/\.[cm]?[jt]sx?$/.test(name)){
  for(const match of text.matchAll(/^\s*import\s+(?:[\w$*{},\s]+?\s+from\s+)?['"]([^'"]+)['"]/gm)){
   const specifier=match[1];if(specifier.startsWith('.')||specifier.startsWith('node:')||specifier.startsWith('@kokonut/'))continue
   const dependency=specifier.startsWith('@')?specifier.split('/').slice(0,2).join('/'):specifier.split('/')[0]
   expect({...pkg.dependencies,...pkg.devDependencies}[dependency],name+' imports '+specifier).toBeTruthy()
  }
 }
})
