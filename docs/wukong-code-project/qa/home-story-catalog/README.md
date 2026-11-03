# 十张作品剧情扩展验收

日期：2026-11-03。规范：[catalog spec](../../specs/2026-11-03-1934-home-story-catalog-design.md)，[计划](../../plans/2026-11-03-1934-home-story-catalog.md)，Issue [#83](https://github.com/wukongnotnull/waytoai-pro/issues/83)。用户明确授权继续十张，spec按长期授权默认通过。

## 交付结果

其余十张已全部从部件循环升级为独立原创DOM/SVG剧情，最终13张均为border-box 3:2、12000ms共同linear时间线与四幕字幕。全部上图下文，沿用原整卡标题/正文/链接/顺序/埋点与唯一导航。未新增依赖、联网AI、外部资产、真实清理、仓库写入或消息发送。

| 作品 | 四幕因果与可追踪动作 | 轨道数（含4字幕） |
| --- | --- | ---: |
| Motion Prompt | 空白→选轨道样板→复制提示词/参数→新画布复用同一2.4s运动 | 13 |
| Spider Turret | 同一四足机体→交替关节迈步→头部同步跟随目标→分件展开与回装 | 16 |
| Wukong Git Graph | 提交列表→分出feature节点→选同一提交看diff→看清只读分支/合流 | 13 |
| Chrono Bee | 零散时间→当前任务计时→记录块落入今天→分类复盘 | 13 |
| Vole | 扫描候选→plan预览→保留项目与审阅→执行已审阅计划，文件进入可恢复trash | 10 |
| Wukong Code | 需求→spec→同一export测试先FAIL再实现→PASS与评审验证 | 11 |
| 灵感绘 | 模糊想法→选城市案例→修改同一主体提示词风格→自己的纸艺城市 | 12 |
| NiukX | 人与话题分散→自己的社区→发帖与两路回复→保留连接 | 14 |
| 知识库 | 学习问题→公开课程/文档/案例→打开案例→把步骤带入任务；会员锁持续 | 11 |
| 社群 | 实践卡点→具体问题进入交流→答复与行动便笺→反馈回到实践者 | 11 |

原Qnoto、Block Hoops、盘古蒸馏的9个js/css/timeline文件与本轮前备份逐字节相同，三语中的3个原copy entry均相同，见 `pilots-unchanged.json`。根copy文件只增加组模块的导入与合并。

架构：creation/tools/platforms独立场景/样式/时间线/三语copy，frame.js仅共用壳，sequence.js仅共用12秒与四幕窗口。继续原registry和播放器，无新增RAF/定时器/observer。新壳meta行14px、字幕底栏36px，字幕13–14px；手机内框约304×197px。字体按既有脚本重建，覆盖1757共享码位及三语所需内容。

## 分层自动验证

任务进行中根AGENTS由并行提交4443c69更新为最小测试/分层验收；本spec与计划已据此同步，不因每次小修重复无关全量。

1. 首轮跨模块全量探测：126文件、1300测试，1292通过/8失败（exit1），日志 `full-probe.txt`。失败仅为新中文文案句号/手工CJK–Latin空格的既有格式规则，以及首页smoke仍断言旧部件类名。没有跳过或禁用测试。
2. 修正文案和过时smoke契约后，执行直接受影响的20文件/226测试：场景、registry、原播放器、首页渲染、Showcase、三语文案、字体子集与字体选择。`focused-regression.txt`为225通过/1旧NiukX部件断言失败；将该最后旧断言更新为实际剧情id后，受影响smoke文件6/6通过（exit0，`smoke-final.txt`）。这两次分层复核覆盖同一226项，最终无未解决失败；不将其表述为一次全量1300通过。
3. Vole最后一处边线修正只改变trash轮廓，局部tools20/20再次exit0（`tools-green.txt`），含三语实际字体边界、文件落地/停留与因果。未重跑其他已通过的无关测试。
4. `npm run fonts:subset` exit0，生成10个共享字体（`fonts-subset.txt`）；字体覆盖测试已包含在聚焦回归。
5. 最后一次 `npm run test:i18n-dist` exit0：46页构建、三语dist assertions通过，artifact safety检查2002文件（`build-i18n-final.txt`）。保留既有Sass/Bootstrap废弃和Node模块类型告警，无构建错误。
6. `git diff --check` exit0。Block Hoops游戏源码/既有三片未改，按最小测试规则本轮不重复游戏97项；未运行远程CI，未提交/推送/合并/部署。

共享壳先stub红测（2项行为失败）→2通过；入口先按13片更新，确认旧3片实现导致6项失败。各组stub行为红测：creation14失败→15通过，tools17失败/1通过→20通过，platforms12失败→12通过。保留实际red/green日志。并行编辑期间的日志均区分阶段，不当作最终状态。

## CUA实测与逐片验收

所有UI操作由root通过CUA完成。`all-frame-measurements.json`覆盖三语×1440/834/390×13框，共117次：13片全部存在，3:2最大高度误差0.00261px，无首页横向/框内溢出。

三语×桌面/手机×10片共60张最终结果帧：`{desktop,mobile}-{zh-CN,zh-TW,en}-final-{id}-11200.jpg`；全部保存并分组逐张实际查看，主文字/字幕没有裁切或分区重叠。`frames.json`记录实际track数、caption字号、尺寸、可见文字边界与溢出。手机英文额外逐片保存关键动作 `mobile-en-action-*`；桌面初查 `desktop-check-*` 与手机初查 `mobile-en-check-*` 保留迭代依据。

修复了浏览器确认的三处实际问题：Chrono当前任务贴近钟面边缘、local-first与复盘区拥挤；Vole Keep project超出小框；Vole可恢复标签跨过垃圾篓底边。最终钟内任务与顶部本地优先分区、195units保留框、trash底边286/纸底283/文字墨迹顶≥289.424均经真实字体与浏览器复核。最后Vole重存三语两端6张最终图及reduce/无JS图，未更改动作/时序。

`natural-cycles.json`：十片各自然播放12.6秒跨过循环，共510个采样；4幕顺序正确，轨道始终running，最大时钟差0ms、实例保留，环境SVG有效opacity=1，无框内溢出。Vole最后一张纸落地后完整保持1.02秒，先审阅、apply出现后才移动。之后唯一改动是Vole底边17units上移，已局部重验，不重复无关完整播放。

`lifecycle-controls-reduced.json`：Motion Prompt离屏暂停、进度冻结，返回原实例续播；真实组按钮暂停，Space键恢复。reduce下全部13片轨道0、仅末字幕可见、组按钮隐藏，无溢出。十片reduce截图为 `reduced-{id}.jpg`。

真正禁用脚本重新加载后保存十片 `no-js-{id}.jpg`，逐张检查静态完整成果；仅视觉区的截图也保留相邻卡片上下文，没有用错误占位冒充完成。无WAAPI的播放器分支由既有单元回归和同一静态CSS覆盖，本轮未额外浏览器禁用WAAPI原型。

`showcase-compatibility.json`：不传story copy时仍是旧图（0剧情）、12个示例框均3:2且无框内溢出。Showcase既有整体横向溢出未扩修，仍与前阶段基线一致。

最终效果优先看：

- [机器人拆解与Git变更](delivery-spider-git.jpg)
- [审阅后整理与测试通过](delivery-vole-code.jpg)
- [手机英文动效参数交接](mobile-en-action-motion-prompt-7000.jpg)
- [手机繁中知识应用](mobile-zh-TW-final-knowledge-11200.jpg)
- [手机英文社群行动反馈](mobile-en-final-community-11200.jpg)

`delivery-state.json`：13剧情，屏内Motion Prompt13轨道running，组按钮false，reduce=false，html临时style为空。viewport已reset，禁脚本与seek暂停已清除，正常预览保留在 `/#story-motion-prompt`，浏览器console error为空。交付照片为临时取帧，随后重新加载恢复实际循环。

## 分支与worktree收尾

最终远程刷新成功，origin/main=0222e4b。5分支、4占用worktree，无失效元数据。root4443c69有1个独立提交及未提交工作/QA；CI/CD3a5035f有2个独立提交且干净；motion325ca13有3个独立提交及在制改动；skeleton9af89c4有4个独立提交且干净；main与远程一致。均属在制或有独立工作，未确认闲置，不删除。没有安全清理对象，未删除源文件、QA、分支或worktree。

下一步：在实际浏览中观察十片的理解速度，按反馈只精修最难读的一两张。
