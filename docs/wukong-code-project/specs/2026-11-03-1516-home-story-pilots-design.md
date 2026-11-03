# 首页作品情景短片：三张样片

Status: Confirmed
Date: 2026-11-03
Source: grilling（Q1–Q23 全部确认，用户明确指示先实施 Qnoto、Block Hoops、盘古蒸馏）
Issue: https://github.com/wukongnotnull/waytoai-pro/issues/83

## 问题与目标

现版部件循环不足以表达作品用途。按已确认的13项叙事规划，先交付三张代表样片：Qnoto 的真实界面操作、Block Hoops 的空间场景与球队配合、盘古蒸馏的模型与边界如何参与判断。其余10张保留当前实现，待样片验收后再扩展。

每张有起因、关键操作、结果的共同剧情时间线；10–14秒循环，前2–3秒出现辨识动作，末尾约2秒停留。画面承担叙事，每幕最多一句短提示；纸白、墨线、陶土橙、无阴影/渐变，允许前后景、遮挡、局部透视和镜头推进。尺寸可增高，三端分别编排；保留卡片正文、顺序、整卡href/外链属性/埋点和单Tab契约。

## 已确认剧情与事实依据

- Qnoto：工作中出现灵感→悬停刘海展开并输入→停笔自动保存为本机Markdown→收回继续工作；下轮短暂保留同一行文字表现内容延续。`.md`保存状态是短片画外说明，不伪造App通知或保存按钮。事实源 `src/i18n/zh-CN/qnoto-landing.js` 和现有网站端演示。该样片不真实读写用户笔记。
- Block Hoops：微缩街区4v4→持球受阻→用户调整传球偏好→队友接应/连续传导，创造出手机会。参数体现传球和持球决策，不能暗示调传球直接增加命中率。球员自动运行，演示不冒充玩家直接控制。事实源 `src/site/blockhoops/experience.js`、`sim/sim.js`。
- 盘古蒸馏：长期主义材料→“坚持 ≠ 不改地图”模型并保留“启发式”边界→新问题中路线受阻→调用模型调整路线，保留目标。既有模型名称来自 `src/i18n/zh-CN/pangu-distill-landing.js`；具体问题和地图是新创作剧情示意，不能冒充真实蒸馏运行结果或地图产品功能。

其余已确认主线留待扩展：Motion Prompt选效果复制提示词；Spider机械动作与爆炸图；Git Graph只读提交/文件diff；Chrono Bee记录到统计；Vole预览确认入废纸篓；Wukong Code需求/TDD/评审证据；灵感绘案例辅助提示词后交图像模型；NiukX自托管社区；知识库可访问内容学习；社群交流实践与独立1v1服务。

## 架构与组件边界

- `src/components/spotlight-stories/{qnoto,blockhoops,pangu}.js` 各自输出原创DOM/SVG静态场景；同名 `.css` 负责局部视觉，`.timeline.js` 负责共同时间轴的部件keyframes；各自 `.test.js` 先测剧情契约和阶段因果后实现。
- 服务端registry `spotlight-stories/render.js` 按旧visual选择样片，只有显式传入本地化story文案才启用；Showcase等旧调用兼容。
- 客户端registry `spotlight-stories/timelines.js` 只导入timeline数据；共享 `spotlight-motion.js` 为同一剧情所有轨道创建零delay、共同duration/起点的WAAPI循环，复用现有暂停/可见性/reduce生命周期。
- 三语故事文案位于 `src/i18n/{zh-CN,zh-TW,en}/home-stories.js`，通过home目录传到renderProductSpotlight；其余内容不改。
- 样片CSS通过共享 `ds/spotlight-visuals.css` 加载，静态成果态对无JS、无API和减少动态有意义；保持全部13卡可读与其他10卡回归。

## 接口、数据与行为

