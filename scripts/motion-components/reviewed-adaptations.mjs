import {readFileSync} from 'node:fs'
const rules=JSON.parse(readFileSync(new URL('./reviewed-adaptations.json',import.meta.url),'utf8'))
export function applyReviewedRules(selected,input,label){
 let text=input;const notes=[]
 for(const rule of selected){
  const count=text.split(rule.old).length-1
  if(count!==rule.expectedCount)throw new Error('Reviewed adaptation no longer matches '+label+': expected '+rule.expectedCount+', got '+count)
  text=text.replaceAll(rule.old,rule.new);notes.push(rule.why||'synchronous reduced/static completion without changing normal delay')
 }
 return {text,notes}
}

export function adaptReviewedSource(pack,path,input){return applyReviewedRules(rules.filter(r=>r.pack===pack&&r.path===path),input,pack+'/'+path)}
