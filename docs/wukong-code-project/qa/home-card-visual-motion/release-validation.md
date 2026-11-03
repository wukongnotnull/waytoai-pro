# 首页卡片循环动画发布验收

日期：2026-11-03（Asia/Shanghai）。用户明确授权「发布」。
关联 [issue #83](https://github.com/wukongnotnull/waytoai-pro/issues/83)。
本页记录已完成的发布前验证；PR、CI/CD 和最终生产验收结果追加至该 issue。

## 基线与范围

从最新 main `c070350` 建立独立 worktree `waytoai-pro-home-motion-release`、分支
`codex/home-card-motion-release`。它已包含 #84 UTF-8 修复和 #87 最新图库及验证流程。
只带入首页卡片、客户端、共享样式、三语播放按钮、测试、设计规范及 QA；
11 个既有文件的小补丁三方应用无冲突，没有重放旧 Nginx/图库副本。
产品代码与已接受的循环增强实现一致，本轮没有调整动画设计或增加依赖。

旧开发分支的初版/循环版结果分别保留在上级 README 与 `loop-v2/`，不把旧基线计数
作为当前主线的验证结果。原始 11 份 `.log` 改为可跟踪 `.txt`，已逐文件核对字节一致。

## 自动验证

本地 Node v25.8.1；PR CI 另行覆盖 Node 20.19.0 和项目默认 Node 22。

| 命令 | 结果 | 证据 |
| --- | --- | --- |
| `npm ci` | 退出 0，使用当前主线锁文件 | [install.txt](release/install.txt) |
| `npx vitest run src/components/product-spotlight.test.js src/components/spotlight-motion.test.js src/site/build-home.test.js` | 退出 0，3 文件 / 45 项通过 | [focused.txt](release/focused.txt) |
| `npm test` | 退出 0，146 个 Vitest 文件 / 1414 项通过，97 项 Node 游戏测试通过，0 失败/跳过 | [tests.txt](release/tests.txt) |
| `npm run test:i18n-dist` | 退出 0，46 页、2147 文件安全检查和三语断言通过 | [build.txt](release/build.txt) |
| 源码和文档空白检查 | 通过；原始工具输出中的尾随空白按证据保留 | Git diff 检查排除原始 `.txt` 日志 |

独立 worktree 位于仓库外，完整 `npm test` 没有扫描其他嵌套 worktree，无需 exclude。
构建后 `public/` 没有生成差异。安装提示中的既有 audit 报告、Sass 和 Node 模块类型提示
保留在原始输出中，不是本次动画修改引入的失败。

## 真实浏览器复验

使用 Codex 内置浏览器访问本次完整构建的默认 Astro preview，回环端口 50784。
实际 Web Animations 状态通过受支持 CDP 只读采样，交互通过真实键盘、点击和滚动完成。
没有修改页面脚本、伪造动画状态或把静态截图当作循环证明。

- 桌面 1440×1000：13/13 均有运行中的无限循环，63 个部件；卡片外框 transform 为 none，
  视觉区和卡片均无横向溢出。[desktop-settled.json](release/desktop-settled.json)。
  初始同步快照在一张卡片的 IntersectionObserver 回调前取得，记录仍保留在
  `desktop.json`；在两个原生渲染帧后读取，全部 13 张通过，产品代码没有改动。
- 同批首卡动画跨越至少两个周期，startTime 不变、iteration 增长至少 2，实际计算样式
  有变化，证明没有靠定时器重建循环。[two-cycles.json](release/two-cycles.json)。
- 离屏后首卡暂停；整组暂停时所有动画暂停且进度不变，滚动/聚焦不能启动。
  切 reduce 后 0 动画、控制隐藏；切回仍保留手动暂停，Space 才恢复播放。
  [controls.json](release/controls.json)。
- 手机 390×844、触屏模拟：仅滚动逐卡进入视口，13/13 自动循环，外框静止、无页面或
  卡片横向溢出。[mobile-autoplay.json](release/mobile-autoplay.json)。
- 简中/繁中/英文各有 13 张卡；三语按钮真实点击暂停，Space 恢复，label/aria-pressed
  正确，reduce 时取消循环并隐藏控制，均无横向溢出。
  [locale-controls.json](release/locale-controls.json) 和各语言手机截图。
- 无脚本加载：13 张卡、13 个视觉区保留，播放控制默认隐藏，0 个作品动画，页面不横向溢出。
  [no-script.json](release/no-script.json)。
- 浏览器控制台 0 error。[console-errors.json](release/console-errors.json)。

已查看桌面与手机截图。静态截图只能展示视觉与布局，循环、进度及暂停结论以上述真实状态
记录为准。完成后恢复视口、正常媒体偏好、触屏和脚本设置，关闭临时标签及 preview 进程。

## 发布门禁与保留

规范先提交；实现和证据随后提交，PR CI 全部通过才合并。等待 main 自动 CI/CD 成功，
再在生产复验三语、双尺寸、13 卡循环、整组控制、键盘、减少动态及静态回退，并运行
全站 smoke；同时抽查已上线 UTF-8 文本契约。最终状态由 issue #83 追加记录确认。

清理前核对分支合并状态、未提交工作及进程占用。根工作区仍有首页/编码副本和 4321 dev，
其他 worktree 仍有活跃任务、独立提交或验收证据，不能直接整体恢复旧副本或删除。
本次独立发布 worktree 在合并、线上验收和证据保存后再清理。
