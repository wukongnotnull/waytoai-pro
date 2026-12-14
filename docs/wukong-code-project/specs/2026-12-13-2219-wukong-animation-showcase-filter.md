# wukong-animation 落地页：示范片分类过滤与卡片信息优化

日期：2026-12-13-2219
Issue：wukongnotnull/waytoai-pro#125
前置：2026-12-13-1325-wukong-animation-landing-design.md（页面已上线）

## 背景与痛点

`/wukong-animation` 已上线，138 支示范片按 8 个分类分节展示。现状四个痛点（用户确认全部要解决）：

1. **找不到**：分类导航是锚点跳转，138 张卡片全渲染，找某种风格靠滚动加肉眼扫描。
2. **卡片信息少**：只有风格名，看不出时长和风格 id。
3. **页面重**：138 张封面图首屏全部请求（`<video poster>` 无原生懒加载）。
4. 视觉/质感顺带随上面三项一起改善，不单独做大改。

## 决策记录（grilling 三轮，用户逐项确认）

- 分类导航从锚点跳转改为**单选过滤条**：`[全部 138] [8 个分类]`，点击只显示该分类分节，分类互斥。
- 默认选中"全部"，第一眼仍是整面示范片墙。
- DOM 全保留，`display:none` 切换分节，不重渲染。
- **渐进增强**：过滤按钮本身是 `<a href="#cat-xxx">`，无 JS 时退化为现有锚点跳转行为。
- **深链契约**：`#style-<id>` 进来时 JS 读 hash → 查所属分类 → 激活该过滤 → 滚到卡片；`#cat-` hash 同理激活对应分类；监听 `hashchange`。
- 过滤条桌面与移动端均吸顶；移动端单行横向滚动不换行。
- 切换过滤后滚回 `#showcase` 顶部（平滑滚动）。
- 不加搜索框、不加多选、不加卡片 hover 缩放。
- 卡片新增：时长角标（封面右下，半透明黑底 mono 小字，`m:ss` 补零格式）+ 英文 slug（风格名后 mono 灰字，三语统一显示英文 id）。
- 时长数据：扩展 `scripts/import-wukong-animation-showcase.mjs`，用 ffprobe 读 `<repo>/dist/gallery-site/videos/<id>.mp4`，写入 `showcase.json` 的 `duration`（秒）；读不到则省略字段，卡片静默不显示角标。
- "全部"文案 i18n：zh-CN/ zh-TW「全部」，en「All」，计数沿用现有 span 样式。
- 封面懒加载：内联脚本在首屏渲染前把 `poster` 属性移到 `data-poster`，IntersectionObserver 接近视口时还原；无 JS 时 `poster` 原样加载（现状行为，不回归）。
- JS 形态：页面内联 `<script>`（站点 CSP 刻意不设 script-src，产品页内联脚本是既有惯例）。
- 竖屏示范片保持 `object-fit:contain` 两侧留黑，不修。

## 实现要点

### 数据层

- `scripts/import-wukong-animation-showcase.mjs`：`styles[].duration` = ffprobe `format=duration` 取整秒；mp4 缺失或 probe 失败则省略。重新生成 `showcase.json`。

### 页面层（`src/site/wukong-animation/build-landing.js`）

- `renderShowcase` 的 `.wa-cats` 导航首项加 `<a href="#showcase" data-wa-cat="all">全部 <span>138</span></a>`，分类链接补 `data-wa-cat="<cat>"`。
- 卡片：`<figure class="wa-film">` 内视频外包 `.wa-frame`（`position:relative`），时长存在时追加 `<span class="wa-time">m:ss</span>`；figcaption 风格名后加 `<span class="wa-slug">id</span>`。
- 页面尾部内联脚本（iife，无依赖）：
  - 初始化：把全部 `video[poster]` 的 poster 移到 `data-poster`，IO（rootMargin 约 200px）观察各 `.wa-frame`，进入时还原 poster。
  - 过滤：点击 `data-wa-cat` 链接时 preventDefault，`hidden`/`.is-hidden` 切换 `.wa-cat` 分节，更新激活态（`aria-current`），`history.replaceState` 更新 hash，`#showcase` 平滑滚到顶。
  - 深链：`#style-<id>` → 找 figure → 取父 `.wa-cat` 的 id → 激活该分类 → `scrollIntoView` 卡片并（既有 `:target` 高亮保留）。`#cat-<id>` → 直接激活。DOMContentLoaded + `hashchange` 都处理。
