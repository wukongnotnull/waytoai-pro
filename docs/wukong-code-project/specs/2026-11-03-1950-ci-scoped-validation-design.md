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
