# 作品视觉区16:9验收

历史记录：当前实现已按用户后续选择转为 [3:2](../home-visual-three-two/README.md)。以下是16:9阶段的验收结果，不代表当前尺寸。

日期：2026-11-03。根工作区 `codex/home-card-visual-motion`，基础HEAD `e1fd908`。规范：[16:9 spec](../../specs/2026-11-03-1832-home-visual-ratio-design.md)。用户已授权spec默认通过。

## 交付结果

全部13张首页作品视觉外框为border-box 16:9，桌面、平板和手机一致。字幕、元信息、关键动作都在框内。未新增依赖、外部资产或布局测量运行时。

- Qnoto：顶部14px边注、底部18px整行字幕，SVG在中间等比适配；移除桌线/纸笔装饰，保留便笺、新建、输入、本机.md保存与返回工作。修复第一版手机字幕与放大的便笺重叠。
- Block Hoops：完整球场左侧，比分/传球偏好/字幕组成右侧栏。面板内部contain:paint约束空指针包装的滚动边界，真实旋钮和指针仍在内边距中。保持单球、8人、接球停顿和03:02比分。
- 盘古蒸馏：材料/规则居左，问题/地图居右，调用路径连到实际转弯点；底部32px字幕行明确覆盖共用最小高度，避免手机字幕被裁切。保留13px以上核心规则、启发式边界、受阻点和目标。
- 其余10张只压缩必要的插图间距：8px框内边距、64px标签型SVG上限、Prompt Board单元格与插图间距。未扩写剧情。
- Showcase混合卡片网格中的作品示例改为上图下文，避免约314px卡片左右分栏后只剩约99px视觉区。

三片timeline文件与本轮开始前逐字节相同；SHA256见 `timeline-hashes.json`。33/28/23条轨道、12000ms时序、原copy/ARIA/整卡链接和组控制保留。

## 自动验证

| 检查 | 结果 |
| --- | --- |
| `npx vitest run --exclude '**/.worktrees/**'` | exit0，121文件/1226测试通过，0失败 |
| `npm run test:blockhoops` | exit0，97测试通过，0失败 |
| `npm run test:i18n-dist` | exit0，46页构建、三语dist assertions通过；artifact safety检查2002文件 |
| `git diff --check` | exit0 |

最终日志：`full-final.txt`、`blockhoops-final.txt`、`build-i18n-final.txt`。既有Bootstrap/Sass废弃与Node模块类型告警保留，无构建错误。本地验收不代替远程CI；本次未提交、推送、合并或部署。

比例/布局测试先红后绿：共用框6失败→6通过；Block侧栏空包装溢出补充red→green；Showcase窄示例1失败/9通过→10通过。场景各自保留剧情、part目标、转义、静态和导航约束。相关red/green日志保存在本目录或上一阶段记录中。

## CUA浏览器验证

所有页面操作通过CUA。`all-frame-measurements.json`覆盖简中/繁中/英文，各1440×1000、834×1000、390×844，共117次边框测量；全部16:9，最大误差0.00586px，无页面横向溢出或框内滚动溢出。

`frames.json`及截图记录关键帧。最终优先看：

- `delivery-normal.jpg`：恢复默认1038×954视口后，正常播放中的盘古蒸馏和相邻卡片。
- `desktop-final-{qnoto,blockhoops,pangu}-*.jpg`：桌面三片关键动作。
- `mobile-en-final-qnoto-*.jpg`：手机英文输入/归档。
- `mobile-en-final-pangu-*.jpg`：手机英文调用/改道与完整字幕。
- `mobile-tw-final-{qnoto,blockhoops,pangu}-*.jpg`：手机繁中成果。
- `reduced-mobile-*.jpg`、`no-js-mobile-*.jpg`：减少动态与真正禁用脚本后的静态成果。

`natural-cycles.json`：手机简中三片各自然播放12.6秒并跨轮，各51次采样；33/28/23轨道均running，最大时钟差0ms，四幕字幕依次出现，每次采样框内无溢出。时间线内容没有改写。

`controls-reduced.json`：真实按钮暂停后三片轨道均paused，Space键恢复；reduce下三片轨道均0、只显示末幕字幕、组按钮隐藏。禁用脚本重新加载后三片静态成果与字幕完整可见。

Showcase：`showcase-desktop-final.json/jpg`记录最终12个示例框全部16:9，无框内溢出。展示页自身的整体横向溢出是既有问题：临时恢复旧视觉尺寸后的pageWidth与修改后相同（390端1352px、1440端1629px），见 `showcase-comparison.json` 与 `showcase-desktop-comparison.json`。此页整体布局不在本次范围；未把它表述为已修复。

早期 `mobile-zh-qnoto-*`、`mobile-en-pangu-*`、`mobile-en-blockhoops-*` 和 `showcase-desktop.jpg` 保留实际问题证据，不能作为最终状态。最后恢复了viewport、reduce、禁脚本、seek暂停与临时html滚动样式；正常页面23条Pangu轨道running，组按钮aria-pressed=false，无浏览器console error，预览已保留。

## 分支与worktree审计

远程刷新成功，origin/main=0222e4b。共4本地分支/3真实worktree。根home-card分支已被main包含但有29 tracked修改和288未跟踪文件（本任务、并行编码修复与必要QA），保留。loading-skeleton=54aee0a已合并且干净，但属于并行任务，保留。motion-optimized=3e50b2c有2个独立提交以及102 tracked修改/97未跟踪文件，保留。main为默认主线，保留。prune dry-run无失效元数据，无同时满足已合并、闲置、无在制工作和证据的清理对象；没有删除分支、worktree或文件。

下一步：先验收三张16:9横版的构图与可读性，再按相同画框扩展其余作品的剧情动画。
