# Motion Prompt 本站适配

## 外部 UI 组件首批九项（2026-11-02）

在原392项上追加9项，共401项：Velora Magnetic Button / Text Reveal / Aurora Background；Fluid Tabs / Dropdown / Slider；Libraries.dev Border Beam / Liquid Gooey / Metal FX。

- `scripts/vendor/motion-components/sources.json` 锁定三库SHA；`scripts/import-motion-components.mjs <velora checkout> <fluid checkout> <libraries checkout>` 验证SHA后导入公共源码。Fluid按registry依赖闭包导入并保留Inter可变字体，模块别名映射为各自命名空间。非自动更新。
- `scripts/motion-components/` 是本站演示、真实参数、三语目录、预览宿主和隔离样式；`npm run build:motion-components` 构建三份经典IIFE脚本、本地字体/样式、九个预览HTML和完整多文件参考代码。生产构建自动运行此步骤；需要与现有字体脚本相同的Python fontTools/brotli环境。
- `assets/components-catalog.js` 在adapter前追加条目；条目携带source、previewUrl、codeUrl、runtime、license、parameters与可重建示例。DOM适配器优先使用逐项previewUrl，仍兼容Lucian默认路径。九项按交付对象融入原分类，与原卡片混排；不提供来源筛选，URL中的source和pack参数自动清理，保留分类、搜索与锚点。
- 所有预览运行于`allow-scripts`沙箱，未开放same-origin。Inter字体内嵌进缓存的预览CSS，避免不透明origin字体CORS问题；预览不依赖第三方CDN。详情`interactive=1`保留用户操作，卡片自动演示；沿用冻结时钟和按视口卸载。Metal FX在减少动态时使用普通按钮，无WebGL2时沿用上游fallback。
- `public/motion-prompt/components/licenses/` 保留三库完整许可、Inter许可、Metal FX的Paper Design Apache/NOTICE和实际打包npm依赖许可。公共源码范围内的演示，无Pro预设、Studio导出或ML模型。
- 复制代码是命名文件组成的可重建Vite项目，包括源码、CSS、参数、依赖、别名配置与许可；复制提示词沿用当前路由语言，列出对应示例函数及版本、来源和本地参考URL。
- 验证：`npx vitest run src/site/motion-prompt`、`npm test`、`npm run build`、`node scripts/assert-i18n-dist.mjs`。详情翻译新增后运行`python3 scripts/build-motion-detail-fonts.py`。浏览器检查全部九项、三语、移动端、分类搜索组合、旧来源参数清理、复制、暂停/减少动态、原Canvas和Lucian详情。

上游：https://github.com/showheyohtaki/motion-prompt

固定版本：`7819d3879eb7d5a1475c11c001bedffb5cab64af`（MIT，© 2026 Shohei Ohtaki）。完整许可证：`public/motion-prompt/LICENSE.txt`。

- `template.js`、`public/motion-prompt/assets/site.js` 基于上游，调整了本站导航、文字与路径；保留搜索、筛选、详情、单项复制与键盘逻辑。
- `catalog.js`、`runtime.js`、`packs/*/pack.js` 与 `api/v1` 从该版本复制；无远程运行时资源。
- `messages.js` 是本站三语界面文案。`adapter.js` 为目录增加本站 locale 别名并生成本地引用的提示词；原始技术规格保持英文。
- 页面由本站 registry/ProductLayout 渲染。不会使用上游本机 agent callback；通过复制提示词交给 AI。

升级时对照上游 `index.html` 和 `assets/site.js`，保留本地路径、语言和禁用 callback 的改动。运行目录覆盖测试、全套测试与构建；浏览器复查详情、单项提示词和代码复制。

按用户浏览器标注，卡片选择按钮、详情选择按钮和底部已选栏已移除，浏览器中的旧选择记录不再读取。


## Lucian Animation 集合

另整合 https://github.com/Seokwoooo/lucian-uxui-prompt 固定版本 `7e339faa1cc5e87496cb7ce556a5b22aadbe76f8` 的 Animation 201–400（200 项）。本站编号 L201–L400，与原有 001–192 共存；未导入 Interface 001–200。

