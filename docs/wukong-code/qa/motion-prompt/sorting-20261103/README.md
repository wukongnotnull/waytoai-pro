# 七种排序验收（2026-11-03，Asia/Shanghai）

分支 `codex/motion-card-sorting`，基线 `e1fd908`。实现范围为当前完整目录 406 项，保留分类分组。

## 自动与浏览器结果

- `npx vitest run --maxWorkers=2`：117 个文件、1212 项通过，0 失败（含历史 192/392 集合专项）。
- `npm run test:blockhoops`：97 项通过，0 失败。
- `npm run build`：退出码 0，46 个页面；组件/chronology 生成和 Qnoto 既有同步均完成。
- `node scripts/assert-i18n-dist.mjs`：通过。
- `node scripts/check-artifact-safety.mjs`：2007 个文件通过。
- `node scripts/motion-sorting/build-chronology.mjs --check`：406 项记录与生成资源一致。
- 后台汇总与Nginx配置专项：29项通过，包含真实本机HTTP鉴权/分页夹具。生产Umami接口按锁定的3.3.1官方源码核实。
- 真实Nginx：38项HTTP检查通过，验证空引导、独立运行时文件优先、缓存响应及私有文件隔离。测试二进制从官方nginx1.24.0源码临时构建，源码包SHA-256为 `77a2541637b92a621e3ee76776c8b7b40cf6d707e69ba53a940283e30ff2f55d`，没有安装到系统或操作生产配置。
- `node scripts/motion-sorting/browser.mjs`：6 组通过，三语各覆盖 1440×1000 与 320×780；无页面运行时错误，3 个可见 iframe 排序后保留运行上下文。完整结果见 [results.json](results.json)。

浏览器覆盖七种排序及分类边界、键盘开合、方向键/Home/End、确认/取消及 Tab/Shift+Tab 焦点、无横向溢出、搜索/空结果、随机种子刷新与重排、实际语言切换和返回、真实剪贴板复制、详情前后导航及来源署名、减少动态/暂停状态，以及热门快照空数据、有效数据、网络失败。根据浏览器批注，排序菜单现由页面自有combobox/listbox增强，原生select保留值/change及失败回退；按钮和展开面板共享本站颜色、字体、细边框、圆角及黑底反白选中态。8项新增交互测试通过，实际浏览器键盘选择、Escape取消、重复选择随机不换种子已验证。另覆盖983×954批注尺寸、320×390短屏及20px放大菜单字号。较旧浏览器 insertBefore 导致 iframe 原生重载的降级没有跨浏览器实测。

## 截图

| 语言 | 桌面 | 手机 |
| --- | --- | --- |
| 简中 | [zh-CN-desktop.png](zh-CN-desktop.png) | [zh-CN-mobile.png](zh-CN-mobile.png) |
| 繁中 | [zh-TW-desktop.png](zh-TW-desktop.png) | [zh-TW-mobile.png](zh-TW-mobile.png) |
| 英文 | [en-desktop.png](en-desktop.png) | [en-mobile.png](en-mobile.png) |

## 证据与实际限制

排序首轮为 9 项失败，因菜单、URL、时间和热门排序尚不存在；实现后通过。额外 2 项回归先复现了榜单到达重置详情、缓存超龄仍排名的问题，再通过导航局部更新和按生成时间过期修正。复制统计最初 35 项失败，实现后扩展为 39 项通过；时间记录最终 12 项通过。后台汇总的专项证据见部署指南。

新增三语文案触发共享字库缺字测试（U+7D2F）；运行 `npm run fonts:subset` 及 `python3 scripts/build-motion-detail-fonts.py` 后全量通过。构建曾因 worktree 使用 node_modules 目录软链接而漏出第三方许可列表，已改为本地独立依赖副本（与 package-lock 版本一致）并重新生成；最终参考代码和第三方许可没有无关 diff。

保留上游 Sass 弃用和包模块类型警告，未改依赖。不修改导出模板，因此不将本次构建描述成重新验收全部导出工程。

生产数据尚未启用：没有在本次操作中安装 systemd 单元、创建线上凭据或部署页面。前端当前引导文件明确为统计积累中；浏览器热门榜数据为可控夹具。Umami 公共 track Promise 不是送达回执，网络吞错及本地去重的限制详见实施指南与 spec。项目未配置 Project 看板，本次记录在 GitHub #80；未提交、推送或合并。

## 展开菜单截图

- [批注尺寸983px](dropdown-983.png)
- [简中手机展开](zh-CN-mobile-open.png)、[繁中手机展开](zh-TW-mobile-open.png)、[英文手机展开](en-mobile-open.png)
- [简中桌面展开](zh-CN-desktop-open.png)、[繁中桌面展开](zh-TW-desktop-open.png)、[英文桌面展开](en-desktop-open.png)
- [短屏滚动定位](dropdown-short-mobile.png)、[放大字号](dropdown-large-text.png)

本次视觉跟进先得到7项缺失增强菜单的失败用例，再实现；输入前缀连续定位及切换导航方式的回归分别先失败后修复。全量检查发现页面不允许box-shadow，已移除并沿用平面细边框规范，最终全量1212项通过。当前用户浏览器页未获观察/刷新权限，没有绕过权限刷新该页；上述证据来自此前已完成的独立本地回归。

## 远程main整合验证

用户随后授权合并远程main。基于e19ad5a整合41项新增后，物理目录447项，时间记录完整且旧406项addedAt保持不变。全量124文件/1239项、Block Hoops97项、生产构建46页面、三语检查、2101文件产物检查、真实Nginx45项HTTP检查均通过；时间专项15项通过。原上游复制激活、减少动态和CSP修复保留。

本页前面的406项浏览器截图保留历史版本口径，没有修改结果JSON假称447项本机复测。合并后的隔离CI浏览器baseline及最终远程合并结果在关联PR和GitHub #80中记录；此后用户的提交/合并授权取代本页初次验收时的“未提交”状态。热门小时任务仍未安装启用。
