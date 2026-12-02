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
- `scripts/motion-automation/daily.mjs --local`：72/72 通过。覆盖 Interactive Grid、Ink Background、Split Flap Text、Status Island；简中、英文、繁中；1280px 和 390px；normal、initial reduce、mid-flight reduce。
- 完整矩阵 JSON：[`results.json`](./results.json)。8 张代表截图在 [`screenshots/`](./screenshots/)；CI 后续也会上传完整浏览器截图工件。

## 发布状态

此验证基于本地生产构建和本地 Astro preview。GitHub 完整 PR 工作流仍须在最终提交上通过。尚未创建版本标签、GitHub Release、合并 PR 或部署；待完整验收后再请求用户明确批准建议版本 `v1.3.0`。
