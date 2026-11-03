# Motion Prompt 优化流程首轮完整整合

用户请求：现在跑一轮优化后的定时任务，保持不少于20项和完整验收，实测整轮耗时并与上次对比。2026-11-03用户长期授权所有spec直接通过。

## 问题与目标

上一完整轮自03:01:40Z至07:59:51Z共4h58m11s，后段产品缺陷及测试竞态造成返工。本轮按已更新任务的“定向预检→稳定并冻结输入→完整门禁”流程，正式新增至少20项不同用途/交互/视觉的UI或网页动效，并完成原有PR、CI、部署及真实生产验收。计时从2026-11-03T10:16:42Z开始，到最终收尾完成，保留全部搜索、开发、失败重试和等待，不以局部耗时代表整轮。

## 架构与边界

- 起始不可变main为3f8e9259ef653771cafcc23a11daec550b30716c；隔离分支codex/motion-optimized-round，工作树waytoai-pro-motion-optimized。用户主工作区与loading-skeleton工作区均在进行，保留。
- 基线467条/75外部/9来源已验收；PR87与D004不重复导入或计新增，提速接续已完成。
- 主动跨多个新公共仓库搜索。最终清单只采用源码、依赖、字体、许可可核实且真实效果与既有条目明确不同的候选；审查结果及最终清单在本spec与实施记录追加后实施。
- 新源扩展现有输入锁与raw Git对象快照导入，逐文件原始/适配摘要；旧9源不可变pin及既有依赖不自动升级。不手工修改vendor/生成产物。
- 本地预览、参考工程、参数与三语提示词对应相同实现；完整许可与详情末尾来源准确，页脚由正式来源清单派生；既有用途分类混排，无来源筛选。

## 行为与验收

1. 每新源先以代表组件贯通真实预览、精确交互/视觉断言和独立参考工程；按TDD记录失败再实现。前置手机短视口、初始/中途reduce、原生焦点/选区/键盘/适用触屏、暂停与离屏/降级预检。
2. 稳定实现、测试、三语、分类、时间元数据与生成产物后冻结输入；生产构建后以起始base生成validation-plan。输入变化重新规划并重验受影响范围，拒绝过期/缩减计划。
3. 全量条目契约、项目测试、生产构建、安全/i18n产物和字体检查不裁剪；新项完整三语双尺寸及各动态模式，来源变更回归全pack，共享执行器/模板/渲染变化回归全外部并保留旧集合专项。
4. 参考工程按实际命名导出在独立目录安装构建，特殊依赖路径分别验证。复用必须匹配实际输入、产物、检查版本、环境与范围且成功日志可读；本地、CI和生产不互代。
5. 非复制默认2worker/最多3，原生复制全局单流，不改真实权限、沙箱、CSP或正常响应以通过。原始失败与定向重试单列，未知原因如实记录。
6. ≥20正式新增且必要检查通过后，经已有授权提交、推送codex分支、PR及普通保护合并，用现有ci-cd.yml部署；跟踪到明确结果，执行smoke与线上逐项验收。任何未解决失败停发，数量不足不标完成。
7. 最终提供真实新增与暂缓清单、来源/许可/差异、验证及截图、提交/PR/CI/部署、全轮与各阶段起止/重试及上次对比。条件不等价时仅报告观察差异，不宣称固定收益。

## 收尾

核实分支合并、独立提交、未提交工作与工作树占用；仅清理已合并闲置任务分支/worktree，必要QA先持久保存并校验路径可读。同步README、实施记录、issue68与automation memory。

## 已审查的实施清单

候选清单已明确，不以候选状态计正式新增。两份来源spec逐项列出最近旧ref、核心差异及真实验收行为：

- [SmoothUI10项](2026-11-03-1835-motion-smoothui-design.md)：`educlopez/smoothui@bc49c8cf58607b94a4bb07c0cc54d613c3edacbd`，MIT ©2024 Eduardo Calvo；pinned-list、duration-picker、emoji-reaction、vector-editor-toolbar、wallet-card、dither-chart、contribution-graph、book、music-toggle、swap-panel。锁定14文件，实际依赖闭包均已存在，无新字体；Music明确仅模拟视觉/seek控件，没有音频资源。
- [Animata10项](2026-11-03-1824-motion-animata-design.md)：`codse/animata@25c27e5a874c60a56dcc1609df3b2c4f5f8456f8`，MIT ©Animata（原文无年份）；water-tracker、survey-card、reminder-scheduler、calendar-widget、score-card、team-clock、gooey-tabs、sibling-focus-nav、ring-chart、boids-ecosystem。锁定14文件，实际依赖闭包均已存在，无外部图片/字体；Boids保留三邻居规则/吸引点，区别原独立粒子或向量场，fallback仍为同一三角群。

