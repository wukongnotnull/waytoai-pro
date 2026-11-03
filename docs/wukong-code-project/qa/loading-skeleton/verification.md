# 全站局部加载反馈：最终集成验收

Date: 2026-11-03（Asia/Shanghai）
Issue: https://github.com/wukongnotnull/waytoai-pro/issues/89
Spec: ../../specs/2026-11-03-1525-loading-skeleton-design.md
Plan: ../../plans/2026-11-03-1525-loading-skeleton.md
Workspace: /Users/wukong/Documents/waytoai-pro-loading-skeleton
Base: 3f8e925（已包括 PR #88 首页动效）
Implementation: 281ea2b（产品代码冻结；此后的文档/证据提交不改实现）

## 已实现与验收对应

| 要求 | 实现与检查 |
| --- | --- |
| 局部等待，已有内容可用 | 关键CSS/原生控制器随HTML提供；不遮正文、字体、现有头像fallback；Qnoto失败时LCD原有内容仍可操作 |
| 约200ms后静态骨架，ready立即替换 | Fake-timer行为测试；浏览器实际hold目录defer、Canvas效果包、产品图片与3D入口chunk，释放后按真实信号消失；无最短展示时间 |
| 约10s慢提示、失败可重试 | 真实10s目录和3D入口等待；目录主脚本/子目录/适配器、子帧bundle/CSS、图片、3D入口及动态模块失败注入；键盘Enter重试恢复 |
| 真实ready、旧实例隔离 | 图片load/decode；Canvas成功paint；沙箱postMessage通过当前event.source验证；3D首个renderer.render成功；失败后late-ready不能清除当前错误 |
| 既有契约 | 卡片仍是单个链接，卡片不嵌套重试按钮，详情提供重试；sandbox仍allow-scripts；详情/深链/来源许可/复制/暂停/可见性/减少动态保持原契约 |
| 三语与手机 | 42项场景含正常全站14条路径×三语×1280/390检查；iframe/图片失败重试跨三语和两种宽度；共享静态骨架跟随主题 |
| 生命周期 | 预览离屏/筛除/详情切换销毁状态；3D局部恢复销毁RAF、观察器、事件、GPU和音频；BFCache/焦点专项通过；原生图片继续由浏览器下载 |

产品资源清单、排除理由及测试先行的详细记录见 [product-loading.md](product-loading.md)。

## 自动检查

最终实现上执行（可读日志副本同目录；只去除终端行末空白，未改动工作区.audit中的原始日志，SHA256见evidence.json）：

- `npm test`：exit 0；151个Vitest文件、1478项测试通过；另97项Block Hoops Node测试通过；0失败/跳过。
- `npm run build`：exit 0；46页构建成功。包含Qnoto下载校验与组件重生；产物安全检查2148文件。
- `node scripts/assert-i18n-dist.mjs`：exit 0；三语产物断言通过，也验证纯Node导入路径，未依赖Vite raw加载。
- `npm run check:artifact`：exit 0；2148文件检查通过。
- `git diff --check`：通过（本站源码及生成HTML均无新增空白问题）。

测试先行分轮记录：共享API初始12条缺失行为红、布局契约1红；产品标记18红；Motion初始8红；失败后late-ready竞态1红；CSS顺序2红；关键目录4红；3D入口接管4红；Qnoto层叠3红，均随后转绿。scene helper首次不存在产生的import错误未执行测试，单独记录，不冒充行为红测。

## 真实浏览器检查

