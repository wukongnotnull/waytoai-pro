# Motion Prompt 预览稳定性验证

日期：2026-12-02  
基线：`origin/main`（`16112ad40916fc93bcbd46fe28d9366fd075e493`）  
执行分支：`codex/publish-fix-20261202`

## 修正内容

- Interactive Grid 将激活坐标作为完整的 x/y 保存，避免奇偶坐标相加后取中点造成随机空路径。
- Split Flap 中途切换到减少动态时同步目标字母并清除进行中的翻页覆盖层。
- Ink Background 的像素检查改用浏览器实际合成的元素截图，适配 `preserveDrawingBuffer: false` 的 WebGL 画布。
- Status Island 浏览器检查明确悬停展开，再执行任务动作，避免悬停触发组件切换时把按钮卸载误报为点击超时。

## 本地验证

- `npm run build`：通过；46 个页面完成构建，发布安全检查覆盖 5,587 个文件。构建期间出现已有 Node 模块类型与 Sass 弃用警告，不影响退出状态。
- `npx vitest run scripts/motion-automation/interactive-grid-path.test.js`：1 个测试通过。先在 helper 缺失时运行，测试按预期失败；增加实现后转绿。
- `npx vitest run scripts/motion-components/manual-20261103.test.js --maxWorkers=1`：6 个测试通过，包含外部源码导入哈希核对。
- `npx vitest run scripts/motion-automation/daily-20261104.test.js --maxWorkers=1 --testNamePattern=country`：4 个测试通过，覆盖 country-picker 中途减少动态与主题行为。
- `scripts/motion-automation/daily.mjs --local`：72/72 通过。覆盖 Interactive Grid、Ink Background、Split Flap Text、Status Island；简中、英文、繁中；1280px 和 390px；normal、initial reduce、mid-flight reduce。
- 完整矩阵 JSON：[`results.json`](./results.json)。8 张代表截图在 [`screenshots/`](./screenshots/)；CI 后续也会上传完整浏览器截图工件。

## PR CI 跟进

- PR CI run `46875977073` 在 `Scoped tests & production build` 的全量测试阶段失败：Vitest worker 达到约 2 GB Node 堆限制；`daily-20261104.test.js` 中 country-picker 中途减少动态用例超过默认 5 秒；Kokonut Split Flap 的导入清单仍记录修改前的 SHA-256。
- 已将 Split Flap 实际 SHA-256 与减少动态适配说明写回来源清单，重新构建并通过 6 项来源与参考代码检查；相关 country-picker 定向检查 4 项通过。
- 两个 CI job（仓库默认 Node 与 Node 20）的全量 Vitest 均改为单 worker，以降低并行浏览器夹具的内存峰值；受影响的中途切换用例 timeout 提高到 15 秒。
- 后续 PR CI run `46879264563` 在仓库 workflow 契约测试处失败，因为契约仍要求工作流字面调用 `npm test`。已更新契约来验证新单 worker 命令；`npx vitest run src/ci-cd-contract.test.js --maxWorkers=1` 的 15 项通过。待最新提交的完整远端 CI 验证。
- PR CI run `46880855444` 的 Node 20 全量 job 通过；仓库默认 Node 22 job 的 1,797 项中 1,792 项完成后 worker 仍因约 2 GB 默认堆上限退出。Node 22 全量测试步骤现指定 4 GB 堆上限；该调整待最新 CI run 验证。
- PR CI run `46883539469` 的 Node 20/22 全量测试、构建及 5 组 Motion 浏览器矩阵通过；繁中 daily 浏览器组在 15 分钟 job timeout 到达时被取消。Motion browser job timeout 已提升到 20 分钟，并新增对应 workflow 契约断言；最新远端 CI 尚待验证。
- PR CI run `47018279737` 的 Node 20/22 全量测试、构建、浏览器基线/减少动态/复制及简中、英文 daily 通过；繁中 daily 在桌面和手机的 Kokonut Card Stack 关闭详情步骤被外层粘性工具栏 `#d-bar` 遮挡，点击超时。验收脚本现在会在关闭内层详情前将预览 iframe 滚至视口中央，再执行真实鼠标点击；本地生产预览定向重跑 `kokonut--card-stack`、繁中、1280px/390px、normal 两种尺寸均通过。此修正待新的完整远端 CI 验证。
- PR CI run `47022773461` 最终全绿：Node 20 和默认 Node 的测试/构建、浏览器基线/减少动态/复制、简中/繁中/英文 daily 均通过。首轮 Node 20 因堆内存 OOM、简中 daily 两个 SmoothUI 页面检查失败；仅重跑这两个失败 job 后均通过。繁中 Card Stack 关闭按钮修正确认通过。
- PR CI run `47028473757` 在 Node 20 再次因约 2 GB V8 堆上限 OOM；默认 Node 测试与生产构建通过。Node 20 全量测试步骤现与默认 Node 一样设置 4 GB 堆上限，对应 workflow 契约断言已补齐。
- 最终代码提交 `720c92307e9964cd093b1bfb7cc3ec31326b8cdf` 的 PR CI run `47029701864` 全绿：Node 20/默认 Node 测试与构建、浏览器基线/减少动态/复制、简中/繁中/英文 daily 和总闸门均通过。部署 job 在 PR 阶段按规则跳过。

## 发布状态

此验证基于本地生产构建和本地 Astro preview。GitHub 完整 PR 工作流仍须在最终提交上通过。尚未创建版本标签、GitHub Release、合并 PR 或部署；待完整验收后再请求用户明确批准建议版本 `v1.3.0`。