React Bits因Commons Clause明确禁止组件再分发而排除；另审查Aurora、UI Layouts、react-spring及同库候选，静态/重复/依赖不合适者不计数。详细来源检索记录随两份spec及实施记录保留。新两源仍通过与旧源相同的raw Git对象preflight及精确匹配适配；不因接入而放宽校验。

## 完整CI矩阵的总执行预算

上轮最终成功PR CI41590963657的Node22 job实际12分49秒，其中720组daily为6分35秒，其他步骤合计6分14秒。本轮增加20项后daily为1080组；仅作容量估算，按同项成本推算总计约16分07秒，超过现有15分钟job上限。为容纳扩大的完整必验矩阵，仅Node22 `ci` job总预算改为20分钟；Node20仍15分钟，部署仍45分钟，步骤/必要保护、单case等待、真实断言和2worker不变。此为纯配置容量调整，不通过延长单项等待掩盖失败，不声称估算为实测。配置逐字段核对，实际CI耗时另记。

## 冻结前接入同期main

检索/适配期间main并入PR90至0222e4b083ebf53cf310f9a8563580d6fadad752（已有loading/缓存版本更新）。本分支以普通merge3e50b2c接入，起始比较base仍保持3f8e925不变。仅临时保存/恢复本任务builder差异，确认恢复新source aliases和上游contentVersion/clock/frame版本链接；未接触用户其他工作区。上游共享预览时钟/父页加载变化意味着最终门禁须在合入后的真实版本全量执行，不以合入前定向预检代替。

## 首次冻结后的真实失败与修订

HEAD325ca136的1080自动动态、项目1547+97及补充检查通过，不覆盖87/570后停止的live失败，也不覆盖逐图复核发现的遮挡。PR91保持未合并、未部署；旧输入CI41626541026实际cancelled（Node20曾成功），不能当新输入通过。原始失败全部保留。

- Reminder：初态以`!check`展示、100ms后相对翻转，会与极早原生按键及preset变化竞争。真实native trace及opaque iframe/production clock回归证实preset和手动选择被迟到回调推翻。初态必须为实际`Boolean(check)`；仅在check变化时用稳定layout effect同步绝对值，移除无交互的100ms初态反转；保持用户点击的1000ms CSS翻片、DOM身份、键盘与减少动态。不能靠等待更久或放松断言通过。
- Swap：Flip按钮不能遮挡费用或其他文字；手机初态和操作后支付、接收、费用与确认核心须可理解可操作，布局紧凑不能以不可读字号隐藏信息。检查真实文本区域与遮挡，不只检查外层box。
- Emoji：选择或Escape后picker必须真正离场，不能在冻结/减少动态下留透明退出ghost；键盘焦点合理返回，所有选项在iframe实际可视范围。深层Motion退出需同步终态，正常动效与选择计数保持。

先针对以上真实症状RED→最小实现→GREEN，完成新源逐图复核再冻结新输入；重新规划及重验失效范围，全部必要本地/CI/生产门禁仍执行。同输入且可核实的证据才复用；共享CSS改变使全部参考工程导出变化时须重新独立构建。旧通过报告保留为历史，不能改写为修复版本的成功。逐图检查安排偏晚造成的返工计入整轮，不以“必要质量检查”概括全部成本。

## Linux CI 测试夹具的复验约束

修复冻结110f976的PR CI41635737760在Node20/22均报告Emoji浏览器测试3项和原有loading测试1项失败；本机1559+97通过不能代替CI。保留原始日志与CI截图，停止合并部署。

- loading失败发生于jsdom初始化数百真实条目的5000ms预算；该用例验证缺少一个catalog时其余真实脚本能形成部分目录、失败提示持续及可重试，并不承担全目录性能验收。仅该故障恢复夹具可从实际剩余catalog各pack取首末真实条目，仍执行所有真实生产脚本、断言完整代表行和多个pack，保留原来的失败/ready/retry断言；不能改产品、增大超时或移除全量目录契约及浏览器检查。先在独立临时工程实测，结果单列。
- Emoji须依据Linux原生动画/媒体与父子页协议证据修正夹具，不能把仅WAAPI实现当作全部有效动画，不能伪造Animation、媒体查询或用户事件，不能用静态残影代替真实离场；正常退出、中途减少动态、开放菜单焦点/节点保持等5项行为仍必须全部验证。未明确根因前不改产品。
- 若最终diff严格只有测试/文档，且原始/适配源码、生成器、锁、所有public/dist产物及实际浏览器验收执行器逐字节不变，可通过4588文件完整SHA清单与不可变提交diff绑定本轮已通过的浏览器/参考证据，避免无效全量重跑。重新生成当前输入计划，项目测试和必要CI重新执行；本地/CI/生产不互代，任何产品或执行器变化仍使相应证据失效。

