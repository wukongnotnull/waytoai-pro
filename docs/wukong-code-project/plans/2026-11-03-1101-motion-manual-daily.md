# 手动完整整合执行记录

目标：新正式收录不少于20项，接续performance成果并经现有CI正式启用，记录完整真实耗时。

架构/栈：既有Git锁定快照→源码适配→React/TypeScript/motion本地隔离预览→完整Vite工程；Astro三语图库、Playwright真实验收。

约束：原447/55不得重复计数；提速和修复新增0；三语/静态/字体/构建/真实复制和视觉终态不裁剪；不改沙箱/CSP/clock，不绕过保护；失败停发并保留证据；07:00调度不变。

起始2026-11-03T03:01:40Z；不可变main544babc0f238e16a67308809165f619bcd1b8069。阶段JSON `.audit/run-20261103-manual/timing.json`。

## 接续归属

performance工作区8源摘要与报告全一致；11归属文件已独立spec89aea0c、实现0417299，普通merge最新main b4bd6b7，无冲突，47.16秒提交/合并子阶段，原证据保留。此时仅本地提交，不代表正式启用。当前main排序功能完整保留。

## 实施顺序

1. 持续跨仓库源码/许可/去重，先记录exact20清单/输入范围；扩展锁与同一Git对象导入。
2. 页脚由当前正式samples和输入锁生成，先失败测试再实现。
3. 每来源独立演示/三语清单/实际交互和终态断言；本地减少动态适配记录原始/适配摘要。
4. TDD扩展规划器/new pack handlers；构建生成、排序审查时间、字体及完整工程。
5. 全量静态测试/Node/build/i18n、计划、全适用本地浏览器/复制/参考工程。
6. PR/main必要CI、既有部署与完整生产验收；精确汇总与阶段时长，保留全部失败。

## 检索与正式清单

持续检索中。任何未列入已审查精确清单的候选不作为正式新增或页脚来源。


### 已审查Kokonut精确清单（实施前决定）

仓库kokonut-labs/kokonutui锁4d497b7b03f02ffd07225e638c0b9ace3f892dbb，MIT ©2025 kokonutUI，本地/tmp/motion-discovery-a-20261103/kokonut干净checkout。K001–K010依次amount-pad、tip-selector、seat-map、spending-ring、save-button、ai-token-alternatives、ai-diff-review、ai-branches、slot-picker、location-picker；每项主路径components/kokonutui/<slug>.tsx，闭包与最近差异由审查JSON逐项补齐。无远图/Canvas/新增npm依赖。slide-to-confirm因冻结时钟下commit等待和cover动画双重依赖暂缓；undo-button因reduce倒计时语义风险暂缓，不降标凑数。三种AI界面仅本地固定数据，非模型接入。

### 已审查AffectUI精确清单（实施前决定）

仓库flohoeller/affectui锁4b2703160b4f6851accf77f751c4d8c7fd6eb06f，MIT ©2026 Florian Höller (adfects)，纯React闭包，无新增包/远程资产。A001–A010精确如下；回调/焦点/离场文本的reduce适配以可复现导入规则记录，不改共享冻结器。

