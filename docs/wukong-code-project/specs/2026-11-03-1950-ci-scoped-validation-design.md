# CI/CD 按影响范围验收

## 问题与目标

关联 issue #93；用户要求优化耗时，已授权 spec 默认通过，沿用最小测试与分层验收偏好。
基线为 main 运行 41621417162：主 CI 680 秒，完整测试 115 秒，daily 浏览器矩阵 369 秒；Node 20 重复测试和构建 223 秒；部署 94 秒。
目标是消除无关检查和串行等待，不降低部署产物、三语或交互验收的有效性。

## 架构与组件边界

- 在独立 worktree 修改 CI/CD。增加无第三方依赖的变更分类脚本及 Node 测试；不改产品实现或每日自动收录流程。
- 文档做轻量范围/汇总自检及差异检查；已知独立产品/首页变更跑站点测试、一次生产构建和三语产物检查，仅涉及 Blockhoops 时追加其 Node 测试，跳过 Motion 专用测试和浏览器矩阵。Motion、共享或未知实现变更保守跑完整测试和浏览器检查。
- Node 20 兼容检查仅依赖、运行时、构建工具、CI 配置或显式全量验收时执行；普通产品修改不重复双版本全测构建。
- 浏览器验收消费同一次构建产物，baseline、reduced、copy、daily 三语分为 6 个独立矩阵任务。daily 每语仍完整覆盖桌面/手机与 normal/initial/toggle，使用既有语言参数，无裁减用例。
- 保留 `Test & Build` 汇总状态；任何必需任务失败、取消或异常跳过均不得通过。部署依赖汇总成功；文档变更不部署。

## 接口、数据与行为

PR 比较 base SHA 与当前 merge checkout；push 比较 before 与当前 SHA，包含删除及重命名前后路径。缺失/不可解析基线、空差异、手动执行无基线或 full_validation=true 均保守全量。
分类输出 `scope=docs|site|full`、`motion`、`compatibility`、`build`、`blockhoops` 与原因，写入 GitHub outputs 和 summary。已知独立产品路径白名单以外一律 full，防止未知输入被静默忽略。
保留 workflow_dispatch、expected_sha、source_run、CI/CD 名称、主分支发布限定和当前取消过时运行机制。不使用 workflow 级 paths-ignore，以免必需状态一直 Pending。

## 约束、兼容性与非目标

保留 npm 锁定安装、现有 Node 20.19.0 和 .nvmrc 版本；不升级依赖。保留完整测试手动入口，不以跳过失败测试换取绿色。
不调整生产服务器、SSH secrets、暂存增量同步、产物防泄漏或线上冒烟；不承诺未经真实 Actions 运行测量的提速数字。提交、推送、合并、部署遵循独立授权。

## 错误处理与运维

分类失败阻止汇总和发布；不可确定范围时全量兜底。浏览器矩阵 fail-fast=false，保留各自失败证据且使用唯一 artifact 名称。
产物只构建一次，全部浏览器任务下载相同 dist；普通文档更改不安装依赖。需要紧急全量复核时手动设置 full_validation。

## 验收标准与测试

1. 分类覆盖文档、首页、独立产品、Motion、共享代码、依赖、删除/重命名及缺失基线；先验证失败再实现。
2. 工作流契约覆盖按范围跳过、单次主构建、Node 20 条件、6 组浏览器矩阵、汇总失败闭锁、main-only 部署与现有 SSH/rsync 防护。
3. 本地只运行分类测试、CI/CD、Umami、Cloud workflow 相关契约及工作流语法检查；不运行全站构建、完整测试或实际部署。真实提速待推送后 Actions 测量。

## 实施与验证记录

