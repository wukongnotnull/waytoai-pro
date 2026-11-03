# 三张作品情景样片实施计划

目标：交付可在首页观看并验收的Qnoto、Block Hoops、盘古蒸馏剧情样片。
架构：各自DOM/SVG+CSS场景和共同周期timeline，共享播放器管理生命周期；三语文案独立目录，旧卡片兼容。
技术栈：Astro、原生HTML/SVG/CSS、Web Animations、Vitest、内置浏览器。
Spec：[已确认设计](../specs/2026-11-03-1516-home-story-pilots-design.md)。

## 全局约束（摘自spec）

每张有起因、关键操作、结果的共同剧情时间线；10–14秒循环，前2–3秒出现辨识动作，末尾约2秒停留。保持卡片正文、顺序、整卡href/外链属性/埋点和单Tab契约。所有keyframes仅transform/opacity。采用原创代码场景，不冒充真实App实录；仅新样片重做。

## 分工与步骤

1. 三个样片各自先写 `.test.js`（renderer叙事/三语/静态态及timeline阶段顺序），确认red后实现同名renderer/CSS/timeline；各自独立文件并行，不改共享入口。
2. 共享入口：新增render/timeline registry及三语home-stories目录。先测仅3卡启用、轨道无孤立标记、外部导航不变，再接入首页；保留旧Showcase和其他10卡。
3. 播放器：先测故事共同周期和0起播、hover/focus不重启、离屏/手动pause/reduce，red后实现registry分支；保留旧循环回归。
4. 浏览器逐片完整观看，检查三语与1440/834/390视口、关键动作先后/字幕/可见性/暂停/reduce，必要时迭代，保存证据到 `docs/wukong-code-project/qa/home-story-pilots/`。
5. 当前工作区全测、Block Hoops、build+i18n；同步当前文档与#83，检查分支/worktree，交付三样片等待用户验收。

## 验证记录

实施过程中记录red/green及最终浏览器结果；此文件不替代实际检查。

### 2026-11-03 交付

- 三张独立场景、三语文案、render/timeline registry与共享播放器全部接入。
- 剧情/集成/播放器先red后green；浏览器迭代修正SVG坐标系、英文光标断行和非线性主时间线；字体生成补齐JSON缺字而不重复Motion Prompt补充字体。
- 当前全量120文件1199测试、Block Hoops 97测试通过；build46页面、三语dist与2002文件artifact safety通过，退出码均0。
- CUA验收1440/834/390视口及三语，三片自然播放一整轮并跨轮；所有故事轨道时钟差0ms。手动暂停、键盘续播、hover/focus、离屏续播、reduce及无JS成果态均已检查。QA详见[验收记录](../qa/home-story-pilots/README.md)。
- Git/worktree已复核；未提交工作、在制/独立提交及必要证据保留，release候选因并行发布聊天仍active暂留。本次未提交、推送、合并或部署。
- 本阶段实现完成，待三张样片验收后进入其余10张。
