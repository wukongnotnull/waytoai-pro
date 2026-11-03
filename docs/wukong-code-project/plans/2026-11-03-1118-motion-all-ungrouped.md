# 「全部」无分组实施与验证

目标：全部视图使用一个全局排序的连续网格，具体分类保留现有行为。

架构：保留现有分类容器与卡片节点，按当前空/非空分类路径在全局list与分类list之间移动。统一order/shown与可见DOM顺序，继续由现有资源调度同步预览。

技术栈：现有Astro、普通JS、Vitest/JSDOM、页面专用CSS；不新增依赖。

全局约束（摘自spec）：具体分类继续显示原分类标题。没有新增收录、许可/依赖升级、时间元数据或热门统计规则变更。

## 文件与步骤

1. `src/site/motion-prompt/sorting.test.js`：先新增全部单列表、全局排序、分类返回与详情/搜索的失败断言；运行确认因旧分组行为失败。
2. `public/motion-prompt/assets/site.js`、页面skin：最小实现全局list、条件移动及可见性；运行专项验证。
3. 历史Lucian/播放等测试：保留192/392及分类数量，以实际选中分类验证原分组语义；全量检查后只修正受新需求影响的行为断言。
4. README及排序浏览器回归入口：同步全部/具体分类的新契约，准备授权后复验。运行全量、构建、三语、产物检查，记录实际结果与限制。
5. 分支/worktree清理：独立只读审计合并状态、改动、进程占用和未合并提交；处理闲置已合并项，保留当前实施和其他任务，记录清理清单。

## 验证记录

- RED：新增全部单列表、全局排序和状态恢复断言后，排序专项17项中6失败、11通过；失败由旧分类分组行为触发。
- GREEN：图库专项 `npx vitest run src/site/motion-prompt --maxWorkers=2`：15文件、151项通过，退出0。历史192/392及原分类数量断言保留。
- 全量 `npm test -- --maxWorkers=2`：124文件、1245项Vitest与97项Node测试通过，失败0，退出0。
- `npm run build`：447条时间数据构建，46页与2101文件安全检查完成；最终复核构建退出0。
- `node scripts/assert-i18n-dist.mjs`、`npm run check:artifact`、两个修改后JS入口的`node --check`及`git diff --check`通过，退出0。构建有既存Sass弃用/Node模块类型提示，无构建错误。
- 独立只读实现复核未发现具体问题。浏览器回归脚本已扩展，语法检查通过；此前浏览器拒绝未被绕过。本轮用户已明确答复“允许独立Playwright验收”，现对隔离测试浏览器执行本地回归，不观察或控制用户当前浏览器。
- 浏览器回归已成功退出0：三语×桌面/手机共6组，各447卡片，运行时错误0。原生跨容器iframe上下文、强制旧路径重载、离屏/过滤释放、暂停/减少动态及菜单短屏回归通过。详情及截图见[本轮验收记录](../../wukong-code/qa/motion-prompt/all-ungrouped-20261103/README.md)。文档隐藏检查使用headless受控事件；不声称真实系统切换或Safari/Firefox实测。
- 最后一次浏览器复验仅完善截图就绪等待，保持同一6组覆盖，退出0；简中/繁中手机首屏预览已实际查看，图片已完成初始化。最终`browser.log`及先前成功/失败日志均保留。产品代码在全量检查之后没有再改动。
- 本轮自动检查日志保存在当前worktree的`.audit/motion-all-ungrouped/`；旧排序截图/记录保持不变。4326本地预览已切换至本轮worktree，可供刷新验收。
- 已依项目协作技能同步[GitHub #80进展](https://github.com/wukongnotnull/waytoai-pro/issues/80#issuecomment-6594860695)。项目未配置Project看板；本轮尚无新提交及CI，不能把本地通过表述为已合并或已上线。

## 分支与worktree收尾

已完成独立审计与清理，以下命令均退出0：

```sh
git worktree remove /Users/wukong/Documents/waytoai-pro/.worktrees/motion-card-sorting
git branch -d codex/motion-card-sorting
git push --force-with-lease=refs/heads/codex/motion-card-sorting:6f7d7a6d618bd635f75762ab63a49fc01b9d676f origin :refs/heads/codex/motion-card-sorting
```

删除前复核本地/实时远程tip相同，且精确提交`6f7d7a6`是本地及远程main `544babc`的祖先；旧工作区干净、未锁定、无进程/文件占用、无独有验收证据。旧4326预览已停止，新预览PID11943运行在本轮worktree。删除后确认旧路径、本地与远程分支均不存在，剩4个worktree，main仍为`544babc`，主工作区HEAD与干净状态不变。`branch -d`对旧主工作区HEAD较老的提示不影响已单独验证的main合并结论。

保留当前`codex/motion-all-ungrouped`及本轮未提交实现；保留主工作区当前分支`codex/motion-cloud-recovery`、有4个独立提交且工作区有改动的performance任务及其4340预览；保留twenty工作区，因performance的依赖符号链接指向它，且含必要历史验收证据。没有自动提交、推送、合并或部署本轮功能。

## 后续合并授权与交付

用户在本地验收交付后明确请求“合并”，授权本轮提交、推送并合并远程main；本节取代上文初次交付时的未提交状态描述。提交前fetch确认远程main仍为`544babc`，没有需要整合的新提交。独立复核未发现具体回归或合并阻碍，本地产品代码和已验证结果一致；后续以PR的精确提交及CI结果为最终交付依据，合并/部署结果继续记录在GitHub #80和PR中。

本次收尾重新审计发现主工作区已由另一个任务切换到`codex/home-card-visual-motion`且有未提交工作，保持原状；performance仍有4个独立提交和大量改动，twenty仍为它提供依赖及历史证据，均保留。当前4326预览和原始测试日志占用本轮worktree，合并后仅在释放占用并保存证据后删除，否则保留为本地验收预览，并清理已合并的功能分支。
