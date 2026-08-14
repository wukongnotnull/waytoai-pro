# Vole 落地页布局收紧设计规格

日期：2026-08-15
状态：设计已确认，等待实施前审阅

本规格覆盖 `/vole/` 合并页的布局与样式重组。它更新 `2026-08-14-1800-vole-macos-merge-design.md` 中与首屏、区块顺序、截图和功能密度相关的条款；未提及的合并决策（路径、跳转、首页一项 Vole、JSON-LD 名为 Vole）仍然有效。

## 1. 目标

访问者打开 `/vole/` 后，先同时看见 CLI 与 App 的真实界面，再读一遍共同原则，然后分别进入命令行章和图形界面章。两种形态对等，同一张产品图整页只出现一次。

## 2. 已确认的决策

- 整页结构：先共同故事，再 `#cli`，再 `#app`（方案 A）。
- 视觉方向：在现有奶油纸底里重组收紧，不换颜色、字体、吉祥物。
- 首屏：左右各一张真图，两个按钮留下，去掉徽章和 `clean.plan.json` 预览。
- 共同故事只留四段：痛点 → 安全 → 隐私 → 人群。原「卖点」并进安全，不再单独占一块。
- 产品图不重复：TUI 只在首屏，App 扫描页只在首屏，候选列表只在 App 章，吉祥物只在 App 章出现一次。
- App 章只留 4 个主能力：清理、卸载、分析、历史。优化、净化、安装包、状态并入 FAQ。
- 样式：区块上下留白收一档，卡片边线更清楚。收尾仍是「安装 CLI」和「下载 App」。

## 3. 信息架构

路径仍是 `/vole/`（及 `/en/vole/`、`/zh-TW/vole/`）。顶栏产品名仍是 **Vole**。

整页顺序固定：

1. 首屏 `#top`
2. 痛点 `#pain`
3. 安全 `#safety`（并入原卖点口径）
4. 隐私 `#privacy`
5. 人群 `#audience`
6. CLI 章 `#cli`（命令、三步用法、Homebrew `#install`、与 Mole 对比）
7. App 章 `#app`
8. FAQ `#faq`
9. 收尾 `#cta`

删除现有独立「卖点 / value」区块。CLI 命令网格从安全之前移到共同故事之后。

## 4. 首屏

- 品牌行：`Vole`
- 主标题：`先预览，再清理`（英 / 繁保持现有对应句）
- 导语只留一行，同时覆盖 CLI 与 App。去掉徽章行、信任条和法律小字堆叠；系统要求与许可证放到页脚。
- 主按钮：安装 CLI → `#cli`
- 次按钮：下载 App → `#app`
- 右侧不再放 `clean.plan.json` 预览。改为并排两张产品图：
  - 左：CLI TUI 菜单
  - 右：App 扫描页（开始扫描 / 空闲态）
- 窄屏上下叠放，CLI 图在上，App 图在下。

## 5. 共同故事

### 5.1 痛点

保留现有三卡：看不清 / 不敢动 / 难编排。lede 继续覆盖「空间满了却不知道该删什么」。不另开第二套痛点。

### 5.2 安全

保留现有安全清单。删除独立四宫格卖点区后，把原卖点四条标题并进安全清单，不另起卡片区：

- 先 plan，再 apply
- 默认可恢复
- 单一 Rust 二进制
- 协议可编排

与已有安全项语义重复的（先 plan 再 apply、默认可恢复）不写第二遍，只补「单一 Rust 二进制」和「协议可编排」两条。

### 5.3 隐私与人群

保持现有文案与徽章。人群六条保留。

## 6. CLI 章

`id="cli"` 仍落在命令章开头。`id="install"` 仍在 Homebrew 块。

本章**不放** TUI 截图。

保留：

- 六条命令格子（clean / uninstall / optimize / analyze / status / history）
- 三步用法
- Homebrew 安装与复制按钮
- 与 Mole 的对比表（默认折叠）
- 「查看 App」锚到 `#app`

格子间距随全页收紧，不改命令文案。

## 7. App 章

`id="app"`。

- 主图：候选列表 `/images/vole-macos/candidates.png`，只在这里出现。
- 吉祥物 `/images/vole-macos/mascot.png` 只在这里出现一次。
- 主能力只留四块：清理、卸载、分析、历史。沿用现有对应文案。
- 下载 → `https://github.com/wukongnotnull/vole-macos/releases`
- 源码 → `https://github.com/wukongnotnull/vole-macos`
- 不放扫描页截图（已在首屏）。
- 不放 TUI 截图。

优化、净化、安装包、状态四条从本块删除，各写一条 FAQ，避免能力消失。

## 8. 产品图来源与落点

从两个产品仓库拷入站点，并保证路径稳定：

| 用途 | 来源 | 站点路径 | 出现位置 |
| --- | --- | --- | --- |
| CLI TUI 菜单 | `vole` 仓库 `images/tui/home.png` | `/images/vole/tui-home.png` | 仅首屏左侧 |
| App 扫描页 | `vole-macos` 仓库 `images/clean-idle.png` | `/images/vole-macos/clean-idle.png` | 仅首屏右侧 |
| App 候选列表 | 已有 `public/images/vole-macos/candidates.png` | `/images/vole-macos/candidates.png` | 仅 `#app` |
| 吉祥物 | 已有 `public/images/vole-macos/mascot.png` | `/images/vole-macos/mascot.png` | 仅 `#app` |

验收：同一 `src` 在页面 HTML 中只出现一次。禁止用同一张图再做装饰、背景或缩略图。

## 9. 样式

只消费现有 `vl-*` 与 `chronobee-doc.css` token。

- 各 `vl-section` / `vl-band` 垂直内边距比现在少一档（例如 `--space-9` 收到 `--space-7`，具体跟现有阶梯走，不发明新 spacing）。
- 卡片与截图边框用现有 `--border`，保证在奶油底上能分开，不加新阴影色、不加新圆角体系。
- 首屏双图对齐，比例完整，不裁切关键 UI。
- 窄屏：按钮可纵向排列；双图改为单列。

## 10. 文末

- FAQ 在现有 9 条上增加 4 条，覆盖从 App 章拿掉的优化、净化、安装包、状态。
- 收尾双按钮：安装 CLI → `#cli`，下载 App → `#app`。
- 页脚 tagline 不变。
- zh-TW 不得出现简体残留（`默认`、`设置`、`信息` 等现有 residual 列表）。

## 11. 非目标

- 不把 URL 改成 `/vole-cli/`。
- 不恢复独立 `/vole-macos/` 站点。
- 不换品牌色、字体、吉祥物造型。
- 不把同一张产品图用两次。
- 不重做视觉系统，不引入新组件库。