- `scripts/import-lucian-motion.mjs <上游检出目录>` 生成本地目录、200 个预览、带 MIT 署名的代码（包含共用 tokens）及播放器。导入器拒绝未经更新版本锁定的上游提交。
- `src/site/motion-prompt/lucian-labels.js` 保存简繁中文标题，纳入本站 CJK 字体子集；分类三语，示例内部和详细说明保留上游英文。
- `scripts/data/lucian-frame-host.js` 和 `.css` 为单条预览宿主；播放器的指针、拖拽、键盘、滚动及自动演示逻辑直接适配上游 `src/gallery/gallery.js`。生成文件在 `public/motion-prompt/lucian/`，许可证位于该目录 `LICENSE.txt`。
- `clock.js` 为本站暂停时钟，统一冻结 JS RAF/定时器和 CSS 动画；`assets/lucian.js` 按视口挂载沙箱 iframe，隐藏、筛选或打开详情时卸载卡片预览，避免同时运行 200 份脚本。
- 合并目录脚本 `assets/lucian-catalog.js` 在原 catalog 后、adapter 前加载。详情、搜索与复制复用现有工作流，提示词和代码 URL 均指向本站资源。

更新后运行 `npm run fonts:subset`、`npm test`、`npm run build`、`node scripts/assert-i18n-dist.mjs`，并复查桌面/手机、播放暂停、原 Canvas 与 Lucian DOM 详情。

展示页现以动效名称展示和引用：adapter 为条目生成 pack--slug 锚点，`scripts/build-motion-named-code.mjs` 生成命名的参考代码链接。重新导入 Lucian 后执行此脚本更新 `public/motion-prompt/code/`；上游内部 ID 保留用于绘图与旧链接解析。

## Object/scenario taxonomy

`public/motion-prompt/assets/taxonomy-data.js` is the reviewed source of truth for all 392 cards. Each internal source ID joins exactly one category path (maximum three levels), plus independent technique and trigger arrays. Empty arrays are valid: static photographic styles do not imply motion or interaction. The original `pack`, `no`, `ref` and `codeUrl` remain source/renderer contracts, never category identifiers.

Classify by the principal delivered object or complete feature purpose, not by the demo shell, source collection, trigger or incidental movement. Generic movement principles belong under Graphics → Motion fundamentals. Real field/value tables belong under Data → Data tables. Techniques describe the dominant recognizable movement. Triggers describe actual sample behavior, excluding the gallery demo engine's simulated actions; keyboard equivalents of click do not imply text input.

The controlled vocabulary contains 42 techniques in six groups and eight triggers. Synonyms are searchable aliases. Within a facet, selections use OR; category, search and the two facets use AND. Parent paths include descendants. Selecting a parent clears its descendants while preserving search. Source filters have been removed. Siblings sort by English name A–Z, including detail navigation.

Readable filter state uses `category=text/headlines`, `motion=bounce,fade`, `trigger=click` and `q=...`. Refresh and history navigation restore all filters. Previous `pack` and `source` parameters are ignored and removed; existing name hashes, legacy numeric hashes and dedicated code URLs remain compatible. Do not rename rendering packs when editing the taxonomy.

### Simplified filtering

The technique/trigger checkbox panel was removed at the user's request. Only category and search filter results. Legacy source/pack parameters are ignored and removed. Old `motion` / `trigger` parameters are ignored and removed; taxonomy annotation metadata remains available to search and details. This supersedes the earlier facet interaction description above.

## Rendering and visual ownership

- `assets/playback.js` owns the animation request lifecycle, independently of the DOM. It coalesces invalidations, cancels hidden-page work and resets elapsed time after idle/background periods.
- `assets/site.js` owns gallery/detail state, visibility, drawing, resource loading and history. `syncPreviews()` synchronizes both Canvas scheduling and sandboxed DOM previews. Canvas animation continues only for visible, unfiltered, ready samples; resource/font readiness and detail resizing explicitly invalidate paused drawings.
- `assets/lucian.js` remains responsible for iframe mounting and playback messages. DOM-only views do not keep the parent Canvas loop running.
- `src/styles/ds/skins/motion-prompt-landing.css` is the only gallery skin. It uses the site's design tokens, contains page-scoped selectors and does not import vendor resets. Keep preview frames at 16:9 with square corners; use site corner tokens only for controls and the detail dialog. Do not add upstream CSS as an override layer.
- Language is owned by the localized route and shared product header; the controller does not maintain a second local-storage language/theme state.

