# 多仓库每日动效实施与验收记录

目标：至少20项正式验收新增动效。架构：沿用input-lock原始Git快照与三库导入，扩展两个明确MIT来源；沿用本地隔离IIFE与目录、三语提示词、多文件工程。技术：React/TypeScript/Motion/Tailwind/Vite/Playwright。

全局约束：原407项标识、深链、渲染、复制及来源末尾契约不变；仅通过受控生成更新产物。新增npm依赖写入package-lock，导出工程精确版本；保留实际依赖全文许可。生成模板需还原新旧来源代表工程安装构建。

文件：input-lock.json与import-motion-components.mjs（新来源快照导入）；新来源manifest/catalog与两个tsx宿主（参数、三语和互动）；build-motion-components.mjs与preview.css（来源、别名、许可和关键帧）；新批次测试与browser脚本；README/本记录/候选记录。

步骤：
1. 失败测试：新增20候选尚不存在，来源锁尚无magicui/primitives；npx vitest run scripts/motion-components/multi-repository.test.js。
2. 按审核路径扩展锁及导入器，经withPinnedInputs验证全部干净checkout，从Git blob导入，构建后专项由红转绿。
3. 生成预览/三语/工程；从工程文本独立安装构建。运行完整测试、构建、i18n及字体覆盖。
4. 新旧浏览器回归及截图，记录实际差异；未达标准者不计数并补新候选。
5. 只提交确认归属文件；PR/CI/普通合并/主线部署/smoke/线上复验逐步记录。

状态：spec自查无未决占位，按用户长期授权直接通过；尚未实施/验收，正式新增0/20。