- 无 JS：链接是真实锚点，分节都有 `id`，行为与现状一致。

### 样式（`src/styles/ds/skins/wukong-animation-landing.css`）

- `.wa-cats` 桌面保持吸顶横排；激活态用 accent 下划线（对齐现有 hover 下划线语言）。
- 移动端（现有 media query 块）：恢复 `position:sticky`，`flex-wrap:nowrap; overflow-x:auto;` 单行横滚。
- `.wa-frame{position:relative}`、`.wa-time` 角标、`.wa-slug` mono 灰字、`.wa-cat.is-hidden{display:none}`。

### i18n

- `src/i18n/{zh-CN,zh-TW,en}/wukong-animation-landing.js` 各加 `all` 键。

## 验收

- `src/site/wukong-animation/build-landing.test.js` 扩展断言：过滤条含 `data-wa-cat="all"` 与 8 个分类、卡片含 slug 与（有时长时）`.wa-time`、页面含内联过滤脚本、无 JS 锚点结构仍在。
- 受影响测试子集跑通（product-page / i18n / skin 相关）。
- `npm run build` + i18n dist 断言。
- 本机预览三语验收：默认全部、单分类过滤、移动端横滚、深链 `#style-` 自动选分类、无 JS 回退（禁用 JS 验证）。
- 合并部署后线上验收：三语 200、过滤交互、`#style-gongbi` 落点、Range 206 仍正常。

## 明确不做

- 搜索框、分类多选、卡片 hover 缩放、竖屏去黑边、首页入口卡片（仍留待后续）。
- 视频文件名、media 目录、nginx 配置不动。

## 修订（2026-12-14，issue #127）

线上验收反馈两处问题，做以下修正：

1. 全局规则 `_components.css` 的 `section { padding: var(--section-md) 0 }` 会套用到每个 `.wa-cat` 内层 section（桌面约 85px 上下内边距），叠加 `.wa-cat h3` 上边距后，过滤条与首个分类标题间出现约 130px 空白带。修复：`.wa-cat` 覆盖为 `padding:0`，分类间距改由 `.wa-cat + .wa-cat { margin-top: var(--space-8) }` 承担；`h3` 上边距收到 `space-6`；`.wa-cat`/`.wa-film` 的 `scroll-margin-top` 收窄为 `--wa-chrome + space-4`。
2. 吸顶状态下点击过滤按钮会滚回 `#showcase` 顶部，露出「02 / SHOWCASE」标题区。修复：`activate(cat, scroll)` 的滚动目标改为过滤后第一个可见 `.wa-cat`，使其正好落在吸顶导航下方；深链（`#cat-*`/`#style-*`）行为不变。

## 修订（2026-12-14，issue：弹窗播放）

卡片点击改为弹窗大图播放：`.wa-frame` 由内嵌 `<video>` 改为 `<a href="mp4">` + `<img loading="lazy">` 封面 + 居中播放按钮（`aria-haspopup="dialog"`）；页面共享一个 `<dialog>`，点击时替换 src/poster、`showModal()` 并自动播放，点遮罩/Esc/关闭按钮退出，关闭时移除 src 停止加载并恢复页面滚动。无 JS 时卡片链接直接打开 mp4 原文件。原生 `loading="lazy"` 取代 IntersectionObserver 海报延迟方案。新增三语 `dismiss` 键。

## 修订（2026-12-14，issue #131）

首页「我的作品」补 wukong-animation 入口卡片：三语 `home.js` 的 `spotlights` 首位新增 `{visual:'wukong-animation', path:'/wukong-animation/'}` 条目；按卡片规范配 12 秒四幕叙事动画——`creation.js` 新增 `wukongAnimation` 渲染器（想法纸面 → 分镜板三格 → film.json 扫描 → 胶片格逐格点亮 → 成片卡），`creation.timelines.js` 注册同 id 时间线，三语 `home-stories-creation.js` 补剧情文案；`renderSpotlightVisual` 补静态回退供 DS showcase 页使用。相关 13→14 计数与映射断言同步更新。
