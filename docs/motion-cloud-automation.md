# 每日动效云端整合

## 当前方案：Codex Cloud

2026-11-02 用户明确改为 Codex Cloud，每天 **Asia/Shanghai 06:00** 自动整合、验证、提交推送并沿用既有 CI/CD 部署。**本机08:00任务保留，不暂停、不改时间。** 两套任务每次从最新 main 和整合记录去重，提交前复查远端，遇到并发变化重新验证，不强推。

旧 `Daily Motion Integration`（`.github/workflows/motion-daily.yml`）已停用，试跑41427223088已取消；不再通过 Actions 调用 Codex。既有 `.github/workflows/ci-cd.yml` 继续承担普通测试与服务器部署。GitHub Actions 的 OPENAI_API_KEY 不迁入 Cloud，不复制本机登录凭据。

## 环境与定时配置

在当前 ChatGPT 账号创建并发布只关联 `wukongnotnull/waytoai-pro` 的 Cloud 环境。准备 `.nvmrc` 指定 Node、Python3.12/fonttools4.67.0/brotli1.2.1、npm ci、Chromium、三库锁定公共 checkout 和 `.audit/locked-checkouts.json`；缓存恢复时避免重复添加 remote，核实 HEAD 和输入对象。通过 GitHub 连接操作分支和 PR，不将 SSH 发布密钥提供给整合任务。

发布环境后创建06:00 Asia/Shanghai的云端定时任务，提示词采用[云端任务规则](motion-codex-cloud-task.md)。必须核实运行位置确为 Cloud、仓库正确、日程已保存，并先真实试跑。**环境创建、日程和发布链路尚在验证时不能声称迁移已完成。** 状态以 Cloud 任务实际结果和 issue #68 为准。

## 执行与验收

按照 AGENTS.md 与 Motion Prompt README 选取最多5项真实差异明确的锁定公共UI/网页动效，完成三语、正确用途分类、输入锁、真实交互预览、可复制提示词/工程和详情末尾来源许可。测试、生产构建、i18n、导出工程独立重建、三语/双尺寸/复制/键盘/暂停/减少动态浏览器验收均通过后，才提交推送分支、完成PR/CI并合并main；追踪原部署和线上smoke，确认新ref到达生产。

可复用 `scripts/motion-automation` 的补丁/导出/浏览器工具：基于同一base生成补丁和报告，在隔离检出中运行 `patch.mjs` 生成真实验证清单，随后运行测试、`npm run test:i18n-dist`、`exports.mjs` 与 `browser.mjs`。不得手工编造验证通过；Cloud 无法执行的验收须补齐到独立CI后才发布，不得跳过。

## 故障处理

环境未发布、账号权限、网络、GitHub推送、PR/CI、浏览器或部署失败时停止后续发布并保存诊断；无合格候选不制造提交。不能用本机自动化或其他托管服务冒充 Codex Cloud 的06:00任务，不自行重启已废弃的 Actions AI工作流。Cloud 与本机并存时，发布前从最新main再次去重并检查远端提交；冲突或版本变化时重新实施与验证。

历史 Actions 方案及失败证据见 `docs/wukong-code-project/specs/2026-11-02-1730-motion-cloud-automation-design.md`、对应计划。当前方案见 `docs/wukong-code-project/specs/2026-11-02-codex-cloud-motion-design.md`；持续记录在 GitHub issue #68。
