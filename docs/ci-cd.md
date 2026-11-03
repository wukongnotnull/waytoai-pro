# CI/CD 分层验收与耗时

工作流：`.github/workflows/ci-cd.yml`。范围规则：`scripts/ci/changes.mjs`。
关联 [issue #93](https://github.com/wukongnotnull/waytoai-pro/issues/93)。本次修改在独立 worktree 实施；PR 的实际 CI 耗时与运行链接记录在关联 issue 中，本文保留优化前基线和执行规则。

## 基线

2026-11-03 的 [main 成功运行 41621417162](https://github.com/wukongnotnull/waytoai-pro/actions/runs/41621417162)：

| 步骤 | 实际耗时 |
| --- | ---: |
| Test & Build 主任务 | 11 分 20 秒 |
| 其中完整测试 | 1 分 55 秒 |
| 其中 daily 三语浏览器矩阵 | 6 分 9 秒 |
| 其中其余三套浏览器检查 | 2 分 1 秒 |
| 独立 Node 20 完整测试和构建任务 | 3 分 43 秒（与主任务并行） |
| 部署任务 | 1 分 34 秒 |
| 整次运行（含调度） | 13 分 1 秒 |

主要等待来自浏览器矩阵和重复测试，不是生产构建（本次约 14 秒）或字体安装（约 5 秒）。因此保留现有 npm 缓存，优先减少无关工作和串行等待；不新增整个构建目录缓存，以免误用旧产物。

## 执行范围

| 改动 | 执行 |
| --- | --- |
| `docs/**` 或任意层级 `README.md`、`AGENTS.md`、`CLAUDE.md` | 范围与汇总逻辑的轻量自检、差异检查；跳过依赖安装、构建、浏览器和部署 |
| 已知首页/独立产品路径 | `vitest run src`、一次生产构建、三语产物断言；涉及 Blockhoops 才追加其 Node 测试 |
| Motion、共享布局/样式/加载逻辑、未知站点输入 | 完整测试、一次主构建、完整浏览器矩阵 |
| 依赖、Node 配置、构建工具、CI 脚本或未知仓库输入 | 上述检查并追加 Node 20.19.0 兼容测试与构建 |
| 手动执行、缺失/不可解析基线、空差异或 `full_validation=true` | 保守执行全量，包括 Node 20 |

独立产品白名单包括 Qnoto、Chrono Bee、Vole、Wukong Code、Wukong Git Graph、NiukX、盘古蒸馏、灵感绘、Spider Turret 和 Blockhoops 的各自 `src/site` 目录、对应语言文件及独立 skin。首页包括已知 home 脚本、产品卡片/spotlight 和局部样式。完整可执行列表以分类脚本为准；不匹配就扩大范围，不静默漏验。

保留站点 `src` 测试集合，是因为其中包含读取磁盘文件的三语、样式和部署契约，单靠模块 import 关系不能可靠推断影响；耗时较大的 `scripts/motion-*` 浏览器/源码验收在独立产品改动时跳过。没有删除或禁用任何现有测试。

PR 对比 base SHA 与实际 merge checkout，push 对比 before 与当前 SHA。删除及重命名前后路径都会参与判断，不能把运行时代码移入文档目录来逃过检查。范围及原因写入 Actions summary。

## 浏览器与发布

构建成功后上传一次 `dist`，baseline、reduced、copy、daily-cn、daily-en、daily-tw 六个任务下载同一产物并并行执行。daily 只拆语言，仍完整保留每语桌面/手机、normal/initial/toggle；其余三套仍各跑完整三语矩阵。浏览器读取的目录和复制对照文本也同步自该产物，防止与构建前文件不一致。复制对照文本使用 `TextDecoder` 按 `Response.text()` 的规则解码 UTF-8 并消费开头 BOM；严格保留其他文本及实际提供给浏览器的 dist 字节。

证据分别保存在 `browser-evidence-<suite>`，失败时同样上传。矩阵 `fail-fast=false`，其他分组继续保留证据。并行减少等待时间，但需要更多同时在线的 runner；队列拥塞和额外依赖安装可能影响实际收益，需远程运行测量，未承诺固定提速比例。

`Test & Build` 是始终执行的汇总状态，明确核对每个选中任务成功、未选中任务跳过；任何必需任务失败、取消或意外跳过都阻止发布。deploy 显式检查汇总成功，允许可选任务正常跳过后仍发布。只有 main push 或手动 main 运行且本次需要构建时部署。

保留 expected_sha、source_run、SSH 主机公钥校验、产物防泄漏、暂存增量同步和线上冒烟。生产服务器及权限没有变化。人工调试全量验收：Actions → CI/CD → Run workflow → 勾选 `full_validation`；在 main 手动执行仍会部署，选择非 main 分支只验收。

## 已验收产物晋级

PR 构建上传 `dist` 后，额外上传 `release-metadata`：实际检出的 Git tree、PR/head、运行及重试编号、Node 版本、构建变量指纹、dist artifact ID/摘要、逐文件大小与 SHA256。元数据不进入网站公开目录。整次 PR 工作流成功后，该产物才具备晋级资格。

main push 先查当前提交对应的已合并、同仓库 PR，再寻找该 head 的成功 CI/CD。`scripts/ci/promotion.mjs` 校验代码树、环境、来源与 ZIP 摘要，拒绝不安全解压路径，验证全部文件及既有产物安全规则。成功后把相同文件上传为本次运行的 `dist`；原构建、浏览器、Node 兼容任务跳过，稳定的 `Test & Build` 汇总只接受这些预期 skips，然后正常部署与 smoke。

失败/取消/未完成的运行、fork、不同代码树或构建变量、缺失/过期/损坏产物、重试编号不匹配均正常回退验收。Actions summary 显示是否复用、来源 run 或失败阶段；不会输出 token、原始 API 响应或凭据。已有旧 PR 没有 metadata 时也回退，因此不需要为迁移额外重跑历史 PR。手动运行和 `full_validation` 强制走原验收。

Qnoto latest 的下载字节在 PR 构建时已冻结并记录摘要，晋级不再查询 latest。若要发布 PR 验收之后的新 Qnoto 安装包，应手动正常构建。当前构建变量 `PUBLIC_UMAMI_WEBSITE_ID` 在工作流全局统一注入；以后增加外部构建输入、提交编号/时间注入时，需更新晋级协议与匹配规则。源码与锁文件由 Git tree 绑定，不能仅凭 PR head 曾经绿灯就跳过合并结果校验。

## 部署分段计时

`scripts/deploy-sync.sh` 输出 `DEPLOY_TIMING scope=runner phase=... seconds=... exit_code=...` 并写入 Actions summary：

| 阶段 | 口径 |
| --- | --- |
| artifact_check | 发布文件安全检查 |
| ssh_prepare | SSH 连接、检查线上目录、建立暂存目录 |
| wan_sync | rsync 的连接、checksum 扫描及字节传输；`--stats` 额外给出字节数、文件清单时间和速率 |
| remote_publish | 第二次 SSH 连接及服务器本机发布；服务器另输出 assets/final 两段 |
| total | 整个同步脚本，包括失败时已消耗的时间 |

计时精度为秒。失败会保留原退出码、已完成阶段和失败阶段；WAN 失败不执行本机发布。被强制 kill/runner 丢失时无法保证 EXIT 记录。`wan_sync` 的 checksum 和传输暂不独立计时，避免多跑一次全树扫描；这些数据还不能证明慢速的具体网络原因。生产 smoke 仍是单独的 Actions 步骤，使用其步骤耗时。

2026-11-03 样本：PR #96 检查 7:41，main 运行 41649883918 为 14:00，主构建步骤 15 秒、WAN 同步 4:41，约 2.8 MB、10 KB/s。晋级有望省掉该样本约 8 分钟的重复验收；传输计时本身不改变线路速度。新流程生产命中与真实提速需要上线后记录，不能用本地夹具结果替代。

## 本地验收

```bash
node --test scripts/ci/*.node.mjs
npx vitest run src/ci-cd-contract.test.js src/deploy-umami.test.js src/motion-cloud-workflow.test.js
actionlint .github/workflows/ci-cd.yml
bash -n scripts/deploy-sync.sh
git diff --check
```

Node 原生测试使用 `.node.mjs` 命名，避免被 Vitest 再次收集。
本次不改产品和浏览器 runner，只验证变更选择、Git diff 边界、失败闭锁和工作流契约；未运行全量产品测试、真实远程 CI 或部署。

后续验收发现 `loading.test.js` 的目录失败夹具未提供 JSDOM 缺失的 IntersectionObserver，导致无关离屏预览全部初始化。现已补可控的视口模拟，保留完整真实目录和脚本，并断言初始不挂载离屏 iframe、单卡入屏挂载/离屏卸载、目录失败状态保持。未提高 5 秒阈值或删减用例；后续运行结果见 issue #93 / PR #94。

设计参考：[GitHub 工作流依赖与条件](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)、[跳过必需检查的行为](https://github.com/github/docs/blob/main/content/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks.md)、[artifact 压缩选项](https://github.com/actions/upload-artifact#altering-compressions-level-speed-v-size)。
