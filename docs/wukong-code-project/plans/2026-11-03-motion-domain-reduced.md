# D004域名补全本地修复与发布边界

对应issue #68。线上主版本5c79ef579571ac26fc565b9790ec1d69b94432cb，PR79；本记录不是一次新发布。

## 生产失败证据

- 原完整360组合通过、全部外部组件330组合+旧集合12组合实际原生复制通过；20项生命周期与无Canvas触摸、旧reduce36、五控件原生触摸10通过，不能覆盖漏检的SVG描边终态。
- 加强后的真实生产18组合：正常6通过、初始reduce/运行切换reduce共12失败。有效邮箱值和镜像均为`sam@outlook.com`，SVG矩形可见，但`stroke-dashoffset=1`、`animation=none`，实际没有绘制勾号。证据`.audit/daily-production-domain-terminal/results.json`及18截图。
- 根因位于上游domain组件第30行（基础偏移1、动画to0）与隔离预览的减少动态禁用动画规则组合。不能以SVG存在、尺寸、输入值正确认定确认勾号已呈现。
- 初始普通模式空白截图未稳定复现；只读诊断中DOM/几何/透明度一直正常，等待实际绘制后的正常6组截图显示输入和勾号。保留首图、before/after/page/frame以及状态JSON，不无证据归因为网络/权限或持久空白产品缺陷。修复对象以12条SVG失败为准。

## 本地准备（没有推送或部署）

1. Spec默认通过，先在持续`checkDaily`加入真实stroke=0、镜像值及输入可见断言。本地旧产物正常1通过、reduce2失败，日志`.audit/domain-local-red.log`。
2. 仅新增两条隔离CSS：图库`html[data-static=true]`及独立工程系统reduce将合法邮箱SVG的偏移设0；保留非reduce原动画。有效性决定SVG是否渲染，规则不会给无效邮箱新增SVG。全局冻结/减少动态守卫、vendor/输入锁/依赖/服务器策略均未改。
3. Domain截图在父级自动滚动后等待100ms稳定绘制，不改产品响应或API，不用空白图作为交付。
4. 重新生成预览CSS及55份共用CSS参考文本，没有新增卡片，图库物理数量仍447/55外部。

## 验证

- 新增终态检查的旧产物红例1通过/2失败；修复后三语×双尺寸×正常/初始reduce/动态reduce18/18通过，`.audit/domain-fix-local/results.json`。手机reduce截图已实际查看，输入与确认勾号均可见。
- 生产构建46页/2096文件产物检查、i18n通过；构建完成后串行重新执行全量1148 Vitest/119文件与97 Node，0失败（`.audit/domain-fix-final-tests.log`、`domain-fix-final-node.log`）。此前并行运行的日志另保留，不用它替代最终串行复验。
- 当前domain与Fancy共用样式代表工程分别独立npm安装/Vite构建，27/15命名文件均与当前导出完全相等。脱离图库双尺寸×正常/reduce8/8通过，包括无效邮箱不出现确认SVG，`.audit/domain-fix-standalone/results.json`。
- 重新生成729个产物文件字节一致（实际数量以`.audit/domain-fix-repro-result.txt`为准）；已确认vendor/输入锁/npm依赖/frame/Nginx全部相对main不变。
- `.audit/domain-publication-boundary.json`实比生产CSS仍等于main5c79ef5原始部署，且不同于本地修复CSS，证明未再发布。

## 当前结论与下一步

本轮正式合格新增19项（Movin17+Fancy2），D004暂缓，最低20目标缺1。代码物理20项已随PR79部署，但本批不能标完成或成功发布。CI/CD41547324463及额外smoke为SUCCESS，不覆盖额外终态失败。

遵循用户“线上检查失败停止后续发布动作”指令，本地修复只保存/提交在`codex/motion-domain-reduced-fix`，**没有推送、没有新PR、没有再次部署**；本地修复尚无CI与生产验证。后续获准继续时优先发布此补丁并重验全部适用门禁及D004生产18终态，再确认原20批次；修复不计额外新增，不重复导入20项。其它工作区保留不动。

## 本次授权续发

用户明确要求“续发修复并复验 D004”，继续此前本地e21d2fd修复的发布。先核对干净分支与最新main，再复跑本地必要检查、普通codex分支PR/CI及main既有部署，部署后smoke、实际产物字节、D004三语双尺寸正常/初始reduce/动态reduce18终态、真实原生复制、无效输入与暂停/恢复等检查。历史失败保留，最终生产结论同步issue #68和PR记录，不用本地绿色结果替代线上验收；修复不新增卡片。

续发前本地复验：本次重新运行1148 Vitest/119文件、97 Node，46页/2096文件生产构建及i18n全部通过；D004三语双尺寸三模式18/18通过。重新独立还原安装并构建domain/Fancy两份工程，27/15个命名文件逐个等于当前导出，正常/减少动态双尺寸8/8通过（含无效邮箱不出现确认）。本次证据单独保存`.audit/domain-release-*`，历史生产12失败未覆盖或删除。最新main仍5c79ef5，无冲突，准备普通PR/CI。最终发布与真实线上结果继续同步issue #68与PR，不能用本节本地结果替代。
