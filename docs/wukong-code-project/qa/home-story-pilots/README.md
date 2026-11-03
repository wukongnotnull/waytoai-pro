# 首页三张剧情样片验收

日期：2026-11-03。工作区：`codex/home-card-visual-motion`，基础提交 `e1fd908`。
范围：Qnoto、Block Hoops、盘古蒸馏三张；其他10张保留原版部件循环，等待样片验收后另做。

## 交付行为

- Qnoto：工作中出现想法 → 悬停刘海展开 → 分段输入 → 停笔后本机Markdown保存说明 → 收回继续工作；下轮短暂保留同一行。保存说明在App外，不伪造产品通知。
- Block Hoops：微缩浮空街区、8名球员 → 持球受阻 → 模拟指针调传球偏好 → 接应跑位和两次传导 → 创造出手机会。比分保持03:02，不把偏好变化表现为命中保证。
- 盘古蒸馏：长期主义材料 → 提炼“坚持 ≠ 不改地图”并保留启发式边界 → 新问题受阻 → 激活模型换路，目标不变。地图为原创剧情示意。

三张均12秒共同时间线，首进视口从0起播、循环播放。样片hover/focus保留原实例及进度，离屏/后台暂停，手动暂停优先。减少动态及无JS时呈现完整静态成果。整卡正文、顺序、href、埋点及单Tab契约保留。

## 自动验证

| 检查 | 结果 |
| --- | --- |
| `npx vitest run --exclude '**/.worktrees/**'` | exit0，120文件、1199测试通过 |
| `npm run test:blockhoops` | exit0，97测试通过，0失败 |
| `npm run test:i18n-dist` | exit0，46页面构建完成；三语dist assertions通过；artifact safety检查2002文件 |
| 字体生成/缺字专项 | exit0；4文件29测试通过；SC154/TC152个样片汉字在对应5种sans/serif字重中均覆盖 |
| `git diff --check` | exit0 |

完整日志见同目录 `full-green.txt`、`blockhoops-green.txt`、`build-i18n-green.txt`。构建保留既有Bootstrap/Sass废弃告警和Node模块类型告警，无构建错误；未运行远程CI、提交、推送、合并或部署本次样片。

### Red → Green

先写三场景剧情/时间线/静态及转义测试（各自初次失败后通过），再接共享入口和播放器。根集成6项首次因无样片失败；播放器3项首次因旧播放器忽略story parts失败，修复后通过。

全测发现并修复：中文手工CJK-Latin空格及句末句号违反既有规则；首页smoke仍断言已替换的旧图形；`bh-hoop-far`误触Font Awesome扫描；字体生成器漏收JSON。没有放宽原图标扫描器或字体覆盖断言。

浏览器发现并修复：通用fill-box改写SVG锚点；inline-block光标在英文单词中制造断行；Qnoto非线性effect easing改写剧情时间边界。分别保留失败测试，改为组件明确坐标系、inline光标、linear主时钟后通过。

字体生成器按locale从Motion Prompt JSON和其本地补充字体求差集，普通JSON全部收集。10份共享字体合计2,594,504→2,603,272B（+8,768B，+0.338%），最大345,348B，均低于400KB；页面专属补充字体未改。SC serif600代表产物重复生成字节一致。未手改字体产物。

## 浏览器验收

全部最终UI操作由根代理通过CUA完成，使用运行中的本地4321服务。桌面1440×1000、平板834×1000、手机390×844，覆盖简中/繁中/英文。逐阶段核对画面/字幕，测量页面、卡片、视觉框均无横向溢出。英文输入修复后自然换行；长英文模型保持可读且可见地图结果。

`natural-cycles.json`记录每张自然播放超过一整轮：首个采样约83–92ms；28/28/19条轨道全部12000ms，所有采样时钟差0ms；每片四幕按序、12秒后回开场且对象实例保留。

`manual-pause.json`与`lifecycle.json`：真实按钮点击暂停、Space键续播；手动暂停时hover/focus不能越过暂停，暂停进度不变；播放中的hover/focus继续；离屏冻结，返回原实例接续。后台暂停与销毁行为也有播放器单元回归。

`reduced-motion.json`：三张动画数均0、每张仅末字幕可见、组控制隐藏。关闭脚本重新加载后，三张均保留完整成果构图，见`no-js-*.jpg`。关闭脚本验收期间临时禁用平滑滚动以准确截图，随后重新加载清除。减少动态、禁脚本、临时seek和viewport设置最终均恢复，交付页面正常自动播放。

最终画面优先看：

- [Qnoto保存](final-clock-qnoto-7300.jpg)
- [Block Hoops出手空间](final-desktop-blockhoops-9100.jpg)
- [盘古蒸馏成果](final-desktop-pangu-10800.jpg)
- [手机Qnoto英文自然换行](mobile-en-inline-caret-qnoto-6200.jpg)
- [手机Block Hoops](mobile-zh-blockhoops-6200.jpg)
- [手机盘古蒸馏](mobile-zh-pangu-10800.jpg)

`desktop-*`、`mobile-*`和`tablet-*`为阶段验收截图，部分早于锚点、光标或主时钟修正，保留为迭代证据；最终结论以以上截图及最新自然周期记录为准。浏览器error日志空。

## Git/worktree收尾

15:54刷新事实，origin/main已前进至3f8e925；多个本项目聊天仍active，未移动当前HEAD或覆盖编码修复。

- 当前root：有本任务和并行编码等未提交工作，保留。
- loading-skeleton：有2个独立提交、运行进程及验收证据，保留。
- performance与twenty：detached且已合并，分别仍有11,639/1,388个.audit文件，保留必要证据。
- home-motion-release：0e85e14已合并、clean、无进程占用，是清理候选；并行发布聊天仍active，无法确认已结束，暂留以避免跨任务删除。
- 复核时嵌套motion-all-ungrouped和performance分支已被并行任务清理，原node_modules依赖链接已解除；本任务不重复清理。worktree prune dry-run无待处理项。

本阶段未删除仍可能用于在制任务或保存证据的分支/worktree。下一步先由用户验收三样片，再扩展剩余10张。
