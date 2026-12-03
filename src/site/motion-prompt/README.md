# Motion Prompt 当前实施指南

本文是本站 `/motion-prompt` 的当前实施入口。长期收录与质量规则见 [AGENTS.md](../../../AGENTS.md)；下述路径、字段、渲染方式和命令描述当前实现，架构变更时同步更新。历史过程保留在 [spec](../../../docs/wukong-code-project/specs/2026-11-02-2124-motion-component-sources-design.md) 和 [实施计划](../../../docs/wukong-code-project/plans/2026-11-02-2124-motion-component-sources.md)，不从历史段落恢复已移除的交互。

## 首屏与增量加载（2026-11-05，本地实现）

此优化最初以597项目录测量；当前条目数量见下节生成目录。`gallery-data.js`在构建期执行现有目录适配和分类，生成当前语言轻量索引、完整搜索词、时间排序元数据，以及逐项逐语言详情。`src/pages/motion-prompt/data/[...asset].js`预渲染3份索引和逐项三语详情（原597项基准为1791份），路径含实际内容SHA摘要；原目录、上游输入锁、预览实现、参考代码和许可证保持原来源。

初始HTML不再内嵌全部详情翻译，页面也不再直接下载三份完整catalog。索引保留原规范化搜索文本的唯一词集合，仍支持原来的跨语言/子串搜索；当前语言/英文名称留在索引，说明、规格、用途、提示词依赖和署名随单项详情加载。成功详情在当前页面缓存，失败不缓存；切换/关闭忽略迟到响应，慢请求可取消后重试，复制按钮仅在当前详情就绪后启用。深链启动不加载被详情覆盖的列表预览。

| 参数 | 当前值及依据 |
| --- | --- |
| 首批/追加卡片 | 每批24张；1365px三列和390px单列均覆盖首屏，浏览器验证滚动与键盘衔接 |
| 追加缓冲 | 列表尾端距视口600px触发；键盘到达本批末6项时提前追加 |
| 预览可见缓冲 | 上下80px，离屏卸载iframe |
| 预览启动并发 | 宽度≥600px为2，窄屏1；包括尚未就绪的iframe和Canvas包；慢项10秒后释放队列额度，保留自身反馈 |
| 自动播放预算 | 宽度≥600px为4，窄屏2；悬停/键盘焦点优先，其他已就绪预览保持暂停画面 |

筛选、排序、结果总数和详情导航基于完整数据；DOM仅渲染当前前缀，后续随滚动追加。已有卡片节点保留以恢复位置，继续浏览完整目录后DOM仍会增长，本次不是完整虚拟列表。支持`moveBefore`时仍复用已有iframe上下文；无IntersectionObserver时按滚动和实际几何回退。Canvas包仅在相关预览需要时请求，人物/天空图仅在实际绘制需要时下载，原始矢量回退保留。

定向验收及数字见[验证记录](../../../docs/wukong-code-project/qa/motion-loading-performance-20261105/verification.md)。本地受控冷缓存首屏中位数：桌面3.64→2.22秒，窄屏3.34→1.80秒；每条件2样本，不代表生产速度。实际reload另有优化后补测，不将热缓存导航复访误称为刷新前后对照。该优化已随PR #113合并；上述数据来自本地，不能据此声称生产部署或提速。

仅本页构建与复验入口：`node scripts/motion-performance/build.mjs`、`node scripts/motion-performance/check-build.mjs`；`serve.mjs`在4330端口提供定向产物及原public资源，`MOTION_BASE_URL=http://127.0.0.1:4330 node scripts/motion-performance/verify.mjs`验证代表契约。`measure.mjs`默认对比冷缓存与热缓存导航，`MOTION_MEASURE_RELOAD=1`单测真正reload。完整命令及未验证范围见验证记录，不据此运行全站或全条目矩阵。

## prompt-motion.com 原创网页续收（2026-11-24）

首轮余下的 241 项已逐项核对原帖、公开仓库及许可，并映射到实际网页机制。新增 56 个本站原创效果，其中 176 个来源对应本轮实现，65 个来源复用现有 36 个效果。来源、去重依据和实际条目见 [241 项清单](../../../docs/wukong-code-project/qa/prompt-motion-com-web-studies-20261124/sources.md)，验收结果见 [验证记录](../../../docs/wukong-code-project/qa/prompt-motion-com-web-studies-20261124/verification.md)。

图库当前共 864 项（原集合 192、Lucian 200、外部组件 322、Shotcraft 150）；外部组件包含本轮新增的 56 个原创动效和 1 个 HTML 工作流。`scripts/motion-components/web-studies/` 提供独立 Canvas 2D 场景、无运行时依赖的预览和命名文件导出。用 `npm run build:motion-components` 生成预览、详情数据、参考工程和 MIT 许可。`originalStudy` 记录灵感和实现摘要，继续经现有图库分类、深链和预览时钟工作。详情保留独立的本站源文件与灵感链接。

## prompt-motion.com 来源核查（2026-11-24）

首页 240 个作品与模板区 2 个演示均已逐页核对。收录 `mengto--scrubbable-product-demo`，即影片中有 MIT 源码的网页工作流。根据 [完整来源清单](../../../docs/wukong-code-project/qa/prompt-motion-com-20261124/candidates.md)，其余 241 个公开条目保留为候选或影片参考。来源、许可和单项验收见 [验证记录](../../../docs/wukong-code-project/qa/prompt-motion-com-20261124/verification.md)。

首轮完成时目录共 618 项（原集合 192、Lucian 200、外部 226）。Meng To 的三步示例由 `scripts/motion-components/html-demo/` 从锁定的 HTML、CSS 与原生 JavaScript 生成。本站替换了演示品牌和图像，保留时间轴、步骤按钮、扫线和展开；公共组件预览与导出继续使用相同的构建入口。源文件 SHA-256 保存在 `input-lock.json`，导入器最后一个来源参数接受锁定的 `MengTo/Skills` 工作区。详细参考不需要任何浏览器运行时依赖，可直接打开 `index.html` 或通过锁定版本的 Vite 构建。

## 当前来源与目录

2026-11-24 本地新增指定 Shotcraft 网站全部 **124 张卡片 / 150 种样式**，当前合计 **864 项 = 既有 657 + Shotcraft 150 + 本轮网页动效与工作流 57**。新增项以“时序演示 / Timeline”标明完整场景编排，与可操作产品组件区分；按既有分类混排，不设来源筛选。锁定 `Vincentwei1021/video-shotcraft@59f3e9b9e936ff2bce0e18446226d770a3f2f61f`，Apache-2.0 © 2026 Wei Yihao；Remotion 4.0.484 自有许可单独列出，用户已确认个人或不超过 3 人团队。此段为当前新增状态，下文 617 项和各历史批次数字保留各自验收范围。

导入入口为 `scripts/motion-shotcraft/import.mjs`，清单为同目录 `manifest.json`，可重现适配在 `adapt.mjs`，vendor 原始/适配 SHA 在 `scripts/vendor/motion-shotcraft/imported-files.json`。`npm run build:motion-shotcraft` 生成独立目录、10 个按需加载包、150 个隔离预览、150 份含 npm lock 的完整参考工程和页面中文补充字体；常规 `build:motion-components` 末尾也调用该构建器。新增目录进入图库轻量索引、时间排序、热度统计和来源署名。

演示品牌改为 motion-prompt；原 Logo、逐字口号和独立图元拼装标志均适配，截图改用本地 SVG 界面素材。详情末尾及导出保留真实来源与完整许可证，许可路径为 `/motion-prompt/components/licenses/shotcraft.txt`。预览沿用现有并发/播放预算，提供暂停、定位、重播、键盘操作、离屏管理和减少动态；加载失败显示可读反馈。没有导入预渲染 MP4、第三方 CDN、外部字体或网络服务。

本批定向验收、已知限制、来源差异与截图见[交付记录](../../../docs/wukong-code-project/qa/motion-shotcraft-20261124/verification.md)及[来源审查](../../../docs/wukong-code-project/qa/motion-shotcraft-20261124/source-review.md)。未修改项目版本号；已随 PR #119 合并；GitHub Actions 因账户付款或支出上限限制未启动，尚未部署。

当前非Shotcraft标准目录为原Motion Prompt192项、Lucian200项和外部组件322项，共714项；另有Shotcraft150项，图库合计864项。两批日常导入以main `777006ebe361e2c8a8e4dd6544c5cf4475bf1927`（617项、外部225项）为基线，共新增40项；prompt-motion.com批次新增HTML工作流1项及原创网页动效56项。其中本段列出Kokonut K051–K070的20项。沿用锁定来源，不升级项目版本、上游或根依赖。新增命令页、订阅铃、惯性双面卡、详情牌组、分层场景收藏轨道、本地模拟唱片、圆柱液面选择、分裂胶囊导航、异步粒子操作，以及摆字/弦振/挤出/阴影、可抓布料、网点放大镜、雨玻璃、焦散、流体墨字、铁屑磁场和刚体胶囊。暂缓高度重复的滑动确认、颗粒剧透、滚筒时间、地形图和重复导航/表单变形。

本轮按用户要求完成必要本地验收、提交、推送与PR，CI与上线未计完成。唯一记录入口见[11月7日CI前交付](../../../docs/wukong-code-project/qa/motion-preci-20261107/verification.md)。既有[11月6日二十项](../../../docs/wukong-code-project/qa/motion-daily-20261106/verification.md)和[11月5日二十项](../../../docs/wukong-code-project/qa/motion-daily-20261105/verification.md)保留原始基线与验证范围。候选、重复、修复、未验收项不计新增。