- A001 `decision-inbox`：`components/decision-inbox-clean.tsx`；近似`L279 slot-booking / 052 Accordion`；独立价值：A queue of independent human decisions with two answer paths, queue count and next-row handoff; not selecting a time or toggling static FAQ.
- A002 `email-draft`：`components/email-draft-clean.tsx`；近似`L274 morphing-button-form`；独立价值：Full drafted-email review editor and reversible receipt; baseline is one-field subscription button, no recipient/tone/attachment workflow.
- A003 `smart-recommendation`：`components/smart-recommendation-clean.tsx`；近似`053 Dropdown / L217 plan comparison`；独立价值：Recommendation lifecycle combines ranked alternative/signal evidence and reversible acceptance; does not only choose a dropdown item or compare plans.
- A004 `comment-thread`：`components/comment-thread-clean.tsx`；近似`L215 support-chat / L224 cited-ai-answer`；独立价值：Thread attached to a record, per-reply expandable execution details and inline composer; baseline launcher chat/citation linking is a different output and behavior.
- A005 `tool-call-card`：`components/tool-call-card-clean.tsx`；近似`L201 automation flow / L224 cited answer`；独立价值：Developer tool call inspector with expandable raw args/results/retry and grouped durations; flow chart and cited prose have no JSON inspector/retry states.
- A006 `message-actions`：`components/message-actions-clean.tsx`；近似`166 Like button / L224 cited answer`；独立价值：AI message version navigation and structured negative-feedback editor are absent from a single like button or source-preview answer.
- A007 `filter-menu`：`components/filter-menu-clean.tsx`；近似`061 Filter chips / L305 filter drawer / D014 chips`；独立价值：Persistent keyboard tree and width-measured chip overflow rather than opening a mobile result drawer or free-text tag editor.
- A008 `notification-stack`：`components/notification-stack-clean.tsx`；近似`056 Toast / L253 purchase notification`；独立价值：User-managed queue of differently sized notices with depth and front-only interaction; baseline is single transient auto-dismiss toast.
- A009 `tips-panel`：`components/tips-panel-clean.tsx`；近似`068 step indicator / L201 automation flow`；独立价值：Independent actionable onboarding tips with per-tile done states and scrollable grid, not sequential one-way progress pipeline.
- A010 `layer-stack`：`illustrations/layer-stack.tsx`；近似`L202 isometric data blocks / L213 feature tabs`；独立价值：Exploded architectural layers with exactly one selectable lifted layer; baseline chart changes bar heights by values or shows tab panels.

完整跨库检索与候选对比由审查报告保留，未选项不计入数量和页脚。

## 本轮精确检索和去重证据

共审查Kokonut、AffectUI、Animata、Animate UI、UI Layouts及锁定Fancy六库。Kokonut25个源码候选、第二路21个源码候选保留，正式选择exact20，候选不计入。不可变版本、许可、路径、核心实现、最近旧项与排除理由详下列已审查记录；全部源文件还逐个做raw Git blob原始摘要与适配摘要复核，23文件通过。

- Koko `amount-pad`：近似`movin--calc`；算式求值/单位换算不同；本项货币数字键盘，逗号共享位置、宽度自适应缩放、小数/上限/余额及send本地回调。
- Koko `tip-selector`：近似`L278`；旧项按席位数量算套餐；本项百分比连贯拖选、预设百分比、凑整小费金额与总额滚动，明确小费确认用途。
- Koko `seat-map`：近似`L278`；旧项只加减席位人数；本项二维座位布局、禁售/无障碍座位、行拖绘选、孤座提醒、逐座chips和分层价格。
- Koko `spending-ring`：近似`L204`；旧项预算泡泡重分组；本项可转动/甩动的SVG分段消费环，固定顶部读针与分类吸附，读数跟随过针切换。
- Koko `save-button`：近似`magicui--animated-subscribe-button`；订阅仅双标签；本项书签丝带勾选、收藏集合popover、切换或新建集合，状态可逆。
- Koko `ai-token-alternatives`：近似`movin--query`；旧项解析搜索词法；本项逐词候选概率可视化、键盘选择候选、替换词语、编辑chips单独撤销和heat开关。
- Koko `ai-diff-review`：近似`L325`；旧项X光代码镜头只展示；本项文件/hunk展开，逐文件接受拒绝/撤销与整体决定，输入固定本地代码差异。
- Koko `ai-branches`：近似`L215`；旧项单线客服会话；本项编辑历史消息创建新分支、兄弟版本前后切换、树形SVG rail和路径选取。
- Koko `slot-picker`：近似`L279`；旧项单一预约格分裂确认；本项按自由区间计算时长可用起点、日条选择、blocked片段、调整时长后重新吸附时间。
- Koko `location-picker`：近似`L262`；旧项地图与门店列表联动；本项在纯本地矢量街区拖地图定位固定落针，snap临街上下车点、返回当前位置、地址确认。

