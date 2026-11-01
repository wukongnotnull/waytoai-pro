<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="AI之道：悟空非空也出品的会员学习站，以及 Qnoto、Chrono Bee、Vole、Wukong Code、灵感绘、NiukX、盘古蒸馏、Wukong Git Graph 产品页">
</p>

<p align="center">
  <a href="https://waytoai.cn">https://waytoai.cn</a>
</p>

<p align="center">
  <img src="./assets/readme/showcase.png" width="100%" alt="官网首页，以及 Qnoto、Chrono Bee、Vole、Wukong Code、灵感绘、NiukX、盘古蒸馏产品页截图">
</p>

## 这是什么

悟空非空也的 **AI之道** 官网源码。生产站 [waytoai.cn](https://waytoai.cn) 是粉丝会员的学习入口，也是 Qnoto、Chrono Bee、Vole、Wukong Code、灵感绘、NiukX、盘古蒸馏与 Wukong Git Graph 的产品页。

Astro 静态站，路径式三语（简 / 繁 / EN），不会按浏览器语言自动跳转。

## 产品

- **[Motion Prompt](https://waytoai.cn/motion-prompt)** — 392 个动态与交互示例、分类搜索与 AI 提示词复制，整合 Shohei Ohtaki 的 Motion Prompt 与 Seokwoooo 的 Lucian Animation（均为 MIT）。

- **[Wukong Git Graph](https://waytoai.cn/wukong-git-graph)** — 在 Codex 或 Claude Code 中只读查看提交、分支与变更文件。

- **[Qnoto](https://waytoai.cn/qnoto)** — 鼠标移到 MacBook 刘海，笔记立刻展开。本机 Markdown，不必账号。
- **[Chrono Bee](https://waytoai.cn/chronobee)** — 跨 iPhone、iPad 与 Mac 的时间记录与复盘，本地优先。另有 [隐私政策](https://waytoai.cn/chronobee/privacy) 与 [技术支持](https://waytoai.cn/chronobee/support)。
- **[Vole](https://waytoai.cn/vole)** — macOS 清理：CLI 与 App，先预览再清理。
- **[Wukong Code](https://waytoai.cn/wukong-code)** — 让编程智能体按设计、TDD、评审与验证完成交付。
- **[灵感绘](https://waytoai.cn/image-inspirer)** — 1538 个图片提示词案例，看得见、学得会、改得了。
- **[NiukX](https://waytoai.cn/niukx)** — 让每个人拥有自己的社交网络。
- **[盘古蒸馏](https://waytoai.cn/pangu-distill)** — 从任意对象，提取可运行的思维框架。

官网首页还有知识库、社群与会员入会说明。

## 本地开发

```bash
npm install
npm run dev
```

打开 http://localhost:4321 ，改完刷新即可。

```bash
npm test              # Vitest
npm run build         # 输出到 dist/
npm run test:i18n-dist  # 构建并断言多语言 HTML
npm run preview       # http://localhost:4321
```

<details>
<summary>npm 源：仓库走官方源，国内镜像写自己的 <code>~/.npmrc</code></summary>

仓库不提交 `.npmrc`，依赖一律从 `registry.npmjs.org` 解析——提交在仓库里的
`registry=` 会让 CI 的 `npm ci` 也走第三方镜像，绕开 npm 官方信任边界，也拿不到
provenance。

要镜像加速就写到用户级配置，不进仓库（`.npmrc` 已在 `.gitignore` 里）：

```bash
npm config set registry https://registry.npmmirror.com   # 写入 ~/.npmrc
npm config delete registry                               # 改回官方源
```

**改依赖版本时请切回官方源再解析**，镜像同步有延迟，会把 lockfile 钉在偏旧的版本上。
细节见 [docs/npm-registry.md](docs/npm-registry.md)。

</details>

<details>
<summary><code>npm run dev</code> 不需要 <code>gh</code>，也不需要联网</summary>

`predev` 会同步 Qnoto 安装包，但**同步失败不会挡住 dev server**：没装 `gh`、`gh` 没登录、
连不上网、上游 release 没有 dmg——四种情况分别给出各自的提示，然后继续启动。已经同步过
`public/downloads/qnoto.dmg` 的话直接沿用；本地文件和最新 release 一致时跳过下载。

`prebuild` 反过来是严格的：同步失败即中止构建，避免发布一个下载按钮 404 的站点。

单独跑一次：`npm run sync:qnoto-dmg`

</details>

## 它怎么工作

<p align="center">
  <img src="./assets/readme/workflow.svg" width="100%" alt="改文案只动 src/i18n，经组件工厂和页面组装，由 Astro 预渲染到 dist">
</p>

改文案只动 `src/i18n/{zh-CN,zh-TW,en}/`，不要直接改拼出来的 HTML。首页与产品页分拆加载。

| 目录 | 作用 |
| --- | --- |
| `src/pages/` | Astro 路由 |
| `src/layouts/` | HTML 文档壳 |
| `src/site/` | 页面清单与产品页正文 |
| `src/` | 组件、i18n、样式 |
| `src/vendor/` | Bootstrap，从 npm 打包而非 CDN 引入 |
| `public/` | 原样复制到 `dist/` |
| `docs/` | 部署、设计系统、产品文案 |

Design System Showcase 在 `/design-system.html`（`noindex`，不进主导航）。Token 见 [docs/design-system.md](docs/design-system.md)。

<details>
<summary>路径与本地化</summary>

| Locale | 首页 | Qnoto | Chrono Bee | Vole | Wukong Code | 灵感绘 | NiukX |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `zh-CN`（默认） | `/` | `/qnoto` | `/chronobee` | `/vole` | `/wukong-code` | `/image-inspirer` | `/niukx` |
| `zh-TW` | `/zh-TW` | `/zh-TW/qnoto` | `/zh-TW/chronobee` | `/zh-TW/vole` | `/zh-TW/wukong-code` | `/zh-TW/image-inspirer` | `/zh-TW/niukx` |
| `en` | `/en` | `/en/qnoto` | `/en/chronobee` | `/en/vole` | `/en/wukong-code` | `/en/image-inspirer` | `/en/niukx` |

- 语言切换会留在当前页面路径
- ICP / 备案号保持中文原文

</details>

## 部署

GitHub Actions：push / merge 到 `main` 后测试、构建，并 `rsync` 到服务器。

详见 [docs/deploy.md](docs/deploy.md)。

## 联系

- 微信公众号：wukongnotnull
- 作者：悟空非空也

## 许可证

本项目仅供学习和演示使用。
