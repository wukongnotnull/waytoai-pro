import {it,expect} from 'vitest'
import {existsSync,readFileSync}from'node:fs'
const read=p=>existsSync(p)?readFileSync(p,'utf8'):''
it('schedules 08:00 Shanghai with manual trial and a rollout gate',()=>{
 const w=read('.github/workflows/motion-daily.yml')
 expect(w).toContain("cron: '0 0 * * *'")
 expect(w).toContain('workflow_dispatch:')
 expect(w).toContain('MOTION_DAILY_ENABLED')
 expect(w).toContain('cancel-in-progress: false')
})
it('separates generation, verification and publication without a job-level OpenAI key',()=>{
 const w=read('.github/workflows/motion-daily.yml')
 expect(w).toMatch(/  generate:/);expect(w).toMatch(/  verify:/);expect(w).toMatch(/  publish:/)
 expect(w).toMatch(/openai-api-key:.*secrets.OPENAI_API_KEY/)
 expect(w).not.toMatch(/OPENAI_API_KEY:\s*\$\{\{/)
 expect(w).toContain('bdf19a4a223ec2549a3e2274a0cf61556bc07675')
 expect(w).toContain('needs: [generate, verify]')
})
it('keeps deployment on main and explicitly supports dispatched CI for bot pushes',()=>{
 const w=read('.github/workflows/ci-cd.yml')
 expect(w).toContain('workflow_dispatch:')
 expect(w).toContain('expected_sha')
 expect(w).toContain("github.event_name == 'workflow_dispatch'")
 expect(w).toContain('scripts/deploy-sync.sh')
})
it('uses the supported workspace profile without overriding protected network or git settings',()=>{
 const w=read('.github/workflows/motion-daily.yml')
 expect(w).toContain("permission-profile: ':workspace'")
 expect(w).not.toContain('sandbox_workspace_write.network_access')
 expect(w).not.toContain('safety-strategy: unsafe')
 const prompt=read('.github/codex/prompts/motion-daily.md')
 expect(prompt).toContain('scripts/motion-automation/proposal.mjs')
 expect(prompt).not.toContain('run git add -A')
})
