# Motion Prompt 文本直链编码验证

日期：2026-11-03；Issue：[GitHub #84](https://github.com/wukongnotnull/waytoai-pro/issues/84)。
Spec：[设计](../../specs/2026-11-03-1200-motion-text-encoding-design.md)。
本次只改文本传输编码与对应构建标记，未改上游代码、生成模板、语言内容或动效。
下文为基于旧工作区 `e1fd908` 的最初本地验收历史；用户随后授权提交和正常发布。
最新 main 独立发布分支的重新验证见 [发布验收](release-validation.md)，最终 PR、CI/CD、
生产 Nginx 与线上浏览器结果持续记录在 issue #84，不能用旧基线计数代替新基线验收。

## 根因与修复

原文件为有效 UTF-8，开发响应只有 `Content-Type: text/plain`，用户 IAB 实际采用 GBK。
修复后开发服务器返回 `text/plain; charset=utf-8`。当前 Astro 默认静态 preview
不加载用户 Vite 插件，因此构建钩子幂等地给 `dist/motion-prompt/**/*.txt` 加 UTF-8 BOM；
全部 `public/` 源文件字节不变。Nginx 权威配置也增加 charset，但尚未应用到服务器。

## 自动验证

| 命令/检查 | 退出码与结果 | 记录 |
| --- | --- | --- |
| 最终失败回归（实现前） | 退出 1，11 项因缺少 UTF-8 响应头/构建标记/Nginx charset 失败 | 开发与实际 Astro preview 均复现；测试设施问题修正后才记录此结果 |
| `npx vitest run src/site/motion-prompt src/nginx-headers.test.js src/astro-config.test.js --maxWorkers=2 --exclude '**/.worktrees/**'` | 退出 0，13 文件、111 测试通过，0 失败 | [focused.txt](focused.txt) |
| `npm test` | 退出 1，238 文件、2394 测试通过、12 失败 | [tests.txt](tests.txt)；全部失败路径属于 `.worktrees/motion-all-ungrouped/`，读取根工作区资源导致不匹配，游戏测试因 `&&` 未启动 |
| `npx vitest run --maxWorkers=2 --exclude '**/.worktrees/**'` | 退出 0，114 文件、1161 测试通过，0 失败 | [root-tests.txt](root-tests.txt)；仅排除另一独立工作区，根工作区测试没有跳过或禁用 |
| `npm run test:blockhoops` | 退出 0，97 测试通过，0 失败/跳过 | [blockhoops.txt](blockhoops.txt) |
| `npm run build` | 退出 0，46 页面；最终安全检查 2002 文件通过 | [build.txt](build.txt)；含真实组件生成及 Qnoto 同步 |
| `node scripts/assert-i18n-dist.mjs` | 退出 0，三语产物检查通过 | [i18n.txt](i18n.txt) |
| 全量构建文本审计 | 退出 0，1585 文件均有且只有预期的前导 BOM、后续字节与 public 原文件一致、有效 UTF-8 | [artifact-text-audit.json](artifact-text-audit.json) |

HTTP 回归使用真实 Astro dev/preview 和临时静态目录，覆盖命名代码、历史代码、中文文本、
许可证、查询参数、原文复制解码、BOM 重复构建幂等、HEAD、ETag 304、Range 206、CSS MIME、
目录外文本及缺失文件 404。构建标记增加 3 字节，长度及 Range 以实际产物校验。
全量测试及构建中的 Bootstrap Sass 弃用提示、Node 模块类型提示不影响上述退出码。

## 浏览器验证

- 用户原 URL：`http://127.0.0.1:4321/motion-prompt/code/web-motion--underline-styles.txt`。
  旧缓存普通刷新仍沿用 GBK，执行一次忽略缓存的强制刷新后，原 URL 的
  `document.characterSet` 为 UTF-8；首行 `—` / `·` 和韩文 `공통 테마 토큰` 正确，
  无 U+FFFD 替换字符。[截图](dev-reference-utf8.jpg)。
- 简中、繁中、英文详情的代码链接及实际复制均通过；按钮分别显示“已复制”/“已複製”/“Copied”，
  剪贴板正文与原 `.txt` 完全相同且没有 BOM。验证后恢复先前剪贴板。
  [三语结果](browser-locales.json)，[简中](zh-CN-copy.jpg)、[繁中](zh-TW-copy.jpg)、[英文](en-copy.jpg)。
- 使用当前完整构建启动默认 Astro preview（临时回环端口 57120）：相同文本直链在没有
  charset 的响应下也由 BOM 正确识别 UTF-8，无乱码。[结果](browser-preview.json)、
  [截图](preview-reference-utf8.jpg)。真实预览的复制结果仍与 public 原文一致，
  不含 BOM，[复制结果](preview-copy.json)。临时预览进程及 QA 浏览器标签已关闭。

未在生产环境验证，未安装或 reload Nginx，本机没有可用 Nginx 可执行文件，未运行
`nginx -t` 或真实 Nginx HTTP 测试。没有新建/修改参考工程模板，故无需重建导出工程；
已以完整原文及真实复制验证编码标记不改变工程内容。

## Git 与交付范围

已 `git fetch --prune origin` 并核对本地/远端合并状态、未提交工作、worktree 占用，
`git worktree prune --dry-run --verbose` 没有陈旧记录，无可安全清理项：

- 根 `codex/home-card-visual-motion` 的 HEAD 已合并，但有首页动效和本次修复的未提交工作，
  4321 dev 占用，保留。
- `codex/motion-validation-performance` 有 4 个独立提交及在制未提交工作，保留。
- `codex/motion-all-ungrouped` 有独立提交 `e0aaee5`、远端同名分支、活跃任务与 4326 预览，保留。
- detached `motion-twenty` 的 HEAD 已合并且受跟踪文件干净，但 `.audit/` 保存约 112 MB
  验收证据，保留；默认分支和历史 stash 也保留。

最初本地阶段未提交、推送、创建 PR、合并或部署；保留其他会话的全部首页改动。
Issue #84 已加入仓库 Project；后续发布状态以 issue 的追加记录为准。
