# Motion Prompt 验证提速实施与验证

目标：保留每日20项和完整验收，减少浏览器冷启动、无变化重复回归和晚发现缺陷的返工。

架构：daily按语言/视口/模式复用上下文、逐项新隔离预览、最多2路默认并发；验证计划按Git基线/目录/变更路径选择范围，live继续单路真实复制。不修改产品、来源、生成模板或部署门禁。

技术栈：Node ESM、Playwright、Vitest、既有Astro构建。

约束：全量静态契约不减；新增/升级逐项三语/双尺寸/适用模式不减；共享变更扩大回归；不改沙箱/CSP；不推送/合并/部署。

## 文件与步骤

1. `scripts/motion-automation/daily.mjs`及执行器测试：先失败测试，再实现复用、独立性守卫、有界并发、计时和冷启动对照。
2. `scripts/motion-automation/validation-plan.mjs`及测试：先失败测试，再实现基线差异、范围扩展及refs校验；live/daily接入计划。
3. `scripts/motion-automation/live.mjs`：继续单路真实写入，接入计划并补计时/失败结果，不重复其他矩阵正常交互断言。
4. README：说明计划命令、扩大范围条件、终态检查、证据复用边界、并发和阶段计时。
5. 当前变更实际运行专项、全套单测、Node测试、生产构建/i18n，以及360本地浏览器、旧减少动态36和单路复制代表检查；同制品对比冷/热导航。记录退出码/数量及实际局限。
6. 更新issue68和原automation prompt，仅更改要求，核实调度/模型/原有数量、来源页脚和发布授权保持一致。

## 验证记录

本地实现与验证完成，未提交、推送、创建PR、合并或部署。基线为main `e19ad5a5a32cf6108d672df3c1b6b3b2c0ea5ccb`。本次增加0个收录，不改产品、来源锁、依赖、生成产物、CSP或部署配置。

### TDD与独立审查

- daily真实HTTP/Chromium fixture：旧执行器3项失败，新执行器3项通过；覆盖逐项新document nonce、初始值、三种motion偏好、缓存加载6→3、失败后新context与冷启动开关。日志`.audit/performance-daily-{red,green}.log`。
- 范围规划器12项真实Git/CLI测试通过，覆盖新增/修改、pack/共享、staged/unstaged/untracked/rename/delete、无效基线、空/未知/冲突refs、过期指纹及篡改合法子集。独立审查发现非motion命名构建器的指纹遗漏和计划合法子集替换问题，新增3个实际失败测试后修复。日志`.audit/performance-plan-red.log`、`performance-plan-scope-red.log`、`performance-plan-green.log`。
- angle/redact真实opaque iframe正负例15/15通过；旧checks对同一fixture 13失败/2通过，证明原断言漏掉隐藏/透明、实际渐变与指针不一致、遮罩未消失等11类缺陷，另缺Hide往返检查。日志`.audit/validation-performance/daily-terminal-{red,green}.log`。
- live拒绝未知ref/无交互检查条目，以及浏览器启动失败覆盖旧passed结果：4/4通过。原实现先实际失败，日志`.audit/performance-live-red.log`、`performance-live-safety-{red,green}.log`。

### 当前代码实际检查

| 检查 | 结果与证据 |
| --- | --- |
| 全套Vitest，限制2 worker | 123文件/1182项通过，38.69秒；`.audit/performance-full-tests.log` |
| Node测试 | 97通过/0失败；`.audit/performance-node-tests.log` |
| 生产构建 | 46页/2096产物安全检查通过；`.audit/performance-final-build.log` |
| 三语产物 | 退出0，i18n assertions passed；`.audit/performance-final-i18n.log` |
| daily完整真实产品矩阵 | 20×3×2×3=360唯一组合/360通过，109477ms，默认2路、18个context；`.audit/performance-daily-full/results.json`及360张截图 |
| 旧减少动态 | 3项×3语×2尺寸×初始/切换=36/36；`.audit/performance-reduced/results.json` |
| 单路真实Clipboard验收 | D004、angle、redact、旧dropdown共24组件组合，另12旧Canvas/Lucian组合，全通过，逐组合真实写入提示词及完整当前代码；`.audit/performance-copy/results.json` |
| 实际工作区计划集成 | 当前共享验证器变更正确触发全55 browser refs/20 daily refs，两个消费者重新计算指纹与范围后均接受；`.audit/performance-validation-plan.json` |

完整360无计划默认矩阵运行后，仅进一步加强规划器的过期/篡改校验与live失败报告；daily运行器及产品断言未再变化。上述后续改动已由最终1182项全套及实际工作区计划消费、单路live验收覆盖，无需重复无计划360。全360含强化后的angle/redact断言，D004实际SVG描边检查保留。已实际查看繁中手机D004勾选描边、桌面angle渐变/指针、手机redact遮罩截图。所有结果base为本地preview，不代表生产验收。没有新增/修改参考工程模板，因此本轮不重新安装全部参考工程。

### 同制品冷启动对照

同一构建，histogram/domain/angle/redact，简中390、三模式、单worker，各12/12通过。冷模式12个context、12452ms；复用3个context、8654ms。见`.audit/performance-benchmark-{cold,reuse}/results.json`。这是一组本地代表对照，不能据此承诺下一次包含搜索、适配、CI及生产网络的整轮固定耗时；未重跑旧版完整360作同环境全量基准。

### 任务配置及交付边界

原`motion-prompt`定时任务已采用提速要求并指向本工作区与本记录，后续须核实差异、接续已验证成果，按既有授权PR/CI链路合入后正式使用；避免从main旧脚本重新实现。保留每日不少于20项、来源页脚要求、07:00调度、模型、发布授权和失败停止策略。本轮没有豁免PR/main门禁，没有自动跨环境证据缓存，没有直接推送/合并/部署。本地产品构建产物与基线保持一致。

推荐下一步：由后续已授权整合任务接续本分支成果，经现有CI链路合入main，再记录下一次各阶段实际耗时以评估整轮收益。
