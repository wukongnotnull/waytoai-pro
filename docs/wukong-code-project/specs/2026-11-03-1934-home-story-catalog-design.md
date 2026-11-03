# 其余十张作品卡片剧情动画

Status: Confirmed（用户明确要求继续十张，spec按长期授权默认通过）
Date: 2026-11-03
Issue: https://github.com/wukongnotnull/waytoai-pro/issues/83
前置：[3:2视觉区](2026-11-03-1920-home-visual-three-two-design.md)。

## 问题与目标

现有三张剧情样片已通过精修。将其他十张由独立部件循环升级为各自表达产品特点的“问题→动作→结果”剧情。最终13张全部为3:2视觉框、可自然循环的原创DOM/SVG动画。不能只是换字、换色的同一套闪烁面板。

## 剧情与事实边界

| 作品/visual | 四幕因果与关键动作 |
| --- | --- |
| Motion Prompt/features | 面对空白画面→浏览并选中动效样板→复制提示词/参数给AI→相同运动语言出现在新画面；突出样板与复用，不假装实际调用AI生成 |
| Spider Turret/spider-turret | 四足机械装配体→关节迈步/转台转向→跟随移动目标瞄准→分件展开为爆炸图再回装；明确同一机器人，无血腥或现实武器操作 |
| Wukong Git Graph/git-graph | 提交列表关系难辨→从main分出feature并形成可追踪节点→选提交显出文件变更→在一张只读图中理解分支与合流；不声称修改/自动合并仓库 |
| Chrono Bee/tape | 一天时间零散→启动当前任务计时→时间段归入一天的时间线→复盘类别与时长；突出时间去向和本地优先，不虚构精确生产统计 |
| Vole/plan-apply | 文件散落→扫描后形成可审阅plan→预览候选并保留要保留的文件→执行已审阅计划，候选移入可恢复trash；plan先于apply，不表现未确认永久删除 |
| Wukong Code/engineering-pipeline | 模糊需求→spec明确验收→失败测试先行再实现→评审和验证通过；同一任务/测试从红到绿，不表现未经测试自动上线 |
| 灵感绘/prompt-board | 想法不具体→浏览不同画面案例→选案例查看并修改提示词→形成自己的画面方向；选中案例/提示词/改稿对应同一主体，原创代码画面，不导入未授权图片 |
| NiukX/constellation | 零散的人和话题→形成自己的社区空间→有人发布话题、其他人回复→连接持续形成社群；示意搭建和参与，不暗示自动导入真实用户或外部消息 |
| AI之道知识库/knowledge | 学习问题→找到对应课程/文档/案例→打开学习并形成理解→将步骤用到实际任务；区分已有公开/会员内容入口，不表现绕过付费权限 |
| AI之道社群/community | 实践卡点→群里提出具体问题→收到交流/答疑→落实下一步并回馈；仅剧情示意，不冒充真实聊天或承诺答复时效 |

实现前阅读对应本地产品页与现有文案，具体名称/功能以上述可核实内容为限。保留原产品标题、描述、链接、顺序、埋点和现有三张剧情原样。

## 架构与组件边界

- 继续原 `renderSpotlightStory`/`getSpotlightStoryTimeline` 注册与 `initSpotlightMotion` 播放器，不另建动画调度器。
- 按creation（Motion Prompt/Spider/灵感绘）、tools（Git/Chrono/Vole/Wukong Code）、platforms（NiukX/知识库/社群）拆场景模块、CSS、timeline与三语copy，减少交叉编辑。根负责注册与入口三语合并。
- 新场景统一外壳由 `frame.js` 提供；只共享meta、绘图区和四幕字幕，不共享剧情主体。新时间线可用 `sequence.js` 的12秒时钟与字幕/显隐小工具，各片必须有独立几何动作和结果。
- 保留没有story copy的组件调用者（含Showcase）的旧静态/部件图兼容，不删除旧renderer。
- 首页为 `renderProductCard` 显式传入本语言story映射，使知识库/社群两张资源卡也加入剧情；单参数组件调用沿用旧图。剧情摘要和四幕替代旧视觉badge，原卡片正文和链接不变。

