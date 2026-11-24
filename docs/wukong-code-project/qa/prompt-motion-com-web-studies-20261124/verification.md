# prompt-motion.com 原创网页动效验收

2026-11-24，分支 `codex/motion-prompt-com-import`，本轮基线 `d9c64def`。对应[收录设计](../../specs/2026-11-24-prompt-motion-com-web-studies.md)、[241 项清单](sources.md)和 [Issue #118](https://github.com/wukongnotnull/waytoai-pro/issues/118)。

## 来源与许可证

- 逐条核对首轮剩余的 241 个页面。对 239 个署名原帖请求 X 的公开嵌入端点，229 个可读，6 个返回 404，4 个返回 403。对这 10 个重查了原站公开详情和直接入口。其余 2 个为站方模板。原帖中的非媒体外链经短链接解析后写入清单。创作者未公开的仓库和原帖所有回复未能逐一核实。[原站关于页](https://prompt-motion.com/about)
- @twoclipping 公开的是提示词模板。其同一容器跨状态变形的核心机制由本站独立实现，拥有新的界面文案、图形和时序。其他来源也按这一原则提炼可转用的网页行为。通用 showreel 提示词用其作品中的可观察机制辅助去重，使用第三方公开索引定位证据，实际成品、代码和提示词没有复制其记录。[作者原帖](https://x.com/twoclipping/status/2103273003555402193) · [公开作品索引](https://github.com/PHY041/claude-motion-playbook/tree/e056bf9f46cc6369c930da13502e0bb10a4c77f5)
- `MandelDuck` 有作者可运行的游戏入口，本轮未找到可复用许可，提取环境光色与流动倒影作为原创网页案例。`Cinetic` 的作品发布版 `bee5d7807205d5543472c38312507f9bf366cbbf` 有开源技能及示例影片，但未查到对应发布片的网页工程。`Jev Browser Skill` 的 Apache-2.0 和 NOTICE 对应浏览器工具，影片中的网页工作流由当前已有逐步演示覆盖。[MandelDuck 原作](https://mandelduck.com/vincents-cats/) · [Cinetic 发布版](https://github.com/Leonxlnx/cinetic/tree/bee5d7807205d5543472c38312507f9bf366cbbf) · [Jev Browser Skill](https://github.com/hqman/jev-browser-skill/tree/37b30fec7c50a646493f11a64edef8b01c6cdb59)
- `AgentHUD` 原作者的 Apache-2.0 桌面项目确有缺口轮廓和配额面板组件。实际配额视图依赖 HUD 协议、桌面状态与账户数据。其胶囊展开已有 `smoothui--dynamic-island` 对应。`Session Story`、`SŪTRA` 的原仓库提供影片制作源码。本站从各自影片提取折纸便签、纪事尺等网页机制，使用原创示例内容。[AgentHUD 作者仓库](https://github.com/jazzenchen/agent-hud-open/tree/1a8fd24611d9c6521cc646557e7dc06039d42e25) · [Session Story](https://github.com/heygen-com/hyperframes-community-skills/tree/ba7a0bb6d3567d124c51f6074625043bfe0b32eb/skills/session-story) · [SŪTRA](https://github.com/buildfastwithai/buildfast-skills/tree/761bde88bd0423ff56900f024bcbdfb4195dded7/generative-film-skill/examples/sutra)

## 交付范围

从 241 个来源提取可用机制。176 个来源对应本轮 56 个原创网页动效，65 个来源的关键机制由 36 个已收录条目覆盖。一个来源可关联多个机制。每个新动效可独立拖动时间轴和操作可用参数，使用本地 HTML、Canvas 2D、程序绘制素材和系统字体。导出含相同实现和 WayToAI 本地 MIT 许可，详情末尾分别链接本站代码、灵感参考和许可。详情数据与导出文本记录实现内容摘要。原站影片中的配乐、角色、品牌和整段叙事不属于网页机制的验收范围。

## 验收记录

| 范围 | 实际结果 |
| --- | --- |
| 来源与目录 | 清单涵盖 241 条唯一来源，全部映射到有效图库引用。`build-chronology.mjs --check` 通过，共 674 个条目。 |
| 定向构建 | 组件生成、简繁字体补字、Astro 三语图库及静态详情构建成功。Astro 输出已有 Sass 迁移提示。 |
| 自动测试 | 20 项定向用例通过，覆盖原创条目的三语来源与代码契约、轻量图库索引、旧预览兼容性及页脚来源。 |
| 浏览器 | 新增 56 项在简中桌面、繁中手机和英文减少动态三个配置完成 168 次验证。逐项检查三种时间点画面、滑杆键盘操作和尺寸。适用项验证了动作按钮和指针参数。每种配置抽查 4 项提示词、代码复制及详情末尾来源。 |
| 预览生命周期 | 用单容器变形验证了真实鼠标拖动、键盘开卡、卡片预览卸载、图库暂停、运行中减少动态切换及故障后的重试。 |
| 独立导出 | 将单容器变形、令牌桶、网点虹膜还原为三个独立工程，分别安装、构建，在 Chromium 中打开产物并检查时间轴可操作。 |

复验可运行定向构建及 `scripts/motion-performance/serve.mjs`，再执行 `MOTION_BASE_URL=http://127.0.0.1:4330 node scripts/motion-components/web-studies/verify.mjs`。追加 `--focused` 只验证代表预览的播放与失败恢复。

[逐项预览 1](previews-1.jpg) · [逐项预览 2](previews-2.jpg) · [逐项预览 3](previews-3.jpg) · [逐项预览 4](previews-4.jpg)

本次验收范围为新增动效及其直接依赖的图库契约。部署及全站验收独立处理。