- 已实现文档/site/full 分类、Node 20 与 Blockhoops 条件、六组浏览器矩阵、同一产物及复制对照数据复用、发布汇总闭锁。保留现有部署主体。
- 红灯：范围分类 5 项中 4 项失败；更新后的 CI/CD 契约 13 项中 5 项失败，均对应尚未实现的行为。
- 绿灯：`node --test scripts/ci/changes.node.mjs` 7/7；定向 Vitest 三文件 22/22；`actionlint 1.7.12 .github/workflows/ci-cd.yml` 和 `git diff --check` 均退出 0。actionlint 官方发布下载校验和已验证；本地 Node 为 v25.8.1。
- 未执行全量产品测试、生产构建、远程 Actions 或部署；GitHub runner 上的 Node 20/22 行为和真实提速仍待线上 CI 验证。
- 文档同步至 `docs/ci-cd.md` 和 `docs/deploy.md`。远程分支保护接口返回 403，未改仓库设置；保留既有 `Test & Build` 与 `Test & Build (Node 20)` 名称。
- 用户追加授权：本优化单独提交、推送、创建 PR 并运行一次 CI；不得带入其他未完成工作。使用分支 `codex/ci-cd-scoped-validation` 和独立 worktree，保留原首页和 Motion 工作区；不合并或部署。
- 远程运行结果和实际耗时追加到 issue #93 与 PR，避免仅为更新计时记录再触发完整 CI。
- PR #94 首轮遇到既有 loading 测试的 5 秒超时；同提交重跑后 Node 20/22 全部通过。浏览器 copy 分组发现本次跨任务复制的期望文本保留了产物 BOM，而浏览器 `Response.text()` 去掉开头 BOM。修订决定：仅 CI 中的期望文本按浏览器规则解码，保持实际 dist 字节和严格比较断言不变；新增真实执行该工作流步骤的 BOM/无 BOM 回归，确认红灯后修复。属于本次产物交接范围，不修改产品或其他未完成工作。

## 加载测试稳定性修订（用户追加授权）

用户要求解决既有测试耗时波动，验收通过后合并 PR #94。同步最新已合并 main 后实施，其他未完成任务保持独立。

根因：`loading.test.js` 的 `runDirectory` 未模拟 JSDOM 缺失的 IntersectionObserver，真实 site.js 因而把全部目录卡片视为可见。测试虽然只验证部分目录加载失败仍可恢复，却创建大量无关 iframe，且默认 hash 随后打开详情又销毁它们。CI 上耗时 3.4–5.2 秒，触及默认 5 秒阈值；本地仅补可见性对照后 site 初始化约 1.7 秒降到 0.07 秒。邻近的复制、排序和来源测试已经使用同类可见性模拟。

决定：只调整该测试文件的目录夹具：清空与目录失败无关的详情 hash，模拟可控的 IntersectionObserver；保持完整真实目录及所有生产脚本、原有失败/未就绪/可重试断言。新增确定性资源边界断言：初始不为未进入视口的条目创建 iframe；完整剩余目录仍已渲染；模拟一个 DOM 条目入屏后仅挂载一个隔离 iframe，离屏后卸载，目录错误仍保留。不增加 timeout、不重试断言、不删用例、不修改生产代码。

验收：先运行新增资源边界断言确认旧夹具失败；修复后仅运行 loading.test.js 及相邻 playback 测试，复测两种 Node 版本（可用时），再推送并等待 PR 全部选中 CI 成功。仅合并已通过检查的精确提交；合并会触发既有 main CI/CD，继续检查发布结果并按合并/占用状态清理分支及 worktree。

实测与本地结果：

- 缺失 components-catalog 时仍完整渲染 392 个条目；旧夹具瞬时创建 200 个 iframe，正/反顺序对照初始化分别 1310/1262ms，模拟可见性后 0 个离屏 iframe、67/71ms。原失败断言保持不变。
- 红灯：新增资源边界断言在两个失败场景分别捕获 75 和 200 个意外 iframe，2 项失败。
- 绿灯：Node 25 下 loading + playback 18/18；本机现有 Node 22 下 loading 14/14。目标 components-catalog 用例分别 136/135ms（原夹具同机红灯时 1775ms）；Node 20 由 PR CI 验证。新增可见/离屏的挂载卸载、sandbox、目录错误保留断言均通过。未跑本地全量。
