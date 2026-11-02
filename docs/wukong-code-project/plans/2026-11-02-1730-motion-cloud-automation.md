# 云端每日动效整合实施计划

目标：将已授权的每日整合和自动发布迁至GitHub Actions，成功试跑后暂停本机任务。

架构：官方Codex action生成补丁，独立runner验证，受控发布到main并dispatch现有CI/CD。报告/截图跨作业保存。

技术栈：GitHub Actions、Codex、Node、Vitest、Playwright、Python fontTools/brotli和现有CI/CD。

全局约束：已有SSH配置、部署目录、产物安全检查和原push/PR CI行为保持。不把OpenAI密钥放job env、不读出或上传本机登录凭据；不自动修改仓库保护或PR审核权限。

1. 新增cloud补丁/报告/导出验证测试及workflow契约失败测试，确认失败；实现受限补丁工具和浏览器/导出验收脚本。
2. 新增三阶段daily workflow和Codex prompt，补齐CI字体依赖与受预期SHA约束的dispatch入口；配置README迁移和故障处理。
3. 本地单元/全量测试、构建、静态workflow检查；提交推送迁移分支，CI通过后按授权合并发布基线。
4. Secret存在后手动真实试跑，跟踪所有阶段及原CI部署和线上smoke；成功后设置MOTION_DAILY_ENABLED=true，工具暂停本机任务。结果写本计划/issue。