Run `npx vitest run src/site/motion-prompt` for drawing, localization, catalog, navigation and scheduling regressions; then `npm test`, `npm run build` and `node scripts/assert-i18n-dist.mjs`. Visually inspect desktop/mobile, a Canvas detail, a DOM detail, playback and sticky navigation after changing the skin.

## Localized detail content

`detail-guides.json` 保存按条目精编的内容（简体中文 L373），其余392项三语言详情复用样板的单列阅读结构。`detail-guide-ui.json` 保存分语言章节及体验/检查提示；site 基于各条目 summary/use/ask/spec 及已审触发标签构造章节，不把 Canvas 观看参考说成可操作预览，静态风格不要求等待播放。没有多方案的条目不添加选型表格。原始完整提示词及资源授权保持，精编条目可覆盖。所有详情使用680px正文、16:9预览和同排复制按钮。构建仅注入当前语言；修改内容后运行 `python3 scripts/build-motion-detail-fonts.py` 检查补充字体覆盖。

`detail-translations.json` stores static Simplified/Traditional descriptions and specifications for all 392 entries. The `source` field fingerprints the English name/meaning/ask/summary/spec/use; tests fail when upstream copy changes without a corresponding translation update. English vendor data and executable reference code remain intact. `build-landing.js` injects only the current route's translations; `adapter.js` applies them before locale fallback and generates prompts with localized labels and specifications. No translation service is called at runtime.

After editing translations, run `python3 scripts/build-motion-detail-fonts.py` (fonttools/brotli, as used by `fonts:subset`). It writes only page-owned supplemental Noto Sans faces and their unicode ranges under `public/motion-prompt/fonts/`; shared site fonts are unchanged. Run the detail i18n tests to check field coverage, source fingerprints, numeric/function preservation, English originals and Chinese glyph coverage at each shipped weight. Then run all gallery tests, the full suite, build, i18n artifact assertions and a browser check of both renderers in all three languages.

This supersedes the earlier note that detailed specifications/descriptions are displayed in English: English is preserved as source/reference, while the detail UI and copied prompts use the selected language.

## HTML 定位与语义

Motion Prompt 的页面区域使用稳定id；现有运行时id不可为统一前缀而重命名。顶栏/语言组件仅在本页通过可选 `idPrefix: 'mp'` 开启标识。分组 `group-{slug}`、列表 `tiles-{slug}` 和卡片 `card-{ref}`/预览 `preview-{ref}`/标题 `title-{ref}` 在语言切换后保持一致。卡片仍只有一个整卡链接和一个Tab停靠点。详情 `d-preview` 以当前条目更新名称与data-preview；Canvas使用img，DOM使用group以保留内部交互。指南段使用 `guide-{ref}-{key}`，现有标题id继续用于关联。不要为定位而添加包裹层、toolbar角色或整表live region；Codex Annotate实际命中行为需要在其选取界面验证。

2026-11-02 分类修订：Slider → 输入与表单/选择与数值；Border Beam → 图形与装饰/形状、线条与粒子；Liquid Gooey → 导航与定位/菜单与入口；Metal FX → 按钮与操作/按钮与操作反馈。其余五项原归类保留，无新增分类。来源与许可证继续显示在详情末尾。

2026-11-02 署名补齐：原192项Motion Prompt及200项Lucian此前缺少详情末尾署名，现与新增9项统一通过adapter的`provenance`字段提供来源和本地完整许可证链接，来源锁定为本文记录的上游提交。`source`字段仍仅供新增组件的专用提示词使用。覆盖401项数据与三语弹窗中的各来源渲染。
