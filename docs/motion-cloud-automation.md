# 每日动效云端整合

## 运行入口

GitHub Actions：`Daily Motion Integration`（`.github/workflows/motion-daily.yml`）。北京时间08:00对应UTC00:00；GitHub可能排队延迟，不保证精确到秒。手动执行用于首次试跑与故障恢复。

调度门禁为仓库变量 `MOTION_DAILY_ENABLED=true`；未设置或非true时定时运行跳过，但仓库维护者可手动运行。首次完整试跑成功前保留本机Codex任务；确认生成、独立验证、实际发布和线上检查全部通过后，再打开变量并通过Codex自动化工具暂停本机任务。

唯一新增Secret为 `OPENAI_API_KEY`，在仓库Settings → Secrets and variables → Actions配置，不提交到代码、不放job级环境变量、不复制本机登录凭据。仅官方Codex action以代理方式使用。现有SSH发布凭据继续只在原CI/CD部署作业使用。

## 执行链路

1. `generate`：只读仓库权限，固定Codex action提交与CLI版本。准备Node、Python字体工具、Chromium和三库锁定checkout；读取仓库AGENTS/README和版本清单，按规则最多整合5项，生成binary patch、结构化报告和摘要。模型不拥有GitHub发布或SSH凭据。使用官方支持的 `:workspace` 权限profile，不覆盖网络权限；源码/依赖在Action前准备，AI只消费本地输入。补丁通过临时Git索引/对象目录生成，不改写受保护的原`.git`。
2. `verify`：fresh runner从同一base SHA应用补丁。限制修改范围、保护已有ID/来源/参数、禁止未授权版本升级或修改发布规则；新增项必须与报告一致。执行测试、构建、产物/i18n检查、每项交互/暂停/减少动态及三语桌面手机浏览器检查，并独立还原安装构建参考工程。截图/报告保留14天。无候选时不制造提交或部署。
3. `publish`：另一fresh runner重新校验补丁摘要和base，推送`codex/motion-daily-*`分支，然后普通快进推送main。main已前进、保护规则拒绝或任何前置检查失败则停止，不force、不绕过保护。不依赖自动PR合并功能或扩大Actions审批权限。
4. 内置GITHUB_TOKEN产生的push不会启动普通push链路，因此发布作业显式dispatch现有`CI/CD`，携带expected_sha和唯一source_run。原CI拒绝错误提交，仅main可部署；沿用既有服务器、SSH、产物检查与线上smoke。发布作业等待该次CI/CD成功，并确认新ref出现在生产catalog中。
5. `report`将各阶段真实结果和运行链接写到现有整合issue #68。失败保留日志与已有分支，不将局部成功视为迁移完成。

## 本地与云端验证入口

- `npx vitest run scripts/motion-automation/patch.test.js src/motion-cloud-workflow.test.js src/ci-cd-contract.test.js`
- workflow静态校验：actionlint（本次使用v1.7.12）。
- `node scripts/motion-automation/browser.mjs --baseline`：生产构建后检查已有5项代表效果；CI自动安装Chromium，避免依赖开发者浏览器或本机会话。
- 独立验证作业运行 `patch.mjs` 后生成`.audit/verification.json`；`exports.mjs`和`browser.mjs`消费此清单。不要手动编造“验证通过”报告来跳过这些步骤。
- 浏览器验收限制网络请求到本地预览origin；记录实际剪贴板、报告指定交互、来源末尾、沙箱、暂停与减少动态结果。云端不能使用本机Cua会话、浏览器登录态或/Users路径。

## 故障恢复

Secret缺失/无效、API额度或访问失败：修正GitHub Secret或账户状态后重新手动运行，不能上传本机登录文件替代。生成报告/补丁缺失或越界：查看proposal artifact，不发布。测试、导出工程或浏览器失败：查看verification artifact与截图，修复后重跑完整验证。main并发前进：重新基于最新main生成，不强推旧补丁。CI/CD或线上检查失败：现有部署状态以对应run为准，不自行绕过发布流程。

依赖与配置版本是当前实施选择，升级需重新验证；长期收录规则始终以AGENTS.md为准。设计与验收要求见 `docs/wukong-code-project/specs/2026-11-02-1730-motion-cloud-automation-design.md`，执行证据记录在对应计划及GitHub #68。
