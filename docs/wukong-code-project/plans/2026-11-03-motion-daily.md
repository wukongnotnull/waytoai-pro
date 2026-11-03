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


## 已实施与诊断记录（发布前快照）

- 新增两来源20项候选，未升级旧五来源/依赖/字体输入许可；来源原始Git blob与适配摘要：Movin19文件/Fancy7文件全部实比通过。首次重新导入/生成914文件一致；最后模板调整后还需再核对最终摘要。
- 先有3条失败契约再实施。浏览器红例确认histogram减少动态总数停住、chips动态reduce后Backspace退出回调冻结，均在导入器记录精确适配并重建。XY原Canvas不支持时会抛错，新增同值DOM圆点降级并保留双轴输入。俳句印章裁切已修复容器；natural-date/code-slots首次在入场动画结束前测量造成假失败，改为等待实际过渡完成。
- 首次全量1145通过/2字体失败；补充简繁字体后最终1148 Vitest/119文件、97 Node全部通过。46页/2096文件构建+i18n通过。共享node_modules路径未被旧正则识别导致打包依赖许可漏收集，新增失败回归，再修复路径识别并通过；未更改许可原文。移除新参考工程无用的设置/目录和Movin多余依赖，仍包含共享宿主实际使用的Motion。
- 360模式/语言/尺寸首跑359通过，1个domain ready等待超时，未触发产品断言/无pageerror；保留原失败。单独同项18组全通过。正在完整复跑稳定产物。首次lifecycle4项后ready超时，第二次15项后query像素比对失败。query诊断发现9个圆角边缘像素最大1RGB级差，时钟/样式/几何完全一致且活动动画0；浏览器合成量化差单独限定容差（<=16像素且每通道<=1，同时冻结状态结构完全相等），其他项仍字节相等。最终lifecycle20项像素/时钟/过滤/真实离屏及无Canvas原生触摸通过；不是把失败直接改成成功。
- 原生复制首个全量运行220项/6旧组合后旧Canvas英文手机复制等待超时；尚无该次错误详情，不归因为环境。加入实际API失败诊断，独立旧集合12组随后全通过，正在完整55×6复跑。未放宽权限或改写响应/API成功结果。
- 首轮两新来源6工程独立安装构建；最终7来源共11工程独立安装构建通过，6新代表脱离图库双尺寸×正常/减少动态共24浏览器交互通过。模板精简后新6工程另行重建并保留最新字节一致性。实际查看20项桌面/手机联系图及失败截图，domain按焦点滚动重新保存可见预览18截图。
- 已有Project关联为空；无codex/codex-automation标签，可用feature/ui。不使用旧publish.mjs直接推main/手动dispatch路径；本任务只按用户要求走codex分支PR和现有CI/CD。

正式完成数量仍0（目标20），最终本地/PR/部署及生产验收结果将在issue #68追加，未验收不称成功。


## 最终本地验收（2026-11-03，PR前）

最终全量1148 Vitest/119文件、97 Node，构建46页/2096文件及i18n通过。`daily.mjs --local`完整360/360通过（`.audit/daily-ci-local`，保留先前359/360失败记录）；`live.mjs`完整330/330外部组件组合及旧集合12/12真实原生复制通过（`.audit/daily-local-final-live`）。旧组件严格reduce36/36与6秒延迟原生复制6/6通过。新20项lifecycle像素/时钟暂停、过滤/真实离屏卸载全部通过，另无Canvas实际触摸通过。query9像素/1色阶舍入已单列，未隐瞒/放宽其他条目。

精简后6新参考工程再次独立安装/Vite构建，四Movin工程每份27文件、两Fancy工程每份15文件，与当前导出逐文件一致；五旧来源代表同样与独立构建的Velora14/Fluid33/Libraries83/Magic25/Primitives18文件一致（实际数量以`.audit/daily-current-reference-identity.json`为准）。新6工程脱离图库正常/减少动态双尺寸24/24通过，包含XY静态圆点真实双轴位置。已查看20桌面/手机联系图、domain补拍及先前失败图。

发布前再次完整生成/HTTP字节核对与可重现检查；生产live增加复制文本与完整当前参考文件逐字相等断言，保留原生API观察，不读取剪贴板。PR/合并/部署及最终线上结果待issue #68记录，不用本地通过代替线上验收。

最终生成后再次生产构建/i18n退出0；127个实际HTTP资产与当前源码产物逐字节一致；原始Git重新导入/生成914个vendor与产物文件字节一致。新复制全文断言在两新来源代表三语双尺寸12组合及旧集合12组合原生复制全部通过（`.audit/daily-local-exact-code`）。旧来源版本/本地字体许可输入完整相等。所有检查完成后才提交推送；自有源码diff检查通过，上游与许可原文保持原始空白。

## 最终生产结果：19/20，批次未达标，后续停发

PR79普通合并main5c79ef579571ac26fc565b9790ec1d69b94432cb，PR CI41545565299与main CI/CD41547324463全部SUCCESS。额外npm run smoke:deploy退出0；127组件资源与9字体/CSS资源实际生产字节等于该提交。真实生产330组合+旧12组合原生复制全文相等通过；新20×三语×双尺寸×3动态模式360通过（按语言并行正常图库导航/缓存，同一checkDaily，逐项新隔离预览，精确唯一键集合核对；冷环境初跑因耗时主动停止并保留未计数日志）。生命周期20+无Canvas触摸、旧reduce36、五控件原生触摸10均通过。

**以上常规通过没有覆盖D004实际SVG墨迹。** 查看域名补全首帧截图后补充真实描边检查：普通6组通过，初始/动态减少动态12组`stroke-dashoffset=1`且animation=none，勾号未绘制，值与镜像正确。原检查只看SVG矩形，属于验收漏项。稳定普通截图可见输入，初始空白图和只读诊断保留，不无证据称网络/权限问题。

最终新增正式合格19项（Movin17+Fancy2），D004暂缓，缺1项；物理20已部署，但本轮不标完成或成功发布。用户要求线上失败停止后续发布，故没有进一步推送/部署。仅本地准备修复两条静态CSS与实际stroke门禁，完整验证见2026-11-03-motion-domain-reduced.md；修复未上线，无新卡片，不计额外新增。
