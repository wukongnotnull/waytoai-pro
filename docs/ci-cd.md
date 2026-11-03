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

## 本地验收

```bash
node --test scripts/ci/changes.node.mjs
npx vitest run src/ci-cd-contract.test.js src/deploy-umami.test.js src/motion-cloud-workflow.test.js
actionlint .github/workflows/ci-cd.yml
git diff --check
```

Node 原生测试使用 `.node.mjs` 命名，避免被 Vitest 再次收集。
本次不改产品和浏览器 runner，只验证变更选择、Git diff 边界、失败闭锁和工作流契约；未运行全量产品测试、真实远程 CI 或部署。

后续验收发现 `loading.test.js` 的目录失败夹具未提供 JSDOM 缺失的 IntersectionObserver，导致无关离屏预览全部初始化。现已补可控的视口模拟，保留完整真实目录和脚本，并断言初始不挂载离屏 iframe、单卡入屏挂载/离屏卸载、目录失败状态保持。未提高 5 秒阈值或删减用例；后续运行结果见 issue #93 / PR #94。

设计参考：[GitHub 工作流依赖与条件](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)、[跳过必需检查的行为](https://github.com/github/docs/blob/main/content/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks.md)、[artifact 压缩选项](https://github.com/actions/upload-artifact#altering-compressions-level-speed-v-size)。
