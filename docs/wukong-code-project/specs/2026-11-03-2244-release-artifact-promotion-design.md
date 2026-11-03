# 已验收产物晋级与部署传输计时

关联：GitHub #93。用户已授权实施本阶段；spec 按长期授权默认通过，编写自查后直接实施。

## 问题与目标

PR #96 检查 7:41，合并后重复检查及发布 14:00，其中实际构建 15 秒，文件同步 4:41（约 2.8 MB、10 KB/s）。消除符合条件的重复验收，记录传输各阶段耗时，后续用真实发布衡量收益。本阶段不承诺固定上线时长。

## 架构与组件边界

继续使用现有 CI/CD 工作流、稳定汇总检查及 dist artifact。PR 构建完成后上传独立的 release-metadata artifact，记录实际检出的合并树、PR 身份、运行/重试编号、Node 版本、构建配置指纹、dist artifact ID 与摘要、逐文件内容清单。浏览器仍验证同一 dist，只有整次运行成功的产物可供后续晋级。

main push 的 changes 作业查询与当前合并提交关联的已合并 PR，再查询同仓库、相同 PR head、同一工作流的成功运行。核对 metadata 与当前代码树、运行身份、构建配置及产物绑定，下载时强制校验 ZIP 摘要及安全路径，核对完整逐文件清单，运行既有产物安全检查，再将同一 dist 上传至本次运行。成功后跳过已完成的 build/browser/Node 兼容任务，汇总只接受预期跳过；Deploy 继续从本次运行下载 dist，保留现有防护和 smoke。

## 接口、数据与行为

- 新脚本 scripts/ci/promotion.mjs 提供 manifest 和 select 两个入口；选择输出 reuse=true/false 及来源运行编号。GitHub API 仅需 contents/actions/pull-requests read，不新增写权限，不采用 pull_request_target。
- 仅 main push 可晋级；文档、手动运行、显式 full_validation、无匹配合并 PR、fork、失败/取消/运行中、重试编号不匹配、配置不一致、过期/缺失/损坏产物均回退既有验收。匹配以实际 Git tree 为准，不把 PR head SHA 当作合并树。
- PUBLIC_UMAMI_WEBSITE_ID 取当前变量并计算指纹；Node 必须匹配仓库 .nvmrc。元数据记录构建时依赖的下载文件摘要；Qnoto latest 在 PR 构建时冻结于 dist，晋级不重新获取 latest。需要更新外部资源时手动正常构建。当前源码无提交时间或 SHA 注入；未来增加此类构建输入必须升级元数据协议或关闭晋级。
- 元数据不放入 dist、不公开发布；逐文件清单拒绝符号链接及非普通文件，下载解压拒绝越界路径、重复路径和符号链接。ZIP 摘要错误须硬失败并回退，不能仅依赖 action 的警告。
- scripts/deploy-sync.sh 在不改变发布顺序的前提下，记录 artifact_check、ssh_prepare、wan_sync（含连接/校验扫描/字节传输）、remote_publish、total，输出结构化行、rsync --stats 和 Actions summary。服务器本机计时区分 assets 与最终发布；失败保留已完成阶段和失败阶段退出码，不能把失败写成成功。checksum 与实际传输先作为一段记录，rsync 摘要补充扫描/字节数；不额外做一遍全树扫描。

## 约束、兼容性与非目标

保留分类器、必需检查名、三语和现有测试范围、45 分钟部署超时、主机和密钥校验、持久暂存目录、checksum 增量同步、资源先于 HTML 的本机发布与线上 smoke。不改产品功能，不迁移主机/网络，不放宽安全检查。spec 审批不代表合并、生产部署或服务器改造授权。

## 错误处理与运维

晋级不可用是可观察的正常回退，记录不含凭据的原因；不能让残缺下载进入正式 dist。网络调用有限时且选择候选数量有界。任何选定检查失败仍阻断发布。full_validation 或普通 workflow_dispatch 可强制走既有构建。传输计时不推断网络限速根因。

## 验收标准与测试

1. 用真实临时 Git 仓库/文件验证 tree 与 dist 内容；覆盖匹配晋级，以及树、配置、运行/PR/仓库身份、重试、摘要、文件、ZIP 路径不匹配回退。
2. 汇总接受晋级后的预期 skips，拒绝失败、取消及异常跳过；工作流连接检查确认 PR 上传元数据、main 复用及回退路径。
3. 用可控 SSH/rsync 命令夹具实际运行部署脚本，核对阶段顺序、stats、安全参数、失败退出码、后续发布阻断与计时输出；无需连接生产服务器。
4. 最小相关测试及 YAML/脚本检查通过。PR CI 验证实际 GitHub 元数据生成路径；合并后的实际晋级与传输耗时需获得发布授权后验证，不能以本地夹具代替。
