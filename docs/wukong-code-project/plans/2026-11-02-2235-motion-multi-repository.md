# 多仓库每日动效实施与验收记录

目标：至少20项正式验收新增动效。架构：沿用input-lock原始Git快照与三库导入，扩展两个明确MIT来源；沿用本地隔离IIFE与目录、三语提示词、多文件工程。技术：React/TypeScript/Motion/Tailwind/Vite/Playwright。

全局约束：原407项标识、深链、渲染、复制及来源末尾契约不变；仅通过受控生成更新产物。新增npm依赖写入package-lock，导出工程精确版本；保留实际依赖全文许可。生成模板需还原新旧来源代表工程安装构建。

文件：input-lock.json与import-motion-components.mjs（新来源快照导入）；新来源manifest/catalog与两个tsx宿主（参数、三语和互动）；build-motion-components.mjs与preview.css（来源、别名、许可和关键帧）；新批次测试与browser脚本；README/本记录/候选记录。

步骤：
1. 失败测试：新增20候选尚不存在，来源锁尚无magicui/primitives；npx vitest run scripts/motion-components/multi-repository.test.js。
2. 按审核路径扩展锁及导入器，经withPinnedInputs验证全部干净checkout，从Git blob导入，构建后专项由红转绿。
3. 生成预览/三语/工程；从工程文本独立安装构建。运行完整测试、构建、i18n及字体覆盖。
4. 新旧浏览器回归及截图，记录实际差异；未达标准者不计数并补新候选。
5. 只提交确认归属文件；PR/CI/普通合并/主线部署/smoke/线上复验逐步记录。

状态：spec自查无未决占位，按用户长期授权直接通过；尚未实施/验收，正式新增0/20。

## 实施中验证

- spec提交2db8d39。最初新增契约3项因缺少20条目、逐文件导入记录和产物失败，后33项专项通过。
- 5库导入仍走原始Git快照；新两库18+10条原始文件SHA-256另与锁定Git blob全部对应。具体来源、限制与差异见[检索记录](2026-11-02-2235-motion-source-discovery.md)。未升级旧ref。
- 字体实测简中3字/繁中5字缺失；新增字体/Inter许可回归3失败后修复。补充字体现在427/466字形，公共字体不动，导出附Inter OFL。模板按来源选择实际依赖。
- 首轮1137 Vitest+97 Node全通过；生产46页、2050文件安全检查、i18n通过。播放器修复后需最终重跑。
- 五个来源代表工程实际独立还原安装构建全部通过：magicui--file-tree、primitives--sliding-number、velora--file-drop、fluid--dropdown、libraries--metal-fx。临时目录和构建日志在.audit/twenty-reference-rebuild.log。体积提示与Motion的use-client提示不影响退出码0。
- 浏览器初次光束计数检查抢在effect重建前；直接记录确认9→14约100ms，修正等待真实数量。装饰光束容器改暗色以保留screen混合光束对比，不改核心实现。
- 中间18项×6组合108组通过，但实际查看手机截图发现P004文字透明，不能据脚本通过称完成。原版/当前版同序列对照：复制导致预览离屏，回到可见区并等待700ms后，原版有效opacity仍0，修复版1。单元回归证实frame自行暂停的动画未恢复，先失败后修复为仅追踪并恢复自身暂停的动画。保留组件主动暂停状态。另修正脚本须滚回可见预览后验收，避免把离屏时钟冻结误判为恢复失败。证据twenty-frame-red/green.log、twenty-visibility-comparison.log及toolbar-visibility-{original,current}.png。旧版诊断通过本地路由仅替换frame.js作对照，最终验收禁止该替换。
- 当前正式收录状态仍待最终全组回归和线上验收，不提前标记20项发布完成。

### 暂停专项追加

20项像素冻结检查中19项先通过，P007失败。诊断确认暂停状态下存在running的原生动画；只拦截Element.animate仍不足。读取实际Motion 14 transform driver/NativeAnimation源码，发现直接new Animation后设置startTime及重复play两种启动路径。增加两种启动回归（先2失败），在同iframe中纳入统一暂停/恢复，4项播放器单元通过；真实P007像素冻结及恢复也通过。无轮询、无新增后台定时器，不影响外部页面的原生API。最终全35组及20项生命周期仍需在此版本上重新完成。

首次生命周期对CoolMode断言整个容器立即移除不符合上游延后清理契约；改为检查减少动态下不产生粒子，空容器不视为在运行动画。保留暂停时钟及离屏卸载要求。一次浏览器voice-glow等待超时，6组专项复测通过，最终需固定产物完整重跑，不能把环境猜测写成确定根因。


## 最终本地验收（2026-11-02 23:25 Asia/Shanghai）

