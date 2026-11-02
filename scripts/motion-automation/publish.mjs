import{readFileSync}from'node:fs'
import{execFileSync}from'node:child_process'
import assert from'node:assert/strict'
import{verifyPatch,git}from'./patch.mjs'
const base=process.env.MOTION_BASE_SHA,digest=process.env.MOTION_PATCH_DIGEST
assert.match(base||'',/^[a-f0-9]{40}$/);assert.match(digest||'',/^[a-f0-9]{64}$/)
git('fetch','origin','main');assert.equal(git('rev-parse','origin/main'),base,'main advanced; regenerate instead of overwriting')
assert.equal(git('rev-parse','HEAD'),base)
const result=verifyPatch(process.argv[2]);assert.equal(result.digest,digest);assert(result.changed)
git('config','user.name','motion-integration[bot]');git('config','user.email','motion-integration[bot]@users.noreply.github.com')
git('commit','-m','feat(motion-prompt): daily reviewed UI integrations','-m','Refs #68')
const sha=git('rev-parse','HEAD'),suffix=process.env.GITHUB_RUN_ID+'-'+process.env.GITHUB_RUN_ATTEMPT
const branch='codex/motion-daily-'+suffix
git('push','origin','HEAD:refs/heads/'+branch)
git('push','origin','HEAD:refs/heads/main')
const gh=(...args)=>execFileSync('gh',args,{encoding:'utf8',stdio:['ignore','pipe','pipe'],maxBuffer:128*1024*1024,timeout:3600000}).trim()
const source='motion-'+suffix,title='CI/CD '+source
gh('workflow','run','ci-cd.yml','--ref','main','-f','expected_sha='+sha,'-f','source_run='+source)
let run
for(let i=0;i<60;i++){
 const runs=JSON.parse(gh('run','list','--workflow','ci-cd.yml','--event','workflow_dispatch','--branch','main','--json','databaseId,displayTitle,headSha','--limit','20'))
 run=runs.find(r=>r.headSha===sha&&r.displayTitle===title)
 if(run)break;await new Promise(r=>setTimeout(r,2000))
}
assert(run,'Dispatched CI run was not found')
console.log('Published commit '+sha+'; awaiting CI/CD run '+run.databaseId)
console.log(gh('run','watch',String(run.databaseId),'--exit-status','--interval','20'))
// Existing CI performs the complete live smoke; also prove new refs reached prod.
const response=await fetch('https://waytoai.cn/motion-prompt/components/catalog.json',{cache:'no-store'})
assert(response.ok,'Live component catalog unavailable')
const live=await response.json();for(const ref of result.newRefs)assert(live.some(e=>e.ref===ref),'New effect missing from production: '+ref)
console.log(JSON.stringify({sha,branch,deployRun:run.databaseId,newRefs:result.newRefs}))
