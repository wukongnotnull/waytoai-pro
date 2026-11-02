# Motion Prompt 九项组件实施计划

目标：把已确认的九个外部动效接入现有图库并完成验证。

架构：主图库仍为Astro和普通JS。固定版本的公共组件源码单独编译为本地React预览，在sandbox iframe中运行；目录metadata扩展现有适配器。

技术栈：Astro、普通JS、React、Motion、Radix、Tailwind、esbuild、Vitest、浏览器。

全局约束（摘自spec）：运行时资源本地托管；固定上游版本，不自动同步。保留MIT许可、版权及来源；Metal FX保留Paper shader Apache-2.0和NOTICE。仅使用公共源码和自建演示，不引入Pro内容或ML模型。预览依旧16:9；现有页面样式、旧条目和深链保持兼容。

1. `component-sources.test.js`：先增加失败测试，验证401项、逐项来源/代码契约、来源与分类搜索组合和iframe路径；运行 `npx vitest run src/site/motion-prompt/component-sources.test.js` 确认缺少功能。
2. `scripts/import-motion-components.mjs`、`scripts/vendor/motion-components/`、`component-sources.json`：固定上游SHA，导入最小依赖闭包、许可证、字体；独立源码构建，生成预览、参考代码和目录；契约测试验证本地资源完整。
3. `assets/adapter.js`、`lucian.js`、`taxonomy.js`、`site.js`、模板、messages及builder：支持多来源字段、来源筛选、三语提示词与来源链接；运行新测试及图库测试并修复回归。
4. `scripts/motion-components/`：每项真实演示、暂停/减少动态、错误回退、配套样式；浏览器验证所有9项及原有两种renderer、移动端和三语。
5. 执行 `npm test`、`npm run build`、`node scripts/assert-i18n-dist.mjs`、字体补充构建及浏览器验证；记录结果到README/issue，检查差异。提交spec已完成，功能交付保持本地可审阅，不推送或部署。

## 已确认修订：取消来源筛选并修正归类

用户在后续grilling确认两项推荐。先修改测试，验证旧source/pack无隐藏过滤、下拉不存在、九项归类准确；确认失败后移除模板/运行时/文案/样式的来源筛选，更新四项catalog分类，重新构建预览目录。运行图库与全量测试、构建/i18n检查，浏览器复查旧URL、分类混排及详情末尾来源。

验证结果：新增断言先失败（5 failed / 7 passed），实现后 `npm test` 通过1093项Vitest与97项Node测试；`npm run build`成功生成46页并通过1992文件产物检查；`node scripts/assert-i18n-dist.mjs`和`git diff --check`通过。浏览器确认旧`category=media&source=velora&pack=lucian`清理为`category=media`，按钮分类混排8项且包含Metal FX与Magnetic Button，`#d-source`仍为`#d-body`末项。截图：`.audit/motion-categories-no-source.png`。

署名补齐验证：全量数据审计392项缺失，覆盖401项provenance及三语各来源渲染的测试先失败（4 failed / 9 passed），补齐后`npx vitest run --maxWorkers=2`通过1094项，`npm run test:blockhoops`通过97项；生产构建46页/1992文件、i18n断言和diff检查通过。最初并行运行全套测试与构建造成超时，停止后以2个worker重跑全量通过。浏览器抽查原Motion Prompt和Lucian详情，固定来源与本地完整MIT许可证均在末尾，截图`.audit/motion-provenance-complete.png`。
