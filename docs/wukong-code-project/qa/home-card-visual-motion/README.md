# 首页作品卡片视觉动画验收

> 当前实现已按用户追加要求更新为持续循环；本页保留初版单次播放的历史验收。当前结果见 [循环增强验收](./loop-v2/README.md)。

用户随后已授权发布。最新 main 隔离分支的重新验证见 [发布验收](./release-validation.md)，
最终 PR、CI/CD 和生产验收结果以 [issue #83](https://github.com/wukongnotnull/waytoai-pro/issues/83) 后续记录为准。
本目录原始运行日志保留为可跟踪的 `.txt`，内容字节保持不变。

日期：2026-11-03（Asia/Shanghai）。Issue：[83](https://github.com/wukongnotnull/waytoai-pro/issues/83)。
工作分支：`codex/home-card-visual-motion`，基于用户当前正在预览的 `e1fd908`，未自动切换到主线。

## 交付

13 张作品卡片均有与用途对应的原创 DOM/SVG 动画。暖白底、墨线和陶土橙强调，零新依赖、零新增网络资源，仅 transform/opacity。最长动画 2.2 秒，首次进入视口播放一次，hover/focus 重播，离屏/隐藏暂停，减少动态与无 JS/无 API 显示完整静态图。统一视觉样式由首页与设计系统 Showcase 共用，后者保留静态展示。

参考本地 Motion Prompt 的 stagger/easing/follow-through/timeline-light-up 运动原则，没有复制上游实现或导入库；原集合锁定 `7819d3879eb7d5a1475c11c001bedffb5cab64af`，Lucian 锁定 `7e339faa1cc5e87496cb7ce556a5b22aadbe76f8`，许可与版本继续由图库实施指南维护，未改变图库内容。

## 自动验证

| 命令 | 结果 |
| --- | --- |
| 初次新增卡片测试 | 4 failed / 18 passed；缺少统一可动画视觉区和装饰 SVG |
| 初次生命周期测试 | 10 failed / 1 passed；未实现视口、重播、暂停及清理行为 |
| `npx vitest run --exclude '**/.worktrees/**'` | 退出码 0；113 文件、1,140 tests 全通过；见 root-tests.txt |
| `npm run test:blockhoops` | 退出码 0；97 passed / 0 failed；见 blockhoops-tests.txt |
| 最终卡片/生命周期/首页/Showcase 定向回归 | 退出码 0；9 文件、84 tests 全通过；见 targeted-tests.txt |
| `npm run test:i18n-dist` | 退出码 0；46 页构建、2,002 文件产物安全检查、三语断言通过；见 build-i18n.txt |
| `git diff --check` | 退出码 0 |

默认 `npm test` 退出码 1，237 文件中 230 通过、7 失败，2,385 tests 中 2,370 通过、15 失败。14 项失败来自另一个仍在开发的 `.worktrees/motion-all-ungrouped/`，其测试使用该分支新增组件/资源，却读取主目录的当前产物；另 1 项为根目录已有 Lucian 全详情测试在并行争用下超时。排除嵌套 worktree 后根目录完整测试全部通过，Lucian 测试也通过。保留 default-test-worktree-collision.txt；本次未修改测试配置、跳过产品测试或改动其他 worktree。

## 浏览器验证

使用 Codex 内置浏览器，真实 Web Animations 状态与渲染矩阵确认播放，不以静态截图冒充动画。

- 1440×1000：逐卡进入视口并键盘聚焦，13/13 创建且运行对应动画，卡片外框 transform 全为 none，卡片无横向溢出。见 desktop-keyboard-playback.json 与 desktop-*.jpg。
- 390×844、触屏模拟：仅滚动进入视口、不触发 hover，13/13 自动播放，无页面、卡片或视觉区横向溢出。见 mobile-autoplay.json 和 mobile-*.jpg。
- 简中、繁中、英文：每种语言 13 张，语言路由/外链与标签保持原样；繁中/英文手机全部无横向溢出，控制台无错误。见 locale-browser-checks.json。
- 实际鼠标进入第一张卡片：7 个动画部件运行，见 browser-hover.json。
- 离屏：同一动画从 running 约 16ms → paused 约 42ms，回到视口在约 42ms 继续，未重启。见 browser-offscreen.json。
- 运行中切 reduce：所有作品动画取消，67 个部件 computed transform 全 none，键盘焦点不重播。见 browser-reduced-motion.json。
- 关闭脚本后刷新：13 张卡、13 个完整视觉区、0 个作品动画，原文案可见。见 browser-no-script.json。页面其他既有 CSS 动画不属于本次作品动画。
- Showcase：12 个样例视觉区有尺寸且不自身溢出；所有 SVG path 有非 none 描边，球场、炮塔、Git 图正常显示；见 showcase-checks.json、showcase.jpg。未将展柜整体布局纳入本次重设计。
- 页面隐藏、销毁、重复初始化、动画 API 与 IntersectionObserver 缺失由生命周期单测覆盖。

`preview.jpg` 与最终 desktop 截图在临时 reduce 模式保存完整静态细节；实际播放另有上述运行状态证据。浏览器验收结束已恢复原视口、动态偏好、脚本与触屏设置，并回到简中首页作品区。

## Git 清理

本地与远程 `codex/motion-cloud-recovery` 已清理：PR #74 已合并，分支 tip `e1fd908` 为当前 origin/main 祖先，无独立提交、无 worktree 占用或活动任务依赖。

保留本次 `home-card-visual-motion` 的未提交实现与 QA；保留 `motion-validation-performance` 的独立提交、修改与 4340 预览；保留 `motion-all-ungrouped` 的未提交工作与 4326 预览；保留 detached `motion-twenty` 内 .audit 验收证据。未提交、推送本次功能、创建 PR、合并或部署。Issue 未关闭，仓库未配置 Project，issue projectItems 为空。
