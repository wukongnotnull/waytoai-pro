# Motion Prompt 加载优化验证记录

日期：2026-11-05（Asia/Shanghai）。Issue：[112](https://github.com/wukongnotnull/waytoai-pro/issues/112)。基线：`82626dd68dd58e7ddc06d7e579de2e96618e71e5`。本地分支：`codex/motion-loading-performance`。

## 实现与范围

保留597项、三语/跨语言搜索、分类和七种排序、完整结果导航、旧深链、原生复制和来源许可。首屏轻量索引，完整详情逐项请求/缓存；初始24卡，滚动/键盘每批追加24；600px追加缓冲、80px预览缓冲；桌面/窄屏启动预算2/1、播放预算4/2。Canvas包与人物/天空图片按需。未修改来源锁定、效果实现、参考工程生成模板或依赖。

不是全站、全仓库或597项视觉验收。全量结构检查仅限本次新数据输出的一致性、可寻址性和内容摘要；浏览器使用渲染契约代表项。原有历史集合断言保留，测试夹具显式模拟追加批次，不把“全部节点首屏存在”继续当作产品要求。

## 性能证据

同一台本机Chromium，桌面1365×900、窄屏390×844，设备像素比1，CPU倍率4，延迟60ms，下行1,600,000 B/s，上行750,000 B/s。原始记录：[基线](baseline.json)、[优化后](after.json)、[汇总](comparison.json)。每条件2样本，表中为两样本中位数；Astro dev预热服务端页面变换后测量，存在JIT和调度波动，不代表生产测速或统计显著性。

| 条件 | 首屏可操作：前→后 | 首个真实预览：前→后 | 首屏改善 |
| --- | --- | --- | --- |
| 桌面冷缓存导航 | 3641→2223 ms | 3988→2444 ms | 39% |
| 窄屏冷缓存导航 | 3344→1798 ms | 3672→2739 ms | 46% |
| 桌面热缓存导航复访 | 795→633 ms | 1239→747 ms | 20% |
| 窄屏热缓存导航复访 | 786→613 ms | 1145→749 ms | 22% |

初始卡片597→24，网格节点3826→204（4秒观察时点）。相同本地dev HTML解码体积397770→44035 B。4秒观察窗内总传输（含子帧等）桌面冷缓存约10.73→7.44 MB，窄屏8.50→5.22 MB；这里不是线上gzip体积。三语轻量索引本地gzip分别242328/245353/192621 B，保留原有跨语言查找语义。

**计时口径纠正**：早期“warm”使用`page.goto`，导航类型是`navigate`，属于热缓存复访，不能冒称普通刷新。已另用`page.reload`补测优化后实际刷新：[原始reload记录](reload.json)。桌面631/645 ms、窄屏621/618 ms；均24卡、0页面错误。未保存优化前实际reload序列，因此不宣称普通刷新的前后提升百分比。

## 实际检查

- 定向Vitest：14文件、122项通过，0失败；另外外部来源适配器受影响历史回归4项通过（`-t`未选择的11项未执行，无禁用测试），合计126项不同用例通过。
- 三语定向Astro构建：3页面，退出码0；3份索引+1791份详情逐文件对比本次生成器内容，1794/1794一致。输出内共1853文件通过现有artifact-safety检查。未运行生产全站构建或重新生成全部预览。
- [浏览器记录](browser-results.json)：三语×双尺寸6组合及详情HTTP失败/重试、索引失败/重试2分支通过。覆盖连续追加、Tab续接、未渲染条目搜索/导航、真实剪贴板提示词与完整代码、许可证链接、关闭后的原滚动位置/焦点、排序/分类/历史、暂停/原生减少动态、旧L201链接、无横向溢出。
- [生命周期补验](lifecycle.json)：桌面/窄屏实际iframe虚拟时钟暂停不推进、恢复推进、原生减少动态冻结、离屏frame断开；另测无IntersectionObserver的真实滚动追加。
- 真正页面刷新补测为独立后置记录；浏览器错误注入与性能对照使用不同context，性能采样未使用会关闭HTTP缓存的路由拦截。
- 新详情失败时不缓存，慢请求重试取消旧请求，旧拒绝不会清除新成功缓存；快速切换时旧响应不覆盖新条目或来源；深链启动不加载被遮挡的列表包，均有先失败后通过的回归。

主要命令（均在仓库根目录）：

```sh
npx vitest run src/site/motion-prompt/gallery-data.test.js src/site/motion-prompt/progressive.test.js src/site/motion-prompt/loading.test.js src/site/motion-prompt/playback.test.js src/site/motion-prompt/lucian.test.js src/site/motion-prompt/sorting.test.js src/site/motion-prompt/taxonomy.test.js src/site/motion-prompt/build-landing.test.js src/site/motion-prompt/detail-i18n.test.js src/site/motion-prompt/character.test.js src/site/motion-prompt/scene.test.js src/site/motion-prompt/source-credits.test.js src/site/motion-prompt/asset-version.test.js src/site/motion-prompt/copy-activation.test.js
npx vitest run src/site/motion-prompt/component-sources.test.js -t 'mixes all sources|renders a source-specific'
node scripts/motion-performance/build.mjs
node scripts/motion-performance/check-build.mjs
node scripts/motion-performance/lifecycle.mjs
node scripts/motion-performance/serve.mjs
MOTION_BASE_URL=http://127.0.0.1:4330 MOTION_OUTPUT=.audit/motion-loading/browser-final node scripts/motion-performance/verify.mjs
MOTION_OUTPUT=.audit/motion-loading/after-final node scripts/motion-performance/measure.mjs
MOTION_MEASURE_RELOAD=1 MOTION_OUTPUT=.audit/motion-loading/reload-final node scripts/motion-performance/measure.mjs
```

性能命令使用独立4328端口Astro dev服务；4330是构建产物预览，二者没有混作同环境对照。126项自动检查不是完整CI。完整原始日志、初轮结果和全部截图保留在`.audit/motion-loading/`；本目录保存关键结果和代表图。

## 失败与修正

初始数据分离3项RED；增量/异步/并发6项RED；慢请求重试、深链遮挡加载各1项RED，均在对应实现后通过。首次并发优先级比较将undefined转为NaN，导致焦点没有排到前面，回归捕获后修正为布尔比较。原测试中全部DOM/内嵌翻译/单一IO回调假设已迁移为明确历史输入和滚动追加。

验收工具准备阶段的失败单独保留：隐藏native select不能用可见选择器操作，改用真实自有排序控件；创建构建夹具触发dev重载使旧节点脱离，转为冻结构建产物验证；定向Astro配置最初误传绝对`--config`和缺少public字体闭包，修正后构建通过。生命周期工具另发现：不能在冻结的iframe内用默认RAF轮询暂停条件；改为父页面轮询。窄屏最初两卡为Canvas，需先把指定DOM卡滚入视口再检查iframe；受播放预算限制，恢复断言先用真实focus将受测卡纳入播放集合，不假设全部可见卡都恢复。它们不是线上产品失败，也不将失败重跑计为额外通过数。

## 交付边界与收尾

尚未推送、开PR、运行CI、合并或部署；未验证生产实际性能、完整全站生产矩阵、全部597项逐项视觉/交互或原生iOS/Android设备。窄屏为Chromium视口。已有卡片DOM随完整浏览增长；首屏限制和离屏预览释放已验证。

本地与远程分支/worktree收尾结果见本记录末尾及issue最终评论；保留本次未合并提交和验收证据，不操作GitHub Projects。

代表截图：[桌面列表](desktop.png)、[窄屏列表](mobile.png)、[真实复制](detail-copy.png)、[索引失败恢复入口](index-failure.png)。

Git收尾：远程实际仅main（82626dd），本地main与其一致；仅一个工作区，本次codex分支尚未合并，保留实现与验收证据。没有已合并闲置分支或额外worktree需要删除。