明确排除：Animate UI实际MIT+Commons Clause限制组件再分发；Animata若干widgets为静态排版/已有网格叠牌近似；UI Layouts无新增独立价值的备用项及Fancy近似组件不计数；Affect OTP/segmented/ticker/thinking/marquee等分别与已有验证码、tabs、数值滚动、思考指示、跑马灯重复。Koko hold/slide/undo本轮因减少动态下等待冻结时钟或倒计时语义成本暂缓，不能换名凑数。

旧55项仅继承新命名空间CSS和参考配置新增未使用alias，核心实现、参数和三语内容未改，不刷新其item updatedAt；新20以实际reviewed-local-record时间2026-11-03T03:18:13.000Z登记，不声称上游发布日期或生产上线时间。

## 发布前真实失败与适配（开发诊断，均未发布）

初始Affect分类用了不存在的cards/lists等路径，严格taxonomy中止整个父图库；实际VM/pageerror重现，新增全目录真实树路径测试先红再绿，按功能用途修复而未放宽校验。Affect原生表单和Koko新建收藏的submit被allow-scripts沙箱在submit事件前阻止，改为同一source算法的click/Enter+IMEguard，保留原form fallback，不加allow-forms。Koko上游MotionuseReducedMotion只读取初值，局部采用真实MQL订阅；私有SVG/path/bar/opacity初态需要显式静态终态。稳定Presence必须两模式相同Children.map保持Reactkey，实际金额混字/双textarea失败证明了该问题，不能改整体Demo key清空输入掩盖。Affect处理中发送/决策/通知、旧词退场切reduce时由MQL完成/取消回调，不等冻结0ms timer，正常保留原时长。Toolcontainer-type无width导致0px，显式w-full可操作。原始完整/partial错误与修复日志全部在.audit/run-20261103-manual，partial不计矩阵。

参考工程依赖闭包静态失败先证明Affect导出漏motion：虽然上游React-only，共享mount.tsx导入MotionConfig，故完整工程须带固定motion依赖；根项目无新npm依赖。两CIjob新增的真实Chromium单测fixture要求浏览器先安装；仅将Node22旧install前移并为Node20同位置安装，所有测试/构建/专项/保护保持，未新增发布通道或dispatch。

## 最终制品本地门禁检查点（2026-11-03 13:11 +08）

接续主线PR85/86后普通合并36041ee；初始04:13Z冻结随后因真实Ring小尺寸文字和Diff按钮换行缺陷重开，修复及重试均计入完整墙钟。Koko展开中目标滚出可见clip的断言改为在同一5秒/98%门槛内重新scroll，不降低阈值，a80bfac保留独立测试提交。

当前全套 `npm test` EXIT0：142文件1378项Vitest、97项Node，0失败/跳过；`npm run build` EXIT0：46页2147产物安全检查；`node scripts/assert-i18n-dist.mjs` EXIT0。第二次完整九库raw Git校验导入和生成2214文件零差异；新两库23个原始blob与本地适配摘要逐项一致。九份当前导出工程独立还原/npm install/Vite build全部EXIT0，254命名文件raw UTF-8/CRLF逐字节一致。证据：`.audit/run-20261103-manual/final-project-tests-v2.log`、`final-build-merged.log`、`final-i18n-v2.log`、`repro-final-v2-result.json`、`new-input-object-verification-v2.json`、`reference-build8-results.json`及`reference-identity.json`。

原生触屏10唯一场景全部有trusted touch+实际几何终态证据，首轮8绿/2个触摸前定位guard失败EXIT1，修正探针可见区域坐标后Map定向2/2 EXIT0；保留原失败，不声称单次10/10退出0。完整矩阵720、原生复制450+旧12、40项生命周期、旧减少动态36及单独慢复制6、最终线上验证仍待执行；当前不称正式新增20达标、不称提速已正式启用。草稿PR只用于运行现有CI，不允许在全部必要门禁通过前合并。完整结果续写issue68，不为结果文案另部署。

