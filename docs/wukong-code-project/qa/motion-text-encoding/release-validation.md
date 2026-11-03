# 已授权发布的重新验证

用户授权：2026-11-03，“提交此次修复并走正常发布流程”。
Issue：[GitHub #84](https://github.com/wukongnotnull/waytoai-pro/issues/84)。
最终 PR、CI/CD、生产 Nginx 和线上验收结果追加到同一 issue，以下仅记录已经完成的发布前验证。

## 分支与范围

独立 worktree：`/Users/wukong/Documents/waytoai-pro-text-encoding-release`，分支
`codex/motion-text-encoding`，基于当时最新 main `513fa41`。从旧工作区提取本次小补丁，
三方应用无冲突，完整保留主线新增的组件预览/字体 CSP、热门数据 location、排序及最新组件。
根工作区首页在制改动没有带入。旧工作区的测试计数和截图作为历史证据保留在本目录。

## 本地验证

运行环境 Node v25.8.1；CI 将另行验证项目默认 Node 22 及最低 Node 20.19.0。

| 命令 | 结果 | 证据 |
| --- | --- | --- |
| `npm ci` | 退出 0，按当前 main 锁文件安装 | [安装输出](release-install.txt) |
| `npm test` | 退出 0，125 个 Vitest 文件、1258 项通过；97 项 Node 游戏测试通过；0 失败/跳过 | [完整输出](release-tests.txt) |
| `npm run test:i18n-dist` | 退出 0，组件/排序生成、46 页构建、2101 文件安全检查与三语断言通过 | [完整输出](release-build.txt) |
| 全量构建文本逐字节检查 | 所有 `.txt` 均有正确的单个前导 BOM，后续字节与 public 原文件相同且为有效 UTF-8 | [完整结果](release-artifact-audit.json) |

此 worktree 位于仓库外，因此 `npm test` 没有误扫嵌套 worktree，无需额外 exclude。
`public/` 没有未提交生成差异；没有升级依赖或修改模板。
现有 npm audit 报告与 Sass/Node 弃用提示保留在日志中，不作为本次编码修复的新增问题处理。
源代码与文档差异的空白检查通过；`.txt` 验收日志保留工具原始输出中的尾随空白和末尾空行，
没有为通过格式检查改写原始运行证据。

## 生产配置准备与门禁

已用严格主机校验的既有 SSH 别名 `sns-prod` 做只读检查：Nginx 1.24.0 正在运行，
`sudo -n nginx -t` 通过；其现有 protocol options 警告在修改前已存在。
与最新主线配置的差异是本次 charset 和已合入主线的热门数据专用 location，
未将旧工作区缺少的 CSP 规则覆盖到线上。

PR CI 全部通过后才合并；合并后等待 main CI/CD 部署，按部署指南备份线上配置、
核对完整差异和校验值、安装、`nginx -t` 后 reload。安装或 reload 失败时恢复备份。
成功后另行验证 smoke、两份代表代码直链（underline-styles/slot-booking）、
UTF-8 响应头、BOM/原文和浏览器实际解码，再在 issue 中认定线上完成。
