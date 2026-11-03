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
