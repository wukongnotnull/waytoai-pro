# Shotcraft 本地交付记录（2026-11-24）

指定网站的 **124 张卡片 / 150 种样式已全部接入**。本站共 **767 项**，新增 ID 为 SC001–SC150。实际来源、实现差异、许可和适配见 [source-review.md](source-review.md)；逐项映射以 `scripts/motion-shotcraft/manifest.json` 为准。

保留原逐帧编排，演示中的原品牌字样、Logo、独立图元标志、口号和网页素材已适配；需要字标的效果使用 `motion-prompt`。原仓库名和版权仅保留在来源/许可资料中。完整参考工程与预览共用源码、参数、SVG 素材和依赖版本，包含实际 npm lock。项目版本仍为 1.0.0。

## 验收范围与结果

| 检查 | 实际结果 |
| --- | --- |
| 新来源与直接受影响的图库数据、署名、时间排序、热度统计契约 | `npx vitest run scripts/motion-shotcraft/*.test.js src/site/motion-prompt/gallery-data.test.js src/site/motion-prompt/source-credits.test.js scripts/motion-sorting/chronology.test.js scripts/motion-sorting/popularity.test.js`：7 文件、55 测试通过 |
| 新增样式沙箱预览 | 150/150 最终逐项通过；每项检查 12% / 62% / 95% 三处真实画面、定位、播放进度、父级暂停、原生减少动态、资源完整性及品牌文字；保存 450 个帧图及后续定向复验 |
| 三语与双尺寸共用宿主 | 简中/繁中/英文 × 1365×900 / 390×844，共 6 组通过：深链、来源许可证、实际剪贴板提示词/代码、键盘定位、连续滚动、搜索、无横向溢出；手机初始减少动态，桌面中途切换减少动态 |
| 失败回退 | 阻断运行包时显示可读错误并上报 failed；解除阻断后刷新恢复 ready。初次失败的空白状态已修复 |
| 参考工程还原 | blur-slide、fracture、crash-zoom-punch、flash-cut、input-morph-assemble 五个路径实际还原、安装、构建成功；普通/motion-blur 两个锁模板另外实际 `npm ci` 和构建成功 |
| 定向页面构建 | 仅三语 `/motion-prompt` 页面和数据端点；3 页 / 2304 份索引与详情资源一致性通过 |
| 本地中文字体 | 简中补充 534 字、繁中 585 字，sans 400/500/700 与 serif 400 均生成成功；不修改共享字体 |
| 新产物安全检查 | 341 个新增预览包、HTML、目录、参考文本和许可证文件通过；未扫描无关全站产物 |
| 来源与版本 | 锁定 Git 提交、287 个输入文件原始/适配摘要、150 个 ref、124 个 card、实际许可和本地资源均有检查；时间排序覆盖当前 767 项 |

最终逐项结果在 [browser-results.json](browser-results.json)，采用每项最后一次复验结果，不把早期失败计入通过。通览截图为 [1](screenshots/styles-1.jpg)、[2](screenshots/styles-2.jpg)、[3](screenshots/styles-3.jpg)、[4](screenshots/styles-4.jpg)、[5](screenshots/styles-5.jpg)。三语代表截图为 [简中桌面](screenshots/zh-CN-desktop-detail.png)、[繁中手机](screenshots/zh-TW-mobile-detail.png)、[英文手机](screenshots/en-mobile-detail.png)；[失败提示](screenshots/fallback.png)。全部原始帧图、过程日志和还原工程保留在本工作区 `.audit/shotcraft/`。

## 已解决的失败与检查边界

许可分项校正后，另运行生成物契约 3 测试，通过；没有因许可证文本更新重复浏览器矩阵。`git diff --check` 报告 Remotion 打包模板字符串的行尾空格，以及上游源文件/许可证末尾空行；这些原文格式被保留，记录于 `.audit/shotcraft/whitespace.log`，不将该命令表述为零告警通过。

源码映射测试先出现 3 个缺失实现断言失败；播放策略测试在模块缺失时失败，随后实现。真实浏览器发现 SVG 的 `&` 未转义、motion-prompt 单线字标缺少 m/n/p、硬编码宣传文案和独立拼装原 Logo；均修复生成规则并复验。中文字体检查发现两个不在既有本地子集的写法，分别改为等义常用词“晕”和繁中“喀”，再生成字体。

测试工具早期保留旧页面计时器、about:blank 私网限制和本地化按钮名导致夹具失败；已改用同源空白宿主和正确标签。一次固定 220ms 采样在负载下误判未播放，改为等待实际帧变化并复验通过。逐字品牌检查最初把不同块的“frame”和“motion”串接误报，已改为完整短句或同一元素匹配；另外发现真正跨标签的口号并修复。原始失败日志保留，不将这些早期运行描述为成功。

没有运行全仓库测试、全站页面验收或旧 617 项完整浏览器矩阵；没有声称线上验收通过。现有首批/追加 24 项、启动并发 2/1 和播放预算 4/2 保持不变，新增效果按需加载，未测量跨设备生产性能或所有 Safari/Firefox 行为。导出仍是可控的 Remotion 场景，不将预览 iframe 或自动演示当作产品交互组件。

## 提交、发布与清理

本批本地实现与验证完成，更新 issue #117；本次未推送、创建 PR、合并或部署。spec 提交为 `a496dd1c`，功能提交为 `f6d0a97d`，提交前已核对差异。没有修改版本号，没有操作 GitHub Projects。

已重新 fetch 并核对本地、远程合并状态和四个 worktree。没有可安全删除的已合并闲置工作分支：main 保留作基线；11月7日、11月10日分支有独立未合并工作；motion-prompt-com 是另一进行中任务，初次检查时有未提交 spec，收尾时已产生独立提交 `d9c64def`，仍需保留；本批分支和本地 4330 预览保留供审阅。未清理任何他人或其他任务的工作，`.audit/shotcraft/` 验收证据保留。