每个renderer导出 `renderQnotoStory(copy)` / `renderBlockhoopsStory(copy)` / `renderPanguStory(copy)`，返回一个 `.spotlight-story.story-{id}`，`data-spotlight-story="{id}"`、`id="story-{id}"`、`role="img"`及本地化静态aria-label。内部纯演示标记aria-hidden，不含真实按钮、a、输入框或tabindex。

每条轨道目标为唯一或可枚举 `[data-story-part="name"]`。Timeline导出 `qnotoTimeline` / `blockhoopsTimeline` / `panguTimeline`：`{duration:12000, tracks:[{part:'name', keyframes:[{offset:0,...},...], easing?:'linear'}]}`。所有keyframes仅transform/opacity，effect级easing为linear，避免改写各幕共同时间边界；offset从0到1递增，循环首尾姿态相同或在完全透明时复位。时间轴是统一时钟，部件不能负delay随机起播；纯静态CSS负责可理解的成果态，取消动画后不能重叠多幕文字。

每个copy共用 `label`（静态可访问摘要）、`steps`（四条短字幕）、`sample`（剧情示意标签）。额外字段见下表；渲染者统一escapeHtml/escapeAttr。品牌名与文件名保持准确。

| id | copy字段 |
| --- | --- |
| qnoto | workspace, workspaceLine, noteTitle, noteText, saved, file, local, idea |
| blockhoops | passing, before, after, play, leftTeam, rightTeam, score, ai |
| pangu | materialTitle, materialWords(array), rule, boundary, skill, question, goal, blocked, reroute, framework |

首进视口从0开始，之后循环；新样片hover/focus不重建或重置，只允许视觉强调与继续进度。离屏/后台暂停原实例，返回接续。整组手动暂停优先，减少动态取消并显示静态成果态，无API/无JS完整静态。样片内部ID用于本地验收深链，不改整卡目标。

## 约束、兼容性与非目标

不添加依赖、第三方在线资源、iframe、完整应用嵌入、音频或常驻Canvas/WebGL。采用原创代码场景，不冒充真实App实录；仅新样片重做。保持其他并行聊天的文本编码改动与其他worktree完整，不提交/推送/合并/部署本次功能。所有视觉消费L2/L3 token。

## 错误处理与运维

无脚本/动画API/reduce时展示完整成果构图。播放器销毁断开观察器/监听并取消轨道，重复初始化幂等；不以setInterval或生产RAF循环不断重建动画。新文案核对字体覆盖，必要时通过已有脚本生成字库；不手改生成产物。字库生成器收集JSON文案，Motion Prompt既有本地补充字体覆盖的专属JSON字不重复加入共享字体，其余缺字按语言和字重补入；保留共享源码本身需要的所有字。既有dev服务继续使用。

## 验收标准与测试

1. 先写失败测试：仅三张首页卡启用故事、三语文案/无嵌套交互/escape正确；轨道命中完整、阶段因果和结果保持至少约2秒；首次0起播、共同duration、hover/focus保留实例、手动暂停及reduce不回归。
2. 三张各自一轮可清楚说出“帮我做什么、关键过程、结果”；Qnoto保存并收回后文字延续，Block 8球员与调参后的接应/传球证据，Pangu可读规则/启发式标记及路线变化有因果。
3. 桌面、窄平板、手机逐片浏览器观察完整周期，保存关键帧截图和原生动画状态；覆盖三语、键盘/鼠标、整组暂停、离屏/reduce与静态回退，检查字幕不重叠和无横向溢出。
4. 运行当前工作区完整Vitest（排除嵌套worktree）、Block Hoops测试、构建与三语dist，记录退出码和失败数，区分并行/环境问题。
5. 同步设计系统文档、计划、QA与issue；收尾审计分支/worktree，只清理已合并且闲置者，保留未提交工作、独立提交及必要证据。交付三张样片供用户验收，尚未制作的10张明确列为下一阶段。

自查：用户已明确确认全部设计与本阶段范围；无待定占位或额外产品范围。spec按长期授权默认通过，直接实施。
