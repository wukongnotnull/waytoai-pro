# 优化轮来源检索与 SmoothUI 实施记录

本分工为来源检索、去重与 SmoothUI pack 实施。正式收录状态以本轮最终全量门禁、部署和线上验收记录为准；此文十项均先列为待验收，未以编译数量计成功。Spec：`../specs/2026-11-03-1835-motion-smoothui-design.md`。

## 实际检索来源

| 仓库/线索 | 不可变版本、许可与实际审查 | 结论 |
| --- | --- | --- |
| [educlopez/smoothui](https://github.com/educlopez/smoothui) | `bc49c8cf58607b94a4bb07c0cc54d613c3edacbd`；根 `LICENSE` 是 MIT ©2024 Eduardo Calvo。克隆后读十项完整实现、cn 与 SmoothButton 闭包、候补实现和上游 package.json；实际组件依赖 React、Motion、lucide、clsx、tailwind-merge、cva，未引用上游清单中 BaseUI/Radix 的条目不额外导入 | 选十项独立功能对象；预览使用同版本原始Git对象导入及精确适配 |
| [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) | 当前固定提交 `4dc7b5b7772e1217c8fb8d2a7aa074302180e5b4` 的 `LICENSE.md`；官方原文明确 MIT+Commons Clause 并禁止单独/打包/移植再分发组件；固定许可原文保存在临时审查目录的 react-bits-LICENSE.md | 本站需要公开完整参考组件，明确排除，不借旧fork或改写避开现许可 |
| [lasitosPT/aurora](https://github.com/lasitosPT/aurora) | `80f22f1edd2a2fc16926fae36f292e4efe68fb4f`；根 `LICENSE` 是 MIT ©2026 Pedro Lascasas Pinto。读 `src/components/gauge.ts`、package.json 与组件目录：实际 GSAP tween、可见性启动、SVG几何和Web Components基类闭包；示例 [auroralib.com](https://auroralib.com) | 非纯截图，确有实现；基础gauge与现仪表近似，其余自定义元素/Shadow DOM/GSAP运行路径需专项适配，列后续候选，本轮未导入或计数 |
| smooth-code/smooth-ui | 初次搜索命中旧同名样式库；与 smoothui.dev 对应仓库不同 | 排除该错误来源线索，不把搜索摘要当作已审查源码或实际候选 |

未检索、未读实现或许可的项目不补造数量；其他并行分工的实际跨仓库检索另见其报告。

## SmoothUI候选与差异

下列源码统一为锁定提交的 `packages/smoothui/components/<slug>/index.tsx`。在线文档均有真实组件示例，地址为 `https://smoothui.dev/docs/components/<slug>`；本地接受前仍需逐项运行，线上文档不是本站验收证据。

| 候选 | 最近旧项与明确差异 | 选择理由/状态 |
| --- | --- | --- |
| pinned-list | L317按列排序；本项是保持焦点的分组置顶/取消、容量和P键，跨组弹簧补位 | 待验收 S001 |
| duration-picker | D011单值scrub、L362一天内滚筒时刻；本项是总秒数分段时分秒，进位借位、分段输入和scrub | 待验收 S002 |
| emoji-reaction | 166单一爱心；本项多类型独立计数、真实新增picker、互斥/多选规则和键盘导航 | 待验收 S003 |
| vector-editor-toolbar | primitives上展内容面板；本项工具长按变体、快捷键、图标替换和可拖动浮动工具面板 | 待验收 S004 |
| wallet-card | L369照片扇开和Affect通知深度堆；本项账户选择listbox及逐字余额遮蔽，不是更换图片的卡堆 | 待验收 S005 |
| dither-chart | L246排名、L400同步光标SVG图；本项低分辨率Canvas+Bayer阈值透明度量化、pixelSize/matrix与图类。八类合并一项 | 待验收 S006 |
| contribution-graph | L238服务上线率条、L326比例waffle；本项年度53×7真实日期日历热图，每天具体数据提示 | 待验收 S007 |
| book | 021平面翻面、140纸页curl、153平面tilt；本项封面/背封/纸页边三平面的实厚产品对象，露侧边而不是翻页 | 待验收 S008 |
| music-toggle | L218滚动停靠mini播放器；本项实体唱片转动+环形进度及键盘定位，触屏range驱动同一真实状态。明确视觉模拟、不播放音频 | 待验收 S009 |
| swap-panel | D002同族单位换算；本项双资产身份换位、Max余额、报价fee/impact/slippage及本地review状态。无钱包或真实交易 | 待验收 S010 |
| switchboard-card | 实际循环变光点阵，与magicui flickering-grid接近 | 已读完整实现，重复排除 |
| exposure-slider | 实际尺带拖动与正负环形值，和Kokonut tip-selector尺带及movin scrub接近 | 已读完整实现，差异不足暂缓 |
| ai-context-meter | 容量环+悬停breakdown；现进度环/提示已覆盖主要运动 | 已读完整实现，优先级低，不计新增 |
| image-metadata-preview | 实际图片随测量信息板上移/模糊揭示；依赖react-use-measure与SmoothButton | 已读完整实现；短frame/减少动态布局风险和核心差异不够优先，保留候选 |
| ai-approval | 选择后唯一结果扩展、其余选项折叠；Affect decision-inbox已相近 | 已读选项状态和motion实现，重复排除 |
| ai-artifact | preview/code方向切换及Clipboard；主要动作与既有tab/代码复制接近，另需沙箱复制处理 | 已读实现，差异和验证成本不优先，暂缓 |

SmoothUI完整源许可落地为 `scripts/vendor/motion-components/smoothui/LICENSE` 与 `public/motion-prompt/components/licenses/smoothui.txt`，还包含实际打包第三方许可。原始范围14文件及SHA记录见 raw导入清单和输入锁；不引入新字体，使用既有本地Inter及其OFL全文。

## 定向TDD与实际缺陷

- 目录契约先2FAIL（缺少10项），再2PASS；逐项读真实taxonomy树合法路径，非来源分类。
- Asia/Shanghai午夜的原 `createDayData` 把2026-01-01变成2025-12-31且丢失count3，实际源函数执行RED后以本地civil日期修复；显示ISO日采用本地noon，避免负时区再减一天。原日志 `.audit/smoothui-calendar-timezone-red.log`，GREEN另存。
- 首次本地60组合预检50PASS/10FAIL：8个真实产品失败为emoji picker在减少动态下透明、唱片进度环SVG停在旧值；2个夹具失败为退出中的Ellipse子项和主工具重名，不把二者混淆。原始 `.audit/preflight-smoothui/` 保留。
- Picker的Motion div嵌在普通span内，父Presence不能自动覆盖其closed初始变体；仅减少动态改initial=false。唱片减少动态使用同几何普通SVG circle声明当前progress；normal原Motion块完整保留。
- 时长分段原输入依赖600ms timer清typingRef；实际native键盘间隔700ms、冻结preview clock时仍把1/2合成12。原始RED `.audit/smoothui-unit-red-confirmed.log`；精确适配以真实原生event.timeStamp判断输入窗口，不改帧钟、不注入值，保留窗口内两位组合。
- 严格paint guard使用既有 readable 的opacity>.99及98%裁切面积，补文字ink、SVGstrokeWidth/非透明stroke检查；测试曾真实抓出旧弱guard放过clip/透明字/零描边的情况，未放宽验收。
- SmoothUI单仓theme语义色未注册于本站既有Tailwind；实际duration surface读回RGBA全0。先保存theme RED，再仅在[data-smoothui]作用域补实际用到的语义色class与变量映射，不修改旧来源主题。
- 小frame图表、年度热图控件和钱包按钮以实际参数/容器紧凑，保证图形和操作同屏；Dither同一参数height84、钱包stackOffset7同步到目录和工程。

此文记录截至定向修复。最终通过数、三语双尺寸各模式、独立参考工程还原、复制、触屏、完整CI/部署/生产验收由root统一补充；未执行内容不计通过。

## 后续定向验证与交互收敛

- Book减少动态下原host禁止实际侧转，真实冻钟源组件键盘测试RED后，改为保留turned状态并立即显示同一侧面；normal保留上游transition。checker读取实际DOMMatrix角度20°±0.5，不只查aria。
- 单测10/10与目录/TZ3/3通过；完整新产物cn×2width×3mode预检60/60通过，40.176s、单worker6context，证据 `.audit/preflight-smoothui-v2/results.json`。此为前置局部矩阵，不替代最终三语/CI/线上门禁。
- 随后发现Swap资产chip未传可选onSelectToken而看似可点却无行为。实际源host原生按键测试RED，给两个固定本地资产传直接对调callback，并补chip选择与Flip双动作回归；不连接钱包或外部报价。该更改晚于上述60证据，需单项新产物复验及后续最终矩阵，不能沿用60结果宣称此修改已验收。
- 原生触屏候选11case覆盖全部十项（音乐额外play与seek），交由root统一执行；未将候选case当通过。

- build4（10:53:13Z）包含最后资产chip回调后，Swap严格6组合（cn×双宽×正常/初始/中途reduce）全部PASS，退出0，4791ms，单worker/6context。真实资产chip选择、Flip往返、Max50、输入超额错误、有效报价和本地review全部实际验证；证据 `.audit/preflight-smoothui-swap-v4/results.json`。至此本pack实现冻结，最终全量/CI/生产仍由root验收。

## 最终视觉门禁发现的真实阻塞与Swap修复

最终冻结new20×简中×双宽×三mode的120原图逐项以不缩放完整iframe接触表审查，11全图复查，保存failed `.audit/final-local-visual-review.{md,json}`，不能把原1080自动通过称完全视觉通过。Swap存在Fee文字被Flip覆盖及短框支付组裁切；Emoji存在选后ghost菜单/右侧裁切，后者由独立验证分工负责真实gallery/完整动画冻结链路修复。

Swap源码fixture真实RED两项：682×384的Fee逐字Range中心hit到了Flip，344×194 pay标签可见比例0（`.audit/smoothui-layout-red.log`）。先加保留严格readable+逐字遮挡+实际控件尺寸的checker，再用仅本pack CSS修复：宽框换向按钮正常流，短框两资产并列并保留原identity布局运动；CTA/Flip44px、资产按钮36px、输入≥32px、报价≥10px。新增首次复验抓到宽框输入仍24px，再补min-height32，没有降低断言。最终Swap源fixture2/2GREEN（`.audit/smoothui-swap-layout-green.log`）。等待root统一raw导入/生成后再验证真实图库；当前GREEN不是旧dist修复声明。


### CI手机经典滚动条实际裁切根因

41643412644的英文两张原始失败图已完整打开；三语phone模式同症。保留.audit/ci-smooth-scrollbar-red/results.json：真实15px native scrollbar使iframe327×184，Pinned stage158高/scrollHeight172/scrollTop9，首行实际被顶裁；Emoji菜单170×50到x=-4.59375，被stage左边界5裁切。进一步computed证明popup span仍translate:-50%，生产preview.css将源translate:0 0优化丢弃，right锚之后额外左移85px。

新增两项使用生产编译CSS、不叠加原始样式的327×184回归，真实2FAIL（.audit/ci-smooth-compiled-red.log）。最小CSS将短框Pinned行padding由5改为3px 5px、gap3改2，保留14/12字号与44px触控；仅Emoji包装器显式--tw-translate-x/y:0，使生成器不能靠删除零translate恢复旧Tailwind偏移。未改geometry API、字体、scrollIntoView、沙箱、许可pin或readable>0.98门槛。等待统一生成后的实际GREEN。

- 统一生成后，原327×184生产CSS两项回归2/2GREEN（2.33s）。真实图库两项×双宽×三mode实际12/12PASS（6.798s）；另在与RED相同native15px滚动条布局复验2/2，Pinned三行44px、stage158/scroll158/scrollTop0，Emoji初始两reaction展开菜单x80.40625/y8/w170/h50且wrapper translate0。12图库全图+2native全图均实际打开，证据.audit/ci-smooth-scrollbar-repair-summary.json。此为定向本地GREEN；完整新CI/模板/全量/线上仍由父任务统一执行。
