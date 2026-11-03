# 作品视觉3:2实施计划

目标：13张视觉外框统一3:2，三样片利用新增高度改善可读性。
架构：共用CSS比例 + 场景局部静态构图，沿用原WAAPI播放器和时间线。
技术栈：Astro、DOM/SVG/CSS、Vitest、CUA。
规范：[3:2 spec](../specs/2026-11-03-1920-home-visual-three-two-design.md)。

全局约束：三张保持33/28/23条轨道、12000ms共同linear时序、四幕字幕、三语copy/ARIA与整卡标题/正文/链接/埋点/顺序/单Tab。无新剧情和卡片，不引入布局运行时。

1. root更新 `ratio.test.js` 的三语框契约并记录red；共享CSS改3/2后green。负责新spec/计划、当前设计文档与QA。
2. Qnoto、Block Hoops、Pangu代理各只修改自己场景的js/css/test；根据spec先补13px/14px可读性或构图约束red，再做最小适配green。timeline保持字节不变。
3. root CUA三语三端测量、关键帧/自然循环/回退及Showcase抽查，必要时修正真实遮挡后补回归。证据保存到 `qa/home-visual-three-two/`。
4. 顺序运行 `npx vitest run --exclude '**/.worktrees/**'`、`npm run test:blockhoops`、`npm run test:i18n-dist`、`git diff --check`，核对退出码/计数。
5. 更新文档和#83；只清理可证实已合并、闲置、无在制工作及必要证据的分支/worktree。本轮不提交/推送/合并/部署。

## 执行结果

5步完成。全部13框改3:2，三样片放大关键内容与字幕；手机中文篮球标签补整项换行修正。三份timeline字节不变。最终CUA三语三端117框无溢出、误差≤0.00261px；自然循环/暂停键盘/静态回退通过。全量121文件1230测试、Block97、构建46页与三语dist/2002文件artifact safety通过，diff检查通过。设计文档已更新，16:9证据保留为历史。详见 [QA](../qa/home-visual-three-two/README.md)。分支/worktree无可安全清理对象，保留在制工作与独立提交，无提交/推送/合并/部署。