此修订按用户长期授权直接通过；最终根因、实际修复和结果追加实施记录及issue68。

## 原生动画时间轴校准（真实CI缺陷）

真实HTTP装载0/400ms四对照已证实：Motion把虚拟performance.now时间直接赋给原生Animation.startTime，原生document.timeline已前进的偏移使150/300ms动画在ready时完成，正常渐隐没有中间paint。这是产品缺陷，不能仅修测试观察器。

在权威`scripts/data/preview-clock.js`公开仅sandbox内的时间映射函数；只有安装该预览时钟时，组件frame已有Animation.startTime适配器把有限虚拟数值映射到当前原生时间轴。无预览时钟的独立frame、null及不可映射值保持原值；不改动画duration/easing，继续保留暂停、减少动态和仅恢复自己暂停动画的规则。按真实延迟及暂停偏移先RED，再最小校准GREEN；严格Emoji5用例须观察真实running且0<opacity<1中间态。

共享时钟及frame变更使全部外部95、Lucian历史预览验收失效，重新生成产物/当前输入计划，执行全量门禁与普通CI。独立工程不通过iframe集成；先逐字节比较其完整输入与95导出，完全不变且环境/执行器一致时精确复用11独立安装构建，不仅因HEAD变化机械重装。先前110f预览通过报告只保留为历史。

## 校准后存量 Token 菜单的减少动态终态

本修订按用户长期授权直接通过。81df86b 的真实全量 daily 在 Kokonut AI Token 手机390px的 initial/toggle 两例失败；主动停止执行器产生的 page closed 不归产品缺陷。真实鼠标选 warm 后，深层 Alternatives 的100ms exit 被正常暂停规则保持在 .068/16.666ms，listbox DOM仍连接，原生等待300ms仍以 .998833/.739669不透明度遮住 Back to clear；document.elementFromPoint 确认命中旧 option，真实500ms click失败。桌面旧检查因布局不重叠漏过同一幽灵，不能通过撤销时间映射或 force click 掩盖。

仅对该组件第一层 Alternatives Presence 增加 closed-static 边界 key：只有 open已关闭且当前reduce/preview暂停时更换空边界，立即拆除真实深层退出DOM；open时key恒定，保留原菜单节点、键盘焦点与父级选择状态。正常100ms exit、现有来源pin、依赖、原始源码与其他动效不变；通过新增expectedCount1的精确reviewed adaptation及既有raw Git对象校验重新导入生成，禁止手改vendor或产物。

以现daily两例与真实DOM/原生动画记录作RED；GREEN须三语390px initial/toggle六例选择warm后listbox DOM清零、选择值保留、Back可真实点击并还原clear；另正常模式实录100ms菜单渐隐与真正拆除，并验证open中native MQL变化不重挂菜单/不丢焦点。定向证据不能替代后续重新冻结计划与完整门禁。

### 同期主线分层CI规则优先

PR94的完整主线CI和强化loading夹具经合并采用。该批Motion源码/共享clock必须选择full，不得利用分层选择少测；六浏览器任务使用同一dist，三语daily各360合计1080。稳定汇总Test & Build将选中失败/取消/意外跳过判失败，未选中只允许明确skip，部署保持main与全部成功条件及现有通道。原串行20分钟容量说明作为历史；现Node22 build与各browser15、汇总5。loading采用主线全部真实catalog+可见性模型，不再采用首末代表行夹具；仍无超时增加、mock媒体/动画或降低产品验收。按长期授权直接通过。


## Diff Review 已退出布局层的点击归属

本修订按长期授权直接通过。真实live在251外部+4旧后/en1280 Reject greeting.ts被Accepted的data-motion-pop-id层拦截500ms，不能归手动取消。锁定Motion的PopChild源码仅在isPresent=false且退出布局时添加该marker，cleanup移除。独立fresh正常交互能通过，不能抹掉原失败；真实快速Accept→已聚焦Undo Enter→父页Pause已复现原同型RED：旧Accepted绝对层paused66.7/120ms仍连接，Reject中心命中Accepted，callback停pending，500ms原生点击失败，继而触发父工具条遮挡。没有改动画值、矩形或force。

仅在本站Kokonut ai-diff-review范围为该真实退出marker设置pointer-events:none，保证已经退出布局的旧决策层不吃掉当前按钮输入。保持正常120ms淡出、当前决定层及Undo的可见性、焦点、键盘与回调；不泛改Presence、时钟或其他来源，不增加aria隐藏/inert。实际source CSS与Smooth两处几何修复走同次生成；GREEN须同一快速暂停链上Reject真实500ms点击成功、旧退出层pointerNone且正常淡出参数保留，并确认marker清除后的当前Undo仍可点击。原本无暂停的正常checkDaily仍复验。
