# Motion Prompt 云端每日整合与发布

## 问题与目标

用户明确要求迁移到GitHub Actions+Codex，每天北京时间08:00自动整合、验证、提交推送及部署；先真实试跑，全部成功后停用本机任务。spec按长期授权直接通过。现有整合及第二批成果作为基线保留。

## 架构与组件边界

新增独立daily workflow，分生成、验证、发布三个fresh runner作业。Codex只持有只读仓库权限，OpenAI密钥仅作为官方action输入；不提供发布或SSH凭据。使用官方支持的 `:workspace` profile；AI阶段不联网、不写受保护的原.git，依赖/上游在前置步骤准备，proposal工具借临时索引/对象目录生成补丁。候选实现以补丁/结构化报告传给独立验证作业。发布作业仅应用已验证补丁，不执行新增代码；正常推送main并显式dispatch原CI/CD（GITHUB_TOKEN写入不会自动触发push工作流）。原CI/CD继续执行测试构建、SSH部署和线上smoke，保留原服务器配置。

## 接口、数据与行为

- cron为UTC00:00（Asia/Shanghai08:00），支持手动dispatch；调度可能由GitHub排队延后。仓库变量MOTION_DAILY_ENABLED仅在完整试跑成功后设true，迁移期间保留本机任务。
- 优先现有三库已锁定公共源码，每次最多5项差异明确的UI/网页动效；按AGENTS/README执行，禁止自动升级、凑数或未授权内容。云端准备Node、Python字体依赖、浏览器和干净上游checkout，不依赖/Users路径、本机skill或/tmp旧目录。
- 生成作业输出binary Git patch和daily-report.json，报告含outcome（integrated/no_candidates）、newRefs、逐项交互检查。补丁不得修改工作流、自动化发布工具、AGENTS、站点部署或无关文件。允许必要的motion源码/目录/翻译/字体/许可/参考代码及依赖清单。
- 验证作业基于同一base SHA应用补丁，检查路径范围、原条目ID/来源锁版本保持、新增1–5项与报告一致，运行全量测试、生产构建、i18n、导出工程独立安装构建和桌面/手机/三语/减少动态/暂停的无头浏览器检查及截图。无候选时只记录，不制造提交或部署。
- 发布作业确认patch摘要及base，先推codex/motion-daily-*留存分支，再在远端main仍等于base时普通快进推送main；不force、不绕过保护。仓库当前未启用自动PR合并且Actions创建PR未开启，本方案不扩大这些权限。如main禁止此类推送则失败并保留分支，不能绕过规则。
- 显式调用原CI/CD的workflow_dispatch，携带expected_sha及唯一source_run。原CI校验预期提交并只允许main部署；跟踪该次部署结束及线上smoke。全部成功才算试跑成功。

## 约束、兼容性与非目标

已有SSH配置、部署目录、产物安全检查和原push/PR CI行为保持。不把OpenAI密钥放job env、不读出或上传本机登录凭据；使用固定官方Codex action提交与CLI版本，默认模型不另行指定。不自动修改仓库保护或PR审核权限。此次不重构既有动效渲染。

## 错误处理与运维

Secret缺失、Codex失败、补丁越界、验证失败、base过期、推送或部署失败均停止后续步骤，并保留报告/截图供诊断。无重叠发布，无空提交。成功前本机任务保持ACTIVE；最终启用云端调度并通过自动化工具暂停本机任务，记录云端run与提交链接。

## 验收标准与测试

先写补丁范围/报告清单验证、导出路径校验和工作流权限/调度/发布门禁失败测试；再实现。对现有406项执行真实cloud-ready browser/export验证。推送迁移分支后完成CI、合并部署基线；手动dispatch真实Codex整合，确认产生合格变更、验证/推送/原部署和smoke均成功，再开启云端定时并暂停本机任务。失败不得宣称迁移完成。

## 第二轮试跑反馈（2026-11-02）

真实生成成功，测试、生产/i18n构建、参考工程重建通过；浏览器被报告中无引号的 Playwright `:has-text(components)` 阻断，未发布。为避免报告语法出错，交互报告仅接受标准 CSS 定位，禁止 Playwright 专有伪类，优先明确 data 属性；对动作/必需值/期望字段进行输入校验。异步属性变化用轮询断言，避免动画时序导致误判。生成提示明确按交付对象分类，单独文件树/折叠组件不得因演示上下文标为完整应用。再次真实试跑通过后才切换定时任务。
