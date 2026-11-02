# Codex Cloud 每日06:00任务提示词

在 Codex Cloud 环境中对 wukongnotnull/waytoai-pro 执行每日 Motion Prompt 外部动效整合。时区 Asia/Shanghai，每天06:00。读取最新main的 AGENTS.md、src/site/motion-prompt/README.md、输入锁、docs/motion-cloud-automation.md及 issue #68 已完成记录；本文件中的规则用于每轮运行。所有spec按用户长期授权直接通过。保留本机08:00自动任务，不修改它，不启用已停用的motion-daily.yml。不要在Actions中调用Codex，不依赖/Users目录、本机skill或本机登录凭据。

用户已授权本任务整合、验证、提交、推送、按仓库现有规则合并并沿用原CI/CD部署。先从最新main识别已发布和在途成果，去重后从现有Velora、Fluid Functionalism、Libraries.dev锁定公共源码挑选最多5项明确不同的UI组件/网页动效。源码、许可、依赖和字体输入必须可追溯且校验；不升级来源，不引入视频、未授权Pro或模型内容，不为凑数重复收录。无合格项时记录原因，不空提交、不部署。

先写spec与计划，行为变化先失败测试再实现。保留既有ID、ref、来源与参数，按最终对象和用途使用原分类；孤立列表、文件树、折叠组件不因演示外壳被归为完整应用。补齐简繁英、真实参数、完整可复制提示词/命名文件参考工程、详情最后的本地来源许可证。保持沙箱、暂停、离屏/可见性、键盘、减少动态与回退契约。

逐项生成daily-report.json交互检查；使用自己控制的标准CSS/data属性，不用Playwright专有:has-text、:text、:visible或>>选择器。所有交互验证必须有可执行动作和真实期望。基于初始base生成binary patch，在隔离检出中通过 scripts/motion-automation/patch.mjs 验证范围和新增清单，再运行 npm test、npm run test:i18n-dist、scripts/motion-automation/exports.mjs 和 browser.mjs；覆盖所有新增效果的三语、桌面/手机、真实复制、键盘、暂停、减少动态和适用回退。独立还原安装构建导出工程并保存截图。任何未验证或失败必须如实说明，不能跳过或伪造通过；若Cloud执行环境阻止浏览器，则先在独立CI中补齐新增项检查，通过前不能合并部署。

只提交本轮已核实归属且通过验证的内容。发布前核查远端main、再次去重；main变化时重新检出/整合/验证，禁止force与覆盖其他任务。通过当前GitHub连接普通推送codex/分支、创建或复用PR，等待必需CI，按现有规则合并main。沿用ci-cd.yml现有服务器部署，不另建SSH发布通道，不扩展仓库保护/权限。跟踪部署直到成功，执行线上smoke并确认每个新ref已出现在 https://waytoai.cn/motion-prompt/components/catalog.json 。失败停止后续发布，保留分支与诊断。

同步README、spec、计划和issue #68，汇报新增/暂缓清单、精确测试结果、截图、commit/PR/部署run及生产证明。不得把局部成功称为完整成功。
