# Motion Prompt 当前实施指南

本文是本站 `/motion-prompt` 的当前实施入口。长期收录与质量规则见 [AGENTS.md](../../../AGENTS.md)；下述路径、字段、渲染方式和命令描述当前实现，架构变更时同步更新。历史过程保留在 [spec](../../../docs/wukong-code-project/specs/2026-11-02-2124-motion-component-sources-design.md) 和 [实施计划](../../../docs/wukong-code-project/plans/2026-11-02-2124-motion-component-sources.md)，不从历史段落恢复已移除的交互。

## 当前来源与目录

当前基线为原 Motion Prompt 192项、Lucian 200项和外部组件14项，共406项；这些数量是版本快照，不是未来收录上限。

| 来源 | 锁定版本 | 本地完整许可 |
| --- | --- | --- |
| [showheyohtaki/motion-prompt](https://github.com/showheyohtaki/motion-prompt) | `7819d3879eb7d5a1475c11c001bedffb5cab64af` | `public/motion-prompt/LICENSE.txt`（MIT，©2026 Shohei Ohtaki） |
| [Seokwoooo/lucian-uxui-prompt](https://github.com/Seokwoooo/lucian-uxui-prompt) | `7e339faa1cc5e87496cb7ce556a5b22aadbe76f8` | `public/motion-prompt/lucian/LICENSE.txt`（MIT，©2026 Seokwoooo） |
| Velora、Fluid、Libraries.dev | `scripts/motion-components/input-lock.json`（权威输入锁）；vendor下 `sources.json` 为兼容构建的生成清单 | `public/motion-prompt/components/licenses/` |

Lucian仅导入 Animation 201–400，本站ID为L201–L400，未导入Interface 001–200。首批9项为Velora Magnetic Button / Text Reveal / Aurora Background、Fluid Tabs / Dropdown / Slider、Libraries.dev Border Beam / Liquid Gooey / Metal FX。第二批新增5项见下表。Libraries仅使用公共源码及自建演示，未引入Pro预设、Studio导出或ML模型。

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

## 导入与生成入口

| 入口 | 当前职责 |
| --- | --- |
| `scripts/import-motion-components.mjs <velora checkout> <fluid checkout> <libraries checkout>` | 按 `input-lock.json` 校验三个checkout的HEAD及干净状态，从原始Git对象创建临时快照，再导入公共源码、Fluid registry依赖闭包及Inter字体；将 `@/` 别名改为来源命名空间 |
| `scripts/vendor/motion-components/` | 已导入源码、字体、许可和兼容输出 `sources.json`（repo/ref）；权威输入锁位于 `scripts/motion-components/input-lock.json`，记录版本、快照范围和Inter许可来源/摘要 |
| `scripts/motion-components/catalog.mjs`、`settings.mjs`、各来源TSX | 三语目录、分类、真实参数和本站演示；共享宿主 `mount.tsx`、`frame.js` 以及隔离样式 |
| `scripts/build-motion-components.mjs` / `npm run build:motion-components` | 从本地输入生成IIFE bundle、预览HTML、CSS/字体、目录、许可及多文件参考代码；`theme.css`也是生成文件 |
| `scripts/import-lucian-motion.mjs <checkout>` | 按锁定版本生成Lucian目录、200个预览、MIT参考代码及播放器 |
| `scripts/build-motion-named-code.mjs` | 原集合命名参考代码；重新导入Lucian后执行，更新 `public/motion-prompt/code/` |

当前外部组件导入器和生成器专用于三个来源，增加来源或条目需要审查导入、依赖、许可、主题、计数和生成代码，不是只添加目录数据。具体缺口见文末待办。

更新流程：先按规则评估候选和重复效果，记录spec及失败测试；核实并更新输入锁和必要导入逻辑，使用干净的专用checkout导入，再重新生成产物并执行分层验证。升级原Motion Prompt时还需对照上游 `index.html` 和 `assets/site.js`，保留本站路径、语言及禁用callback的适配。

### 输入校验（已实现）

设计与验证过程见 [输入锁定spec](../../../docs/wukong-code-project/specs/2026-11-02-1650-motion-input-lock-design.md) 和 [实施计划](../../../docs/wukong-code-project/plans/2026-11-02-1650-motion-input-lock.md)。

- `input-lock.json`记录三库repo/ref及快照路径；`input-lock.mjs`在任何vendor写入前校验全部来源和独立本地输入。拒绝错误HEAD、修改/暂存/删除及未跟踪文件；不会自动清理checkout，无关未跟踪文件也须自行处理。
- 实际导入从锁定提交的原始Git tree/blob对象建立临时快照，不读取工作区源码，不应用archive属性、工作区过滤或本地Git replacement。即使assume-unchanged隐藏了本地修改，也不会导入那份修改。快照中缺少锁定路径或含不支持的链接/子模块时失败；结束或抛错后清理临时快照。
- Inter许可锁定官方提交 `3ac1bd32a473ea60d40d8f444820247e96dd7e70`，本地 `fluid/Inter-LICENSE.txt` 的SHA-256必须匹配锁文件。导入不再联网请求master；许可缺失或被修改时，在写入vendor前失败。恢复时按锁定URL取回并核对摘要，不应只修改摘要以接受未经核实的文本。
- 输入锁升级后同步审查路径及许可来源。源字体字节由Fluid的锁定提交约束；npm构建依赖沿用 `package-lock.json`。导出参考工程的依赖锁定不属于本次校验范围。
- 专项回归命令：`npx vitest run scripts/motion-components/input-lock.test.js`。测试使用临时真实Git仓库，不依赖开发者的checkout。

## 分类、筛选与兼容

- `assets/taxonomy-data.js` 维护原集合的分类与技法/触发元数据；外部组件分类在 `scripts/motion-components/catalog.mjs`。每项一条合法路径，当前最多三级；`pack`、`no`、`ref`、`codeUrl`属于来源/渲染契约，不通过重命名pack改分类。
- 按主要交付对象或完整功能用途分类。通用运动原则归图形/运动基础，真实字段表归数据/数据表；卡片演示外壳不决定组件归属。当前Slider归表单/选择与数值，Border Beam归图形/形状线条粒子，Gooey归导航/菜单，Metal FX归按钮。
- 当前仅分类和搜索参与过滤，无来源、技法或触发筛选面板。技法、触发元数据继续供搜索与详情使用；不把预览宿主的自动演示误记为组件触发行为。词表当前含42种技法和8种触发方式，可搜索别名。
- URL用 `category=text/headlines&q=...`；刷新和历史导航恢复分类/搜索，父分类包含后代。旧 `source`、`pack`、`motion`、`trigger` 参数忽略并清理，保留其他参数及详情hash。默认兄弟条目按英文名A–Z排列，可用下述排序菜单调整；详情导航跟随当前结果顺序。
- adapter生成 `pack--slug` 深链，内部ID保留旧数字链接解析。卡片选择按钮、详情选择按钮和底部已选栏已移除，不读取旧选择记录。

## 七种卡片排序

[排序 spec](../../../docs/wukong-code-project/specs/2026-11-03-0913-motion-card-sorting-design.md) 已由 grilling 共识确认。[实施与验证记录](../../../docs/wukong-code-project/plans/2026-11-03-0913-motion-card-sorting.md) 保留本次证据。

- 搜索旁的排序菜单提供英文名称 A–Z/Z–A、最近添加、最早添加、最近更新、随机排列、热门优先。`assets/sort-menu.js` 保留原生select作为值/change契约和增强失败回退，以页面自有combobox/listbox统一按钮、面板、字体、圆角、边框和黑底反白选中态；`applySort()` 同步当前值。支持方向键/Home/End、前缀定位、确认/取消、Tab离开和外部点击关闭，选中当前项不触发额外change。面板按视口边界限宽和滚动。保留顶层分类分组，每种方式只改变组内卡片顺序；搜索结果和详情前后导航使用同一顺序。同时间/同热度以英文名 A–Z、ref 排定。
- `sort=name-asc|name-desc|added-desc|added-asc|updated-desc|random|popular`，默认 A–Z 从 URL 省略。随机使用 `seed` 固定本轮顺序；重排按钮生成新种子，筛选、详情、刷新、分享不重新洗牌。非法排序回默认，非法随机种子重新生成；离开随机清理 seed。仅本页的语言链接额外携带 sort/seed，其余查询/详情沿用原有语言切换行为。
- `assets/sorting.js` 只比较数据，`site.js` 移动现有卡片节点并更新导航，不重建整张图库。支持 `Element.moveBefore` 时保留 iframe 浏览上下文；较旧浏览器用 `insertBefore`，被移动 iframe 可能由浏览器重新加载。卡片/预览节点标识、暂停与减少动态状态仍保留。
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

`assets/catalog.js`、`lucian-catalog.js`、`components-catalog.js` 在 `adapter.js` 之前加载；适配器提供本地语言别名、命名代码URL、指南和提示词。外部组件条目含 `source`、`previewUrl`、`codeUrl`、`runtime`、`parameters`、`license` 及对应演示。

全部条目通过独立 `provenance` 提供来源仓库、锁定版本URL、许可说明和本地全文链接；`site.js`将其放在 `#d-body` 最后一个元素 `#d-source`，位于说明和复制区域之后。`source`仍控制新增组件专用提示词，不能给旧条目补同名字段而改变其提示词分支。

外部组件复制代码由命名文件组成，目标是还原Vite工程，包含源码、CSS、实际参数、依赖、别名配置和许可；安装及运行方式在导出文本中。第二批5份导出工程已在独立临时目录安装、构建通过；当前持续自动测试仍只覆盖文本/文件契约，尚未形成自动重建命令，见待办。提示词采用当前路由语言，给出对应函数、参数、安装依赖、版本和本地预览/代码链接；不将iframe作为产品集成方案。

许可产物保留来源全文、Inter许可及实际打包npm依赖许可；Metal FX同时含Paper Design shader的Apache全文与NOTICE。`react-remove-scroll-bar`缺失的npm包许可由vendor下带来源记录的固定版本许可补齐，不依赖运行时联网。

## 本地化、字体与详情结构

- `detail-translations.json`保存详情翻译，条目内 `source` 是英文内容指纹，供测试识别上游变化；它与运行时组件的 `source` 字段用途不同。英文原始数据和源码保留，详情说明与复制提示词采用路由语言，不调用在线翻译。
- `detail-guides.json`保存精编指南（当前简中L373），其他条目复用单列阅读结构；`detail-guide-ui.json`提供分语言章节与提示。指南按summary/use/ask/spec及已审标签生成，不将Canvas观看参考描述为可操作组件，不为没有多方案的条目增加选型表。
- `build-landing.js`只注入当前语言内容；详情正文680px、16:9预览、同排复制按钮。中文内容变化后运行 `python3 scripts/build-motion-detail-fonts.py`，检查补充字体各字重覆盖；共享CJK内容变化时按需运行 `npm run fonts:subset`。补充字体只写页面自有字体，不修改共享字库。
- DOM定位保留已有运行时id。页头仅本页通过 `idPrefix: 'mp'`标识；`group-{slug}`、`tiles-{slug}`、`card-{ref}`、`preview-{ref}`、`title-{ref}`跨语言稳定，卡片保持单一整卡链接及Tab停靠点。
- `d-preview`更新名称和data-preview；Canvas用img语义，DOM用group保留交互。指南id为 `guide-{ref}-{key}`，保留标题关联。不为定位增加包裹层、toolbar或整表live region；涉及Codex Annotate命中时在实际选取界面验证。

## 验证步骤与环境

按改动范围分层验证；以下为当前命令，不表示本次文档整理已重新运行应用测试。

1. 修改/生成后运行 `npx vitest run src/site/motion-prompt`，覆盖目录、分类、本地化、导航、调度、来源展示和复制契约。
   排序/时间/热门专项还包括 `npx vitest run scripts/motion-sorting src/site/motion-prompt/sorting.test.js src/site/motion-prompt/popularity.test.js`；用 `node scripts/motion-sorting/build-chronology.mjs --check` 检查生成资源。
2. 运行 `npm test`。资源紧张时改为 `npx vitest run --maxWorkers=2` 加 `npm run test:blockhoops`，两步合起来覆盖全套测试；与生产构建串行，避免争用资源导致超时。
3. 运行 `npm run build`，然后 `node scripts/assert-i18n-dist.mjs`，检查退出码与失败数。构建自动执行组件生成；`prebuild`还包含Qnoto下载同步，依赖gh CLI/API。组件生成需要Python fontTools/brotli和已安装的npm依赖，外部环境故障需分别记录归因。
4. 浏览器逐项检查新增/升级效果及适用的三语、桌面/手机、键盘、复制、暂停、减少动态、离屏与失败回退；抽查旧Canvas/DOM代表项。共享分类、渲染、复制或署名变化时扩大回归，检查URL恢复和详情末尾署名，保存截图。
   排序浏览器回归：构建后启动 `npx astro preview --host 127.0.0.1 --port 4326`，再执行 `node scripts/motion-sorting/browser.mjs`；默认生成三语桌面/320px手机截图和结果 JSON，包含七种排序、随机还原、语言切换、复制/详情、减少动态、热门数据及失败回退，并检查可见 iframe 移动时的上下文。
5. 新增或修改导出模板按AGENTS要求实际还原、安装并构建参考工程；当前没有自动命令，不能以已有文本测试通过替代此项验证。记录代表项及特殊依赖覆盖情况。
6. 检查完整变更/暂存区，包含新增文件；区分本站代码格式问题与保留上游文本中的空白。同步spec、验证记录和对应issue，按授权提交交付。

## 已知实现缺口与后续待办

以下缺口尚未实现；已完成的输入锁定与Git对象导入校验见前文。长期规则的要求不等于当前全部已有的能力。

| 待办 | 当前证据 | 后续验收方向 |
| --- | --- | --- |
| 许可和来源测试支持实际类型 | 全量provenance测试强制MIT文本、GitHub URL及40位SHA | 按真实来源版本及许可清单验证，支持合法非MIT来源；未知或不兼容时拒绝收录 |
| 解耦三库导入与生成 | importer固定三个位置参数和组件集（版本已移入输入锁），builder仍有三来源的主题/许可/别名与依赖分支 | 按来源配置扩展，新增条目无需复制整段来源专用逻辑；不破坏已有产物 |
| 补齐可追溯清单 | 输入锁已有repo/ref、快照范围及Inter许可来源/摘要；逐项实际导入文件、版权和依赖许可仍散落于脚本和产物 | 关联记录覆盖逐项导入范围、适配、版权与第三方许可 |
| 实际重建导出工程 | 现有测试只检查package.json、源码/许可文本和文件标记 | 从导出文本还原临时工程并安装构建，共享模板代表项及特殊依赖路径分别覆盖 |

来源计数、全量条目数和生成日志已按samples/目录计算，历史392项专项断言保留。后续优先完善参考工程持续自动重建检查，再将许可断言改为清单驱动。上述事项继续在 [GitHub #68](https://github.com/wukongnotnull/waytoai-pro/issues/68) 跟踪。

## 每日云端整合

GitHub Actions + Codex执行入口、权限分工、试跑/调度门禁及故障处理见 [云端运行指南](../../../docs/motion-cloud-automation.md)。云端每次读取本页与AGENTS最新规则；不依赖本机文件、浏览器会话或外部本地skill。首次完整云端试跑成功后才停用本机任务。
