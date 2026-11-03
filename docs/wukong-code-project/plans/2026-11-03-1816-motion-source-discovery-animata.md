# 本轮来源发现与 Animata 实施记录

本记录属于优化后手动完整轮，起始由主任务计时。子代理只处理独立来源研究及 Animata pack，不触发提交或发布。以下“拟收录”仍需整轮正式验收，不是已完成数量。

## 实际检索与取证

通过 GitHub/公共项目检索 Animata、UI Layouts、react-spring UI示例并 shallow clone 三个公共仓库，随后按实际 HEAD 固定版本阅读源码、LICENSE及依赖。未声称这三个仓库是本轮主任务全部检索范围；其他代理独立搜索记录另列。

| 仓库/本地只读checkout | 不可变提交 | 完整许可/精确版权原文 |
| --- | --- | --- |
| codse/animata；`/tmp/motion-opt-20261103-sources-b/animata` | `25c27e5a874c60a56dcc1609df3b2c4f5f8456f8` | `LICENSE.md`；MIT；`Copyright (c) Animata`，无年份 |
| ui-layouts/uilayouts；同目录`uilayouts` | `88d827d7ec342917ca06f6894e5add65fabbe5d8` | `LICENSE`；MIT；`Copyright (c) 2024 UI LAYOUT` |
| pmndrs/react-spring；同目录`react-spring` | `83e476061290532ab517c4d4dfd60de21589e78e` | `LICENSE`；MIT；`Copyright (c) 2018-present Paul Henschel, react-spring, all contributors` |