## 接口、数据与行为

组模块导出 `{creation,tools,platforms}Renderers`（visual→renderer(copy)）与对应 `...Timelines`（storyId→{duration,tracks}）。各locale的 `home-stories-{group}.js` 导出对应 `...Stories`（visual→copy），由原 `home-stories.js` 合并。

固定映射：features→motion-prompt，spider-turret→spider-turret，prompt-board→image-inspirer；git-graph→git-graph，tape→chronobee，plan-apply→vole，engineering-pipeline→wukong-code；constellation→niukx，knowledge→knowledge，community→community。深链统一 `#story-{id}`，现有三片id不变。

copy包含完整 `label`、`sample`、`product`、4句 `steps` 及场景需要的真实可读文字。全部简中/繁中/英文同结构；源码名、文件名、标准缩写保持准确。所有可变文字转义。

新场景根为 `.spotlight-story.story-extended.story-{id}`、`data-spotlight-story`、role=img与本语言摘要；内部标记aria-hidden，不增加按钮/input/tabindex/aria-live。整卡仍是唯一导航目标，动画内指针和控制只是说明性剧情。

外框始终border-box 3:2，根inset8px。新壳meta14px、字幕至少36px且13–14px字号，中间场景自适应；手机内框约304×197px。关键文字尽量使用可读DOM或SVG较大字号，装饰性微文字不能承担理解剧情的唯一责任。

每片12000ms、linear公共主时钟，WAAPI只动transform/opacity。每个data-story-part有唯一轨道目标；四幕有明确动作先后、结果停留与最后收束。首末相同或运动层先淡出再复位，环境层持续；不通过整体卡片闪白重置。静态CSS显示完整结果、仅末字幕；reduce/无JS/无WAAPI均可理解。

## 约束、兼容性与非目标

沿用本站纸面色、细线、黑白和暖色强调token，不加霓虹、渐变/glow、新依赖/字体/CDN或外部产品iframe。代码原生图形可延用本站已有原创构件。没有新增产品能力、真实消息、联网AI、仓库写入、清理执行或部署。

现有Qnoto、Block Hoops、盘古蒸馏的renderer/CSS/timeline/copy字节保留；可更新入口契约测试以覆盖13张。字体若因新三语缺字，则用现有subset脚本生成，不手改二进制。保留并行编码修复、worktree/独立提交与历史QA，不提交/推送/合并/部署。

## 错误处理与运维

沿用组暂停、hover/focus不重置剧情、离屏/后台暂停、减少动态及dispose。每个场景只在原播放器中创建资源，不新增RAF/定时器/observer。浏览器临时seek/reduce/禁JS/viewport交付前恢复。

## 验收标准与测试

1. 先更新入口为13片并运行确认旧实现失败；各组测试先红后绿。验证10映射、三语copy、转义、part/track完整唯一、四幕和各自关键因果、首末闭合与静态结果，不只检查字符串存在。
2. 全量验证13片既有播放器、导航/单Tab、深链、3:2、不含旧data-motion；保留无copy的兼容行为。原三片与备份字节相同。
3. CUA逐片查看新增十张的关键动作和结果，三语桌面/手机，平板框尺寸；全部13框无横向/框内溢出。十片分别自然播放完整循环并检查时钟、暂停/Space、离屏/reduce/无JS成果。保存截图和JSON，不将静态截图代替实际播放验收。
4. 按任务中更新的AGENTS最小测试/分层验收规则：本轮因共享入口、全局样式、三语及字体的跨模块影响先做一次全量探测，后续只回归实际失败与直接受影响的场景/播放器/首页/三语/字体测试，不重复无关全量。Block Hoops游戏源码未改，不重复游戏97项。build/i18n-dist和diff必查，核对退出码/失败数并区分首轮探测与最终聚焦回归。更新设计文档、QA、#83与分支/worktree审计，无可安全清理项时明确保留原因。

自查：仅扩展已授权的十张，3:2与循环已确定；剧情差异来自作品能力，标明示意，不增加未经授权的外部操作。按长期spec授权直接实施。
