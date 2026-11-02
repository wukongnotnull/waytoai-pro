# Codex Cloud 每日动效整合

## 授权与目标

2026-11-02 用户更改方案：停止 GitHub Actions + Codex 的 AI 整合执行，改为 Codex Cloud，每天 Asia/Shanghai 06:00 自动整合、验证、提交推送及部署。明确要求保留本机定时任务，不暂停、不改动其原有日程。spec 按长期授权直接通过。

## 运行边界

- 旧 motion-daily.yml 已通过 GitHub API 停用，试跑41427223088已取消。保留既有普通 CI/CD 执行测试和服务器部署；不再在 Actions 中调用 Codex/API 做内容生成。
- 在当前账号创建并发布仅关联 wukongnotnull/waytoai-pro 的 Codex Cloud 环境，准备锁定源码、Node/Python/fontTools/Playwright依赖，复用仓库 AGENTS 与实施指南。Cloud 环境和06:00日程均须实际保存并核实，不能以本机任务或另一种托管服务冒充。
- 每轮最多5项现有三库的锁定公共UI/网页动效；严格去重、正确分类、三语内容、完整复制工程、详情末尾来源许可，按既有整合规则验收。
- 先测试、构建、i18n、还原工程和浏览器验收，再普通推送 codex/ 分支并按现有授权及仓库要求合并 main；沿用既有 CI/CD 部署和线上 smoke。不能跳过失败检查。无候选时记录原因，无空提交。
- Cloud 与本机共存：每轮从最新 main 和已完成记录去重；发布前核查 main 未变化，普通非强制推送，变化时重新检出并验证；不得覆盖其他任务或用户改动。
- 不复制本机登录凭据，不将 GitHub Actions OPENAI_API_KEY 移入 Cloud。需要账号交互、配置权限或不可用能力时明确记录，只有端到端试跑成功才声称迁移完成。

## 验收

检查已发布环境关联正确仓库、06:00 Asia/Shanghai 定时任务真实存在、普通云端试跑实际通过整合至部署链路、本机任务仍 ACTIVE 且原有日程不变、旧 Actions 整合仍 disabled。保存环境/任务/run与生产证据；若平台不支持配置则如实报告具体缺口。

## 本机日程复核

本轮只读复核发现 motion-prompt 本机任务当前为 ACTIVE、每天07:00（此前记录为08:00）。不更改或恢复其时间，保留实际已有设置；Cloud目标仍为每天06:00。
