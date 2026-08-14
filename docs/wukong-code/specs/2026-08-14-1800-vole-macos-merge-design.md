# Vole 产品站合并设计规格

日期：2026-08-14
状态：设计已确认，等待实施前审阅

## 1. 目标

把独立的 Vole macOS App 产品站并入现有 `/vole/` 产品站，使 CLI 与 App 成为同一页上的对等入口，然后删除 `/vole-macos/` 站点。

访问者应在一页内理解：Vole 先预览再清理；可以用命令行，也可以用图形界面。核心转化有两个，权重相同：

1. 安装 Vole CLI（页内 `#cli`，落到 Homebrew 安装块）。
2. 下载 Vole macOS App（页内 `#app`，落到 App 下载块）。

## 2. 已确认的决策

- 主身份：一页双产品，CLI 与 App 对等。
- 首屏：一个共用英雄区，并排两个按钮。
- 正文：共用叙事只讲一遍，再分「CLI 怎么用」和「App 怎么用」。
- 首页：导航和 Spotlight 各只留一项「Vole」，指向 `/vole/`。
- 实现：沿用现有 `/vole/` 页面壳（`vole-landing.css`、plan 预览、Homebrew），把 App 内容接进去，不重做视觉系统。

## 3. 信息架构

路径仍是 `/vole/`（及 `/en/vole/`、`/zh-TW/vole/`）。顶栏产品名从「Vole CLI」改为 **Vole**。

### 3.1 英雄区

- 品牌行：`Vole`
- 主标题沿用：「先预览，再清理」（英 / 繁保持现有对应句）
- 导语改成同时覆盖两种形态，不再只写「Rust 写的 CLI」
- 主按钮：安装 CLI → `#cli`
- 次按钮：下载 App → `#app`
- 右侧保留现有 `clean.plan.json` 预览窗

### 3.2 共用叙事（只出现一次）

顺序固定：

1. 痛点：以现有 CLI 三卡（看不清 / 不敢动 / 难编排）为主，收一句 App 站的「空间满了却不知道该删什么」作为 lede 补充，不另开第二套痛点。
2. 安全默认：保留 CLI 的 plan → apply、默认可恢复、路径校验；补 App 的「先展示再删 / 勾选后执行」口径，不重复两套安全清单。
3. 隐私与开源：从 App 站迁入（本地运行、开源透明、无后台上传）。
4. 适用人群：从 App 站迁入六条，其中「喜欢开源软件，也重视简单好用的图形界面」改为同时提到 CLI 与 App。

现有 `/vole/` 的「桌面示意」整段删除，改由 `#app` 承担。

### 3.3 `#cli`

保留并略改现有区块：

- 命令功能网格（clean / uninstall / optimize / analyze / status / history）
- 三步用法（plan → 确认 → apply）
- Homebrew 安装
- 与 Mole 的对比表

删除「了解 Vole macOS App」外链，改为页内「查看 App」锚到 `#app`。

### 3.4 `#app`

从 macOS 站迁入，不再复述痛点 / 安全口号：

- 截图 `/images/vole-macos/candidates.png` 与吉祥物 `/images/vole-macos/mascot.png`
- 图形功能列表（清理、卸载、优化、净化、安装包、分析、状态、历史）
- 下载按钮 → `https://github.com/wukongnotnull/vole-macos/releases`
- 源码按钮 → `https://github.com/wukongnotnull/vole-macos`
- GUI 特有说明：完全磁盘访问、Root 特权助手（放在本块或并入文末 FAQ，不另开站点）

### 3.5 文末

- FAQ 合成一组，见第 5 节。
- 收尾双按钮，再次指向 `#cli` 与 `#app`。
- 页脚 tagline 保持 `VOLE · GPL-3.0 · © 悟空非空也 · macOS 12+`。

## 4. 首页与旧地址

### 4.1 导航

删除 Vole macOS App 子项。Vole 一项改为：

| 语言 | label | description |
| --- | --- | --- |
| zh-CN | Vole | macOS清理：CLI与App |
| zh-TW | Vole | macOS清理：CLI與App |
| en | Vole | macOS cleanup: CLI and App |

`path` 仍为 `/vole/`，`tone` 仍为 `vole`。

