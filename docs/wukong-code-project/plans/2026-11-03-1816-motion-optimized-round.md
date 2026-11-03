# 优化流程完整轮实施与验证记录

Spec：[本轮设计](../specs/2026-11-03-1816-motion-optimized-round-design.md)，默认已通过。任务起始2026-11-03T10:16:42Z（北京时间18:16:42），base3f8e9259ef653771cafcc23a11daec550b30716c。目标至少20正式新增，基线467/75外部，尚未新增计数。

## 实施顺序

1. 跨库源码/许可/依赖/重复审查，保存检索与排除记录，向spec追加明确清单。
2. 代表项先补真实失败测试，最小适配、raw Git导入与预览，前置高风险定向预检及独立参考工程还原。
3. 完成≥20合格候选的三语/分类/复制/来源许可和精确交互检查，记录新增与暂缓。
4. 稳定并冻结实现与测试输入，执行全量静态/项目/构建/i18n/字体及计划范围真实浏览器/参考工程检查。
5. 仅归属本任务的变更进入PR；必要CI及现有保护通过后普通合并main、既有CI/CD部署，额外smoke和完整生产验收。
6. 实际全轮时间及分项/重试对比；issue/memory/README同步；保留证据并清理已合并闲置分支。

## 证据与时序

持久时序入口：`/Users/wukong/.codex/automations/motion-prompt/run-20261103-optimized/timing.json`。本轮工作树`.audit/`保存原始检查与失败，不用前轮已删除工作树路径的日志冒充可复用证据。代码与测试变化使既有计划失效，冻结后重新生成。

当前：setup/source discovery进行中；npm依赖独立安装；未触发CI/发布。

## 冻结与首次最终门禁

新20分别为Smooth10/Animata10，原9锁完整对象与npm锁未变，全部经raw Git导入，28新文件Gitshow原始/适配摘要PASS。95外部/487总为生成目录，正式新增仍待最后生产验收。README和来源专属spec/检索表已更新；PR90同期主线0222e4b以普通merge3e50b2c接入，不能把该主线工作计本批新增。

定向TDD保留日期UTC/星期、非法分类、减少动态透明/描边、输入缓冲、Presence重挂载、原生选区、主题和裁切/Score时序/钟面刻度等原始失败。Smooth首60为50/60，修后60/60，再Swap回调6/6；Animata首60为55/60，Calendar/Score12、Team6、nativeMQL身份及早期weekday专项后GREEN。最终完整矩阵另跑，不能将这些定向结果相加冒充全量。

11:04:23Z首次冻结inputDigest0c721899…并开始全量。首轮161文件1547测试中1543PASS/4FAIL：3locale旧Gooey唯一条目假设失效（现在B002和N007为2合法独立效果），CI预算契约仍写Node22=15。修正真实预期、不改产品、不增单项超时；定向25/25，重新规划后全量161文件1547/1547PASS，Node97/97PASS，0fail/skip。最终build46页2194文件安全检查PASS，i18n断言PASS；字体真实glyph契约已通过（449CN/492TW补充字形）。Bootstrap/Sass旧deprecation为警告，实际exit0。

11来源参考工程以Node22.23.2分别独立npm install/Vite build11/11PASS，总83.482秒；95导出精确2447命名段、227唯一仓库文件原字节相同，所有实际manifest摘要匹配还原bytes，11新完整安装锁/实际依赖及许可全文证据保留。不是共享node_modules或仅文本检查。正常Canvas与实际缺失能力分别验；新2×3mode能力缺失6/6PASS，native21首次20PASS/1fixtureFAIL（Swap按钮头像P和symbol PTS的完整文字应P\nPTS），精确修case后原手势单项1/1PASS，最终21仍另跑。

冻结测试修正后有效计划inputDigest d384e284cd4206137c15b4e160dbdd163eec4f08bd3b767078e85eedb2445cbd，95browser/60daily/20new，fullRegression=true。最终1080daily及570+旧12复制、60生命周期与历史专项、180 mobile emulation/21native touch、三语footer/sort/HTTP等在该计划版本验收。正常copy唯一单流；本地/CI/生产分开，原始失败保留。