## 首轮完整门禁失败与测试根因（2026-11-03 13:25 +08）

草稿PR87首次CI41582566377的Node20/22均失败：1375通过、component-sources三语3项超过既有5秒预算；未触发部署。实际instrument显示fixture先location.hash赋值再手工hashchange，JSDOM另外排入77原生popstate、77额外hashchange和每语35,959次全表filter。仅详情遍历改为history.replaceState+单次显式hash事件，前半真实back/popstate/旧URL测试保留；全部77详情、75次完整代码fetch与复制断言保留，未增加timeout。新计数断言旧实现每语154而非77真实3红，改后15/15绿，单语详情约1975.6ms→972.9ms仅是同机fixture观察，不能外推整轮收益。独立提交445876f。

首轮720完整日常矩阵716绿/4个seat-map normal失败（en/TW两尺寸）；首轮原生复制停于57/450同项。实际图和命中测试证明进入标签移动时嵌套滚动把iframe顶移至-129px，移除标签y36px落入sticky工具栏25–76px，500ms普通click有时未完成自动恢复。新700ms真实chip/opaqueiframe/stickybar fixture先21绿1红，再在共享checkKokonut中等实际可读并恢复存在的hostiframe后普通click；不force、不增500ms点击超时、不降98%可见阈值，不改产品源码。补无host独立工程路径回归，避免将画廊外工程误当嵌套iframe。正常三语两尺寸座位图6/6定向EXIT0。该问题与旧D004真实描边缺失不同，保留两类根因边界。

当前另外真实通过：本地生命周期40+独立nullCanvas触屏、旧Magic/Primitives20+3降级+触屏、旧减少动态36、页脚6、HTTP当前产物186字节校验、单独标记6秒延迟复制6组。截图和首轮失败均保留在.audit/run-20261103-manual；720/450最终重跑及新版CI/部署仍待完成，PR仍为草稿。

## 第二轮CI实际产品失败，继续停发（2026-11-03 13:40 +08）

Head5116d45：本地最终1380Vitest/142文件+97Node、720/720（278176ms/2worker18context）、原生复制450+旧12（686221ms/单路）均EXIT0。CI41583885364两Node job相同测试与46页2147安全产物通过，Node22 i18n、基线30、旧reduce36通过；daily完整720unique实际707绿13红（405599ms/31context），后续slow-copy与Deploy跳过，整体FAILURE。不把本地覆盖率冒充CI/生产通过。

9项location-picker失败均390宽三语×三模式：固定针实际中心Y150，但真实祖先clip.bottom146.5，288px地图被短stage裁掉，不归因为CPU。4项ai-branches是cn/en两尺寸toggle：旧SVG轨道dasharray停在0.891–0.987而新增轨道为1，属于中途减少动态未静态完成。原错误、13张失败图、788件CI证据及每step结果位于.audit/run-20261103-manual/pr87-ci-41583885364-*。

按同轮spec修订默认通过继续TDD修复两类原症状。PR87保持draft，未合并/部署，正式新增计数仍待生产确认。下次CI必须使用修复的新输入，不重新运行未修改的失败制品碰运气。

## CI两类产品修复与新制品（2026-11-03 13:52 +08）

Map的三个真实opaque iframe模式在原288px源码均RED；精确追加一条审查规则并经九库raw Git对象重导后，短332×188 viewport显示完整92px地图/固定针，长600×520恢复288px，现有RO resize与原strict projection误差约0.0044px，3/3GREEN。中间fixture将map自身clip等于map高度误写为严格小于，92<92失败保留，改为正确完整包含<=且不加像素容忍；原产品288px的RED仍成立。