### 4.2 Spotlight

删除 Vole macOS App 卡片。留下的 Vole 卡片：

- 标题：`Vole`
- CTA：zh-CN / zh-TW 为 `了解Vole →`，en 为 `Learn about Vole →`
- 描述：
  - zh-CN：`先看清再清理。命令行与图形界面，默认可恢复。`
  - zh-TW：`先看清再清理。命令列與圖形介面，預設可復原。`
  - en：`See first, then clean. CLI and app, recoverable by default.`
- `path`：`/vole/`
- `visual`：保持 `plan-apply`

首页产品 Spotlight 数量从 4 降为 3。依赖「4 张 Spotlight」的测试一并改掉。

### 4.3 重定向

下列旧地址跳到对应语言的 `/vole/`，不带哈希（英雄区已能看到双入口）：

- `/vole-macos/` → `/vole/`
- `/en/vole-macos/` → `/en/vole/`
- `/zh-TW/vole-macos/` → `/zh-TW/vole/`

开发服中间件返回 302。`vite build` 在旧路径写出 refresh + canonical 跳转页，避免线上旧链接 404。

### 4.4 SEO

- `INDEXABLE_PATHS` 删除 `/vole-macos/`。
- `/vole/` 的页面标题改为同时点名 CLI 与 App，例如：`Vole — macOS 清理 CLI 与 App`。
- JSON-LD `SoftwareApplication` 的 `name` 为 `Vole`，`url` 为 `/vole/`。不保留第二条 macOS App 的独立结构化数据。
- 旧 `/vole-macos/` 跳转页不进 sitemap。

## 5. FAQ 合并规则

合成一组，顺序如下。共有题意只留一条，优先用更短、对两种形态都成立的表述。

1. 会自动删除吗？→ 不会，先展示候选，确认后再执行。
2. 删错了能恢复吗？→ 默认进废纸篓；永久删除必须显式选择。
3. 会上传我的文件吗？→ 日常扫描与清理在本地完成。
4. 收费吗 / 许可证？→ GPL-3.0，免费使用。
5. CLI：不确定时只跑 `--plan`；规则能否自管；脚本 / `--json`。
6. App：为什么需要完全磁盘访问；Root 助手不是必须。
7. 和 CleanMyMac 一类有何不同？→ 开源、可审计、默认可恢复；CLI 与 App 共用这套原则。

不再分别维护两套 FAQ。

## 6. 删除与保留

删除（独立站点）：

- `src/pages/vole-macos/`（含 chrome、build-landing、测试）
- `src/i18n/{zh-CN,zh-TW,en}/vole-macos-landing.js`
- `src/i18n/get-vole-macos-messages.js`
- `public/css/vole-macos-landing.css`
- `vite.config.js` 中的 `emitVoleMacosI18nPlugin` 及匹配函数
- 首页、sitemap、dist 断言、布局测试里所有 `/vole-macos/` 产品入口

保留：

- `/images/vole-macos/candidates.png` 与 `mascot.png`（给 `#app` 用）
- GitHub：`wukongnotnull/vole` 与 `wukongnotnull/vole-macos`
- `src/pages/vole/` 源码目录名不改
- 历史 plan / spec 文档不改写

## 7. 实现边界

- 不新开品牌色、字体或吉祥物。
- 不把 URL 改成 `/vole-cli/`。
- 不合并两个 GitHub 仓库，只合并产品站。
- 三语文案按同一结构改；不在这次做额外营销改写。
- 语言指导：本仓库产品站为 JavaScript，无已安装的 language-guidance 包；实现时跟现有 `buildVoleLanding` / i18n 对象模式。

## 8. 验收

- 打开 `/vole/` 能看到双按钮，点击分别到达 `#cli` 与 `#app`。
- 首页导航和 Spotlight 只有一个 Vole，没有 Vole macOS App。
- `/vole-macos/` 及其 locale 前缀跳到 `/vole/`。
- `npm test` 中所有仍引用独立 macOS 站路由或第二张 Vole Spotlight 的断言已更新并通过。
- `scripts/assert-i18n-dist.mjs` 不再要求 `vole-macos/index.html` 为完整落地页；旧路径若存在，只能是跳转页。
