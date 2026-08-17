<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="AI之道官网：悟空非空也出品的会员学习站，以及 Chrono Bee、Vole、Wukong Code 三款产品页">
</p>

<p align="center">
  <a href="https://waytoai.cn">https://waytoai.cn</a>
</p>

<p align="center">
  <img src="./assets/readme/showcase.png" width="100%" alt="官网首页，以及 Chrono Bee、Vole、Wukong Code 三款产品页截图">
</p>

## 这是什么

悟空非空也的 **AI之道** 官网源码。生产站 [waytoai.cn](https://waytoai.cn) 是粉丝会员的学习入口，也是 Chrono Bee、Vole、Wukong Code 的产品页。

Vite 静态站，路径式三语（简 / 繁 / EN），不会按浏览器语言自动跳转。

## 产品

- **[Chrono Bee](https://waytoai.cn/chronobee)** — 跨 iPhone、iPad 与 Mac 的时间记录与复盘，本地优先。另有 [隐私政策](https://waytoai.cn/chronobee/privacy) 与 [技术支持](https://waytoai.cn/chronobee/support)。
- **[Vole](https://waytoai.cn/vole)** — macOS 清理：CLI 与 App，先预览再清理。
- **[Wukong Code](https://waytoai.cn/wukong-code)** — 让编程智能体按设计、TDD、评审与验证完成交付。

官网首页还有知识库、社群与会员入会说明。

## 本地开发

```bash
npm install
npm run dev
```

打开 http://localhost:5173 ，改完刷新即可。

```bash
npm test              # Vitest
npm run build         # 输出到 dist/
npm run test:i18n-dist  # 构建并断言多语言 HTML
npm run preview       # http://localhost:4173
```

## 它怎么工作

<p align="center">
  <img src="./assets/readme/workflow.svg" width="100%" alt="改文案只动 src/i18n，经组件工厂和页面组装，由 Vite 预渲染到 dist">
</p>

改文案只动 `src/i18n/{zh-CN,zh-TW,en}/`，不要直接改拼出来的 HTML。首页与产品页分拆加载。

| 目录 | 作用 |
| --- | --- |
| `src/` | 页面、组件、i18n、样式 |
| `public/` | 原样复制到 `dist/` |
| `docs/` | 部署、设计系统、产品文案 |

Design System Showcase 在 `/design-system.html`（`noindex`，不进主导航）。Token 见 [docs/design-system.md](docs/design-system.md)。

<details>
<summary>路径与本地化</summary>

| Locale | 首页 | Chrono Bee | Vole | Wukong Code |
| --- | --- | --- | --- | --- |
| `zh-CN`（默认） | `/` | `/chronobee` | `/vole` | `/wukong-code` |
| `zh-TW` | `/zh-TW` | `/zh-TW/chronobee` | `/zh-TW/vole` | `/zh-TW/wukong-code` |
| `en` | `/en` | `/en/chronobee` | `/en/vole` | `/en/wukong-code` |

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
