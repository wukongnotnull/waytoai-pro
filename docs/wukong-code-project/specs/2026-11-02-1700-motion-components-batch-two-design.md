# 外部动效第二批整合

## 问题与目标

用户要求按AGENTS.md整合规则执行，并确认优先扩充现有Velora、Fluid、Libraries.dev。沿用已锁定版本，不升级源码。本批新增5项，原401项保留，总量406。spec按用户长期授权直接通过。

## 架构与组件边界

沿用本地React沙箱预览、普通JS主图库、三语提示词与完整导出工程。通过已实现的输入锁和Git原始对象快照导入；扩充现有来源的文件/依赖闭包，不新增运行依赖。生成器按目录计算条目及每来源数量，去除首批数量假设；不进行无关来源通用化重构。

## 接口、数据与行为

| ID/ref | 效果和本站演示 | 分类 | 与已有效果的差异 |
| --- | --- | --- | --- |
| V004 / velora--animated-beam | 三节点连接线上的渐变光束；按钮反转方向 | graphics/shapes | 区别于背景网格光束和环绕集成图标：连接任意DOM端点，随容器resize定位 |
| F004 / fluid--carousel-dots | 4页内容与圆点同步，当前圆点拉长并填充；点击切页、悬停暂停 | navigation/switching | 区别于数字分页及整幅拖拽轮播：可复用的圆点导航和每页计时填充 |
| F005 / fluid--thinking-indicator | 圆环/无穷SVG路径连续变形，字词轮换及shimmer | overlays/feedback | 区别于已有文字渐变/思考shimmer：新增可插值的循环图标形态 |
| B004 / libraries--thinking-orbs | 点阵球在working/searching/shaping状态切换 | overlays/feedback | 区别于无穷小图标：Canvas点阵空间结构及不同任务状态，可切换 |
| B005 / libraries--voice-glow | 底边彩色光晕随0–1模拟强度变化，滑杆及按钮控制 | media/playback | 区别于移动边框：静止于底边，几何响应输入强度；明确标为模拟信号，不录音 |

条目名称、说明及提示词提供简繁英，预览控件使用可理解的英文并在使用说明中解释。source/code/preview/许可末尾沿用现有契约；保留旧9项ID及深链。暂停、减少动态和离屏策略复用宿主与上游paused参数，需要时提供静态文字状态。

## 约束、兼容性与非目标

只导入公共MIT源码，Libraries新包保留各自LICENSE；继续保留原Metal FX的Apache/NOTICE及字体/npm依赖许可。不使用Pro、模型、录音/网络接口。高亮笔、轮换提示输入框因已有近似项暂缓；voice-ring为未发布私有workspace包，本批不接入。未达标项记录原因，不用截图或错误占位充数。

## 错误处理与运维

输入锁路径扩展后进行干净checkout和许可校验。参考代码的包名从实际package.json读取（thinking-orbs/voice-glow不能套用旧slug别名假设）；参数同时驱动预览与导出。VoiceBeam构建沿用上游默认 `__VOICE_SURFACE__=false`，不启用未发布surface外观；IIFE和导出Vite配置保持一致。重新生成本地bundle，确保无新增远程资源。

## 验收标准与测试

先写第二批存在性、分类和数量计算失败测试，再导入与实现。全量契约改为按samples及来源清单计算，原集合392专项不修改。检查每项来源许可、本地文件和三语复制，更新生成器来源计数。图库/全量测试、构建、i18n、字体覆盖、浏览器5项真实交互/暂停/减少动态及移动端、代表原Canvas/DOM回归。三份来源导出工程从文件还原、安装、构建并记录；额外独立依赖路径分别覆盖。保留spec、计划、README与issue记录，不自动提交推送。
