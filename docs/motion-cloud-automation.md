# 每日动效云端整合

## 当前方案：Codex Cloud

2026-11-02 用户明确改为 Codex Cloud，每天 **Asia/Shanghai 06:00** 自动整合、验证、提交推送并沿用既有 CI/CD 部署。**本机现有任务保留，不暂停、不改时间。** 两套任务每次从最新 main 和整合记录去重，提交前复查远端，遇到并发变化重新验证，不强推。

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

## 2026-11-02 实际验证状态

- Cloud 环境 `waytoai-pro` 已保存配置，environmentConfigId 为 `77820de1-bc19-4d08-b02d-6027f1e28aa8~asenvcfg_5ba40fbf42a081919846d02a8a695303`，仅关联本仓库。
- Cloud 内 1124 项 Vitest、97 项 Node 测试及生产/i18n构建通过，预览HTTP200，三库checkout重复准备通过；GitHub仓库/PR/CI可读，连接返回push=true，实际创建/合并PR和发布仍未验证。
- 浏览器基线失败：缺少指定Chromium。下载目标被旧运行实例策略拒绝；草稿已保存包含storage.googleapis.com等8域名，但实例未采用最新策略。未跳过浏览器验收。
- 环境发布连续两次返回“无法发布环境，你的设置已保存”。只读诊断没有发布错误码或历史（records为空），不能把下载403断言为发布失败原因。环境尚未发布/不可用于新任务；**06:00日程未创建，自动提交部署端到端试跑未完成**。需先解决Cloud环境发布，再验证新实例和日程绑定。未用普通ChatGPT提醒或本机任务替代。
- 本机任务只读复核为ACTIVE、每天07:00，未修改或停用；旧Actions AI整合仍disabled_manually。PR #72已合并，文档基线CI/CD run41429619041成功；这不代表Cloud整合已部署成功。
- 本机审计截图：`.audit/codex-cloud/environment-publish-failed.jpg`；Cloud设置会话：`https://chatgpt.com/local/01a19bcb-c69e-7372-adae-46d3cb52c00a`。故障恢复后先完成精确Playwright安装及三语/双尺寸基线，再验证真正绑定Cloud环境的06:00调度及完整发布。

## 后续恢复排查的新证据

用户已确认按“环境发布→核实原生06:00绑定→手动整合至部署→才开启每日运行”推进，本机现有任务继续保留。

原生发布操作 `ceop_d6873090ac2c819ea48757435b3834e1` 的浏览器响应现已捕获：HTTP200，但业务终态FAILED，错误码`APPROVAL_FAILED_BEFORE_SNAPSHOT`，消息`Approval failed before the snapshot commit was issued.`。底层原因尚未查明，不能以HTTP200或Chromium下载错误代替发布结论。

从设置→Codex云端→现有环境→“继续设置”打开新编辑草稿及实例（会话`01a19be8-df1e-75d5-a94c-c25693d55034`）。新草稿没有自动继承旧的未发布脚本和域名，已从原草稿的非机密字段恢复，沿用包管理器预设与8域名、仅本人可用及原仓库main。只适配实际复现的缓存目录问题和工具路径，并修正启动说明中的旧日程及设置/日常任务授权区别，未改业务源码或依赖锁。

新实例1124项Vitest+97项Node测试通过；保存草稿后，活动策略仍未采用新增域名，精确Chromium下载、生产/i18n构建和浏览器基线仍失败，未跳过。新草稿正式发布也再次返回“无法发布环境”；其底层错误码没有捕获，不能推断与前一操作相同。当前公开工具没有独立配置应用、重启/重连、发布恢复或服务端失败日志入口。Cloud日程仍未创建，未进入手动整合或部署阶段。

审计文件（本机ignored `.audit/codex-cloud/`）：`publish-operation-failure.json`、`original-install.sh`、`original-start-skill.md`、`fresh-setup-publish-failed.jpg`及`support-report.md`。已准备仅含技术标识/错误码/复现的OpenAI故障报告，是否实际提交以用户另行授权及官方入口能力为准；不能自动附加源码、凭据、聊天全文或诊断附件。
