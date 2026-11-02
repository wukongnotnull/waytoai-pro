# 2026-11-03 每日整合实施/检索记录

基线 bbc802d / 427项。上一批20项已验收，无待发布代码。新隔离工作区不改用户工作区。

## 检索

搜索词：`github animated UI components MIT react motion fancy components`、`github ui interactions components MIT animated navigation cursor`、`site:github.com fancy components danielpetho`、`site:github.com animata design animated components`、`site:github.com raza-ahmed movin-components`。从真实Git checkout审查六个仓库，不以搜索摘要许可结论代替源码。

| 仓库 | HEAD | 许可与本轮决定 |
| --- | --- | --- |
| raza-ahmed/movin-components | 1f39ba4f4debacdbede03d66897f5b11fe241ce9 | MIT-0全文；18功能候选，均仅react，除strength含Tailwind外多数自带隔离CSS |
| danielpetho/fancy | f9f62c61207b2dd3210476dd98af3c9a5be24094 | MIT ©2024 Daniel Petho；弹性线、边界反弹候选，Motion/hooks依赖闭包 |
| codse/animata | 25c27e5a874c60a56dcc1609df3b2c4f5f8456f8 | MIT ©Animata；审查图表/text目录，计数、普通进度、柱图与现有集合重合，保留其他候选待后续独立差异审查 |
| nolly-studio/cult-ui | d71b1428b811c2779d46ea41b7ef8c9f9c9991c2 | MIT ©2023 Jordan-Gilliam根许可；有公开/Pro内容边界，本轮不导入，不能仅按根许可认定Pro可复用 |
| Rkj0123/motion-ui-skill | 3e63c176d00bed8f22d4a88d5158f1e898359c96 | MIT ©2026 Saurabh Chauhan/Motion UI Contributors；目录含多种第三方风格实现，逐文件来源待审，不导入 |
| Chadi11/animatekit-ui | 7375d3ac1a5a3a1dcaea57a1060d984ec9fcba03 | checkout根无独立LICENSE，宣传不能代替许可，暂缓 |

Movin公开预览 https://movin.design/components/inputs/<slug>/；Fancy公开预览 https://www.fancycomponents.dev/ 。Movin普通float-label、mask/count-ring、glow/neon/border variants和Fancy下划线、pixelate/text-path不入本批：158/L209/L299/L373/141/131及已收录近似能力，只有名字/样式变化不够。Fancy物理gravity需matter-js且复杂资源生命周期，暂缓；变量字体需要另外可追溯字体输入，本轮不接入。

## 每项差异比较

| 候选 | 最近存量 | 独立差异 |
| --- | --- | --- |
| histogram | 062/F003/L305 | 双端分布柱高亮并汇总实际过滤数量 |
| convert | P002 | 解析单位族并多行换算缓动，不是单值显示 |
| natural-date | L362 | 英语相对日期解析/日历chip翻入，不是滚轮选时 |
| domain | L264 | 方向键循环幽灵域名+Tab采纳，不是拼写错误建议 |
| strength | 159 | 按字符构成分段强度反馈，不是通用有效/无效 |
| code-slots | 159/L232 | 单输入多cell数字滚入/完成合拢，不是通行密钥登录 |
| date-range | L279 | 双端跨周连续区间带与悬停预览，不是单预约时段 |
| dial-time | L362 | 输入24h驱动模拟钟指针过冲，不是滚筒时间选择 |
| xy-pad | F003 | 单pad同时控制两轴并留拖动尾迹 |
| calc | L278 | 自由算式解析、逐字总额动画、Enter采纳，不是固定席位乘法 |
| scrub | 063 | 标签水平拖曳带标尺与Shift十倍步长，不是加减按钮 |
| angle | L331 | 环形角度输入带吸附/数值/渐变，不是随机抽奖 |
| redact | L396 | 实时识别多个电话/邮箱区段、遮盖擦除，不是整体剧透遮盖 |
| chips | 061/L285 | Enter成chip/重复轻推/Backspace还原可编辑文字，非过滤或邀请状态 |
| match | 159 | 逐字符珠链匹配/错误节点摇动/完成连链 |
| query | L249/L268 | 多种key:value词法高亮/否定词/键值补全，不是结果预览或@提及 |
| combination | L350 | 三段转盘输入驱动锁栓，不是布尔锁开关；不声称鉴权 |
| haiku | 159 | 5/7/5英语音节逐行亮珠及印章，不是通用长度校验 |
| elastic-line | 004/010 | 指针靠近抓取曲线、拉远脱钩并弹回，不是自动描边/通用过冲 |
| screensaver | 096/123 | 任意DOM子元素在容器四壁碰撞反射，速度/角度/尺寸参数，不是浮动或重力弹跳 |

## 状态

Spec已自查默认通过；先运行失败测试，再导入与实现。以上全为候选，未计正式新增，尚未提交/推送/发布。