分支使用真实当前源码+生产clock/frame，在路径画到约.8486时native切reduce，旧线条/opacity冻结RED；再补更早节点scale未完，path-only版本在1e-4节点几何断言RED。新增精确Rail reduce-only path无断点/offset0/opacity1、circle opacity1/transformnone；normal恢复原inline hover1.45，其他SVG不受影响，编辑/键盘选择新branch仍可用。四个文件组合最终37/37GREEN。新fixture不改旧strictRail8边9节点断言。

新build9 EXIT0（46页2147产物），实际HTTP186/186与当前dist字节一致；新raw对象proof23/23（其余22适配摘要不变，仅Map），9当前参考工程独立安装构建9/9与254命名文件逐字节一致。构建后最终全套、720/450、必要CI和生产验收继续执行；原13组失败未被抹除，未发布。

## 第三轮CI采样前置条件与确定性回归（2026-11-03 14:08 +08）

CI41586532131两job均143/144测试文件通过、1385/1386测试通过；唯一early fixture在native MQL执行之前未捕获200ms普通动画窗口，Map3、Rail mid和normal-scope均绿。97Node及后续构建/浏览器未运行，不能称CI通过，也不把前置条件失败称为新的reduce产品断言失败。

只修测试：bundle执行前在浏览器内同一observer回调同步记录真实path/node状态与DOM身份，真实parent消息调用生产pause API，待native Animation.pause.ready后记录B，parent原生50ms后记录C且严格C=B。early实测dash.021676/scale.521610，未注入动画数值；再由Node执行native MQL并验证原完整墨迹/几何、编辑和键盘操作。Node不再抢200ms窗口；等待预算1500ms未增加。CI无ENV也在既有上传目录保存failure截图/JSON并重抛原错。最终Koko组合37/37 EXIT0；产品CSS/JS及依赖不再变化。

按现有排序规则追加0661d23真实committer时间05:53:22Z的Map/Rail两项实质更新记录，首次收录仍03:18:13Z，其他18新项与旧55项不刷新；新时间契约先1红15绿、补真实commit更新后16/16绿。该记录仅改变两项排序元数据，不改预览、提示词、复制工程及组件实现；完整旧/新交互矩阵仍对应同一build9组件字节，新增三语双尺寸更新排序定向验收单列。

## 第四轮CI仍停发：邮件编辑前缀（2026-11-03 14:22 +08）

41588057736两Node job全量144文件1387Vitest+97Node/46页2147产物通过，Node22 i18n、基线30及旧reduce36通过；完整daily366048ms/2worker19context，719绿1红。Map/Rail两项36/36绿；唯一Email en1280normal最终Undo实际正文保留旧prefix，失败PNG证实同一body字符串而非动画双DOM，slow-copy与Deploy跳过。原788CI文件和failure PNG完整保留。

继续停发并按新spec确定性复现startEditing延迟RAF对原生选区的竞争；不修改测试输入操作来掩盖正文，不重跑旧制品碰运气。原生输入与用户光标/初始焦点契约均须保留，修复后再完成必要验证。

## 邮件选区原症状修复（2026-11-03 14:35 +08）

新真实EmailDraft/opaque iframe测试在正常原生autoFocus之后执行原生selectAll：选区0..32，旧source RAF迟到后32..32，随后trusted insertText使value精确等于旧32字+新23字，与CI同症；没有mock RAF/selection/value/input。独立layout effect仅依赖editing进入，原生全选保持0..32，输入后精确23字。正常Home后插入cursor7不会随body变化跳尾，Escape重进末尾；真实冻结clock+native reduce编辑、发送callback及两次Undo正文全部精确通过。3/3先红后绿EXIT0，截图实际查看，旧原文和中间状态保留。

source修复7b68116的实际committer06:32:13Z单独追加A002更新记录；Map/Rail仍05:53:22，所有20项首次收录03:18:13不变，其他17项不刷新，时间契约先1红15绿再16/16绿。共享检查增加fill后实际inputValue完整一致断言，未增加等待或改变输入操作。所有输入仍raw Git重导，生成文件由build产出；第五CI与最终全量/生产验证仍待。