在线实现入口：[Animata文档](https://animata.design/docs)、[UI Layouts](https://www.ui-layouts.com/)、[react-spring官方示例](https://www.react-spring.dev/examples)。在线链接用于发现，实际收录依据是锁定提交的源码，而非网站宣传。Animata文档部分历史changelog对Survey/LED的描述与当前代码不一致；本轮只按当前真实源码编写说明。

## Animata 拟收录十项

完整差异、约束及验收标准见 [spec](../specs/2026-11-03-1824-motion-animata-design.md)。共用闭包 `lib/utils.ts`（只保留cn并追加审查的减少动态helper）、`LICENSE.md`；仅以下源码及明确闭包导入。未导入网站、stories、Pro、远程图片或新字体。依赖React/Motion/Lucide/clsx/tailwind-merge沿用本站锁定依赖。

| ID | 上游源码 | 预览文档路径 | 最近旧条目与决定 |
| --- | --- | --- | --- |
| N001 | `animata/widget/water-tracker.tsx` | `/docs/widget/water-tracker` | L299/L372是用量警告/升级横条；此项是毫升累积竖液位+达到目标停止增加，拟收录 |
| N002 | `animata/card/survey-card.tsx` | `/docs/feature-cards/survey-card` | L261星级过滤、L248投票排行；此项为焦点揭示静态实际票数比例并标最大值，拟收录 |
| N003 | `animata/card/reminder-scheduler.tsx` | `/docs/feature-cards/reminder-scheduler` | D003日期解析、D007日期区间；此项为重复频率启停与独立星期翻片，拟收录 |
| N004 | `animata/widget/calendar-widget.tsx` | `/docs/widget/calendar-widget` | D007区间、K009时间段；此项为横向居中日期轨与当天事件/空状态，拟收录 |
| N005 | `animata/card/score-card.tsx` | `/docs/feature-cards/score-card` | L227入单表格/L246排行；此项为比分闪动、进球者展开与紧凑回收，拟收录 |
| N006 | `animata/widget/team-clock.tsx` | `/docs/widget/team-clock` | D008按输入旋转钟针；此项为真实本地时钟+成员相对偏移/扇形/列表联动，拟收录。不宣称IANA/DST换算 |
| N007 | `animata/tabs/gooey-tabs.tsx`、`animata/tabs/shared.ts` | `/docs/tabs/gooey-tabs` | F001滑动pill、B002加号菜单；图标标签网格展开/邻距变化经过SVG粘连滤镜，保留手动激活键盘语义，拟收录 |
| N008 | `animata/container/sibling-focus-nav.tsx` | `/docs/container/sibling-focus-nav` | 154光斑、L228发光边框；此项只弱化非活动兄弟，CSS :has覆盖hover/focus，拟收录 |
| N009 | `animata/graphs/ring-chart.tsx`、`animata/graphs/donut-chart.tsx` | `/docs/graphs/ring-chart` | magicui双缺口单进度、K004分段转盘；此项三个独立目标连续同心描边，拟收录 |
| N010 | `animata/background/boids-ecosystem.tsx` | `/docs/background/boids-ecosystem` | L341近距连线点阵、L352三角函数预设向量场；此项每帧根据邻居做alignment/cohesion/separation并支持排斥/吸引点，拟收录 |

核对旧集合时读取了192+200项名称/介绍及75外部条目目录；并对 L341、L352 完整命名工程的运动代码作关键词取证：L341是近距link/鼠标吸引/边界反射，没有邻居速度对齐；L352的方向来自 `sin(x*.011+t*.25)+cos(y*.013-t*.19)+sin((x+y)*.006+t*.12)`，不是邻居聚合。故Boids差异来自算法、群体视觉与交互，不只是来源/颜色。

## 已实际审查但本轮不拟收录

Animata：

- `card/led-board.tsx`：固定COPY/少量数字点阵，发光与悬停；与已有glyph matrix/particle text邻近，本轮不把一个字图拆成新项。
- `graphs/commit-graph.tsx`：随机生成贡献格，无动效/交互，排除。
- `widget/storage-status.tsx`：固定堆叠存储值，虽带transition类但没有触发状态改变，排除。
- `container/fibonacci-lines.tsx`：固定间距分隔线，无真实动画，排除。
- `image/photo-booth.tsx`：主要只有缩放图片，近似082 image zoom，暂缓。
- `button/swipe-button.tsx`：两行标签垂直互换，与存量标签位移按钮接近，暂缓。
- `card/subscribe-card.tsx`：只skew/hover，按钮无提交状态，不作为完整订阅交互收录。
- `card/WebHooks-card.tsx`：悬停时点在双节点间平移，近似V004而用途不更完整，暂缓。
- `card/comment-reply-card.tsx`：真实本地回复，但与A004已有回复线程接近且有无行为的header按钮，暂缓。
- `card/card-spread.tsx`：堆叠/fan与L369、L308相邻，未形成足够独立价值，暂缓。
- `feature-cards/content-scan.tsx`：真实扫描运动，但“AI probability”仅计时模拟、含innerHTML与异步生命周期适配负担；本轮不接入或宣称真实AI分析。
- `widget/music-widget.tsx`：本地play标志和图标缩放，无实际媒体流；原样不算已验收媒体播放器，暂缓。

UI Layouts：

- `apps/ui-layout/components/ui/datetime-input.tsx`：真实日期/时间控件，但须还原Radix/Calendar及website UI闭包，已有日期/时间候选覆盖，暂缓独立验证。
- 同目录 `color-picker.tsx`：实际react-colorful指针选色+popover/clipboard，增加专用依赖与EyeDropper能力分支，本轮未运行，保留候选，不算正式。
- 同目录 `magnified-doc.tsx`：当前源码实际导出普通Radix Tooltip，没有宣传名称暗示的文档放大实现，排除对应效果声明。
- 同目录 `progressive-carousel.tsx`：rAF进度+快进换页确有实现，但近似F004计时轮播导航；未仅换外观新增。

react-spring：

- `demo/src/sandboxes/draggable-list/src/App.tsx`：真实useSprings/useDrag行重排，区别L317程序排序，保留候选；需新增@react-spring/web、@use-gesture/react、lodash.clamp、lodash-move闭包，未独立还原，不计正式。
- `presence-upload-queue/src/App.tsx`：真实本地模拟队列进度/移除/清理已完成，区别V005文件选择，保留候选；新Presence API和依赖需独立版本安装验证，未计正式。
- `rocket-decay/src/App.tsx`：真实拖动速度衰减与朝向，但依赖vec-la/gesture/spring，且缺少当前宿主边界和键盘方案，本轮暂缓。
- `css-variables/src/App.tsx`：CSS变量颜色循环，近似095渐变循环，不为数量重复收录。

## 实施与前置失败

- 18:22:38 目录尚未交付，专属contract RED；18:27:58 首项GREEN。
- 18:29:47 实际taxonomy树回归发现 `data/dashboards` 猜测路径不存在，RED；18:29:50 改为现有 `data/metrics`，10项逐层树校验GREEN。保留父任务原始失败，不把旧工作区README当最新。
- 专属数值geometry守卫RED→GREEN：拒绝只改标签却未达到实际液位、比例柱和SVG描边终态。当前两个测试文件3项通过；正式测试数量以父任务最终冻结版本重跑为准。
- v1 Presence从普通Motion根换成Fragment，实际nativeMQL测试发现Team所选Sam旧节点断开；`.audit/animata-state-tdd-red/results.json`保留。v2改为两模式稳定Children.map/Presence并移除动态isStatic后，calendar/team各实际选择节点身份及aria保留，2/2 GREEN，见`.audit/animata-state-tdd-green-v2/results.json`。这项GREEN只证明源级状态，不证明随后紧凑CSS已经验证。
- v2 精确47条适配规则/7文件通过raw源码逐条expectedCount dry-run；Reminders的100ms pending翻片加入nativeMQL一次完成与清理，已完成手动星期状态不应在reduce时重置。后续真实早期MQL和全60组合由最新统一构建验证。
- 初始手机截图发现Water动作/Survey第三行/Score按钮/Calendar事件/Team成员入口被小iframe截断。已在源码专属CSS紧凑真实布局，降低重复标题/间距而保留可读字号与实际控制；等待统一build3后真实可见终态检查，不以DOM存在或旧dist结果宣称修复。

父任务负责源输入锁/rawGit导入、完整参考工程、三语/字体、全量本地与PR/main CI、生产验收及持久证据归档。任何候选只有这些门禁都通过后才计入正式新增。

### Build3前置实测

- `preflight-animata-v3/results.json`：cn×1280/390×normal/initial/toggle×10，60实际组合，55通过/5失败，原EXIT1保留。8项全部模式通过；失败是Calendar手机3模式横裁切、Score两个normal不可达全可见。
- Calendar真实DOM诊断确认stage被后加载通用`.daily-stage`切回grid，隐式列最小宽380，事件行356超出手机可视；提高本包stage选择器明确block/min-width0，不放宽可见比例断言。
- Score原始scorer entry4秒却在3秒移除，真实不能达到readable opacity；保留500ms比分更新和3s撤回，把entry改为0.2s。精确替换版v3仍47规则。
- `.audit/animata-early-mql-v3/results.json`：原生系统reduce在初始100ms翻片尚未完成时触发，7weekday真实aria和可见tile终态全正确；另一项手动选择后切reduce，全部选择和DOM身份保留，2/2PASS。
- Boids fallback已严验90个真实三角path、准确同形d、实际非透明fill/正几何，并检查attractor切换改变真实方向；normal检查真实Canvas像素与演化。
- `.audit/native-touch-animata-cases.json`提供10项单次真实CDP tap的selector/实际状态预期；由父任务统一执行，不把生成JSON当作已经验收。
- 上述55为旧输入历史预检证据；新CSS影响整包，最终冻结版本仍需全矩阵重验，不能复用旧55冒充最终通过。当前先定向验证5个失败组合以减少预检返工。

### Fixed-month weekday correction

`animata-calendar-weekday-red/results.json` records actual390normal failure: Day1 in fixed November2026 rendered T, expected S. v4 adds one exact-count rule computing weekday offset from the supplied fixed year/month; 48 rules total. Three-language use text now explicitly says the sample fixes the30days of November2026 and provides no cross-month scheduling/time-slot engine. This is a correctness repair within N004, not an extra formal item. Await build4 client verification before GREEN claim.

### Build4定向根因复验与最终分类

- Calendar+Score实际12/12组合EXIT0，`.audit/preflight-animata-v4-targeted/results.json`，包括cn×双尺寸×三动态模式；Day1实际S、scorer全可见、compact76px及手机裁切均通过。
- 五项手机初态截图`.audit/animata-v4-phone-initial/`逐图检查；Water按钮/液位/结果、Survey三行、Team手针/两成员入口、Calendar首日/初事件、Score操作/比分均全可见（真实readable ratio1，0pageerror）。
- 分类目的回归RED N009 data/charts→GREEN data/metrics；最终生成与完整矩阵由父任务在该metadata输入上执行，以上build4通过不冒称已验证新meta产物。
- 视觉复核另报Team原上游刻度全部聚在中心（自身百分比位移造成），实际手针角度测量虽通过，但钟面可读性需父任务决定冻结前最小修复。

### Team钟面核心视觉修复

逐图复核发现原十二刻度聚在中心呈黑色花形，虽然之前手针角度回归通过，仍不应视为可读钟面完成。父任务要求冻结前修复。实际`.audit/animata-clock-face-red/results.json`记录390normal失败，首刻度radius9.199997px/height20px，无法达到72px钟面周边。先补12刻度分布/半径及三手针界内实际几何断言，再以v5新增两条精确source规则，将刻度半径设为clockSize*.39、长度max(4,clockSize*.08)，不改任何时间或offset算法。完整v5为50规则/7文件。守卫unit另拒绝刻度中心堆叠、全部重叠同一角度和手针出界；本包两个测试文件当前5项通过。等待父任务最终构建后双宽×三模式6组合及截图GREEN，再冻结；不在没有实际失败依据时扩展新功能。

### Animata source pack冻结（build5）

- 最终Team专项 `.audit/animata-clock-face-green-v5/results.json`：cn×1280/390×normal/initial/toggle，6/6通过、EXIT0，实际duration5395ms；每项检查12刻度数、实际周边半径/30度均分和三手针界内，并保留真实-3小时选择手针-90度及可反选操作。
- `.audit/animata-clock-face-native-mql-v5/results.json`：选中Sam后真实native系统reduce，原DOM仍连接、aria选择true、scroll0均保留；十二刻度实际半径28.079998–28.080002px（72px钟面），手针全部在面内，0pageerror。normal/reduced两张手机截图均已人工查看，原中心黑花恢复为清晰钟面。
- 当前source pack、catalog（N009 data/metrics）、CSS和检查器实现冻结。自有browser/context均关闭；没有本代理提交、服务器或新增worktree。只读来源checkout保留给父任务rawGit复现与许可校验。
- 本阶段是前置稳定/根因复验，不等于全轮完成；完整三语矩阵、独立参考工程、全量项目门禁、CI/部署/线上验收由父任务在冻结输入上继续。以上旧版失败全部保留，不把55/60改写为成功。

### 原freeze最终复制门禁发现Reminder真实状态缺陷（停止发布）

原freeze325ca136的local live在87/570后失败，原日志/失败状态由主任务保留；Root真实native重现确认before读取旧Tu=true，100ms bootstrap先翻false，再trusted Space翻true，300ms后重复preset仍错误。这不只是夹具等待问题。新source fixture使用实际raw-imported Reminder、未修改的production clock、opaque sandbox和真实trusted Space；clock0操作后恢复>220ms：初始7day、快速选择/preset、early nativeMQL三项均实际RED（2个geometry guard过/3个产品断言失败），raw trace/PNG位于`.audit/animata-reminder-native-red/`。v6整包仍50rule，Reminder改正确Boolean(check)初态及useLayoutEffect仅按check绝对赋值，保留真实CSS1000ms翻片；未手改vendor。下一次成功以同回归及真实站点6case为准。原473文件零diff/2860输入证明和旧freeze PASS专项绑定原提交，不能冒称覆盖新输入。

- v6由主任务重新执行raw Git导入后，同一Node22.23.2 source fixture实际5/5通过（2原geometry守卫+3新增产品回归），见`.audit/animata-reminder-native-green/vitest-results.json`。首次paint在preview clock0直接符合传入7day；trusted checkbox/Space均在clock0发生，恢复后实际clock478.10ms的Monthly preset和手动Tu仍正确；另用例nativeMQL切换后clock344.70ms状态及原DOM身份保留。每项原始事件trace及PNG保存，旧RED未覆盖。
- 该GREEN证明最新导入源码的原生状态修复；当时4342仍是旧Astro bundle，不将source fixture结果冒充站点6组合或最终全量通过。等待主任务联合生成后继续实际站点专项，新增测试和spec/计划均须纳入新冻结输入。
- 联合repair-build-6成功后，最新4342真实图库专项`.audit/repair-reminder-v6-site/results.json`实际6/6通过、EXIT0（cn×1280/390×normal/initial/toggle，2026-11-03T12:04:56.678Z至12:05:02.562Z，5884ms）。原生Space、Monthly选择、Tu手动选择和reduce模式均保留严格状态/可见终态断言。6个结果按顺序各建并关闭context，任一时刻仅1个context。
- 独立稳定normal视觉补录`.audit/repair-reminder-v6-normal-visual-v2/`包含手机/桌面各初态与Monthly+手选Tu两图，双宽均通过、0pageerror；已查看手机图，关闭时灰开关/Weekly禁用/off注记/初始三日高亮一致，开启后绿开关/Monthly/4日高亮一致且全可见。首次补图脚本第二宽对同一hash导航保留前一宽手选状态，initial=false断言失败；原`.audit/repair-reminder-v6-normal-visual/`结果保留。另`.audit/reminder-v6-initial-diagnostic/`记录独立初态0/100/1100ms均checked=false、select禁用及7day正确，证实该失败是诊断页面复用；v2每宽先about:blank隔离后通过，未修改产品或常规response。
- Reminder source pack在该真实根因修复后再次冻结，不新增无实证调整；最终新HEAD复现、全量验收和部署状态仍以主任务后续记录为准。
