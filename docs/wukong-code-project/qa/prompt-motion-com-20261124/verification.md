# prompt-motion.com 收录验证

2026-11-24，分支 `codex/motion-prompt-com-import`，基线 `777006ebe361e2c8a8e4dd6544c5cf4475bf1927`。对应 [GitHub issue #118](https://github.com/wukongnotnull/waytoai-pro/issues/118) 和[收录设计](../../specs/2026-11-24-prompt-motion-com-import.md)。

## 来源核查

- 首页与站点地图提取到相同的 240 条唯一详情路径。模板区有 2 条额外路径。242 个公开详情均可读取，都有 MP4 主预览；240 个作品各有一个 X 原帖入口。未找到独立的交互 iframe、详情页许可链接或独立示例源码下载。逐条结果见[完整清单](candidates.md)。[首页](https://prompt-motion.com/) · [站点地图](https://prompt-motion.com/sitemap.xml) · [模板区](https://prompt-motion.com/templates)
- 上游允许访客复制提示词用于自己的制作，也标明视频和提示词归各自创作者所有。复用许可按实际引入的源码与素材核查。普通条目的审核覆盖详情暴露的源网站、仓库和文字链接；完整的 X 帖文及回复未逐条复审。[关于页](https://prompt-motion.com/about)
- 6 个详情链接 GitHub 技能仓库。另有 13 个品牌或产品网址线索，其中 9 个短链接已解析。品牌网址没有提供对应宣传片或作品的复用许可。公开第三方归档含视频和提示词，其仓库没有覆盖原作品的许可。[第三方归档](https://github.com/onlydmo/prompt-motion-archive/tree/ce54296b862b8b5dfa99e82824054bbf7b08e849)

| 详情提供的仓库 | 核查结果 |
| --- | --- |
| [MengTo/Skills](https://github.com/MengTo/Skills/tree/409b4d04c98559bbd9d3344260e3a0878df30d43/agent-skills/web-design/html-demo) | 公开的 Vanilla HTML 示例复现了展示影片中的三步应用工作流。本站采用 MIT 实现，替换原示例品牌、图片和网络字体。 |
| [TasteSkill](https://github.com/Leonxlnx/taste-skill/tree/6c0b5c78f5d31776e2210305abaa210cdc0030bf) | MIT 技能含其他示例及基础效果，未找到影片中对应的投资组合仪表盘。 |
| [Cinetic](https://github.com/Leonxlnx/cinetic/tree/f4bbfc844877891fe92279d47b7874fb44d485ae) | MIT 影片脚手架含多种模板，未定位到展示影片的源工程。 |
| [Product Film Skill](https://github.com/Rieranthony/product-film-skill/tree/fe11efc429d5903e37274d0b294e1b95745b2881) | MIT 制作流程和 Remotion 模板，未找到对应发布片的源工程。 |
| [Session Story](https://github.com/heygen-com/hyperframes-community-skills/tree/ba7a0bb6d3567d124c51f6074625043bfe0b32eb/skills/session-story) | 有与影片画面对应的会话脚本和 HyperFrames 引擎，输出是动画影片。仓库为 Apache-2.0，另列引擎复用的 MIT 代码及依赖。 |
| [Generative Film Skill](https://github.com/buildfastwithai/buildfast-skills/tree/761bde88bd0423ff56900f024bcbdfb4195dded7/generative-film-skill) | 有 MIT 仓库内 SŪTRA 的 Python 源码，按帧绘制并输出 MP4。该作品属于影片参考。 |

核查时首页 SHA-256 为 `3d73bf67b309324725a63158344a447a3026cf291aa98b4592ad5846d72d7e5f`，站点地图为 `e56a8b5ebaabc158be18366a3ff2146e0ef5bbbb610ea402ff37ab4069feb6d1`，模板索引为 `33b05dd532dbbb218be2ddd0b98707b4da32c477311d9a0d101f8e50c9bbfbfe`。原站页面会继续更新，快照摘要仅对应本次核查。

## 本地验收

| 范围 | 实际结果 |
| --- | --- |
| 来源与目录 | 对照 Git 树核实 4 个导入文件的 blob。构建再校验各自 SHA-256。新增 1 项，外部组件 226 项，图库 618 项。`build-chronology.mjs --check` 通过。 |
| 定向测试 | 新增条目的三语详情与导出一致性 3 项通过，页脚来源 6 项通过，现有 iframe 沙箱契约 1 项通过。 |
| 定向构建 | `/motion-prompt` 三个语言路由及其静态详情由 Astro 构建成功。CJK 补字生成通过。构建输出含已有 Sass 迁移提示。 |
| 浏览器 | Chromium 桌面 1280px 与手机 390px。三语分别验证深链、预览就绪、本地许可、提示词和工程复制。另验证筛选、搜索、键盘开卡、列表预览卸载、暂停、时间轴拖动及方向键、跳步、减少动态初始与切换，以及错误后的重试。 |
| 导出 | 从复制文本还原独立工程，`npm install` 与 Vite 6.4.3 构建通过。用 Chromium 直接打开构建后的 HTML 并操作跳步。运行时使用原生浏览器 API，预览图像随 HTML 提供。 |

[简中桌面](desktop.jpg) · [繁中手机](mobile.jpg) · [英文减少动态](reduced-motion.jpg)

其余 241 条留在清单。验证范围限本次来源和新增项，未运行全站验收或线上部署。
