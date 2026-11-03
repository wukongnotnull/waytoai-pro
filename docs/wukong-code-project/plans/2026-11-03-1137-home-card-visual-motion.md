# 首页卡片视觉动画实施计划

目标：为首页 13 张作品卡片实现与作品用途对应、克制而鲜明的循环动画。
架构：复用共享卡片输出静态 DOM/SVG，在首页与设计系统展柜共用的样式表中定义视觉。独立 Web Animations 客户端管理循环、整组控制、进入视口、重播、暂停与减少动态，保持零新依赖。
技术栈：Astro / 原生 DOM + SVG / CSS token / Web Animations / Vitest + 浏览器。
spec：[设计规范](../specs/2026-11-03-1137-home-card-visual-motion-design.md)。

## 全局约束（摘自 spec）

保留全部 13 张卡片、顺序、三语文案、href、target/rel、埋点、单一 Tab 停靠点与点击范围。颜色仅消费 L2/L3 token，无阴影、渐变、布局尺寸动画。静态图在手机与桌面均不溢出。

## 文件与任务

1. `src/components/product-spotlight.test.js`：先增加三语全卡片可动画视觉、元信息可访问与链接保留的回归，运行确认因缺少视觉区而失败。
2. `src/components/spotlight-motion.test.js` → `spotlight-motion.js`：先测视口、重播、暂停、动态偏好和销毁，再实现动画及生命周期；模块通过测试后接入 `src/site/home-client.js`。
3. `src/components/product-spotlight.js`、`product-card.js`、`src/styles/ds/spotlight-visuals.css` 及首页/展柜皮肤：统一视觉区，补专属图形，标记运动部件。参考现有样板的节奏，自行实现。
4. 运行 `npx vitest run src/components/product-spotlight.test.js src/components/spotlight-motion.test.js src/site/build-home.test.js`，然后 `npm test`、`npm run test:i18n-dist`。
5. 浏览器检查桌面/手机及三语、键盘、减少动态、离屏/隐藏和各卡片真实动画。证据写入 `docs/wukong-code-project/qa/home-card-visual-motion/`，更新此记录及 issue；审计 Git 分支/worktree。

## 验证记录

实施中，最终结果随验证补充。

### 最终结果（2026-11-03）

- 三语 13 张卡片均有原创图形与有限动画；共用视觉样式已同步首页与 Showcase，链接、埋点和辅助技术可见的 features 保留。
- TDD：卡片新增回归 red 4 项失败；生命周期 red 10 项失败，最终生命周期 12/12 通过。
- 当前工作区完整 Vitest 113 文件 / 1,140 tests 通过，Block Hoops 97 tests 通过；最终定向回归 84 tests 通过。
- 最终 `npm run test:i18n-dist` 退出码 0，46 页构建与三语断言通过。
- 默认 `npm test` 会收集其他嵌套 worktree，15 失败含 14 个跨工作区资源/实现不一致与 1 个并行超时；仅排除其他 worktree 后所有当前产品测试通过。未修改配置或禁用测试。
- 桌面、手机逐卡实际运行，三语、鼠标、键盘、离屏恢复、减少动态、无脚本和 Showcase 已验收；详见 [QA 记录](../qa/home-card-visual-motion/README.md)。
- 已清理合并且闲置的 cloud-recovery 本地/远程分支；其余进行中的 worktree 与必要证据保留。本次实现保留在工作区，未推送、合并或部署。

## 循环增强迭代（用户追加要求）

目标：将单次动画增强为更鲜明、首尾连续的循环，增加整组暂停/播放按钮。

1. 先修订 spec，再更新生命周期测试：无限循环、首尾一致、手动暂停优先、跨视口恢复和 reduce 切回；确认 red 后实现。
2. `product-spotlight.js` 与共享视觉 CSS 增强原创几何/信号/瞄准细节；仅图形运动，标签保持可读。
3. `build-home.js`、三语 home catalogs 输出列表外的暂停按钮；生命周期控制按钮与全部图形，不改整卡链接。
4. 当前工作区完整测试（排除嵌套 worktree）、Block Hoops 和三语构建；浏览器确认持续跨两个周期、整组控制、三语、桌面手机及减少动态。
5. 保存本轮 QA，与初版单次播放记录区分，更新 #83，复核 Git 清理。

### 循环增强结果

已完成 13 张卡片、63 个部件的持续循环与三语整组播放控制。动画幅度及信号/瞄准细节增强，标签保持可读。最终当前工作区 1,161 tests、Block Hoops 97 tests、定向回归 58 tests 全通过；最终构建 46 页、三语检查通过。浏览器确认同一批实例持续跨两个周期，整组暂停保持进度，移动/三语/减少动态与手动暂停优先级均通过。完整结果与并行任务首次测试干扰说明见 [循环版 QA](../qa/home-card-visual-motion/loop-v2/README.md)。本轮 Git 审计无新增可安全清理项，保留当前和其他进行中的工作。

## 已授权发布（2026-11-03）

用户在本会话确认「发布」，以上未提交/未发布状态是先前本地阶段的历史记录。
独立发布 worktree 为 `waytoai-pro-home-motion-release`，分支 `codex/home-card-motion-release`，
创建时以最新 main `c070350` 为基线（已含 #84 编码修复和 #87 最新图库/验证流程）。
首页 11 个既有文件的小补丁三方应用无冲突，另带入 3 个新源码/测试/样式文件及本文档和 QA。

1. 按最新锁文件 `npm ci`，运行相关回归、`npm test` 和 `npm run test:i18n-dist`。
2. 在构建预览中重新验证三语、双尺寸、13 卡持续循环、整组控制、键盘、减少动态与离屏暂停，保存证据。
3. 单独提交 spec，再提交实现/计划/QA，创建关联 `Closes #83` 的 PR。
4. 两路 CI 和既有浏览器门禁全部通过后合并，等待 main CI/CD 成功，再做线上同类验收与 smoke。
5. 更新 #83/Project 与发布记录，核查并清理已合并且闲置的分支/worktree；保留在制任务、开发服务和验收证据。

当前主线重新验证与最终线上结论见 [发布验收](../qa/home-card-visual-motion/release-validation.md)
及 [issue #83](https://github.com/wukongnotnull/waytoai-pro/issues/83) 的后续记录。
