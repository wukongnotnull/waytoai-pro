# Motion Prompt 加载优化实施计划

目标：在完整目录和现有浏览契约下减少首次刷新工作。

架构：构建期复用原目录适配器，输出版本化轻量索引和逐项详情；前端独立维护完整结果集与增量卡片，预览单独调度。技术栈为现有Astro静态端点、普通JavaScript、Vitest/JSDOM与Playwright，不新增依赖。

全局约束（摘自spec）：不删除条目、不新增分页、不升级上游效果，不引入外部服务、CDN或新npm依赖。参考工程生成模板不变。保持本站视觉、三语和许可契约。不操作GitHub Projects。用户未授权推送、合并和生产发布，本次交付本地实现及证据。

文件职责：
- `src/site/motion-prompt/gallery-data.js`、`src/pages/motion-prompt/data/[...asset].js`：从现有目录/翻译生成静态索引、详情及摘要URL。
- `build-landing.js`、`assets/adapter.js`、`assets/taxonomy.js`：页面只引用索引、复用提示词、保留原搜索语义。
- `assets/site.js`、`assets/lucian.js`：增量卡片、完整结果导航、异步详情、预览启动/播放调度。
- `assets/character.js`、`assets/scene.js`：按实际绘制需求启动图片请求。
- `scripts/motion-performance/`：受控前后测量与定向浏览器验收。
- `gallery-data.test.js`、`progressive.test.js`及直接受影响现有测试：行为和回归证据。

步骤：
1. 在未修改的页面运行测量脚本，保存冷缓存/普通刷新、桌面/手机基线。所有测量设置和局限写入QA记录。
2. 数据拆分：先写轻量索引/独立详情/跨语言搜索和完整提示词等价失败测试；运行 `npx vitest run src/site/motion-prompt/gallery-data.test.js` 确认RED，再实现与确认GREEN。
3. 增量/调度/详情：先写 `progressive.test.js` 中有界首批、尾部键盘追加、全量结果导航、慢请求切换/失败重试、启动预算用例；确认RED，最小实现后确认GREEN。更新旧“全部DOM同时存在”的测试假设为实际用户行为，不删除旧排序/定位契约。
4. 按影响范围运行已有loading/playback/lucian/sorting/taxonomy/适配器/页面测试。必要时扩大到直接消费变更契约的测试，禁止运行全仓库或全条目矩阵。
5. 使用同一测量设置对比结果，依据证据调整批量/缓冲/并发；验证三语桌面/手机代表交互、复制、减少动态、错误与历史，保存截图。静态端点逐项结构通过生成检查，浏览器仅代表契约。
6. 更新README、QA记录和issue；本地提交实现和证据；检查分支/worktree保留未合并工作，不推送/合并/发布。

## 本地执行结果

实现与定向验证完成：126项自动回归、三语双尺寸6组合、2个恢复分支、双尺寸原生时钟与无IO回退、3页/1794数据端点构建检查。详细原始结果、失败修正、性能口径与未验证边界见[QA记录](../qa/motion-loading-performance-20261105/verification.md)。原warm采样是热缓存导航复访；另有优化后实际reload补测，不作不等价前后比较。未推送/合并/发布，保留当前开发分支与验收证据，无闲置worktree可删。
