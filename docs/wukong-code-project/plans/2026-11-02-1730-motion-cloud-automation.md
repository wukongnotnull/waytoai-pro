# 云端每日动效整合实施计划

目标：将已授权的每日整合和自动发布迁至GitHub Actions，成功试跑后暂停本机任务。

架构：官方Codex action生成补丁，独立runner验证，受控发布到main并dispatch现有CI/CD。报告/截图跨作业保存。

技术栈：GitHub Actions、Codex、Node、Vitest、Playwright、Python fontTools/brotli和现有CI/CD。

全局约束：已有SSH配置、部署目录、产物安全检查和原push/PR CI行为保持。不把OpenAI密钥放job env、不读出或上传本机登录凭据；不自动修改仓库保护或PR审核权限。

1. 新增cloud补丁/报告/导出验证测试及workflow契约失败测试，确认失败；实现受限补丁工具和浏览器/导出验收脚本。
2. 新增三阶段daily workflow和Codex prompt，补齐CI字体依赖与受预期SHA约束的dispatch入口；配置README迁移和故障处理。
3. 本地单元/全量测试、构建、静态workflow检查；提交推送迁移分支，CI通过后按授权合并发布基线。
4. Secret存在后手动真实试跑，跟踪所有阶段及原CI部署和线上smoke；成功后设置MOTION_DAILY_ENABLED=true，工具暂停本机任务。结果写本计划/issue。

## 试跑记录

- PR #69基线CI（含Node20、Node22和三语双尺寸Chromium交互）通过，合并cf45450后原部署run41423119688成功，生产基线406项已发布。
- 首次真实cloud run41423572936在启动Codex前被官方Action参数校验拒绝：受保护策略不允许通过codex-args覆盖sandbox_workspace_write.network_access。verify/publish均跳过，没有发布未验证代码。
- 按实际固定Action源码及官方permission文档，改为受支持的:workspace profile，不授予AI命令联网能力；源码和现有依赖前置准备。proposal工具通过/tmp临时索引/对象目录构造binary patch，保留原.git只读。新增失败契约测试先失败，再实现；22项专项/真实补丁/原CI契约及actionlint通过。
- 首次完整真实整合、发布与线上验证成功前，MOTION_DAILY_ENABLED仍未开启，本机任务仍保留。