- 1141 Vitest/117文件、97 Node回归全部通过；生产46页/2050文件安全检查、i18n产物断言通过。日志twenty-final-tests/node/build/i18n。新20条的完整分类/三语/参数/来源/工程、全部427条唯一性/末尾署名等契约通过，历史集合断言未改；本批测试只锁定20个历史ref，允许今后继续扩充同来源。
- 5个来源工程在独立临时目录npm install及Vite build通过；当前导出25/18/14/33/83个命名文件逐字节比对相同，见twenty-current-reference-identity.log。CSS/许可生成未手改。
- 5库原始Git快照重复导入157个vendor文件字节一致；生成预览/许可/参考代码683文件重复构建字节一致。新两库28项原始摘要再次对应锁定Git blob。
- 最终未改写响应/JS的浏览器验收：35组件×3语×1280/390=210组通过（twenty-local-browser-final.log及twenty-local-previews/results.json），覆盖真实交互、键盘、实际剪贴板、字体加载、来源末尾、暂停/减少动态及旧Canvas/Lucian；预览第三方HTTP请求0，无page/CSP错误。失败中间轮次已如实保留，不计本轮结果。
- 新20项逐项像素和JS时钟冻结、减少动态可操作、过滤卸载与实际滚动离屏卸载全部通过；RetroGrid无WebGL及两项无Canvas2D共3个真实能力降级、移动触摸按钮通过（twenty-local-lifecycle.log/results.json）。
- 桌面和手机20项放大截图及拼图已实际查看；补查三语详情截图。证据twenty-visuals、twenty-contact-{1280,390}.jpg及完整210截图。光束暗底/宽度缩放、流星215/235角度、斜体字影均在当前预览/工程同一CSS中，核心效果可见。
- 自主代码、锁、文档及新文件暂存格式检查通过。完整上游/生成许可中的Poimandres等原始CRLF与上游末尾空白单列保留，不改版权文本以消除格式提示。
- 新增清单：M001–M013、P001–P007，共20项；暂缓Animate UI/React Bits整库（许可限制）、CSS Loaders/Splitting候选（差异/独立效果不足），此前V005和各修复不计新增。
- 主工作区与前CSP worktree均干净未修改。无Project关联；codex/codex-automation标签均不存在，沿用已有feature/ui。下一阶段PR/CI/现有主线部署及线上验收，当前不能称已发布。


## 最终生产结果：未通过，停止后续发布（2026-11-02T23:59:06.902208+08:00）

- 实现20项（Magic UI13+Motion Primitives7），PR #77 https://github.com/wukongnotnull/waytoai-pro/pull/77，提交7b6147584997b557b1e49ca93a146cee5e48c0c8、spec2db8d39；普通merge main766358469130604aa0b8f8501848752f3865bdf1。
- PR CI41471551622、main CI/CD41472213326均SUCCESS，后者两套测试构建/基线浏览器/服务器部署通过；main与本地已验证提交tree相同。另跑npm run smoke:deploy退出0（42规范页、15私有路径、7CSP探针等），线上目录/两库bundle/frame与本地产物字节一致。
- 本地最终1141 Vitest+97Node、46页/2050文件构建+i18n、5独立参考工程、210浏览器组合、20生命周期+3能力降级+touch真实通过。但其减少动态交互断言不足，不能据此覆盖下面真实产品失败。
- 线上第一整组在旧Dropdown复制等待处超时（39/210），6组专项真实writeText及HTTP200复测通过；增加观察不改产品/响应后完整复跑在197/210停止。当前失败M008/繁中/390的copy-code：请求200、focused=true，writeText明确Write permission denied，execCommand后备false，保存JSON/png。其余13组合未完成，不能写成生产210通过。
- 更严格复核减少动态截图确认3项产品失败：P003搜索工具栏width98（预期300）；P004向上面板height0（DOM文字opacity1仍被overflow裁切）；P006点击Reveal后按钮变Veil但8层opacity全1（预期0）。相关正常态流程和暂停像素通过，不代表减少动态可操作。独立Subscribe对照在减少动态下能正常切换，因此不能将所有组件混为同一失败。
- 证据：`.audit/twenty-reduced-final-failures.log`、`twenty-production-reduced-diagnostic/final-failures.json`及三张`*-final.png`；已实际查看P003窄框、P004空白面板、P006仍被遮罩截图。失败验收脚本位于`.audit/reduced-interaction-diagnostic.mjs`，不是产品变更。复制诊断`twenty-production-final-previews/copy-failure.json/png`、`twenty-production-copy-diagnostic.log`；原读剪贴板被生产既有Permissions-Policy禁止属预期，未放宽策略，实际写入检测另行记录。
- 生产生命周期日志20pass仅证明实际像素/时钟暂停、过滤和离屏卸载及脚本所测降级/touch；其元素存在性检查不足以验收减少动态交互。该结果被本节明确限定，不能汇报为全部减少动态通过。
- **最低20项正式新增验收目标未达。已实现/部署20，正式完成批次0；至少3项产品修复缺口，另有复制权限阻塞和13组合待复验，不虚构正式通过卡片数量。** 新增清单和暂缓来源仍按README/检索记录保留，存量修复不计新增。
- 按用户要求停止一切后续发布，没有重部署/另建通道/放宽沙箱或服务器策略，也未以绿色CI宣称产品交付成功。保留已部署代码和全部诊断；README/spec/本记录3份任务归属文档追加真实终态，失败停止后仅本地保存待续，不再提交推送发布。主工作区及前CSP工作区不动。
- 推荐下一步：先为P003/P004/P006补可见像素/几何/遮罩最终态失败回归并实现减少动态即时终态，再完成全量本地、参考工程及生产复验；复制权限问题单独复现，不能把读权限放开作为修复。最终issue/PR评论为线上终态记录。
