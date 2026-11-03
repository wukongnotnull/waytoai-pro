# Motion Prompt 卡片排序实施与验证

目标：按已确认 spec 为全目录交付七种分类内排序及可运维的热门数据链路。

架构：原生菜单控制纯排序模块和 URL 状态，移动已有节点保持预览。chronology 由可追溯记录生成；成功复制由独立模块去重上报 Umami，小时任务生成仅含聚合数的静态快照。

技术栈：现有 Astro/普通 JS、Node、Vitest/JSDOM、Playwright、Umami 3.3.1、Nginx/systemd。

全局约束（摘自 spec）：保留分类分组；保留预览、深链和复制契约；本次不做全局混排、实时热度或按浏览量排名。

## 文件职责与任务

1. `public/motion-prompt/assets/sorting.js`、taxonomy/site、template/messages/skin、build-landing 与排序回归测试：写七种排序及 URL/节点保持失败测试 → `npx vitest run src/site/motion-prompt/sorting.test.js` 确认失败 → 最小实现 → 专项通过。
2. `scripts/motion-sorting/` chronology 记录/生成器/测试及生成资源：覆盖全目录、真实 Git 时间与可重现输出失败测试 → 实现 → 构建核验；同步 npm 构建入口。
3. `public/motion-prompt/assets/popularity.js`、对应测试、`scripts/motion-sorting/` 导出工具、`deploy/motion-popularity/`、Nginx 数据路由：先记录失败用例 → 实现成功复制去重、30 天汇总/验证、原子写入和小时任务 → 独立验证。页面消费 {version:1,generatedAt,windowDays:30,scores}；复制调用 trackCopy(ref, 'prompt'|'code')，加载调用 load()。
4. 串行执行图库专项、全量测试、构建、三语检查；浏览器三语/桌面/手机验证并保存截图，复核全部 diff。
5. 更新本计划结果、README 和关联 issue。提交、推送、部署不混入功能实现授权；如需要权限，先完成可审查产物和已有验证。

## 验证记录

关联 [GitHub #80](https://github.com/wukongnotnull/waytoai-pro/issues/80)。未配置 Project 看板，issue 无 Project item。

- RED：排序首轮 9 项失败；独立复现的“榜单到达重建详情”和“122 分钟旧榜单仍生效”2 项先失败后修复。复制统计首轮35项失败，五秒超时新增4项先失败后通过；时间记录首次缺生成器失败，本地审查记录扩展2项先失败后通过。云端 history.json 白名单新增断言先失败后修复。
- GREEN：当前全量 `npx vitest run --maxWorkers=2` 116文件/1204项通过、0失败；`npm run test:blockhoops` 97项通过、0失败。核心专项排序11项、复制统计39项、时间记录12项。
- `npm run build` 退出0，46页面；组件及chronology生成正常。构建的既有Qnoto联网校验已完成。`node scripts/assert-i18n-dist.mjs` 通过，`node scripts/check-artifact-safety.mjs` 检查2006文件通过，chronology --check覆盖406项通过。
- `npm run fonts:subset`、`python3 scripts/build-motion-detail-fonts.py` 重建字体，解决新增三语文案的U+7D2F缺字；全量字库测试通过。使用本地完整node_modules避免目录软链接导致既有生成器漏收第三方许可，最终没有参考代码或许可的无关diff。
- 浏览器六组（三语×桌面/320px手机）通过，七种排序、过滤/空结果、固定随机/重排/刷新、实际语言切换和返回、真实复制、详情导航/来源、减少动态/暂停、热门有效/空数据/网络失败均覆盖；3个可见iframe排序后上下文保留。截图和精确边界见 [QA记录](../../wukong-code/qa/motion-prompt/sorting-20261103/README.md) 与 results.json。
- 热门后台鉴权API按Umami 3.3.1真实源码核实（锁定提交ca661c7057984aa98ed4f7083d84dae2f65bfcb0）。后台18项加Nginx配置11项专项通过，含真实本机HTTP鉴权/分页夹具。首次后台RED为16项失败，首次GREEN为27项通过；读取当前发布目录以跟随每日新增的回归也先失败后通过。
- 从官方nginx1.24.0源码在临时目录构建，以实际vhost配置执行 `node scripts/test-nginx-safety.mjs <临时nginx>`：38项真实HTTP检查通过，覆盖引导/运行时优先级、no-cache、精确路由及私有文件隔离。没有安装全局包或改系统服务。
- 小时任务、独立数据路由、环境模板及 [运维步骤](../../../deploy/motion-popularity/OPERATIONS.md) 随代码交付；线上凭据、真实生产采集、systemd启用及部署未执行。浏览器原生下拉弹出层按键选择和旧浏览器iframe重载降级的验证边界已写入QA记录。

未修改参考代码模板；不将已有文本回归/构建等同于重新还原全部导出工程。未提交、推送、合并或部署。

## 浏览器批注：排序菜单视觉（2026-11-03）

用户要求菜单视觉与展示页一致。已按长期授权更新spec：原生select保留为数据及回退，以本地增强菜单统一触发器和展开选项的页面样式。先为开合、键盘、选中态、历史同步及重复选择写失败测试，再实现 `assets/sort-menu.js`、专用skin和脚本接入；复用现有七种排序契约。随后做三语、983px批注尺寸、320px手机的展开菜单截图，以及排序回归、构建和三语检查。

视觉跟进结果：新增sort-menu专项8项通过；排序契约11项仍通过。最终全量117文件/1212项通过，构建46页面、产物安全2007文件及三语检查通过。浏览器改为真实点击页面菜单，并验证键盘确认/取消、语言/历史同步和重复随机选择不重排；六组三语设备场景以及983px、320×390短屏和20px菜单字号边界通过，截图已保存。先失败的前缀定位/导航清理回归已修复；现有平面风格测试发现阴影不合规范，已删除，最终全量通过。当前用户浏览器未授予访问权限，未代为刷新，也未绕过该权限；本地预览文件已更新。

## 合并远程 main（2026-11-03）

用户明确授权“合并到远程main”。先将spec单独提交为18161eb，功能提交为74d2896，再整合origin/main e19ad5a。保留其41个新增组件、CSP、减少动态终态和ClipboardItem同步激活修复；复制成功后再计数。字体冲突从合并后的源重新生成，没有选用旧二进制覆盖新条目用字。

- chronology扩至447项，原406项addedAt保持不变；按真实提交新增1/20/20三批及受影响条目的实质更新记录。时间专项15项通过。纠正原14组件断言的作用范围，并补无Git临时构建复制本地审查spec的回归，避免后续每日收录失败。
- 合并代码验证：全量124文件/1239项通过，Block Hoops97项通过，0失败；生产构建46页面、三语检查和2101文件产物安全检查通过，真实Nginx45项HTTP检查通过（含现有CSP探针）。
- 按origin/main比较的git diff --check通过。相对旧HEAD的整体合并diff中，上游参考代码/许可原文保留的CRLF会报告空白；这些文本没有因本功能改写，不据此删除许可或批量规范化上游。
- 406项时期的六组本地浏览器截图仍作为对应版本证据，不冒充447项复测。当前用户浏览器未授权访问，没有重试或通过其他浏览器绕过；合并后的浏览器验收使用仓库CI自有隔离构建的既有baseline流程，其结果另在PR/issue记录。

本节记录提交前整合与本地验证；远程PR、CI及最终合并状态以GitHub #80的后续记录为准。没有安装或启用热门小时任务。
