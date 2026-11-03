# 作品视觉16:9实施计划

目标：全部作品视觉外框16:9，三样片横版完整可读。
架构：共享外框约束 + 各场景静态重排，沿用已有renderer/WAAPI timeline与生命周期；不增加JS布局测量。
技术栈：Astro、DOM/SVG/CSS、Vitest、CUA。
规范：[16:9 spec](../specs/2026-11-03-1832-home-visual-ratio-design.md)。

全局约束：外框width/height=16/9，含边框、padding的border-box也按此比例测量；三张保持33/28/23条轨道的part目标和12秒共同linear时序、循环因果、静态成果、三语原copy和aria摘要。整卡标题/正文/链接/埋点/顺序/单Tab不变。

1. root先写外框/绝对内框失败测试；三代理分别补横版结构/containment测试red，负责对应js/css/test，timeline保持不动。
2. root实现共享ratio及去掉旧高度；三代理重排Qnoto、Block Hoops、Pangu，局部green。旧portrait几何断言按新规范替换，保留一般安全/剧情限制。
3. root CUA测量13框及三语三端，逐片seek关键帧、自然播放与回退；必要时修正真实遮挡/裁切并补测试。保存QA到 `qa/home-visual-ratio/`。
4. 当前全量Vitest（排除嵌套worktree）、Block Hoops、build/i18n按顺序验证，更新docs/spec/计划/#83并审计worktrees，不动并行任务。

## 执行结果

全部4步完成。比例测试6红→6绿；各场景横版/字幕回归和Showcase窄卡片回归先红后绿。三片timeline字节未改。CUA三语三端117框全部16:9，三片自然循环/控制/静态回退通过；最终全量121文件1226测试、Block97、build46页与三语dist通过。验收与限制详见 [QA记录](../qa/home-visual-ratio/README.md)。分支/worktree无可安全清理对象；保留并行任务，无提交/推送/合并/部署。
