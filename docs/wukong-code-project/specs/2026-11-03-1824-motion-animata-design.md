# Animata 十项正式候选设计

用户要求立即完整执行优化后的 Motion Prompt 轮，保持至少20项及完整验收。本子范围交付10个 Animata 候选；仅在整轮完整验收后计入正式新增。Spec 按长期授权直接通过。

来源：`codse/animata@25c27e5a874c60a56dcc1609df3b2c4f5f8456f8`。`LICENSE.md` 原文 MIT，版权仅 `Copyright (c) Animata`，不猜年份。依赖闭包为现有 React、Motion、Lucide、clsx、tailwind-merge；不新增字体、图片请求或远程服务。原仓库 stories 里的远程图片不用，团队成员头像以本地 SVG 数据样本提供。

| ID/slug | 实际上游实现与最近旧条目 | 新增差异/验收 |
| --- | --- | --- |
| N001 water-tracker | widget/water-tracker；L299 usage-meter、L372 XP | 点击累计饮水，竖向真实液位按毫升/目标升高；达到目标停止增加，而非警告线或升级横条 |
| N002 survey-card | card/survey-card；L261 rating-breakdown、L248 feature-vote-board | hover/focus 将相同占位柱按传入真实票数比例展开并突出最大值；不做星级过滤或点赞排序 |
| N003 reminder-scheduler | card/reminder-scheduler；D003 natural-date、D007 date-range | 重复开关同步频率禁用与独立日期翻片，非日期解析或区间背景 |
| N004 calendar-widget | widget/calendar-widget；D007 date-range、K009 slot-picker | 横向日期轨自动居中，圆形共享选择背景与当天事件/空状态联动；不是区间或时间段安排 |
| N005 score-card | card/score-card；L227 live-orders、L246 bar-race | 模拟进球令比分闪动、外框展开显示进球者后收起；非表格入场或图表排行 |
| N006 team-clock | widget/team-clock；D008 dial-time | 展开团队列表、点选成员相对时差，时针及扇形时差联动；不是手填约定时间。明确为相对本地时差，非 IANA时区转换 |
| N007 gooey-tabs | tabs/gooey-tabs+shared；F001 tabs、B002 liquid-menu | 图标标签网格展开和间距变化经过 SVG GaussianBlur/ColorMatrix 粘连；真实手动键盘选择，同一个标签示例不拆成多项 |
| N008 sibling-focus-nav | container/sibling-focus-nav；L228 glow-border、L154 spotlight | 活跃链接保持清晰，非活跃兄弟按 CSS :has 变暗/模糊；焦点与触屏链接本身真实可用，非鼠标光斑 |
| N009 ring-chart | graphs/ring-chart+donut-chart；M008 dual-arc、K004 spending-ring | 三个独立目标同心连续进度描边，可切换实际进度组；不是单目标双缺口百分比或转动分段支出环 |
| N010 boids-ecosystem | background/boids-ecosystem；L341 particle-network、L352 flow-field | 每个邻居实时 alignment/cohesion/separation，加指针排斥及吸引点；三角群游而非独立粒子连线或预设向量场。减少动态/无Canvas保留同群三角静态图和参数控制 |

所有完整上游路径在 `scripts/motion-components/animata-catalog.mjs`，另外锁定 `lib/utils.ts`、MIT全文、tab shared和donut依赖。只通过既有 raw Git导入，vendor及产物不手改。必要可访问性/紧凑尺寸/减少动态适配须精确登记 replacements，保留上游算法。

预览是可独立滚动的真实组件，默认不自动触发用户动作；重置为本地演示适配。短iframe不裁切不可达的控件，交互/视觉终态检查要求实际高度、比例、描边、布局变化。内容提供简繁英名称、介绍、用途、参数、提示词/工程；来源详情和统一页脚由父任务接线。

TDD：先运行缺失目录/真实比例检验失败，再实现独立source pack与检查器。父任务负责共享导入/生成/锁/全量及浏览器执行；本子范围不绕过全轮门禁、不擅自占用剪贴板流、不提交或发布。

分类确认：N009三目标环的交付目的是同时跟踪目标完成度，使用既有 `data/metrics`（指标、仪表与进度），不按卡片外壳或泛称chart分类。其余项按目录中的最终功能路径。

N006验收补充：十二刻度须围绕钟面均匀分布，实际中心半径落在钟面尺寸34%–46%之间，时/分/秒针实际边界保持钟面内。原上游按小刻度自身46%位移，紧凑72px钟面实际只离中心9.2px，遮盖手针。本站按clockSize适配刻度半径与长度，保留全部时间/时差算法，计为本项实现修复，不增加新增数量。

N003最终门禁根因修订：真实原生输入揭示100ms自动初始化相对翻转会让最初weekday状态与check相反、撤销快速手动选择或反转新重复preset。首paint使用Boolean(check)，仅当check变化时useLayoutEffect绝对同步check；取消100ms演示启动翻转，保留原duration-1000实际点击/键盘日期翻片。单测必须使用实际导入组件与原生产clock，在首次clock tick前输入，恢复至220ms后检查全部7日、重复频率、手动选择及nativeMQL后的DOM身份。既有断言不放宽。
