# 作品视觉3:2验收

阶段记录：此处保留3:2比例切换时的验收。其后已将其余十张扩为剧情，当前完整结果见 [十张扩展验收](../home-story-catalog/README.md)，3:2规则继续适用。

日期：2026-11-03。根工作区 `codex/home-card-visual-motion`，基础HEAD `e1fd908`。规范：[3:2 spec](../../specs/2026-11-03-1920-home-visual-three-two-design.md)。用户选择“3:2”，按长期授权spec默认通过。此记录覆盖原16:9比例规范，历史QA保留。

## 结果

全部13张首页作品视觉外框统一border-box 3:2，各端保持同一比例；meta、字幕、场景都在框内。桌面1440时样片框约571.05×380.70px；手机390时约322×214.66px，内框约304×196.66px。无新依赖、资产或布局运行时。

- Qnoto：字幕12→14px、底栏18→20px；主场景利用新增高度等比放大，完整屏幕、刘海、新建、输入与本机.md证据均保留。手机英文输入与归档关键帧无遮挡；保存凭证与字幕有间隔。js和timeline字节未变。
- Block Hoops：球场左、信息右，四幕字幕移至全宽独立底栏，13–14px；适度提高队名、比分与刻度字号，保留完整球场/8人/单球/手锚/03:02及传球因果。手机简中发现“传球偏好”被拆字，最后补strong nowrap和heading flex-wrap，AI状态在空间不足时整项换行，字号未缩小；CN/EN浏览器复查通过。
- 盘古蒸馏：核心规则13–22→14–24px、字幕12→13px、底栏32→36px；材料宽40→42%，标题、摘条、框架和边界文字同步放大。模型/地图/调用位置和路线坐标保留，箭头仍对准实际转弯点。手机英文规则/边界换行后仍与底栏留有空间。
- 其他10张保留既有部件动画，使用共用3:2外框；Showcase窄作品示例沿用上图下文。

三份timeline与本轮前备份逐字节相同，SHA256见 `timeline-hashes.json`。只读终审确认三语×三片9组合：33/28/23 part唯一且全匹配，12000ms/linear、copy、ARIA、4幕字幕、无新增焦点目标与静态有效opacity都保留。Block js仅移动原字幕至侧栏外并保持aria-hidden。

## 最终自动检查

| 检查 | 当前结果 |
| --- | --- |
| `npx vitest run --exclude '**/.worktrees/**'` | exit0，121文件/1230测试通过，0失败 |
| `npm run test:blockhoops` | exit0，97测试通过，0失败 |
| `npm run test:i18n-dist` | exit0，46页构建与三语dist assertions通过，artifact safety检查2002文件 |
| `git diff --check` | exit0 |

最终日志：`full-final.txt`、`blockhoops-final.txt`、`build-i18n-final.txt`。保留既有Bootstrap/Sass废弃与Node模块类型告警，无构建错误。本地验证不代替远程CI；本轮未提交、推送、合并或部署。

先红后绿：外框3失败/3通过→6通过；Qnoto2失败/14通过→16场景+7入口通过；Pangu3失败/13通过→16通过；Block字幕1失败/11通过→12场景+7入口通过，后续标题换行1失败/12通过→13场景+7入口通过。各自red/green日志保留。`full-during-edit.txt`为代理仍在修改时提前启动的全量（1项Block测试失败），最终稳定代码重新全量通过；`*-before-heading-fix.txt`属于中文标签修正前检查，不作为最终结论。

## CUA验收

全部UI操作由root通过CUA完成。最终 `all-frame-measurements.json`覆盖简中/繁中/英文、1440×1000/834×1000/390×844的13框，共117次测量：全部3:2，最大比例高度误差0.00261px，无首页横向或框内溢出。该记录在最后标题换行修正后重新生成。

`frames.json`记录关键帧。最终图像优先看：

- [交付Qnoto保存确认](delivery-qnoto-7200.jpg)
- [交付盘古蒸馏改道成果](delivery-pangu-9800.jpg)
- `desktop-final-*.jpg`：桌面主场景与字幕。
- `mobile-en-check-{pangu,qnoto}-*.jpg`：手机英文核心规则/边界、调用与保存证据。
- `mobile-en-final-qnoto-4320.jpg`：手机英文输入。
- [手机简中篮球标题修正](mobile-zh-heading-final-blockhoops-9800.jpg)
- [手机英文篮球最终布局](mobile-en-heading-final-blockhoops-6240.jpg)
- `tablet-tw-final-*.jpg`：平板繁中成果。
- `reduced-mobile-*.jpg`、`no-js-mobile-*.jpg`：减少动态与真正禁用脚本重新加载的静态成果。

`natural-cycles.json`：三片在手机简中各自然播放12.6秒并跨轮，每片51采样；33/28/23轨道始终running，最大时钟差0ms，4句字幕按序出现，每次采样框内无溢出。之后的唯一场景变更是Block控制标题两条静态换行规则，不影响timeline；最终CN/EN关键帧与静态模式另行复验。

`controls-reduced.json`：真实组按钮暂停后三片轨道paused，Space恢复；reduce后三片轨道0、仅末字幕可见、控制隐藏。禁脚本后三片成果可理解；最后标题修正后重新保存了Block reduce/无JS截图。

`showcase.json`：390与1440视口各12个共享示例框，3:2、无框内溢出。Showcase整体横向溢出仍为既有问题（pageWidth分别1352/1629px，与16:9阶段及恢复旧视觉尺寸的基线一致）；未扩修无关全局布局。

`delivery-state.json`：交付时默认1038×954视口，reduce=false、组按钮aria-pressed=false、html临时style为空，屏内Pangu23轨道running；离屏场景未创建动画符合既有资源管理。禁脚本、viewport和seek暂停都已恢复，浏览器console error为空。预览保留在 `/#story-pangu`。

较早 `initial-three-two.jpg` 与标题修正前的Block截图仅保留迭代证据。临时dev恢复4321，现正常运行；未修改其他服务。

## 分支与worktree收尾

最终远程刷新成功，origin/main=0222e4b。4本地分支、3占用worktree：根分支已合并但有本任务/并行编码等未提交修改及QA证据，保留；loading本地/远程均已合并且干净，但并行任务闲置未确认，保留；motion本地/远程均为325ca13、工作区干净，有3个独立提交，保留；main为默认主线，保留。prune清理预览无失效项，无可安全清理对象，未删除分支/worktree或源文件。

下一步：按这套3:2画框规范扩展其余作品的剧情动画。
