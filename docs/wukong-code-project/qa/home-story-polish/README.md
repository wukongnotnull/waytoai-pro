# 三张样片视觉精修验收

日期：2026-11-03。当前根工作区 `codex/home-card-visual-motion`，基础HEAD `e1fd908`。本轮只精修Qnoto、Block Hoops、盘古蒸馏，其他10张保留原实现。规范：[精修spec](../../specs/2026-11-03-1609-home-story-polish-design.md)。

## 结果

- Qnoto：指针悬停刘海后展开；已存文字通过点击“+”新建整张纸面切换，避免无缘由擦除。停笔后纸页沿线归入本机.md凭证，勾号完整可见后才收回，9–12秒回到工作；保存凭证跨轮保留，文字复位被透明面板遮住。
- Block Hoops：同一颗球完成01→06→09→出手。偏好调整完毕才接应，首次接稳后第二人切出；两次持球停顿与脚下细线帮助识别对象。球场、街区和篮架跨轮持续，镜头回位后仅演员层隐身复位；结果保持2.04秒，比分不变。
- 盘古蒸馏：阅读并提取第1/3条材料，摘条收束后形成规则与启发式边界；受阻停顿后明确调用同一SKILL.md，再从受阻点直接绕路。9–11.1秒成果停留，末0.9秒归档与材料复位交接。手机调用标签避开规则和角色，箭头仍指回地图；平板地图与抵达标记留在字幕线之上。

全部沿用12秒linear共同主时钟、transform/opacity、原三语copy、设计色与整卡导航/单Tab。无新依赖或外部资产；共享播放器和其他10张未在本轮改写。

## 自动验证

| 检查 | 当前结果 |
| --- | --- |
| `npx vitest run --exclude '**/.worktrees/**'` | exit0，120文件、1213测试通过 |
| `npm run test:blockhoops` | exit0，97测试通过，0失败 |
| `npm run test:i18n-dist` | exit0，46页面构建、三语dist assertions通过，artifact safety检查2002文件 |
| `git diff --check` | exit0 |

日志为 `full-final.txt`、`blockhoops-final.txt`、`build-i18n-final.txt`。构建保留既有Bootstrap/Sass废弃与Node模块类型告警，无构建错误。本次未提交、推送、合并或部署；本地验证不代替远程CI。

三片均先补实际行为失败测试后实现：Qnoto最初6个预期失败，再以换纸时机/保存锚点约束补红，最终12通过；Block最初4失败/5通过，最终9通过；Pangu最初5失败/6通过，手机避让补红后12通过，随后调用箭头指向和地图边界各新增1个失败回归，最终14通过。未禁用或跳过旧通用限制。组合入口/播放器/渲染测试77通过之后，新增平板回归由最终全量覆盖。

## CUA验收

修改前截图：`before-*.jpg`。全部UI验收由root通过CUA完成。覆盖1440×1000桌面、834×1000平板、390×844手机，简中/繁中/英文；逐幕检查新建换纸、输入、保存、接球/出手、提取/调用/改道及循环交接。`frames-final.json`记录最终部分关键帧，页面、卡片、视觉框均无横向溢出。

`natural-final-{qnoto,blockhoops,pangu}.json`各记录自然播放12.5秒并跨轮，共51个采样。首个采样83–84ms，33/28/23轨道均12000ms、全部运行，最大时钟差0ms、实例保留。背景有效透明度最小1，跨轮环境不消失。四幕字幕按序；只读终审另按1ms步长检查，三片字幕重叠0。

`ball-hand-contacts.json`使用浏览器实际SVG矩阵：首持球、两次接稳与手锚距离约0；举手过程最大偏差约1.05 CSS px，离手端点约0。手机6240/8280ms均核对持球人，比分保持03:02。

`pause-final.json`：真实组按钮暂停，PointerEvent(pointerenter, mouse)和focusin不重置/越过暂停，进度稳定、原实例保留；Space键恢复。`lifecycle-final.json`：播放中的悬停/聚焦继续、离屏冻结、返回原实例续播。后台可见性与销毁回归由既有播放器测试覆盖。

`reduce-final.json`：三片动画均0，仅末字幕可见，组控制隐藏。`no-js-final.json`及截图：关闭脚本重新加载后三片都有完整静态成果。临时禁脚本、reduce、seek、html滚动样式和viewport覆盖均在交付前恢复；正常动画继续循环。

本轮浏览器迭代修复的实际问题：手机英文调用标签压住边界且挡角色；标签移到地图下方后箭头需转回绕行点；平板地图下沿压住字幕线。分别保留前后截图和几何回归，不缩小核心字号。

中断后本地dev已退出，18:14重新启动4321。旧预览tab停留在连接错误页，使用同一IAB内的新本地预览恢复验收；无应用代码或安全设置修改。

最终图像优先看：

- [Qnoto保存确认](delivery-qnoto-7200.jpg)
- [Block Hoops成果](delivery-blockhoops-9800.jpg)
- [盘古蒸馏调用后改道](delivery-pangu-9800.jpg)
- [手机英文调用指向](mobile-arrow-final-pangu-9800.jpg)
- [平板地图边界修正](tablet-layout-final-pangu-8300.jpg)
- [无脚本Qnoto成果](no-js-final-qnoto.jpg)

早期 `mobile-en-pangu-*`、`mobile-en-final-pangu-*` 及 `tablet-final-pangu-*` 早于最后避让/箭头/地图边界修正，保留为迭代证据；最终结论以上述指定截图和验证记录为准。

## Git/worktree收尾

刷新远程事实后，main=origin/main=3f8e925。root当前HEAD e1fd908已包含于远程main，但有本任务和并行编码等未提交修改及QA证据且占用中，保留。

交付前再次检查：loading-skeleton=ea3ddbe，领先main5个独立提交且有大量在制修改/证据；新增motion-optimized-round=c654216，领先main1个独立提交且有在制修改。均为并行任务，保留。prune dry-run无待处理元数据；没有可证实同时已合并、闲置且无待保留修改/证据的分支或worktree，本轮未删除。

下一步：用户验收三张精修样片的剧情与节奏，再决定扩展其余10张。
