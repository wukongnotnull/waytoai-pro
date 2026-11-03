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
