# 首页卡片循环增强验收

日期：2026-11-03。用户追加要求：「动画效果炫酷一点，动画循环播放」。关联 [#83](https://github.com/wukongnotnull/waytoai-pro/issues/83)，本轮取代初版单次播放方案。

本页记录旧开发分支的本地验收历史。用户随后已明确授权发布，基于最新 main 的重新验证见
[发布验收](../release-validation.md)，实际上线状态见 issue #83 的追加记录。

## 当前行为

13 张卡片共 63 个运动部件。22 种原创运动波形，默认 4.2 秒一轮，篮球 3 秒、光标 2.4 秒，原生 Web Animations 无限循环，起止姿态相同。增加几何回旋/翻转、篮球明显弹跳、炮塔扫描线/目标环、Git/网络信号点、三路蒸馏汇聚、文件传递与书页翻动。文字标签稳定，外框不移动，仍然只有 transform/opacity，无新依赖、外部资源、阴影或渐变。

作品区有简中/繁中/英文整组暂停/播放按钮，位于卡片链接之外。手动暂停保持当前进度，滚动、焦点、页面可见性和动态偏好恢复均不能覆盖它。减少动态时取消循环、隐藏控制并显示静态图。无脚本/API 时控制隐藏、静态图完整；离屏和后台暂停，不通过 JS 定时器重建循环。

## 测试与构建

- TDD red：三语按钮 3 项失败；循环生命周期 8 failed / 8 passed，分别因未渲染控制、未实现循环与手动暂停优先级。
- 最终生命周期 17/17 通过；最终相关组件/首页/展柜回归 58/58 通过。
- 当前工作区完整 `npx vitest run --exclude '**/.worktrees/**'`：114 文件、1,161 tests 全通过，退出码 0。
- `npm run test:blockhoops`：97 passed / 0 failed，退出码 0。
- 最终 `npm run test:i18n-dist`：46 页构建、2,002 文件产物安全检查、三语 dist 断言通过，退出码 0。
- 新增按钮用字在 Sans SC/TC 400/500/700 六份字库均无缺字，无须重新生成字体。
- `git diff --check` 通过。

第一次当前工作区全测碰到另一个聊天的文本编码修复处于 TDD 中间状态（11 项 UTF-8/BOM 验收失败），以及一个已有物理测试在并行构建时超时。本轮没有修改其文件；工作稳定后分开运行，完整 1,161 项全部通过。首次结果保留于 concurrent-work-in-progress.txt，最终以 root-tests.txt 为准。嵌套 worktree 测试不属于当前工作区，沿用独立验证命令，不改测试配置或跳过产品测试。

## 浏览器证据

- 桌面 1440×1000：13/13 所有部件均处于 running，iterations===Infinity；外框无 transform，视觉区及卡片无横向溢出。见 desktop-loops.json 和 desktop-*.jpg。
- 自然观察 9,008ms：第一张卡的同一批 4 个 Animation 实例从第 13 轮跨到第 15 轮，仍 running、实例未重建。见 two-cycles.json。
- 实际按钮点击：63 个动画全部 paused，两个渲染帧之间 currentTime 不变；滚动并聚焦社群卡仍无运行中的动画。切 reduce 后 0 动画且隐藏控制，恢复正常偏好仍保持手动暂停；Space 键主动播放才恢复。见 controls.json、paused.jpg。
- 手机 390×844、触屏模拟：仅滚动进入视口，13/13 自动循环、无横向溢出。见 mobile-loops.json 和 mobile-*.jpg。
- 繁中和英文：实际点击与 Space 控制成功，label/aria-pressed 对应切换，暂停时 0 running，每语 13 张卡，无横向溢出。见 locale-controls.json、mobile-*-paused.jpg。
- 浏览器控制台没有错误或警告。按钮测试前退出了拦截点击的 Astro 元素检查模式，没有为此修改产品代码。
- 原有离屏/后台、减少动态、销毁、幂等初始化与无 API 降级继续由生命周期测试覆盖；静态图形共用样式与 Showcase 保持兼容。

浏览器已恢复原视口、正常动态偏好和触屏设置，留在简中作品区持续播放。preview.jpg / loop-live.jpg 为真实运行中的截图，静态截图本身不代表循环验证结果；运行证据以上述原生动画状态为准。

## 工作区与清理

保留 `codex/home-card-visual-motion` 的本轮及初版未提交工作与 QA；另一个聊天的文本编码修改未改动或回退。已刷新远程引用，没有新出现的可安全清理分支/worktree：all-ungrouped 有独立提交与 4326 服务，performance 有独立提交/大量未提交内容与 4340 服务，twenty 有必要 .audit 验收证据。此前 cloud-recovery 本地与远程分支已清理。本轮未提交、推送、合并或部署功能代码；issue 保持开启，仓库无已配置 Project。