| 来源 | 锁定版本 | 本地完整许可 |
| --- | --- | --- |
| [showheyohtaki/motion-prompt](https://github.com/showheyohtaki/motion-prompt) | `7819d3879eb7d5a1475c11c001bedffb5cab64af` | `public/motion-prompt/LICENSE.txt`（MIT，©2026 Shohei Ohtaki） |
| [Seokwoooo/lucian-uxui-prompt](https://github.com/Seokwoooo/lucian-uxui-prompt) | `7e339faa1cc5e87496cb7ce556a5b22aadbe76f8` | `public/motion-prompt/lucian/LICENSE.txt`（MIT，©2026 Seokwoooo） |
| Velora、Fluid、Libraries.dev、Magic UI、Motion Primitives、Movin、Fancy、Kokonut、AffectUI、SmoothUI、Animata、Meng To | `scripts/motion-components/input-lock.json`（权威输入锁）；vendor下 `sources.json` 为兼容构建的生成清单 | `public/motion-prompt/components/licenses/` |

Lucian仅导入 Animation 201–400，本站ID为L201–L400，未导入Interface 001–200。首批9项为Velora Magnetic Button / Text Reveal / Aurora Background、Fluid Tabs / Dropdown / Slider、Libraries.dev Border Beam / Liquid Gooey / Metal FX。第二批新增5项见下表。之后PR #75单独新增V005拖入发光文件选择区（`velora--file-drop`，表单/字段），仅列出本地文件名和大小，不读取内容或上传；此项属于本轮20项之前的15外部组件基线。Libraries仅使用公共源码及自建演示，未引入Pro预设、Studio导出或ML模型。

`public/motion-prompt/` 是本页静态资源根目录，以下 `assets/` 路径均相对此目录；普通JS主图库由Astro registry/ProductLayout渲染，不调用上游本机agent callback。

## 第二批五项（2026-11-02）

沿用现有三库锁定提交，没有升级上游或新增npm依赖。每项均有本地预览、三语说明/提示词、完整参考工程及详情末尾来源许可。

| 本站条目 | 现有分类 | 独立价值与适配 | 上游预览 |
| --- | --- | --- | --- |
| `velora--animated-beam` / V004 节点流光连线 | 图形与装饰/形状、线条与粒子 | DOM节点间曲线渐变光束，可反向；区别于背景网格光束 | [Animated Beam](https://velora.colorlib.com/components/animated-beam) |
| `fluid--carousel-dots` / F004 计时填充轮播圆点 | 导航与定位/内容切换与分页 | 每页计时填充、圆点变胶囊、点击切页和悬停/焦点暂停；区别于数字分页和完整拖拽轮播 | [CarouselDots](https://www.fluidfunctionalism.com/docs/carousel-dots) |
| `fluid--thinking-indicator` / F005 圆环无穷思考指示器 | 浮层与消息/状态反馈 | SVG圆环与无穷路径变形、词语轮换，本站按钮演示任务完成；区别于仅文字shimmer | [ThinkingIndicator](https://www.fluidfunctionalism.com/docs/thinking-indicator) |
| `libraries--thinking-orbs` / B004 多状态点阵思考球 | 浮层与消息/状态反馈 | 64/20像素Canvas点阵，演示工作/搜索/塑形三状态，区别于小SVG图标 | [Thinking Orbs](https://libraries.dev/orbs) |
| `libraries--voice-glow` / B005 模拟声强底部光晕 | 图片、视频与媒体/音视频播放与录制 | 由0–1模拟信号驱动底边光晕，滑杆/按钮调整，不录音、不申请麦克风；区别于移动边框 | [Voice Glow](https://libraries.dev/voice) |

高亮笔和轮换提示输入框因已有近似项暂缓，未发布的voice-ring workspace包未接入。本批设计与去重依据见 [spec](../../../docs/wukong-code-project/specs/2026-11-02-1700-motion-components-batch-two-design.md)，过程与验证见 [计划](../../../docs/wukong-code-project/plans/2026-11-02-1700-motion-components-batch-two.md)。

## 本机每日批次：文件拖放区（2026-11-02）

**首轮线上故障（保留历史）**：PR #75 / main `cd32465` 的CI/CD与全站smoke通过，但三语父页面CSP仍仅允许`/motion-prompt/lucian/previews/`，浏览器拒绝外部组件的`/motion-prompt/components/previews/`。V005线上交互验收失败，其他外部组件路径也被该规则阻止。当时已停止后续发布。本次按用户要求修复限定目录策略，安装后仍需线上真实预览/字体复验，不得用全站smoke代替。诊断见#68最新评论及隔离工作区`.audit/file-drop-online-diagnostic.json`。该失败记录随本次CSP修复保留为历史；修复结果以#68及CSP验证记录为准。

新增 `velora--file-drop` / V005「拖入发光文件选择区」，归既有输入与表单/输入框与辅助（`forms/fields`）。拖入文件时区域抬升发光，点击或键盘打开真实文件选择器，列出文件名与大小。仅处理本地File对象，不读内容、不上传；不声明类型校验或上传进度。沿用Velora锁定提交，输入锁仅增加该源码范围，通过Git对象快照导入；未升级版本或新增依赖。上游预览：[File Drop](https://velora.colorlib.com/components/file-drop)。本站紧凑样式支持小预览及列表内部滚动。

本轮只收录1项：方向遮罩与L335、对比滑块与087、步骤进度与068近似而暂缓。Fluid InputCopy因新增Tooltip依赖及沙箱剪贴板专项需求暂缓，Libraries未发布voice-ring、Pro及模型仍不接入。第二批5项已由PR #69合并发布，不重复导入。

验证：1125项Vitest、97项Node全通过；生产构建46页、2004文件安全检查、i18n断言通过。V005与Velora磁吸按钮代表工程均独立还原、安装并构建。简繁CJK字形检查无缺字。三语1280/390宽度浏览器覆盖原生选择器键盘、拖放抬升、多文件、取消/空选保留、提示词和工程复制、暂停/减少动态、过滤卸载、末尾来源与布局；复验第二批5项及旧Canvas/DOM。截图/日志位于隔离工作区 `.audit/screenshots/file-drop-*.png` 与 `.audit/file-drop-*.log`。发布结果写入[实施记录](../../../docs/wukong-code-project/plans/2026-11-02-2215-motion-file-drop.md)，设计见[spec](../../../docs/wukong-code-project/specs/2026-11-02-2215-motion-file-drop-design.md)。

## 导入与生成入口

| 入口 | 当前职责 |
| --- | --- |
| `scripts/import-motion-components.mjs <velora> <fluid> <libraries> <magicui> <primitives> <movin> <fancy> <kokonut> <affectui> <smoothui> <animata>` | 按 `input-lock.json` 校验十一个checkout的HEAD及干净状态，从原始Git对象创建临时快照，再导入公共源码、Fluid registry依赖闭包及Inter字体；将 `@/` 别名改为来源命名空间 |
| `scripts/vendor/motion-components/` | 已导入源码、字体、许可和兼容输出 `sources.json`（repo/ref）；权威输入锁位于 `scripts/motion-components/input-lock.json`，记录版本、快照范围和Inter许可来源/摘要 |
| `scripts/motion-components/catalog.mjs`、`settings.mjs`、各来源TSX | 三语目录、分类、真实参数和本站演示；共享宿主 `mount.tsx`、`frame.js` 以及隔离样式 |
| `scripts/build-motion-components.mjs` / `npm run build:motion-components` | 从本地输入生成IIFE bundle、预览HTML、CSS/字体、目录、许可及多文件参考代码；`theme.css`也是生成文件 |
| `scripts/import-lucian-motion.mjs <checkout>` | 按锁定版本生成Lucian目录、200个预览、MIT参考代码及播放器 |
| `scripts/build-motion-named-code.mjs` | 原集合命名参考代码；重新导入Lucian后执行，更新 `public/motion-prompt/code/` |

`node scripts/import-motion-components.mjs --source animata <锁定 checkout>` 可为已收录且仓库与提交未变的审计来源重新导入当前锁定文件。单来源模式使用相同 Git 对象与本地输入校验，保留其他来源输出。新增来源或更换提交仍须全量导入。

当前外部组件导入器和生成器支持输入锁中的十一个来源，新增来源保留逐文件原始/适配摘要，见vendor的`imported-files.json`。增加来源或条目需要审查导入、依赖、许可、主题、计数和生成代码，不是只添加目录数据。具体缺口见文末待办。

更新流程：先按规则评估候选和重复效果，记录spec及失败测试；核实并更新输入锁和必要导入逻辑，使用干净的专用checkout导入，再重新生成产物并执行分层验证。升级原Motion Prompt时还需对照上游 `index.html` 和 `assets/site.js`，保留本站路径、语言及禁用callback的适配。

#### 局部加载与恢复（2026-11-03）

全站共用加载控制器和关键 CSS 随 HTML 内联，不依赖图库目录或效果包。`#mp-grid-loading` 在目录脚本前提供三语列表占位，等待约 200ms 才展示静态骨架；目录建立完成后隐藏。目录脚本加载或初始化失败显示错误，重试重新加载当前 URL，保留分类参数与详情深链。HTML 尚未到达或外链 CSS 尚未允许绘制的阶段不能靠站内骨架消除。

媒体骨架覆盖层铺满宿主并继承圆角，使用跟随主题的底色；静态细线轮廓随宿主宽高展开、四周各留 6% 空隙，没有固定尺寸上限。目录占位区分 16:9 缩略框与两行标题条，沿用真实卡片列宽和间距。没有整块灰色填充、流光或循环动画。慢/失败文案与重试使用同一主题，按钮至少 44px 高；本次纯 CSS 视觉调整的代表页面证据见[验证记录](../../../docs/wukong-code-project/qa/skeleton-visual-polish/verification.md)，不改变加载运行时或资源版本协议。

Canvas 仅给可见且未被详情覆盖的卡片/详情计时，以成功绘制为就绪，效果包失败或绘制失败提供反馈；隐藏、筛选、离屏和详情切换时销毁计时器。卡片保留整卡单链接，失败时仍可进入详情；重试按钮放在详情内，重新加载对应包，不增加卡片 Tab 停靠点。等待约 10s 后显示加载较慢，允许继续等待或重试；内容就绪立即替换，不设置最短展示时间。

DOM 预览保留 `sandbox="allow-scripts"`，`iframe load` 只同步播放状态，不视为渲染成功。两类沙箱共用的 `clock.js` 在样式表之前安装错误监听，在原生绘制边界后发送 `mp-preview-status`（`ready` / `failed`），父适配器验证 `event.source` 对应当前 iframe，旧实例消息不影响新实例。原生绘制通知不使用可暂停的预览时钟，减少动态和暂停状态也能完成。组件沿用 React 宿主已有的 `data-preview-status`；Lucian 在真实挂载/缩放/演示控制建立后标记就绪。资源错误、运行错误和 Promise rejection 发送失败，该 iframe 内的失败为终态，后续 React 提交不能将其改回成功；详情可重新挂载单个 iframe。

`clock.js` 的权威本地源码现在是 `scripts/data/preview-clock.js`；组件构建和 Lucian 导入均复制此文件，不能单独修改产物。Lucian `frame.js` 仍由 `scripts/data/lucian-frame-host.js` 与锁定提交的上游 gallery 引擎生成。仅调整播放器时可执行：

```sh
node scripts/import-lucian-motion.mjs <锁定版本checkout> --runtime-only
npm run build:motion-components
npx vitest run src/site/motion-prompt/loading.test.js src/site/motion-prompt/playback.test.js src/site/motion-prompt/lucian.test.js src/site/motion-prompt/component-sources.test.js
```

`--runtime-only` 同样检查 Lucian HEAD 必须为 `7e339faa1cc5e87496cb7ce556a5b22aadbe76f8`，重建 200 份预览 HTML（含早期错误监听的 head 顺序）、`clock.js`、`frame.js` 和 `frame.css`，不重新导入目录清单、组件实现或参考代码。本次没有变更参考工程模板、上游版本和许可证；共享加载方案与验收标准见 [spec](../../../docs/wukong-code-project/specs/2026-11-03-1525-loading-skeleton-design.md)，实际执行结果见[最终验收记录](../../../docs/wukong-code-project/qa/loading-skeleton/verification.md)。构建后执行 `node scripts/loading-automation/browser.mjs` 验证全站慢加载/失败恢复；历史200项双尺寸加载协议回归使用 `LOADING_BASE_URL=http://127.0.0.1:4352 node scripts/loading-automation/legacy.mjs`，需先启动对应本地preview。

加载协议脚本采用内容版本URL：图库全部入口脚本及按需Canvas包由 `src/site/content-version.js` 读取实际字节生成 `v=SHA256前12位`，新索引/详情采用带内容摘要的文件名；子帧clock/player沿用两个生成器的原版本协议。保留旧public路径供既有引用使用。数据端点在Astro dev响应中声明immutable；静态生产HTTP缓存仍由既有Nginx配置决定，本次未更改服务器配置。原加载协议历史的真实HTTP缓存验证入口为 `scripts/loading-automation/cache-upgrade.mjs`，本次定向范围见首屏优化验证记录。

## 输入校验（已实现）

设计与验证过程见 [输入锁定spec](../../../docs/wukong-code-project/specs/2026-11-02-1650-motion-input-lock-design.md) 和 [实施计划](../../../docs/wukong-code-project/plans/2026-11-02-1650-motion-input-lock.md)。

- `input-lock.json`记录十二库repo/ref及快照路径；`input-lock.mjs`在任何vendor写入前校验全部来源和独立本地输入。拒绝错误HEAD、修改/暂存/删除及未跟踪文件；不会自动清理checkout，无关未跟踪文件也须自行处理。
- 实际导入从锁定提交的原始Git tree/blob对象建立临时快照，不读取工作区源码，不应用archive属性、工作区过滤或本地Git replacement。即使assume-unchanged隐藏了本地修改，也不会导入那份修改。快照中缺少锁定路径或含不支持的链接/子模块时失败；结束或抛错后清理临时快照。
- Inter许可锁定官方提交 `3ac1bd32a473ea60d40d8f444820247e96dd7e70`，本地 `fluid/Inter-LICENSE.txt` 的SHA-256必须匹配锁文件。导入不再联网请求master；许可缺失或被修改时，在写入vendor前失败。恢复时按锁定URL取回并核对摘要，不应只修改摘要以接受未经核实的文本。
- 输入锁升级后同步审查路径及许可来源。源字体字节由Fluid的锁定提交约束；npm构建依赖沿用 `package-lock.json`。导出参考工程的依赖锁定不属于本次校验范围。
- 专项回归命令：`npx vitest run scripts/motion-components/input-lock.test.js`。测试使用临时真实Git仓库，不依赖开发者的checkout。

## 分类、筛选与兼容

- `assets/taxonomy-data.js` 维护原集合的分类与技法/触发元数据；外部组件分类在 `scripts/motion-components/catalog.mjs`。每项一条合法路径，当前最多三级；`pack`、`no`、`ref`、`codeUrl`属于来源/渲染契约，不通过重命名pack改分类。
- 按主要交付对象或完整功能用途分类。通用运动原则归图形/运动基础，真实字段表归数据/数据表；卡片演示外壳不决定组件归属。当前Slider归表单/选择与数值，Border Beam归图形/形状线条粒子，Gooey归导航/菜单，Metal FX归按钮。
- 当前仅分类和搜索参与过滤，无来源、技法或触发筛选面板。技法、触发元数据继续供搜索与详情使用；不把预览宿主的自动演示误记为组件触发行为。词表当前含42种技法和8种触发方式，可搜索别名。
- URL用 `category=text/headlines&q=...`；刷新和历史导航恢复分类/搜索，父分类包含后代。旧 `source`、`pack`、`motion`、`trigger` 参数忽略并清理，保留其他参数及详情hash。没有category即“全部”：搜索结果进入单一连续网格，不显示分类标题或分类分隔；七种排序在整个结果中生效。点击具体分类时继续显示该分类标题和原子分类筛选。点击全部只清除分类，保留搜索词、排序和随机种子；详情导航跟随实际结果顺序。
- adapter生成 `pack--slug` 深链，内部ID保留旧数字链接解析。卡片选择按钮、详情选择按钮和底部已选栏已移除，不读取旧选择记录。

## 七种卡片排序

[排序 spec](../../../docs/wukong-code-project/specs/2026-11-03-0913-motion-card-sorting-design.md) 已由 grilling 共识确认。[实施与验证记录](../../../docs/wukong-code-project/plans/2026-11-03-0913-motion-card-sorting.md) 保留本次证据。

“全部”展示规则现由用户随后确认的 [无分组spec](../../../docs/wukong-code-project/specs/2026-11-03-1118-motion-all-ungrouped-design.md) 覆盖；旧spec的分类内排序约束不再适用于全部视图，原记录保留。

- 搜索旁的排序菜单提供英文名称 A–Z/Z–A、最近添加、最早添加、最近更新、随机排列、热门优先。`assets/sort-menu.js` 保留原生select作为值/change契约和增强失败回退，以页面自有combobox/listbox统一按钮、面板、字体、圆角、边框和黑底反白选中态；`applySort()` 同步当前值。支持方向键/Home/End、前缀定位、确认/取消、Tab离开和外部点击关闭，选中当前项不触发额外change。面板按视口边界限宽和滚动。全部视图全局排序，具体分类显示当前范围内排序的结果；搜索结果和详情前后导航使用同一顺序。同时间/同热度以英文名 A–Z、ref 排定。
- `sort=name-asc|name-desc|added-desc|added-asc|updated-desc|random|popular`，默认 A–Z 从 URL 省略。随机使用 `seed` 固定本轮顺序；重排按钮生成新种子，筛选、详情、刷新、分享不重新洗牌。非法排序回默认，非法随机种子重新生成；离开随机清理 seed。仅本页的语言链接额外携带 sort/seed，其余查询/详情沿用原有语言切换行为。
- `assets/sorting.js`只比较数据，`site.js`维护完整order和筛选结果，再按当前渲染批次移动/补建卡片。空分类路径用全局`tiles-all`列表，分类section/list保留ID；具体分类用原列表。筛选外直链沿完整排序导航。支持`Element.moveBefore`时复用已有iframe上下文；较旧浏览器用`insertBefore`，被移动iframe可能由浏览器重新加载。卡片/预览节点标识、暂停与减少动态状态保留。
- `scripts/motion-sorting/history.json` 是时间记录来源；`npm run build:motion-sorting` 生成 `assets/chronology.js`，生产 prebuild 会执行。记录覆盖整个实际目录，缺失、重复、悬空或逆序时间报错，不能用构建时间补齐。
- 历史首次收录及实质更新按真实 Git 记录回填，同批共享时间；不代表上游创作或生产上线时刻。效果、参数、提示词、参考代码、重要说明变化算更新，错字、格式和普通站点样式不算。详细逐提交证据、排除依据、后续维护见 [时间证据](../../../scripts/motion-sorting/chronology-history.md)。
- 新项首次提交前，向 additions 追加 `basis:"reviewed-local-record"`、`commit:null`、真实 dated spec 的 `record` 路径、实际审查收录 UTC ISO `at`（毫秒 `.000Z`）、summary、files、refs；不得编造尚不存在的自引用提交 SHA。之后保留该审查时间，实质变更向 updates 追加记录，不改原 addedAt。云端只额外允许修改这个 history.json，生成器和热门汇总逻辑继续受保护。

## 热门数据与冷启动

`assets/popularity.js` 仅在正式域名、实际复制成功后上报 Umami `motion-copy` 事件，属性为 `{ref,kind:'prompt'|'code'}`。按北京时间自然日，同浏览器同卡片两种复制各计一次，三语共享 ref 和本地去重记录；Web Locks 可用时协调多标签页，存储不可用回退内存。该去重不是抵抗主动清除存储或伪造请求的防刷系统。

热门排名合计近30天的成功复制事件，每小时由服务端鉴权汇总为 `/motion-prompt/popularity.json`。浏览器不接触凭据、访客明细或 Umami 报表接口，只消费 `{version:1,generatedAt,windowDays:30,scores:{ref:整数}}`。正式快照由真实汇总时间生成；尚未启用统计时，仓库中的引导文件为 `generatedAt:null,scores:{}`，页面显示“统计积累中”并按名称排列。无法加载、过期两小时或非法数据明确回退；请求超过五秒中止。排名到达只更新列表和前后导航，不重建打开的阅读内容。

Umami 3.3.1 公共 track API 内部会吞掉部分网络错误，完成 Promise 仅表示已尝试发送。显式拒绝、脚本未就绪可在下一次复制时重试；被内部吞掉的失败不保证送达，沿用现有统计的最佳努力语义，不影响复制反馈。历史卡片没有旧复制记录，不回填猜测热度。

部署、小时任务、独立于静态发布的数据目录、失败保留上次有效快照及回滚操作见 [热门榜运维指南](../../../deploy/motion-popularity/OPERATIONS.md)。配置和本地夹具测试通过不等于线上采集或定时任务已启用；启用与部署须按对应授权执行。

## 渲染与视觉边界

- 原集合使用Canvas，Lucian和外部组件使用DOM iframe。`assets/playback.js`负责动画请求合并、隐藏页取消和后台恢复时间；`assets/site.js`负责图库/详情状态、可见性、绘制、加载及历史导航，`syncPreviews()`统一同步两类预览。
- `assets/lucian.js`负责iframe挂载和播放消息，优先使用条目 `previewUrl`，兼容Lucian默认路径。隐藏、筛除或打开详情时卸载相应卡片预览；DOM视图不维持无用的父Canvas循环。资源/字体就绪、详情resize须使暂停画面重绘。
- DOM预览使用 `sandbox="allow-scripts"`，没有same-origin权限。当前外部React组件打包为经典IIFE，Inter字体内嵌到预览CSS，解决不透明origin加载问题。预览资源本地托管，详情 `interactive=1`允许真实操作，卡片可自动演示，沿用 `lucian/clock.js` 冻结时钟和减少动态消息。
- Metal FX减少动态时显示普通按钮，无WebGL2时使用上游fallback。VoiceBeam沿用上游默认 `__VOICE_SURFACE__=false`（IIFE及导出Vite配置一致），不启用未发布surface外观；减少动态时显示可读的模拟强度。其他组件按真实能力提供交互或观看参考，静态风格不要求等待播放。
- 唯一图库skin是 `src/styles/ds/skins/motion-prompt-landing.css`：使用站点token和页面作用域，不导入上游reset。预览保持16:9直角，控件和弹窗用站点圆角token。语言由本地化路由和共享页头管理，无第二套localStorage语言/主题状态。

## 目录、复制与来源展示

`assets/catalog.js`、`lucian-catalog.js`、`components-catalog.js`目前是构建期原始输入；`gallery-data.js`复用`adapter.js`完成语言别名、代码URL和指南适配。浏览器改为加载轻量索引，`adapter.js`对已准备目录只注册原提示词生成器。外部组件完整详情仍含`source`、`previewUrl`、`codeUrl`、`runtime`、`parameters`、`license`及对应演示，按需详情不会改变导出的内容契约。

全部条目通过独立 `provenance` 提供来源仓库、锁定版本URL、许可说明和本地全文链接；`site.js`将其放在 `#d-body` 最后一个元素 `#d-source`，位于说明和复制区域之后。`source`仍控制新增组件专用提示词，不能给旧条目补同名字段而改变其提示词分支。

外部组件复制代码由命名文件组成，目标是还原Vite工程，包含源码、CSS、实际参数、依赖、别名配置和许可；安装及运行方式在导出文本中。第二批5份导出工程已在独立临时目录安装、构建通过；现在提供独立重建命令，尚未接入持续CI，见下文和待办。提示词采用当前路由语言，给出对应函数、参数、安装依赖、版本和本地预览/代码链接；不将iframe作为产品集成方案。

许可产物保留来源全文、Inter许可及实际打包npm依赖许可；Metal FX同时含Paper Design shader的Apache全文与NOTICE。`react-remove-scroll-bar`缺失的npm包许可由vendor下带来源记录的固定版本许可补齐，不依赖运行时联网。

### 文本直链编码

`text-encoding.js` 为开发服务器的 `/motion-prompt/**/*.txt` 响应声明 `text/plain; charset=utf-8`，覆盖参考代码、原始代码和许可证直链。Astro当前静态preview不加载用户Vite插件，因此构建完成钩子还会幂等地为 `dist/motion-prompt/` 下的 `.txt` 添加UTF-8 BOM，使缺少charset的静态服务器也能正确显示中文、韩文和标点；`public/`源文件及生成模板不变。详情复制使用 `fetch().text()`，会自动去除BOM，复制内容不变。浏览器若仍显示旧缓存，需强制刷新一次。

生产Nginx的现有 `location /` 已在仓库配置中增加 `charset utf-8`，应用步骤见 [部署指南§1.1](../../../docs/deploy.md#11-安装--重装-nginx-配置)。用户已授权正常发布，实际安装、运行验证及线上结论见 [issue #84](https://github.com/wukongnotnull/waytoai-pro/issues/84)的追加记录。专项回归：`npx vitest run src/site/motion-prompt/text-encoding.test.js`，覆盖真实Astro dev/preview、文本内容、重复构建、HEAD/ETag/Range及非文本资源。

## 本地化、字体与详情结构

- `detail-translations.json`保存详情翻译，条目内 `source` 是英文内容指纹，供测试识别上游变化；它与运行时组件的 `source` 字段用途不同。英文原始数据和源码保留，详情说明与复制提示词采用路由语言，不调用在线翻译。
- `detail-guides.json`保存精编指南（当前简中L373），其他条目复用单列阅读结构；`detail-guide-ui.json`提供分语言章节与提示。指南按summary/use/ask/spec及已审标签生成，不将Canvas观看参考描述为可操作组件，不为没有多方案的条目增加选型表。
- `build-landing.js`只注入当前语言内容；详情正文680px、16:9预览、同排复制按钮。中文内容变化后运行 `python3 scripts/build-motion-detail-fonts.py`，生成输入包含详情翻译和生成组件目录，检查补充字体各字重覆盖；共享CJK内容变化时按需运行 `npm run fonts:subset`。补充字体只写页面自有字体，不修改共享字库。
- DOM定位保留已有运行时id。页头仅本页通过 `idPrefix: 'mp'`标识；`group-{slug}`、`tiles-{slug}`、`card-{ref}`、`preview-{ref}`、`title-{ref}`跨语言稳定，卡片保持单一整卡链接及Tab停靠点。
- `d-preview`更新名称和data-preview；Canvas用img语义，DOM用group保留交互。指南id为 `guide-{ref}-{key}`，保留标题关联。不为定位增加包裹层、toolbar或整表live region；涉及Codex Annotate命中时在实际选取界面验证。

## 验证步骤与环境

按改动范围分层验证；以下为当前命令，不表示本次文档整理已重新运行应用测试。

1. 修改/生成后运行 `npx vitest run src/site/motion-prompt`，覆盖目录、分类、本地化、导航、调度、来源展示和复制契约。
   排序/时间/热门专项还包括 `npx vitest run scripts/motion-sorting src/site/motion-prompt/sorting.test.js src/site/motion-prompt/popularity.test.js`；用 `node scripts/motion-sorting/build-chronology.mjs --check` 检查生成资源。
2. 运行 `npm test`。资源紧张时改为 `npx vitest run --maxWorkers=2` 加 `npm run test:blockhoops`，两步合起来覆盖全套测试；与生产构建串行，避免争用资源导致超时。
3. 运行 `npm run build`，然后 `node scripts/assert-i18n-dist.mjs`，检查退出码与失败数。构建自动执行组件生成；`prebuild`还包含Qnoto下载同步，依赖gh CLI/API。组件生成需要Python fontTools/brotli和已安装的npm依赖，外部环境故障需分别记录归因。
4. 浏览器逐项检查新增/升级效果及适用的三语、桌面/手机、键盘、复制、暂停、减少动态、离屏与失败回退；抽查旧Canvas/DOM代表项。共享分类、渲染、复制或署名变化时扩大回归，检查URL恢复和详情末尾署名，保存截图。
   排序浏览器回归：构建后启动 `npx astro preview --host 127.0.0.1 --port 4326`，在浏览器访问已获授权时执行 `node scripts/motion-sorting/browser.mjs`；默认写入 `docs/wukong-code/qa/motion-prompt/all-ungrouped-20261103/`，保留旧排序证据。包含三语桌面/320px手机、全部七种全局排序、具体分类/子分类、搜索与历史恢复、真实Tab顺序、语言切换、复制/详情、热门数据及失败回退；检查跨容器可见iframe上下文、降级重载、暂停/减少动态和离屏释放。
5. 新增或修改导出模板按AGENTS要求实际还原、安装并构建参考工程；使用`node scripts/motion-automation/rebuild-reference.mjs <refs...>`，不能以已有文本测试通过替代实际安装构建。记录代表项及特殊依赖覆盖情况。
6. 检查完整变更/暂存区，包含新增文件；区分本站代码格式问题与保留上游文本中的空白。同步spec、验证记录和对应issue，按授权提交交付。

### 浏览器验证范围与执行提速

生产构建完成后，以本次开始时记录的Git基线生成范围计划（示例基线为`origin/main`）：

```sh
node scripts/motion-automation/validation-plan.mjs --base origin/main --output .audit/validation-plan.json
MOTION_VALIDATION_PLAN=.audit/validation-plan.json node scripts/motion-automation/daily.mjs --local
MOTION_VALIDATION_PLAN=.audit/validation-plan.json MOTION_LIVE_BASE=http://127.0.0.1:4338 node scripts/motion-automation/live.mjs
```

最后一条需要预先在4338启动当前构建的preview服务；线上验收将`MOTION_LIVE_BASE`设为`https://waytoai.cn`并使用单独输出目录。计划绑定生成时的相关输入，后续改了源码、目录或依赖须重新生成，不能沿用过期范围。静态契约、项目测试、构建、三语和字体检查始终全量执行，不受计划裁剪。

- 新增/修改条目完整浏览器验收，pack适配扩大到对应来源；共享渲染、分类、复制、署名、生成模板、依赖、验证执行器等变化扩大到全外部集合。仅文档改动仍保留各来源旧代表；旧Canvas/Lucian专项和减少动态专项继续保留。查看计划的原因与refs，确认新增项没有遗漏；新来源仍须补自己的交互和视觉终态检查，不能因通用预览通过就宣称完整验收。
- `daily.mjs`默认仍是20项×三语×1280/390×正常/初始减少动态/切换减少动态的360组合；同语言/尺寸/模式内复用图库上下文和缓存，每项确认新隔离iframe、条目标识、ready及初始motion状态，失败后重建上下文。默认`MOTION_DAILY_WORKERS=2`，允许1–3；`--cold`或`MOTION_DAILY_NAVIGATION=cold`保留逐项冷启动对照。无计划保持历史全量默认；`MOTION_DAILY_REFS`（slug或ref）和`MOTION_LIVE_REFS`（ref）用于定向复跑，不能与计划选择冲突或把局部结果当完整矩阵。
- `live.mjs`始终单路执行原生剪贴板写入。不要同时启动其他复制验收进程；非剪贴板检查最多2–3路。导航有界超时，先区分加载问题与产品断言失败；保留失败原始证据，再定向复跑，避免一个超时导致无变化全矩阵重跑。
- 发布前断言真实结果节点的尺寸、裁切、透明度、实际SVG描边/遮罩等终态；DOM存在、输入值变化或容器可见不能代替效果正确。D004实际描边、旧三项减少动态、角度渐变与遮罩显隐回归均须在本地及适用CI检查通过后再发布。
- JSON结果记录预期和实际组合数、每项/总墙钟耗时、上下文数、策略及并发。分别记录搜索/适配、本地验证、PR/main等待、线上验收和失败重试的开始/结束时间，不把并行子任务时长相加。CI仍保留PR/main门禁，本次优化不豁免任何保护规则。

已有通过证据仅在源码/生成产物、模板、依赖及锁文件、检查版本和构建环境指纹均相同、适用范围明确且原始日志可查时复用；输入变化后重新检查受影响范围。新建或修改模板、特殊依赖及独立构建路径仍须从导出文件在临时目录实际安装构建。本文规定证据复用条件，不代表已实现跨环境缓存或自动豁免CI。当前实现与实测结果见[提速spec](../../../docs/wukong-code-project/specs/2026-11-03-1035-motion-validation-performance-design.md)及[验证记录](../../../docs/wukong-code-project/plans/2026-11-03-1035-motion-validation-performance.md)。

## 已知实现缺口与后续待办

以下缺口尚未实现；已完成的输入锁定与Git对象导入校验见前文。长期规则的要求不等于当前全部已有的能力。

| 待办 | 当前证据 | 后续验收方向 |
| --- | --- | --- |
| 许可和来源测试支持实际类型 | 全量provenance测试强制MIT文本、GitHub URL及40位SHA | 按真实来源版本及许可清单验证，支持合法非MIT来源；未知或不兼容时拒绝收录 |
| 解耦来源导入与生成 | importer按锁顺序接收五个位置参数，组件、许可、样式适配仍有来源分支；builder仍有来源主题/许可/别名与依赖分支 | 按来源配置扩展，新增条目无需复制整段来源专用逻辑；不破坏已有产物 |
| 补齐可追溯清单 | 输入锁已有repo/ref、快照范围及Inter许可来源/摘要；逐项实际导入文件、版权和依赖许可仍散落于脚本和产物 | 关联记录覆盖逐项导入范围、适配、版权与第三方许可 |
| 将工程重建接入持续CI | 已有`node scripts/motion-automation/rebuild-reference.mjs <refs...>`，本批五来源代表独立安装构建通过；尚未自动接入CI | 按共享模板及特殊构建路径持续验证，不能以文本测试代替实际构建 |

来源计数、全量条目数和生成日志已按samples/目录计算，历史392项专项断言保留。后续优先完善参考工程持续自动重建检查，再将许可断言改为清单驱动。上述事项继续在 [GitHub #68](https://github.com/wukongnotnull/waytoai-pro/issues/68) 跟踪。

## 每日云端整合

GitHub Actions + Codex执行入口、权限分工、试跑/调度门禁及故障处理见 [云端运行指南](../../../docs/motion-cloud-automation.md)。云端每次读取本页与AGENTS最新规则；不依赖本机文件、浏览器会话或外部本地skill。首次完整云端试跑成功后才停用本机任务。


## 生产CSP与验收

权威配置`deploy/nginx/waytoai-pro.conf`仅在三语图库父页允许Lucian与components两个预览目录，内嵌Inter的`data:`字体仅限components预览HTML；其他页面/资源继续禁止iframe且字体仅self。保持原有allow-scripts沙箱。更新配置需按`docs/deploy.md`备份安装、nginx -t后reload，静态部署不会自动安装它。部署smoke已增加策略范围精确检查，但仍必须逐项检查实际线上预览、交互和字体；修复验证见[记录](../../../docs/wukong-code-project/plans/2026-11-02-2215-motion-csp.md)。本次实现与实际安装/线上验收状态分开记录，未验收不得标记成功。

完整实际浏览器命令：`node scripts/motion-automation/live.mjs`（默认生产站）；逐项覆盖当前外部目录×三语×1280/390、字体实际加载、交互、真实Clipboard API写入、暂停/减少动态和末尾来源，并抽查旧Canvas/Lucian。截图和JSON结果在`.audit/live-previews/`，仅本地调试可用`MOTION_LIVE_BASE`指向preview服务；验收记录必须区分本地与生产。


## 本机每日跨库批次：20项（2026-11-02）

相对407项基线新增20项（Magic UI 13、Motion Primitives 7），目录427项/35外部组件；旧文件拖放区V005、CSP恢复、字体和播放器修复不计新增。源码锁、实际导入文件和适配记录已落地；正式验收和发布最终状态见[实施记录](../../../docs/wukong-code-project/plans/2026-11-02-2235-motion-multi-repository.md)，不要把构建成功等同于线上验收。全部候选差异及暂缓理由见[检索记录](../../../docs/wukong-code-project/plans/2026-11-02-2235-motion-source-discovery.md)与[spec](../../../docs/wukong-code-project/specs/2026-11-02-2235-motion-multi-repository-design.md)。

| ID / 深链 | 新增效果 | 既有用途分类 |
| --- | --- | --- |
| M001 / `magicui--glyph-matrix` | 独立突变字符矩阵 | 图形与装饰/背景与氛围 |
| M002 / `magicui--flickering-grid` | 随机闪烁方格背景 | 图形与装饰/背景与氛围 |
| M003 / `magicui--light-rays` | 顶部摆动体积光束 | 图形与装饰/背景与氛围 |
| M004 / `magicui--warp-background` | 四壁透视流光隧道 | 图形与装饰/背景与氛围 |
| M005 / `magicui--meteors` | 可转向斜行流星雨 | 图形与装饰/背景与氛围 |
| M006 / `magicui--line-shadow-text` | 流动斜线字影 | 文字与排版/标题与字形 |
| M007 / `magicui--interactive-hover-button` | 圆点铺底箭头按钮 | 按钮与操作/按钮 |
| M008 / `magicui--animated-circular-progress-bar` | 间隙双弧百分比仪表 | 浮层与消息/状态反馈 |
| M009 / `magicui--file-tree` | 层级文件夹展开树 | 导航与定位/菜单与入口 |
| M010 / `magicui--animated-subscribe-button` | 双向标签订阅按钮 | 按钮与操作/按钮 |
| M011 / `magicui--cool-mode` | 按住持续重力喷粒按钮 | 按钮与操作/按钮 |
| M012 / `magicui--sparkles-text` | 文字四角星闪烁 | 文字与排版/标题与字形 |
| M013 / `magicui--retro-grid` | 向前流动透视地平面 | 图形与装饰/背景与氛围 |
| P001 / `primitives--text-morph` | 共同字母共享位置变形 | 文字与排版/标题与字形 |
| P002 / `primitives--sliding-number` | 逐位弹簧滚动数值 | 数据与图表/数字与指标 |
| P003 / `primitives--toolbar-dynamic` | 工具栏横向扩展搜索 | 导航与定位/菜单与入口 |
| P004 / `primitives--toolbar-expandable` | 工具栏上展自适应面板 | 导航与定位/菜单与入口 |
| P005 / `primitives--morphing-popover` | 触发器同位变形浮层 | 浮层与消息/面板与对话框 |
| P006 / `primitives--progressive-blur` | 分层渐进模糊遮罩 | 图片、视频与媒体/图片与画廊 |
| P007 / `primitives--text-shimmer-wave` | 逐字景深微光波 | 文字与排版/标题与字形 |

- Magic UI锁定`cb679056c9a8dd92598fee0299ba1af14ec1482f`，Motion Primitives锁定`120f64f6ca60348e251f929e9c81f11ccbe45eda`；均为MIT但按实际版权保留原文，不推测Magic UI年份。原三库不升级。
- `imported-files.json`记录原始和适配后的SHA-256，导入仍从Git blob快照，cn只保留组件工具实现，样式仅抽取必要关键帧。新增依赖在package-lock，工程按来源选择实际依赖；所有内嵌Inter工程附OFL许可。
- 演示容器、参数控件、手机布局、焦点/Escape补充、减少动态静态状态为本站适配。Progressive Blur本体为渐进模糊层，显隐按钮为本站动画适配；不将它写成上游自带互动。光束使用暗色容器保留screen混合对比。Canvas能力缺失保留可读背景/参数，RetroGrid沿用上游CSS后备。
- `frame.js`仅记录并恢复自身暂停的WAAPI动画，避免快速切换/减少动态后停在透明初帧；保留父级暂停及组件主动暂停。此次共享播放器变化需全35组件回归，不能只测新增20项。
- 新增生命周期命令`node scripts/motion-automation/extra-lifecycle.mjs`验证20项真实像素/时钟暂停、减少动态可操作、筛选及实际滚动卸载、3个能力降级及触摸按钮。与`live.mjs`一样默认生产站；本地设置`MOTION_LIVE_BASE`，输出路径可显式区分，禁止把本地截图当线上证据。


## 本轮生产验收阻塞（2026-11-02T23:59:06.902208+08:00，本地续记）

PR #77已合并，main `766358469130604aa0b8f8501848752f3865bdf1` 经CI/CD部署；线上物理目录427项/35外部组件包含本批20项。**这20项尚未通过最终生产验收，本轮未达到至少20项正式新增验收目标，不能把目录数量当成正式完成数量。** 此处记录在发现失败后本地保存，尚未再次提交/发布；最新线上结论也同步到[issue #68](https://github.com/wukongnotnull/waytoai-pro/issues/68)。

- 减少动态真实截图与几何检查确认3项失败：P003 `toolbar-dynamic` 展开后仍98px而非300px，搜索框被挤窄；P004 `toolbar-expandable` 内容容器高度0，文字虽在DOM且opacity1仍被裁切；P006 `progressive-blur` 点击Reveal后8层opacity仍全1，没有解除遮罩。先前生命周期检查只验证元素存在/输入值，没有验证可见终态，不能据其20条pass日志宣称减少动态完整通过。
- 生产正常交互完整复跑197/210组合通过后，M008繁中390参考代码复制遭浏览器 `Write permission denied`，原生后备复制也返回false；所有对应代码请求HTTP200、document.hasFocus=true。该权限阻塞与上述3项产品回归分开记录，不降低权限策略或伪造复制成功。首次旧Dropdown复制等待超时，后6组专项真实写入通过，原始失败保留。
- PR/main CI、1141 Vitest+97 Node、生产构建/i18n、5份参考工程、本地210组、生产smoke均通过，不能覆盖生产减少动态行为失败。生产20项时钟/像素冻结、过滤/离屏及3能力降级/触摸检查通过，但更严格的减少动态交互检查失败。
- 已停止本轮一切后续发布动作，保留当前部署和本地成果，没有再部署相同产物。下一步先补有效可见区域/容器尺寸/遮罩真实终态失败回归，再为3项实现减少动态即时状态，完成全量本地及生产复验后才能重新认定达标。

诊断与截图：隔离工作区`.audit/twenty-production-reduced-diagnostic/`、`twenty-reduced-final-failures.log`、`twenty-production-final-previews/copy-failure.json/png`。完整本地与生产日志分开保存；最终状态见[实施记录](../../../docs/wukong-code-project/plans/2026-11-02-2235-motion-multi-repository.md)。


## 减少动态修复与完整复验（2026-11-03）

用户已明确授权继续上轮失败后的修复/完整复验发布。上文生产失败为历史记录，未被删除；本节修复不新增条目、不升级上游、依赖或输入锁，也不修改全局时钟/原生动画暂停守卫及服务器策略。

- P003/P004宿主用现有`usePreviewMotion`输出本站`data-reduced`，隔离CSS按实际打开状态直接提供搜索98/300px宽度、自然内容高度及可见文字；四工具的同键/外点/Escape关闭也即时生效，不等待被冻结的退出动画。P006输出遮罩开关状态，使减少动态下8层直接到达0/1透明度，保留原mask与backdropFilter。独立参考工程同样生效，不依赖图库html上的状态。
- 原生代码复制现在在点击处理器内立即启动`clipboard.write(ClipboardItem)`，将同一代码缓存Promise转换为text/plain Blob，避免等慢网络后才发起写入。提示词复制不变，旧API及真实失败后备保留，不读取剪贴板，不放宽Permissions-Policy。故障注入实测延迟6秒提供数据仍可完成真实原生写入；正常生产验收不拦截响应。
- 新持续命令：`node scripts/motion-automation/reduced.mjs --local`，三语×双尺寸×首次reduce/动态切换共36组，检查真实几何与所有裁切祖先的可见交集、关闭/重开、8层终态；`node scripts/motion-automation/copy-slow.mjs --local`检查6组慢资源复制。省略`--local`默认直连生产（慢复制命令明确属于故障注入，不能代替未改响应的live验收）。现有CI浏览器阶段新增这两项并保存截图产物。
- `live.mjs`与`extra-lifecycle.mjs`复用严格减少动态检查；`live.mjs`观察实际writeText/write成功结果，新增旧Canvas/Lucian三语双尺寸12组完整复制，保持生产read权限限制。

本地1144 Vitest+97 Node、46页/2050文件构建+i18n、严格36组、慢复制6组、本地210组+12旧集合复制、20项生命周期与3降级/touch通过。五来源代表及三修复项共7工程独立安装构建，修复3工程在脱离图库的双尺寸浏览器也通过；手机修复截图已实际查看。PR/CI/部署和最终生产结果以[实施记录](../../../docs/wukong-code-project/plans/2026-11-03-0007-motion-reduced-fix.md)及[issue #68](https://github.com/wukongnotnull/waytoai-pro/issues/68)的后续记录为准，不能以本地通过先称线上恢复。


## 每日跨仓库批次（2026-11-03）

基线main bbc802d：PR77/78原20项已最终生产验收，总427项/35外部组件。历史失败和修复记录保留，不能把下述新20项与原批次重复计数。本批生成目录为447项/55外部组件，**正式新增计数和真实发布结果由[issue #68](https://github.com/wukongnotnull/waytoai-pro/issues/68)的最终验收记录确认；仅生成目录不能计数**。

本轮设计见[spec](../../../docs/wukong-code-project/specs/2026-11-03-motion-daily-design.md)，六仓库检索/20项逐项去重/实施和验证见[计划](../../../docs/wukong-code-project/plans/2026-11-03-motion-daily.md)。Movin18项与Fancy2项各按实际许可保存，旧五来源版本未变。新来源均经同一原始Git快照校验，`imported-files.json`保留每份原始与适配摘要。导入器现在按输入锁的来源顺序接收七个checkout。

- Movin：`raza-ahmed/movin-components@1f39ba4f4debacdbede03d66897f5b11fe241ce9`，**MIT-0（MIT No Attribution）**，本地全文`/motion-prompt/components/licenses/movin.txt`；D001–D018依次histogram/convert/natural-date/domain/strength/code-slots/date-range/dial-time/xy-pad/calc/scrub/angle/redact/chips/match/query/combination/haiku。
- Fancy：`danielpetho/fancy@f9f62c61207b2dd3210476dd98af3c9a5be24094`，MIT ©2024 Daniel Petho，本地全文`/motion-prompt/components/licenses/fancy.txt`；Y001 elastic-line、Y002 screensaver。只导入两组件及三hooks/cn，不导入网站、外部字体或物理引擎。
- 三语名称/规格/介绍/用途/提示词、真实本地可操作预览和命名参考工程均由源码生成，保留既有分类及末尾来源许可；不增加来源筛选。价格分布等选择组件在forms/selection，其他输入在forms/fields；弹性线在graphics/shapes，边界反弹在graphics/basics。
- 本站适配：独立滚动演示容器与手机布局；俳句印章留出空间；histogram减少动态即时总数；chips每次编辑读取当前减少动态，避免冻结退出回调；XY Pad保留双轴原生操作，减少动态或无Canvas时由同一数值状态定位DOM圆点；Fancy减少动态保留静态形态和参数控件。导出工程含相同适配与Inter OFL。
- 新命令`node scripts/motion-automation/daily.mjs --local`：20×三语×双尺寸×正常/初始reduce/动态reduce=360组真实交互及可见终态，加入既有CI。省略--local默认生产。`daily-lifecycle.mjs`检查像素/时钟暂停、过滤/真实离屏卸载、Canvas能力缺失与原生触摸；生产/本地输出必须用不同目录。普通`live.mjs`已覆盖新来源正常交互及真实原生复制。
- 构建器识别共享node_modules安装中实际打包路径，完整保留第三方许可证；回归检查react/react-dom许可文本，不能只保留来源许可。参考工程独立安装构建与实际Git blob摘要比较另有记录。

日期解析和俳句音节估算仅英语；日历固定2026年11月；redact只遮盖视觉，原文仍在DOM；combination任意三值可打开，无鉴权能力。上述限制同时写入三语用途。暂停测试保留首次失败诊断；query截图边缘9像素出现最大1RGB级的合成舍入差，几何/计算样式/动画/时钟均不变，单独记录此量化边界（其他条目仍逐字节相等）。最终验收与线上结果以issue #68后续记录为准。

### 本批最终验收未达标与本地修复（2026-11-03）

PR79/main5c79ef5的CI/CD、smoke与127组件资产+9字体资产字节核对通过，物理20项已部署；追加真实SVG终态检查发现D004域名补全减少动态下确认勾号不绘制：正常6组通过、reduce12组失败。旧360组合仅检查SVG尺寸，未覆盖描边墨迹，不能据其通过认定20正式达标。**本轮正式合格19项，D004暂缓，缺1项；批次未完成。**

已按失败停发规则停止后续发布。仅在本地分支准备两条CSS静态终态规则及持续stroke断言，本地18组/全量测试/构建/独立参考工程通过，尚未推送或部署。真实线上仍是未修复版本，不把本地结果当生产恢复。后续优先续作该修复，不重复导入本批20项；修复不增加卡片数。详见[修复spec](../../../docs/wukong-code-project/specs/2026-11-03-motion-domain-reduced-design.md)、[验证与发布边界](../../../docs/wukong-code-project/plans/2026-11-03-motion-domain-reduced.md)及[issue #68](https://github.com/wukongnotnull/waytoai-pro/issues/68)。

### D004续发授权与验收入口

用户已明确授权“续发修复并复验 D004”，因此继续已准备的两条隔离CSS与真实描边终态门禁；上节19项/停发为历史失败状态，最终修复CI、部署与生产验收结果以[修复验证记录](../../../docs/wukong-code-project/plans/2026-11-03-motion-domain-reduced.md)和[issue #68](https://github.com/wukongnotnull/waytoai-pro/issues/68)后续记录为准。物理目录仍447项，不把修复计为新增。


## 手动完整批次与提速接续（2026-11-03 11:01）

本轮从不可变main544babc（含PR82排序）接续performance现有成果，未重复导入PR79/D004已验收20项。提速spec89aea0c/实现0417299及普通合并b4bd6b7保留独立边界；新执行器本地可用不等于已正式启用，须经PR/main必要CI、既有部署及适用生产验收，并确认后续本地任务实际使用已验证版本。07:00原调度不变。完整墙钟自2026-11-03T03:01:40Z计，首次接续/合入/切换成本单列；历史90m42s/109m28s仅观察参考，后者含D004诊断修复，不能用本地720/360耗时替代整轮或无等价条件计算固定收益。

- 新来源Kokonut `kokonut-labs/kokonutui@4d497b7b03f02ffd07225e638c0b9ace3f892dbb`，MIT ©2025 kokonutUI，K001–K010：amount-pad、tip-selector、seat-map、spending-ring、save-button、ai-token-alternatives、ai-diff-review、ai-branches、slot-picker、location-picker。
- 新来源AffectUI `flohoeller/affectui@4b2703160b4f6851accf77f751c4d8c7fd6eb06f`，MIT ©2026 Florian Höller (adfects)，A001–A010：decision-inbox、email-draft、smart-recommendation、comment-thread、tool-call-card、message-actions、filter-menu、notification-stack、tips-panel、layer-stack。
- 旧七来源SHA及npm依赖锁保持；两新来源通过相同raw Git对象校验和逐文件原始/适配摘要。AffectUI上游本体仅React；本站完整参考工程仍携带共享宿主MotionConfig实际使用的motion，不能漏掉这条依赖。`reviewed-adaptations.json`精确匹配次数不符即拒绝导入，记录减少动态同步完成、焦点、文本离场清理、真实复制失败反馈和本地定位终态。正常模式保留原交互；仅本地固定数据，无AI/支付/邮件/地图服务、模型、远图或新字体。金额、座位、预约和决策均为本地演示回调。
- 三语内容、既有用途分类、真实隔离预览、命名工程、参数和末尾来源/完整MIT+Inter OFL对应同一实现。条目不得按卡片外壳或库名分类；所有路径先经实际taxonomy tree校验，非法路径会阻止父图库初始化而不是静默落入别类。新20项的实际首次本地审查时间以dated spec的reviewed-local-record记录，非上游发布时间。
- 页脚现在在构建时从实际正式samples和输入锁推导准确owner/repo及GitHub链接，保留原Motion Prompt/Lucian、去重同仓库，锁中未使用的候选排除，三语同清单；详情尾部来源/许可仍独立保留。Animate UI实际Commons Clause限制完整组件再分发，未收录也不列页脚。
- validation-plan/daily/live支持两新pack并拒绝未知未实现handler、过期计划或合法子集篡改。共享执行器/生成模板/页脚变更触发全外部集合：当前计划应为75 browser refs×三语双尺寸450及旧12，daily40 refs×三语双尺寸三模式720；逐项新iframe/identity/ready/初始motion与实际视觉终态仍完整。默认2worker、最多3非复制，Clipboard唯一单流。生命周期同样覆盖新pack的真实屏内暂停、像素/时钟、关闭/过滤/恢复及离屏Frame断连。

设计及精确20项/六库检索/最近条目差异/失败修复/验证和耗时见[本轮spec](../../../docs/wukong-code-project/specs/2026-11-03-1101-motion-manual-daily-design.md)与[实施记录](../../../docs/wukong-code-project/plans/2026-11-03-1101-motion-manual-daily.md)。当前本地生成与TDD、生产构建不能代替线上验收；最终正式新增数量、提速正式启用边界及部署结论按[issue #68](https://github.com/wukongnotnull/waytoai-pro/issues/68)后续最终记录确认，保留全部历史失败。

### 同轮CI暴露的真实终态修复

第二轮CI41583885364的720组中有13组失败，本地通过不能代替该结果。定位器固定288px地图在手机短iframe中被裁切，已通过精确审查适配将map按钮高度限定为`clamp(72px, calc(100dvh - 96px), 288px)`；继续使用上游clientWidth/Height及ResizeObserver计算投影，不改世界坐标/吸附算法、不放宽裁切容差。会话分支已有轨道绘制中切reduce时目标未变，不会自动瞬达；新增仅Rail、仅reduce的完整线条/节点CSS，静态节点恢复本征尺寸，正常模式保留原hover1.45，点击/键盘分支选择保留。

真实早/中途native MQL+冻结时钟回归与短/长viewport resize均先红后绿；原始CI13张失败图和所有重试保留。当前参考工程已从新产物重新独立安装构建，完整本地/必要CI/生产结果继续以本轮实施记录和issue68最终记录为准，不能将修复准备状态计为正式20项达标。

### 邮件编辑的原生选区适配

后续CI只余Email编辑正文前缀问题，已真实复现迟到的RAF将原生全选改为末尾并导致追加。审查适配将初始焦点/尾部光标移至独立`useLayoutEffect([editing])`，不在body变化时重置；真实原生输入、任意光标、Escape重进、冻结/减少动态下发送及双撤销回归先红后绿。仅A002刷新实际修复更新时间，首次收录和其他条目日期保留。必要CI和生产结果仍以issue68最终记录为准。


## 优化流程完整轮（2026-11-03 18:16）

用户明确要求立即跑一轮优化后的任务，正式新增至少20项并实测整轮耗时。起始2026-11-03T10:16:42Z，起始不可变main3f8e925；冻结前以普通merge接入同期main0222e4b（PR90加载/缓存），该主线合入不计新增。基线467/75外部已验收；新20仍须最终门禁与真实生产验收，生成487/95不等于批次成功。

- SmoothUI10：`educlopez/smoothui@bc49c8cf58607b94a4bb07c0cc54d613c3edacbd`，MIT ©2024 Eduardo Calvo，S001–010：pinned-list、duration-picker、emoji-reaction、vector-editor-toolbar、wallet-card、dither-chart、contribution-graph、book、music-toggle、swap-panel。
- Animata10：`codse/animata@25c27e5a874c60a56dcc1609df3b2c4f5f8456f8`，MIT ©Animata（不猜年份），N001–010：water-tracker、survey-card、reminder-scheduler、calendar-widget、score-card、team-clock、gooey-tabs、sibling-focus-nav、ring-chart、boids-ecosystem。
- 旧9源完整锁及npm依赖锁保持；新源各14原始文件，仍由Git对象快照导入并记录原始/适配摘要及精确替换次数。新两源全部闭包使用现有依赖、本地Inter/OFL及内联样本，没有新图片/字体CDN。音乐仅本地视觉/seek控件，不播放音频；交换面板仅本地固定报价，无钱包/交易；日历为固定2026年11月30天样例，团队时钟是相对小时差，不承诺IANA时区。
- 新源先做定向TDD与cn×双宽×三模式预检，修复可见终态、真实输入间隔、日期/分类、状态保留和短预览裁切；原失败保留。稳定后冻结输入，再按起始base生成验证计划执行完整最终门禁。共享模板/执行器/加载变化要求95外部全回归：计划570正常交互/原生复制+旧12，60个daily来源×18组合=1080，保留历史集合专项；单剪贴板流、非复制默认2worker不变。
- 新增通用验收入口 `scripts/motion-automation/supplemental.mjs`（mobile/footer/sort/HTTP/native touch，真实hold需明确case），以及 `new-capabilities.mjs`（新两Canvas组件真实能力缺失/减少动态，不能替代正常绘制检查）。正常站点响应、权限和沙箱不改；输出需标明本地/生产并保留原失败。
- Node22 CI总预算由15至20分钟，仅容纳720→1080扩大后的必验矩阵；单case等待、真实断言、步骤和Node20/部署预算不变。比较必须包含搜索、全部返工、等待、CI/CD、生产与清理的完整墙钟；上轮4h58m11s仅观察参考，不能拿局部矩阵宣称整轮收益。

详细清单/最近旧ref差异与排除原因见[本轮spec](../../../docs/wukong-code-project/specs/2026-11-03-1816-motion-optimized-round-design.md)、[Smooth检索](../../../docs/wukong-code-project/plans/2026-11-03-1816-motion-source-discovery-smoothui.md)、[Animata检索](../../../docs/wukong-code-project/plans/2026-11-03-1816-motion-source-discovery-animata.md)及[实施/验证记录](../../../docs/wukong-code-project/plans/2026-11-03-1816-motion-optimized-round.md)。提交/CI/正式新增数/真实部署和完整墙钟以这些记录与[issue68](https://github.com/wukongnotnull/waytoai-pro/issues/68)最终验收为准，未验收不计成功。

### 2026-11-03 原生动画时间轴校准与静态退出修复

共享预览时钟对外部Motion驱动提供`MP_PREVIEW_CLOCK.toNativeTime`，仅组件frame安装该clock时，将有限虚拟开始时间映射到原生document.timeline；独立参考组件不接入iframe时钟。修复真实加载/暂停偏移造成正常退出直接结束的问题，不更改原duration/easing或降低动态验收。clock/frame单测及真实0/400ms加载与暂停恢复已先RED→GREEN；严格5例必须捕获真实菜单中间paint。

改动`scripts/data/preview-clock.js`后，先用锁定Lucian源码执行上文`--runtime-only`更新200预览的内容版本URL，再运行组件生成和缓存定向测试，随后才冻结跑全量。不能仅重建组件而让旧Lucian文档继续引用旧clock摘要。全部浏览器验收与普通CI/部署结果记录于本轮spec、实施记录和issue68；生成487/95不等于本轮正式20项已发布。

同轮回归还揭示既有`kokonut--ai-token-alternatives`深层退出层在减少动态/暂停时残留，手机会遮挡返回按钮。只对该已关闭菜单切换空Presence边界，开放菜单保持节点和焦点，正常100ms退出保留；通过原raw Git锁和精确reviewed rule生成，不升级上游，也不计入新增20。该pack参考导出10份因此变化，实际重建其1个独立工程；另85导出/10源工程只有完整内容及环境指纹相同才复用。

本节记录实施时已核实的规则与局部证据；本轮最终提交、完整门禁、生产验收和实测墙钟统一追加于[本轮验收记录](https://github.com/wukongnotnull/waytoai-pro/issues/68#issuecomment-6604259214)，该记录未明确完成前不将生成数量视为发布成功。


## 2026-11-04每日接续批次（待最终验收）

基线720be8f的487/95已发布，不重复计数。新20候选由SmoothUI19与Animata本地连接状态1组成，目录生成507/115，不表示正式验收完成。沿用11源原提交和npm锁，只扩充所需原始源码范围，经raw Git快照与逐文件SHA校验。

实际新范围、最近存量差异与排除理由见[来源审查](../../../docs/wukong-code-project/plans/2026-11-04-0018-motion-source-review.md)，实现与验收见[spec](../../../docs/wukong-code-project/specs/2026-11-04-0018-motion-daily-design.md)和[记录](../../../docs/wukong-code-project/plans/2026-11-04-0018-motion-daily.md)。AI/扫描/连接均为本地模拟，无模型、摄像头、鉴权或VPN；媒体为本站自绘SVG，ASCII不导入视频。完整工程增加既有锁中的react-use-measure与Radix tabs依赖，仍独立还原构建。

`daily-20261104-preflight.mjs`先在327×184实际allow-scripts iframe检查20×三模式60组交互与可见终态，能力缺失另用明确标记模式验证3项Canvas回退；它不是最终三语矩阵的替代。`daily-20261104-checks.mjs`被daily/live共享，新增项没有未知handler兜底。首轮归档布局与静态退出共4失败已保留，修复后6定向和60沙箱组通过；截图发现照片胶囊裁切并修复。最终完整验收与真实发布状态以本轮记录和issue68后续为准。

### 2026-11-04生产打开态遮挡修复（待最终复验）

实际打开态复核发现folder-reveal在初始/中途reduce文档被前盖遮住，image-metadata-preview正常图片移出短框、reduce图片被面板覆盖。旧readable只检查透明度/裁切，不能证明兄弟层叠关系；旧1440通过报告保留，但两项不得计正式完成，本批未达20。真实原图/测量、取消未完成复制流及修复过程见本轮spec/实施记录和#68。

持续daily/live现在断言文档字形高于不透明前盖、纸片有明确扇出；元数据图片完整可见且高于面板，全部字段可读。reduce原生同步终态、正常Motion参数保留；元数据按面板外层减真实控制行高度抬升，短框紧凑布局。11项真实冻结clock回归、60沙箱和9降级已通过，尚须新冻结完整门禁、普通修复PR/main部署和真实生产复验；修复不增加卡片数。共享CSS改变后11源参考工程重新独立还原安装构建。慢复制本地/生产必须显式分设`MOTION_COPY_OUTPUT`，禁止默认目录覆盖证据。

### 2026-11-04真实交互中途减少动态补验（V8，尚未正式完成）

生产V7补充40组先操作60ms再切原生MQL，30通过10失败：Country、Unlock、Metadata、Ransom、Social各双尺寸停在中间透明度。原toggle在动作前切换，旧1440通过不能证明真实中途行为，原始报告/截图保留。五项精确审查适配经原始Git输入锁导入，正常动画保留，reduce同步呈现当前状态终态；Country保留同一输入节点、查询、焦点与选区，关闭恢复触发器。实际frame.js与父MQL顺序回归5真实RED→16/16GREEN（含旧11项）；夹具早期未引入frame.js造成的超时单独记录，不冒充产品失败。

`daily-20261104-mid.mjs`负责新20项真实动作及终态；daily的toggle轴执行动作→60ms→真实MQL→冻结时钟和视觉终态，三语双尺寸120组合，不重做动作掩盖中间态。normal/initial及旧条目检查保留，完整矩阵仍1440。V8本地双尺寸40真实中途定向已通过；完整本地、PR/main CI、部署与生产结果以最终记录为准。无GitHub Projects同步。

V8完整矩阵又发现Context双尺寸明细中间透明度，保留原失败并取消旧流；进一步真实终态断言发现TaskList行对比度/SVG填充、Artifact选中底板位置及300ms入场透明度，同根因先RED后精确适配修复。V9永久回归扩为31项（全部19新SmoothUI、Artifact两个阶段、旧11），原生tab/搜索焦点与选区保留。项目全量/构建/产物/i18n通过，仍待新冻结完整本地、CI与生产验收，不把旧取消流算通过。

### V10国家弹层主题/选中文字修订（尚未正式完成）

V9生产1440/80等通过未覆盖颜色：Country Portal在body脱离data-smoothui主题，背景rgb(37,99,235)、选中标签rgb(23,93,252)，真实对比度1.01377，三模式均受影响。原图、computed颜色和输入证据保留，旧未完复制/HTTP取消，不计20正式完成。精确审查适配只将Portal目标移入稳定真实主题宿主（外部独立使用保留body fallback），不改共享CSS、来源pin、npm锁、正常动画或输入状态；颜色可读性加入持续daily/live与真实mid检查。三模式3RED→34永久回归GREEN；1746 Vitest/97 Node、46页/2234文件安全/i18n、短框60、图库真实中途40通过，国家选择实际导出工程独立安装构建并三模式浏览器复验。新冻结计划/完整受影响门禁、必要CI与真实生产尚须后续，不沿用已失效V9计划。

## 2026-11-04本轮正式完成

20/20正式新增，缺口0；507总条目/115外部/11组件来源，页脚13仓库。V10完整本地与生产1440、690原生复制+12历史及所有适用专项均通过，PR103普通合并本轮已验证main、必要PR CI41787178315/main CI-CD41789325206与官方smoke通过；旧失败/取消和缺少真实中途覆盖的通过报告保留，不作本轮完整成功证据。具体清单、来源/许可/输入锁、失败重试、环境、截图、耗时及清理实况见[验证记录](../../../docs/wukong-code-project/qa/motion-daily-20261104/verification.md)和issue68。后续此records-only文档变更不重新发布同一产物。无GitHub Projects同步。

## 2026-11-04接续下一批：SmoothUI S030–S049（待最终验收）

以main `2e9e01dc712fc98af604d1ddd2cda448cdac004a` 开始，上一批20不重复计数。沿用SmoothUI `bc49c8cf58607b94a4bb07c0cc54d613c3edacbd`、MIT ©2024 Eduardo Calvo，扩充原始Git输入路径，不升级npm或上游、不引入新仓库。生成目录527/135不是正式验收数。

20项为引用来源卡、来源图标证据列表、会话位置追随、新词元响应、中心建议片、typeahead文件树、双向曝光尺、方向决策移除卡堆、批选应用栈、图库批选复原、词法源码窗、全息箔、图像抖动、多对象力场、速度图片池尾迹、曲线指针墨迹、惯性图片圆轨、循环照片堆、匹配路径图像遮罩、附件发送停止输入器。逐项最近存量差异见[spec](../../../docs/wukong-code-project/specs/2026-11-04-1636-motion-daily-next-design.md)。

真实短框预检入口 `scripts/motion-automation/daily-next-preflight.mjs`：默认20项×三模式；toggle先做真实动作60ms，再切原生MQL并冻结，检查目标终态。原生触摸 `MOTION_PREFLIGHT_TOUCH=1` 只覆盖显式6项；Canvas缺失 `MOTION_PREFLIGHT_CAPABILITIES=1` 覆盖抖动图/曲线墨迹，均独立标记。它们不能替代最终validation-plan和生产验收。`daily-next-checks.mjs`同一真实状态/几何/像素断言被daily/live调用，无未知条目兜底。

正常上游动画保留；精确reviewed规则复用已有响应原生MQL的hook，针对冻结Presence/SVG路径/文件树高度/已提交卡片退出/惯性目标收敛；曝光尺本地seed与输出值分开，防止拖动时defaultValue重定中心。图片批选补键盘语义和图标按钮名；输入器组合输入确认不发送。全部演示本地数据和自绘SVG，下载栈不安装或下载，附件不上传，设备传感器关闭；源码窗沙箱演示保留手选文本，不放宽Clipboard权限。

单一[验证记录](../../../docs/wukong-code-project/qa/motion-daily-20261104-next/verification.md)记录最终输入、必要范围、失败与修复、完整导出实际重建、PR/CI/部署/生产、墙钟和清理。本批无页脚仓库内容变更，不额外触发页脚专项，不操作GitHub Projects。

本批实际操作后的暂停门禁另覆盖力场位移保留、绘制墨迹保留/冻结、尾迹恢复后按寿命清除。宿主复用已有全局冻结时钟，不将playing=false再传为会重置上游effect的paused prop；尾迹图片数据使用稳定身份，避免暂停消息引起对象池重建。该门禁在正常模式被daily/live共享执行，区别于初始空画面的生命周期检查。

## 2026-12-02 预览稳定性修正

发布验收修正 Animata Interactive Grid 的坐标选择，使任意选中格都能显示其完整行列；Kokonut Split Flap 中途启用减少动态时立即落到新文字并清除旧翻页层。Ink Background 的像素验收改从浏览器合成截图读取，Status Island 检查显式悬停展开后再操作任务。Animata 适配及源码摘要见 `scripts/vendor/motion-components/animata/imported-files.json`；不改上游锁定提交。

本地构建和三语、桌面/手机、普通及减少动态共 72 个定向预览组合记录在[验证记录](../../../docs/wukong-code-project/qa/motion-prompt-preview-stability-20261202/verification.md)，截图及完整结果 JSON 同目录保存。该记录是本地构建证据，不等同于线上部署验收。
