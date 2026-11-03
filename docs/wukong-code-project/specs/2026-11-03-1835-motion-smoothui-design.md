# SmoothUI 十项功能动效接入

用户要求立即执行优化后定时任务，正式新增不少于20项且完整验收；本 spec 为其中十项候选接入，按长期授权直接通过。锁定 educlopez/smoothui @ bc49c8cf58607b94a4bb07c0cc54d613c3edacbd，MIT ©2024 Eduardo Calvo。原始 LICENSE 全文、实际依赖许可和本地字体均保留；此阶段未验收条目不计正式新增。

| 条目 | 最近旧项 | 核心差异与验收 |
| --- | --- | --- |
| S001 pinned-list | L317排序、Affect通知堆 | 单列表分组置顶/取消、最大数量和P键；被操作行保持焦点并弹簧跨组移动 |
| S002 duration-picker | D011数值scrub、L362时间滚筒 | 总秒数分解为时分秒，进位/借位、分段键入与横向scrub；不是选择一天内时刻 |
| S003 emoji-reaction | 166单一爱心burst | 多表情独立计数、互斥规则、弹出键盘emoji picker、新增类型；不是换皮like |
| S004 vector-editor-toolbar | primitives toolbar-expandable | 工具组的长按变体/快捷键/当前图标替换、可拖动浮动面板；不是展示消息内容 |
| S005 wallet-card | L369照片堆、notification-stack | 可选账户实体卡的3D前后关系及余额逐字遮蔽，保留键盘listbox和显示/隐藏 |
| S006 dither-chart | L246/L400数据图 | 单一Bayer阈值像素渲染管线支持真实数据和图类切换；八种图类只计一项，不按换色拆卡 |
| S007 contribution-graph | L238 uptime、L326 waffle | 固定年53×7按真实日期定位的热图、月/日维度与逐日数值tooltip；补键盘/触屏访问 |
| S008 book | 021翻面、140纸页卷曲、153平面tilt | 产品对象包含封面/背封/页边的实际3D厚度与书脊光影，侧转展示纸页侧面；不是翻页或给平面换图。触屏/键盘增加侧转控制 |
| S009 music-toggle | L218滚动停靠播放器 | 唱片盘旋转、环形进度、真实按键seek和触屏range；本站明确模拟控件，不宣称播放音频 |
| S010 swap-panel | D002单位换算 | 两个token实体身份重排、Max余额/对调、滚动报价和fee/impact；本站明确本地报价演示，资产chip在两个固定本地资产间直接对调，不接钱包或交易 |

使用原始Git对象可复现导入，保持不可变源函数与props；仅允许别名、响应式减少动态、无钟表依赖的终态、可访问性及容器适配，不放宽沙箱。保留有状态控件，不能通过减少动态重新mount丢失用户状态。共享cn闭包补订阅式reduced hook与stable Presence，保留正常动画参数。所有来源适配明确写入 reviewed-adaptations 的精确替换。

分类仅用现有合法二级路径，三语name/meaning/use与实际parameters、完整参考工程一一对应。宿主CSS限[data-smoothui]作用域。独立导出工程包含所有实际源码、cn及SmoothButton闭包和完整许可，不导入仅出现在上游package.json、实际未引用的BaseUI/Radix。

先写缺失目录契约失败测试，再实现catalog和host。实际功能/可见终态由共享checkSmoothUI用于定向预检与最终本地/生产验收：正常/减少动态/暂停、桌面/手机，键盘/触屏适用场景，三语复制和全量来源契约。Canvas失败保留文本数据替代；不将DOM存在当作绘制成功。先稳定定向预检再冻结输入运行全量，原始失败与复跑均保留。

## 最终视觉审查后的布局修订（默认通过）

原冻结截图显示Swap换向按钮覆盖Fee金额，短frame最终焦点滚动把支付组裁出；作为发布前阻塞，保留原1080自动PASS及failed视觉报告。真实源fixture中682×384用逐字Range中心的elementFromPoint证明Fee被遮挡，344×194支付标签可见面积为0，先RED再实施。仅本pack CSS给宽框换向按钮独立流空间，短框改为两个资产面板并排、中央44px换向区、44pxReview、36px资产按钮/至少32px输入和≥10px报价，保持identity布局运动。三语介绍相应称两个面板，不声称固定两行。新增终态验收在不滚动各控件的情况下检查pay/receive/input/fee/review同时98%可见，Fee逐字无其他元素覆盖，并校验实际触控尺寸。上游函数/参数/许可不变。修复后所有受影响导出和验证计划重新生成，不将旧图或旧参考安装证据冒称新输入通过。


### CI经典滚动条窄框验收补充（默认通过）

Linux CI的390手机真实截图发现Pinned首行1px顶裁、Emoji170px菜单左裁；本地显式15px原生滚动条/稳定gutter实际复现327×184 iframe，不修改字体或任何几何API。Pinned真实stage158高、scrollHeight172、原生焦点后scrollTop9；Emoji生产编译CSS移除了零translate声明，保留的Tailwind --tw-translate-x:-50%在right:0后仍额外左移85px。

验收：以生产实际编译CSS、327×184真实iframe，完整键盘置顶流程后三个实际行高≥44、全部行位于stage内且无纵滚动；展开菜单和全部四个选项沿用readable>0.98及opacity>0.99，不以滚动或阈值放宽绕过。最小范围为本来源短框行padding/gap与picker包装器的Tailwind位移变量归零；normal内层Motion动画保留，许可/来源锁不变。新两项生产CSS回归先2FAIL，保留.audit/ci-smooth-compiled-red.log；统一生成后才核GREEN，不能把临时注入或旧dist当修复发布。