- `node scripts/loading-automation/browser.mjs`：exit 0；**42/42场景，0失败**。见 [loading-results.json](loading-results.json)，最终于16:03:36结束。正常页组涵盖14页面×三语×两种宽度；其余场景注入真实本地资源延迟或失败，未放宽响应头或沙箱。
- `LOADING_BASE_URL=http://127.0.0.1:4352 node scripts/loading-automation/legacy.mjs`：**200项Lucian×1280/390，400/400通过**，0未捕获错误。见 [legacy-results.json](legacy-results.json)。逐项验证当前父detail、iframe来源、真实ready消息、样式表sheet、效果DOM和尺寸；26张分类代表原图保存在工作区.audit/loading-skeleton/legacy/。这是加载协议/渲染回归，不宣称400项完整视觉和交互验收。
- `MOTION_LIVE_BASE=http://127.0.0.1:4352 MOTION_LIVE_OUTPUT=.audit/loading-skeleton/live-final node scripts/motion-automation/live.mjs`：exit 0；75项外部组件×三语×1280/390，**450/450交互组合通过**；另12项旧Canvas/Lucian复制回归通过。验证真实字体、原生剪贴板、组件交互、暂停、减少动态和来源展示，无新增未捕获/CSP错误。见 [live-results.json](live-results.json)。完整75项来自当前目录，未按来源或变化范围裁剪。
- `MOTION_VALIDATION_PLAN=.audit/loading-skeleton/validation-plan-final.json MOTION_DAILY_OUTPUT=.audit/loading-skeleton/daily-final node scripts/motion-automation/daily.mjs --local`：exit 0；40项日常组件×三语×1280/390×正常/初始减少动态/切换减少动态，**720/720通过**，0失败；18个上下文、并发2，耗时304559ms。见 [daily-results.json](daily-results.json)。

所有未删原始日志、完整截图和初轮失败证据位于工作区 `.audit/loading-skeleton/`；本目录保存可独立复核的最终摘要和代表图。

## 生成与可重现性

- Lucian来源仍锁定 `7e339faa1cc5e87496cb7ce556a5b22aadbe76f8`，干净checkout `/tmp/waytoai-loading-lucian-source`。命令：`node scripts/import-lucian-motion.mjs /tmp/waytoai-loading-lucian-source --runtime-only`。
- `npm run build:motion-components` 重生75组件预览。两类模板都先装载clock，再装载样式，以便捕获早期CSS失败；275份预览HTML从模板生成，没有手改。
- 共用时钟来自 `scripts/data/preview-clock.js`；Lucian `frame.js`仅增加真正mount/fit/attach之后的ready标记，保留既有email编辑适配。
- 导出参考代码、目录manifest、上游版本与许可均无差异；未改React mount或参考代码模板，因此没有对未改的导出工程重复安装构建。

## 边界及初轮失败归因

- 骨架不能在HTML到达前显示；不承诺减少下载时间。关键CSS无需字体或额外资源，但外链样式表本身仍遵循浏览器渲染规则。
- 原生ESM失败受module map缓存影响，入口/模块下载失败的明确重试重新加载当前URL，保留query/hash；已经初始化的3D渲染/上下文失败局部恢复。
- 整个沙箱HTML或其桥接脚本被阻断时，浏览器未必产生可由父页识别的error；10s后提供慢提示与重试，不用iframe load冒充成功。
- 第一轮新验收脚本误用`/en/`、`/zh-TW/`，这不属于站点已声明的slashless路由；已改为`/en`、`/zh-TW`后验证正常页面。另查到原英文Chrono Bee标题约6px既有溢出，其标题文本/样式未被本补丁修改；骨架布局验收限定新增feedback区域，不把无关标题问题混入此功能。
- Qnoto最初整块截图全像素相等的断言把圆角下露出的MacBook边缘也算入；排除8px圆角边缘后，已可用LCD内部完全相同。最终浏览器同时使用命中测试确认feedback未盖住LCD。
- 初轮故障测试与独立复审查出的入口、子目录、CSS顺序及层叠问题，已补失败回归并修复；最终42场景再次全过。
- 本地检查不等于CI或线上检查。本次没有推送、开PR、合并或部署。

## Git收尾

已核实本地/远程合并状态、工作区改动、进程占用、共享node_modules链接和聊天路径。

- 已归档并移除闲置detached worktree `.worktrees/motion-all-ungrouped`：HEAD513fa41已合并，工作区干净，无占用/共享依赖；31个.audit文件复制后逐项SHA256一致。
- 归档位置：`/Users/wukong/Documents/waytoai-pro/.wukong-code/worktree-archives/2026-11-03-motion-all-ungrouped/`，含SHA256SUMS、archive.json与cleanup.json。
- 15:53审计时保留原主工作区及当时仍有活跃服务/共享依赖的motion-performance、motion-twenty。随后其他任务完成工作并自行清理首页发布、性能验收工作区和旧任务分支，本任务没有执行这些删除。最终git worktree list仅余原主工作区（仍有未提交工作/活跃任务）与本次loading工作区；远端只余main。
- 保留本次codex/loading-skeleton及独立提交、最终证据，等待用户验收与后续发布；main作为主线保留。
