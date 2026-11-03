# 「全部」无分组验收

日期：2026-11-03（Asia/Shanghai）。验收分支`codex/motion-all-ungrouped`，基线远程main `544babc`；初次本地验收时尚未提交。用户随后明确授权合并，最终PR、CI、合并及部署状态以实施记录链接的GitHub #80后续记录为准。

用户经grilling确认全部采用推荐行为：“全部”是无分类的连续网格，七种排序全局生效；搜索保持无分组，点击全部仅清空分类；具体分类保留标题/子分类，详情顺序与可见结果一致。见[spec](../../../../wukong-code-project/specs/2026-11-03-1118-motion-all-ungrouped-design.md)和[实施记录](../../../../wukong-code-project/plans/2026-11-03-1118-motion-all-ungrouped.md)。

## 自动检查

- 测试先行：新增17项排序专项中6失败、11通过，复现旧分组行为；实现后图库15文件/151项通过。
- 全量`npm test -- --maxWorkers=2`：124文件/1245项Vitest与97项Node测试通过，失败0，退出0。历史192/392集合和原分类数量断言保留。
- `npm run build`退出0：447条时间记录、46页、2101文件安全检查完成。
- 三语产物断言、独立产物安全检查、447条时间记录`--check`、修改后JS语法及diff空白检查通过，退出0。
- 独立只读实现复核未发现具体问题。测试/构建日志保存在本worktree的`.audit/motion-all-ungrouped/`。

## 隔离浏览器

此前用户浏览器访问被拒绝后没有绕过。本轮用户明确答复“允许独立Playwright验收”，才运行本地`http://127.0.0.1:4326`测试；没有读取或控制用户当前浏览器及登录状态。

`node scripts/motion-sorting/browser.mjs`退出0，简中/繁中/英文各覆盖1440×1000桌面与320×780手机，共6组，每组447张卡片，页面运行时错误0。结果见[results.json](results.json)。

覆盖全部七种全局排序及独立比较结果、卡片唯一性/单列表/无分类标题、具体分类及子分类、原卡片/预览节点、真实Tab与详情顺序、搜索和空态、随机种子/分类往返/历史/刷新/语言切换、实际剪贴板复制、详情来源、筛选外及数字深链、热门空/有效/失败回退、键盘菜单及无横向溢出。

对`fluid--tabs`验证原生`moveBefore`跨容器保留iframe上下文；强制禁用该能力后验证旧路径重载与暂停/减少动态恢复。验证离屏、过滤及文档隐藏生命周期释放；文档隐藏在headless中通过受控事件触发，不等同于真实操作系统切换标签页。另有983px批注尺寸、320×390短屏及放大菜单字号检查。

前两次浏览器脚本分别因单子分类不显示按钮的既存规则、语言导航脚本加载时序而失败，修正的是测试前提/就绪等待，未因此修改产品代码；失败日志保留在`.audit/`。本轮验证共享列表契约，没有逐项重验全部447种素材，也没有重验未改动的导出模板或Safari/Firefox。

## 截图

| 语言 | 桌面 | 手机 | 手机菜单 |
| --- | --- | --- | --- |
| 简中 | [查看](zh-CN-desktop.png) | [查看](zh-CN-mobile.png) | [查看](zh-CN-mobile-open.png) |
| 繁中 | [查看](zh-TW-desktop.png) | [查看](zh-TW-mobile.png) | [查看](zh-TW-mobile-open.png) |
| 英文 | [查看](en-desktop.png) | [查看](en-mobile.png) | [查看](en-mobile-open.png) |

[983px菜单](dropdown-983.png)、[短屏菜单](dropdown-short-mobile.png)、[放大字号](dropdown-large-text.png)、[跨容器预览](iframe-cross-container.png)。

## 清理与保留

清理上一轮已合并且干净闲置的`motion-card-sorting`worktree、本地与远程同名分支；删除前核实精确提交已进入实时远程main、无改动/占用/独有证据，远程删除使用预期tip保护。预览已迁移到当前worktree。

保留当前未提交实现、主工作区及当前分支、包含4个独立提交和未提交工作的performance工作区、被performance依赖符号链接使用且保存历史验收证据的twenty工作区。剩4个worktree，main仍为`544babc`。详情见实施记录。
