# 三张样片视觉精修计划

目标：让三张已授权样片的关键动作、剧情因果和12秒循环清楚自然。
架构：保留各自DOM/SVG renderer、CSS和共同时间线，复用共享播放器；三张独立精修后统一验收。
技术栈：Astro、原生DOM/SVG/CSS、WAAPI、Vitest、CUA。
Spec：[视觉精修](../specs/2026-11-03-1609-home-story-polish-design.md)。

全局约束：12000ms、effect级linear主时钟、仅transform/opacity运动；SVG锚点明确坐标系。保留角色/场景的静态成果态、四幕三语字幕、role=img摘要、story ID深链、整卡链接与单Tab、暂停/离屏/后台/reduce生命周期。字幕最多一幕可见；不增加三语copy字段。

1. 已保存修改前源码快照到/tmp和CUA截图到QA。三个代理只改对应 `{qnoto,blockhoops,pangu}.{js,css,timeline.js,test.js}`；root只处理spec、必要共享验收和文档。
2. 每张先补因果/连续性失败测试，运行确认red；实现最小精修，再局部测试green。命令 `npx vitest run src/components/spotlight-stories/<scene>.test.js --exclude '**/.worktrees/**'`。
3. 组合验证 `npx vitest run src/components/spotlight-stories src/components/spotlight-motion.test.js src/components/product-spotlight.test.js --exclude '**/.worktrees/**'`；修复明确回归。
4. CUA逐片桌面/手机、三语、跨轮自然播放和控制/回退；保留关键帧、时钟/字幕/布局记录。只有发现问题才继续调整和重测。
5. 顺序执行全量Vitest、`npm run test:blockhoops`、`npm run test:i18n-dist`，读退出码及结果；更新QA/文档/#83，审计分支与worktree，交付本地精修样片。

## 验证记录

实施时补充red/green、浏览器结论和最终检查。QA目录 `docs/wukong-code-project/qa/home-story-polish/`。

### 2026-11-03 本地交付

- 三场景精修完成。Qnoto明确新建换纸→输入→保存后收回；Block单球/真实手锚/接稳后切出；Pangu对应摘条→规则/边界→受阻调用→当前位置改道。循环环境连续、成果停留清楚。
- root在CUA修正手机英文遮挡/调用方向和平板地图压字幕，均先补失败几何回归；保留现有字号及三语copy。
- 最终全量120文件1213测试通过，Block Hoops97通过，构建46页面/三语dist/2002文件artifact safety通过，退出码均0。`git diff --check`通过。
- CUA三语与1440/834/390逐幕检查，33/28/23轨道自然跨轮播放，全部时钟差0ms、环境透明度1；暂停/Space、hover/focus、离屏/reduce和无JS成果验证通过。详见[QA](../qa/home-story-polish/README.md)。
- 只读终审未发现额外问题。Git/worktree实时复核后保留root未提交工作、loading与motion-optimized并行任务/独立提交/证据，无安全清理项。本次未提交、推送、合并或部署。
