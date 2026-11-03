# CI/CD 优化实施计划

目标：按变更范围选择最小有效检查，减少双版本重复工作及浏览器串行等待。

架构：Node 原生脚本输出检查范围；GitHub Actions 分离构建、浏览器矩阵、汇总与部署。
技术栈：Node.js、Git、Vitest、GitHub Actions YAML、现有 Playwright 脚本。
全局约束：不升级依赖；不裁减三语/双尺寸/三种动态模式矩阵；不修改生产服务器、SSH 和暂存发布防护；不混入其他任务改动。

1. `scripts/ci/changes.mjs` 与 `.node.mjs`：先写文档跳过、独立产品隔离、未知输入兜底及 Git diff 行为测试，运行 `node --test scripts/ci/changes.node.mjs` 确认失败，再实现并验证。
2. `src/ci-cd-contract.test.js`：更新旧无条件双版本契约，增加汇总阻断、范围选择与浏览器矩阵断言，确认失败；随后修改 `.github/workflows/ci-cd.yml`。
3. 运行相关三个 Vitest 契约文件及 actionlint（若可用），核对部署逻辑保留；不执行完整产品测试或真实发布。
4. `docs/ci-cd.md` 记录路径规则、基线、手动全量与排错；spec/issue 记录实际验证及局限。检查分支/worktree，保留未提交成果与其他活动任务。
