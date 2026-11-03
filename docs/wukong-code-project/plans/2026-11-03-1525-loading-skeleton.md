# 全站局部加载反馈实施计划

目标：按已确认 spec 为真实局部等待提供延迟骨架、慢提示及重试。
架构：关键 CSS 与小型原生加载控制器随 HTML 提供；页面适配真实就绪信号。图片、目录、Canvas 与沙箱按各自资源生命周期接入，既有文字与回退不受遮挡。
技术栈：Astro 5、原生 JavaScript、Vitest/JSDOM/VM、Playwright。
Spec：../specs/2026-11-03-1525-loading-skeleton-design.md
Issue：https://github.com/wukongnotnull/waytoai-pro/issues/89

## 全局约束（摘自 spec）

- 覆盖全站真实等待点；正文、字体、已有有效 fallback 不用骨架隐藏。按钮复制等既有交互不转换为内容骨架。
- 不新增来源筛选，不改变动效本身、预览参数、核心交互、参考工程和许可；不升级上游依赖；不放宽 sandbox/CSP。
- 保留当前其他任务的未提交工作。实施位于 origin/main 的独立 codex/loading-skeleton 工作区。初次实施不包含发布；2026-11-03用户另行明确“发布该分支”，授权此分支推送、PR/CI、合并及既有生产部署流程。

## 文件与职责

- public/assets/loading-state.js、src/site/loading-state.js、src/styles/loading-state.css：共享控制器、三语服务端占位与关键内联资源。
- src/layouts/BaseLayout.astro、src/site/document.js：两个输出入口一致接入。
- src/site/*/build-landing.js、两份 3D 页面客户端：实际截图/资源等待与恢复。
- src/site/motion-prompt/template.js、build-landing.js、public/motion-prompt/assets/site.js、lucian.js、相关预览生成模板：列表及真实预览生命周期。
- 对应 *.test.js：测试先行，验证时序、失败、重试、资源卸载及兼容契约。
- scripts/loading-automation/*、docs/wukong-code-project/qa/loading-skeleton/*：真实浏览器延迟/失败验收、截图与记录。
- src/site/motion-prompt/README.md：维护当前加载/恢复架构与检查入口。

## 任务

1. 共享状态：写 200ms 前/后、10s、ready/error/retry/dispose 与静态占位入口测试；运行确认缺失功能导致失败；实现最小控制器，运行通过。
2. Motion Prompt：写列表脚本失败、包加载/绘制、iframe 消息就绪/失败/销毁及重试测试；运行确认失败；通过真实信号接入模板和维护型源文件，重新构建生成产物后运行通过。
3. 产品图片和 3D：写图片缓存/延迟/失败、离屏计时及场景加载恢复测试；运行确认失败；接入明确资源范围并运行通过。
4. 合并并检查：运行 npx vitest run 对应文件，再 npm test；修复真实回归，不改动历史集合数量断言。
5. 生产验证：运行 npm run build、node scripts/assert-i18n-dist.mjs、npm run check:artifact；记录退出码、数量和外部依赖故障。
6. 浏览器：对构建站点延迟/阻断同源目录、包、iframe 与产品图；覆盖三语、1280/390、键盘重试、减少动态、详情切换、暂停与复制。保存日志/截图，逐项对照 spec。
7. 交付：更新指南、验证报告和 issue/Project；本地提交本次文件。检查本地/远程分支合并状态、未提交工作、worktree 占用及证据，再清理能安全确定闲置且已合并的工作区；不推送、合并或部署。

## 发布前暖缓存兼容修复（2026-11-03）

用户已授权发布；线上无明确缓存控制的稳定JS URL已复现旧脚本复用，导致当前HTML生成467卡片后骨架仍等待。先补基线脚本暖缓存→当前HTML的真实浏览器失败回归，以及内容版本哈希/生成稳定性测试；最小实现为site.js、lucian.js、子帧clock.js和Lucian播放器frame.js使用内容SHA256版本query，保留路径与旧协议。通过两个锁定生成入口重建预览，不改参考代码和许可；调整资源拦截测试以匹配版本query，重跑全套、本地加载/交互矩阵及CI，再合并部署并验证线上。