本地完整浏览器验收与独立环境PR CI可以在同一冻结提交上并行；合并前两者全部成功，任何新失败立即停止合并/部署并重验失效范围。CI或生产结果未明确前不标完成。本文件记录入PR时已核实的事实；实时及最终本地/CI/生产完整矩阵、重试、提交/部署和完整墙钟由[issue68](https://github.com/wukongnotnull/waytoai-pro/issues/68)本轮后续验收评论与持久本轮证据同步，不因更新文档单独重复发布。

持久交付记录根：`/Users/wukong/.codex/automations/motion-prompt/run-20261103-optimized/`；工作树`.audit`原始证据在清理前须完整迁移并逐文件校验，旧失败不能删除或覆写。

## 原生动画时间轴缺陷及最后复验

110f976修复冻结后本机1559+97、1080daily、120图、95参考/11独立build和473fresh repro曾成功；PR CI41635737760的Node20/22各Emoji3+loading1失败，未构建/部署。调查证实clock与原生timeline不同步：真实0/400ms装载对照，旧150ms菜单退出ready已182.1/548.9ms，0中间paint。不能归为单纯fixture噪声或降低中间态断言。

权威preview-clock新增有限时间转换，frame仅装有该clock时映射Animation.startTime；standalone/null/无timeline保持原值，timing/pause不变。新增clock/frame单测真实RED2/旧4PASS，最小实现后连loading14合计20/20GREEN。正式严格Emoji5实际5/5GREEN，真实0/400ms装载及正常/暂停400ms后resume四对照均原150ms、8帧可视渐隐、最终DOM0；证据`.audit/native-timeline-final-preflight`。夹具补真实父页媒体广播且只接受真实running及0<opacity<1，不伪造Animation或媒体值，不提高超时。

停止旧110f输入后续检查：live保留548外部+10旧项部分，主动停止exit1；lifecycle已开始60+1自然通过但仅历史，extra/reduced未执行，取消guard的exit1非产品失败。所有失败和诊断误断言保留。共享修复后重跑预览全部失效门禁，旧报告不顶替。独立工程95导出未引入iframeclock/frame，能否复用由完整导出/输入/环境SHA证明，不能只根据HEAD猜。

生成顺序也造成一次可避免的84.404秒全test重复：组件生成已更新clock但Lucian200缓存URL尚未由其原始生成器更新；另误把归档测试保留`.test.js`扩展，触发额外不可执行suite。后者证据字节未变仅改`.txt`归档名；以clean lockedLucian 804 rawGit内容证明运行原`--runtime-only`再生成200文档，先跑缓存/clock/严格native定向检查，再冻结最终全量。此错误纳入重复与整轮时序，不归环境。


## Kokonut Token 减少动态深层退出修复

批准spec追加“校准后存量 Token 菜单的减少动态终态”。RED为 .audit/merged-local-daily 的390 initial/toggle原始失败，以及 .audit/merged-token-static-rca/results.json：旧listbox保持连接并阻断真实Back点击，等待native300ms不变。仅新增token Alternatives闭合静态Presence精确规则；锁与raw Git原文保持，按现导入/构建链重生。实际GREEN和输入/生成差异随后记录；当前未将旧失败矩阵记成功。

Token精确修复GREEN：11来源raw Git对象导入EXIT0，输入锁SHA保持19fe85584fd0194ddeeeac7dad5b8f377d97241216423158bdcbefdbae3a211d，Kokonut上游pin及全部originalSha256不变；仅token适配源码及imported-files适配摘要改变，所有vendor/public/dist均由原链生成。component95/11生成EXIT0；Astro46页/2194文件安全检查EXIT0。真实cn/en/zh-TW×390×initial/toggle六例全过：选warm后旧listbox断开/DOM0，Back真实500ms点击还原clear，热度开关与trusted键盘有效。normal专项真实100ms退出running16.6ms/opacity.732214并真正拆除；开放菜单中nativeMQL切换保留同一menu与当前键盘焦点，关闭后选择warm仍在，Back可还原clear。normal首次辅助探针在100ms菜单退出后早读280ms文字opacity.934，原失败保留；最终仅等待真实目标原生动画结束后检查可读，无修改timing/动画值或超时放宽。证据.audit/kokonut-token-static-repair/summary.json、原始RED.audit/merged-token-static-rca；未新增Vitest用例。待root重新冻结输入并完成失效门禁，不能把定向成功等同发布。

## 同期主线与后续证据归属

普通merge81df86b纳入main PR95/f36fc39的静态骨架CSS与README说明，无冲突，无覆盖用户工作。该组合版本1561+97、build2194/i18n全通过；CI41639875844 Node20/22的Run tests均SUCCESS，但随后因Kokonut静态残留停止后续并cancel，不作为最终CI成功。最终结果仍须新冻结全部门禁。另一次归档副本在完整测试运行中被误收录为suite，虽1561项实际全PASS，但总exit1；修正后完整exit0重跑80.436s，失败尝试78.880s与此前84.404s均计入可避免重复，不归环境，也不删日志。

最终动态验收与实测完整墙钟统一维护于[本轮验收记录](https://github.com/wukongnotnull/waytoai-pro/issues/68#issuecomment-6604259214)，文档不为更新最终叙述单独二次发布。此前所有报告都绑定其实际输入/范围/环境；只有完整SHA证明确实未变的参考路径可复用。

Kokonut修复提交d0e8a939真实时间13:10:48Z单独更新token条目，保留其addedAt与其他9项日期。原先历史CI修复测试把旧批次“除此之外从不再更新”错误应用于当前总历史，因此新全量出现1项真实旧断言不适用；保留该历史20项原始数量/时间断言，限定到06:32:13Z审查快照，通用最新更新规则与真实生成记录继续验当前总历史。这个预检顺序遗漏也计入返工，不归环境；修订后先跑完整排序契约再继续。

## 主线PR94分层CI的合并

main又并入PR94至0922719。以普通merge解决CI契约与loading夹具两处冲突：完整保留主线changes→build/六组browser/Node20→稳定Test & Build汇总→原部署保护。真实selector对本轮497路径及共享clock均判full/build+motion+compatibility+blockhoops全true，不缩Motion或Node20验收。原串行Node22预算20的容量依据已过时；改采主线build15/每browser15/汇总5、Node20 15/Deploy45，三语daily各360合计1080并行，无减少case、单项超时或断言。共享dist产物/BOM消费解析/selected成功与unselected明确skip检查保持。

loading冲突整合采用主线全catalog+真实懒加载模型，替换本轮首末代表行夹具：初态offscreen0 iframe，单DOM卡可见才创建1个allow-scripts iframe，离屏卸载且目录错误持续；完整旧14项断言均保留且扩充，不缩目录、不增超时。此为更准确的测试资源模型，需定向和实际CI确认。PR DIRTY期间不会触发pull_request工作流，e2e54/c200没有CI run，不能称CI排队或通过。


## Diff Review 快速反向决定的旧退出层

原publish live实际失败，不是取消；results记录382.825s、251外部+4旧后/en1280 Accepted pop层拦截Reject。三次fresh及一次前序状态重现通过仍保留为有边界的诊断，未据此清除失败。锁定PopChild源码证实marker仅属于已退出布局节点。后续真实快速Accept→Undo原生Enter→父页Pause复现同型RED，旧层paused66.7/120ms，elementFromPoint(Reject中心)=Accepted，500ms失败，callback pending。证据.audit/diff-pop-rapid-pause-red；批准spec已追加。仅增加Kokonut该ref退出marker pointer-events:none，保持正常淡出与当前Undo，不改Motion/时钟。GREEN及同次生成结果待追加。

Diff Review同条件GREEN已实测（exactNode22.23.2）：三CSS统一component/production生成EXIT0后的真实4342，无style注入。快速Accept→Undo→父Pause保持旧pop退出83.3/120ms，pointer-events现为none，Reject真实500ms点击成功回调rejected；该决定层成为当前层后marker=null、Undo pointer=auto且28×28，真实500ms点击还原pending。fresh正常退出仍running33.4/120ms、opacity.182988，保留淡出后旧Accepted DOM0。RED.audit/diff-pop-rapid-pause-red与GREEN.audit/diff-pop-rapid-pause-green保留原生状态、截图及runner.mjs.txt；未改Animation值/矩形、未force/增加超时。仅该ref已退出marker不接收指针，未给当前Undo加aria-hidden/inert。关闭全部浏览器并冻结源码；此定向闭环仍不代替最终重新冻结后的完整门禁。
