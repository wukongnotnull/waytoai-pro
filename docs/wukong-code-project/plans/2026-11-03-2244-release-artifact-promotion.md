# 发布产物晋级实施计划

目标：消除可证明相同的重复验收，并记录部署传输各阶段耗时。

架构：在现有 CI/CD 增加独立元数据和可信晋级选择，保留原验收作为回退。部署脚本沿用 stage 与本机发布，只添加计时与统计。

技术栈：Node 内置模块、GitHub REST/gh、Python 标准 ZIP 检查、Bash/rsync、GitHub Actions。

全局约束（摘自 spec）：保留分类器、必需检查名、三语和现有测试范围、45 分钟部署超时、主机和密钥校验、持久暂存目录、checksum 增量同步、资源先于 HTML 的本机发布与线上 smoke。不改产品功能，不迁移主机/网络，不放宽安全检查。spec 审批不代表合并、生产部署或服务器改造授权。

文件及任务：

1. scripts/ci/promotion.node.mjs、scripts/ci/changes.node.mjs：先补匹配/拒绝/失败回退及汇总行为测试，运行 node --test 确认红灯；实现 promotion.mjs 并最小修改 changes.mjs，确认通过。
2. scripts/ci/deploy-timing.node.mjs：先写真实 Bash 夹具验证成功与失败记录，确认红灯；修改 deploy-sync.sh，确认通过及 bash -n。
3. .github/workflows/ci-cd.yml、src/ci-cd-contract.test.js：增加连接断言先红灯；连接元数据生成与 main 晋级、稳定 gate，运行现有契约和 Umami 配置断言。
4. docs/deploy.md：说明命中条件、外部资源冻结、强制重建、计时口径与未验证线上项；记录证据，git diff --check，提交独立变更并准备 PR/CI。
5. 检查本地/远程分支、worktree、合并状态和未提交工作，保留仍有用途的工作区；在 #93 与看板记录验证和交付状态。生产验收依授权范围执行。

## 本地实施记录

- spec/计划已先单独提交 df88145；产物逻辑与汇总先 RED 5 项，部署夹具先 RED 6 项，工作流连接先 RED 2 项，随后实现并通过。
- `node --test scripts/ci/*.node.mjs`：19/19 通过，0 失败/跳过。真实临时 Git/ZIP/文件，覆盖 tree 等价、输入与来源不匹配、过期、API/下载/安全检查失败、ZIP 越界/符号链接/重复路径、原始 Bash 成功与各阶段失败。失败退出码和发布阻断顺序保持。
- `vitest run src/ci-cd-contract.test.js src/deploy-umami.test.js src/motion-cloud-workflow.test.js`：3 文件、24/24 通过。
- actionlint、bash -n、git diff --check 通过；未运行无关全站测试或产品浏览器验收。Node 本地 v25.8.1；Vitest 使用现有本地依赖 v4.1.11；远程以锁文件 npm ci 和固定 Node 验证。
- 两项并行复核：部署计时夹具与既有契约通过；晋级审查结合真实 PR #96/API 响应未发现阻断问题。补正了拒绝候选测试的累积状态，并增加下载中途失败覆盖。
- Actions summary 的晋级失败原因按 lookup_pr/lookup_run/lookup_artifacts/download_metadata/verify_inputs/download_dist/verify_files/artifact_safety/prepare_dist 标识，保留故障位置而不打印原始 API/凭据。
- 原始本地输出在 `.audit/release-promotion/`。下一阶段：PR CI 检查真实 metadata 上传；合并后晋级命中与生产计时需实际发布后确认。
