# 减少动态修复实施记录

目标：修复3项功能终态，并完成原20项的完整复验和发布，不新增卡片。
架构：仅本站宿主暴露reduced/veil状态并用隔离CSS提供即时终态；上游、输入锁及全局时钟守卫不动。React/TypeScript/CSS、Playwright、Vitest、Vite。

全局约束：保留427目录、35外部组件、全部ID/深链/分类/三语/复制/署名契约，不新增来源筛选。不把修复计入新20项。不取消全局暂停/减少动态、不引入轮询、不放宽CSP/Permissions-Policy或沙箱。

文件：primitives.tsx与preview.css（局部修复）、reduced-checks.mjs与reduced.mjs（有效可见性持续测试）、live.mjs/extra-lifecycle.mjs（复用严格断言）、ci-cd.yml（现有浏览器阶段加入回归）、生成产物、README及本记录；保留上轮3份诊断。

步骤：
1. 浏览器失败测试：未修复构建+preview，首次reduce/动态切换，3项各自红；保存几何/opacity及截图。
2. 最小wrapper/CSS修复；同一测试由红转绿，全36组及正常/关闭/重开/模式恢复通过。
3. 全量测试、构建/i18n；还原五来源工程安装构建，并在独立primitives工程确认减少动态终态。
4. 本地全210组与20项生命周期，检查截图；再提交/PR/CI/普通合并/部署/smoke/生产完整重验。

状态：spec已自查并按长期授权通过；开始TDD。用户本轮明确授权继续上轮停止后的修复和发布；上轮失败不抹去。
