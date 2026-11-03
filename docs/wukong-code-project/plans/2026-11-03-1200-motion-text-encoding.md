# Motion Prompt 文本编码修复计划

目标：修复参考代码直链在中文浏览器中的乱码，关联 #84。
Spec：[设计](../specs/2026-11-03-1200-motion-text-encoding-design.md)。
架构：在 Vite 开发静态服务前明确文本编码；Astro 静态预览通过构建文本的 UTF-8 BOM 识别编码，生产沿用现有 Nginx location 声明 UTF-8。
技术栈：Astro 5、Vite 6、Node HTTP、Vitest、Nginx。

全局约束（摘自 spec）：
- 保留站点静态输出、三语路由、深链、缓存与安全策略。
- 不修改源文件编码、不翻译源代码、不升级依赖、不改变预览动效。
- 根工作区已有首页动效的未提交工作，必须保留；发布从最新 main 的独立 worktree 进行，
  仅带入本次编码修复，保留主线已有组件、排序、CSP 与部署规则。

## 文件与职责

- `src/site/motion-prompt/text-encoding.test.js`：真实 Vite HTTP 编码及静态服务回归。
- `src/site/motion-prompt/text-encoding.js`：Astro integration，注入开发编码中间件并给构建文本添加幂等 BOM。
- `astro.config.mjs`：注册插件。
- `src/nginx-headers.test.js`、`deploy/nginx/waytoai-pro.conf`：生产编码契约与配置。
- 当前实施指南、部署指南、QA 记录：说明生效范围及实际验证结果。

## 步骤

1. 添加真实 HTTP 和 Nginx 回归，运行 `npx vitest run src/site/motion-prompt/text-encoding.test.js src/nginx-headers.test.js`，确认 charset 缺失导致失败。
2. 实现最小插件和生产配置，再运行相同命令，要求全部通过。
3. 运行 `npx vitest run src/site/motion-prompt`、`npm test`、`npm run build`、`node scripts/assert-i18n-dist.mjs`，检查退出码和失败数。
4. 浏览器刷新用户原页面并保存截图，检查 UTF-8、原文及三语复制流程；检查构建后静态预览。
5. 同步验证记录和 issue，核实本地/远端分支与 worktree 清理结果。

## 实施结果

步骤均完成。本工作区 1161 项 Vitest 与 97 项游戏测试通过，专项 111 项通过，
构建/三语检查通过；全部 1585 份构建文本编码与原文校验通过。默认 `npm test`
误扫另一 worktree 的 12 项失败已单独归因，未改动或禁用根工作区测试。
原地址及默认静态预览均已浏览器验证，三语和构建预览复制均与原文一致。
详细命令、截图、限制和 Git 清理结果见 [QA](../qa/motion-text-encoding/README.md)。
以上为最初本地修复阶段的历史结果。

## 已授权的发布续作

用户随后明确要求“提交此次修复并走正常发布流程”。从 `origin/main` 的
`513fa41` 建立独立 `codex/motion-text-encoding` 分支，将本次补丁三方应用到最新实现，
保留主线新增组件、复制激活修复、排序和生产 CSP；不提交首页动效的在制改动。

1. 在独立 worktree 安装锁文件依赖，重新运行 `npm test`、构建和三语检查。
2. 提交 spec，再提交修复、计划与 QA；推送并创建关联 `Closes #84` 的 PR。
3. 等待 Node 20/默认 Node CI 及现有浏览器门禁通过，按最新 head SHA 合并。
4. 等待 main CI/CD 部署成功；按部署指南备份、比较、安装最新 Nginx 配置，
   `nginx -t` 通过再 reload，并验证全站 smoke、UTF-8 响应及浏览器原文。
5. 将实际结果追加至 [issue #84](https://github.com/wukongnotnull/waytoai-pro/issues/84)，
   更新 Project，清理已合并且无占用的本次发布分支/worktree，保留其他在制工作。
