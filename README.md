# AI之道（WayToAI）官网

悟空非空也出品的 AI 学习平台官网：公司介绍、服务与产品、会员入会，以及 Chrono Bee 产品页与法律文档。

生产站：https://waytoai.cn

## 特色

- 精致极简 + 暖色人文（琥珀金强调色）
- Vite 静态构建，Bootstrap 5 + Font Awesome（CDN）
- 路径式三语：简体中文 / 繁体中文 / English
- 组件化渲染 + Vitest；主站与 Design System Showcase 共用 `render*` 工厂
- Chrono Bee 落地页、隐私政策、技术支持

## 命令

```bash
npm install
npm run dev          # http://localhost:5173
npm test             # Vitest
npm run build        # 输出到 dist/
npm run test:i18n-dist  # 构建并断言多语言 HTML 产出
npm run preview      # http://localhost:4173
```

## 项目结构

```
waytoai-pro/
├── src/                      # Vite root
│   ├── index.html            # 简中首页入口
│   ├── en/index.html         # 英文首页
│   ├── zh-TW/index.html      # 繁中首页
│   ├── design-system.html    # Design System Showcase（简中，无 locale 路由）
│   ├── components/           # render* 组件工厂
│   ├── i18n/                 # 文案目录与路径工具
│   ├── pages/                # 首页 / Chrono Bee / Showcase 组装
│   ├── styles/               # Token 与分区样式（styles.css 聚合）
│   ├── data/                 # 非文案结构（如社交链接、ICP）
│   └── script.js             # 导航滚动、入场动画等
├── public/                   # 原样复制到 dist（图片、Chrono Bee CSS）
├── scripts/assert-i18n-dist.mjs
├── docs/
│   ├── deploy.md
│   ├── design-system.md
│   └── chronobee/
├── vite.config.js
└── package.json
```

## 本地化

| Locale | 首页 | Chrono Bee |
|--------|------|------------|
| `zh-CN`（默认） | `/` | `/chronobee/` |
| `zh-TW` | `/zh-TW/` | `/zh-TW/chronobee/` |
| `en` | `/en/` | `/en/chronobee/` |

- 不做浏览器语言自动跳转；语言切换保留当前页面路径
- 文案在 `src/i18n/{zh-CN,zh-TW,en}/`；首页与 Chrono Bee 消息分拆加载
- ICP / 备案号保持中文原文
- 规范详见 [docs/design-system.md](docs/design-system.md) §8

## 页面

**官网首页：** 导航（含产品下拉与语言切换）→ Hero → 关于 → 服务 → 产品（含 Chrono Bee 入口）→ 会员 → 页脚

**Chrono Bee：** `/chronobee/` 落地页，以及 `/chronobee/privacy/`、`/chronobee/support/`（各 locale 前缀同理）

**Showcase：** `/design-system.html`（`noindex`，不入主导航）

## 技术栈

- HTML / CSS / ES modules（Vanilla）
- Vite 6、Vitest、jsdom
- Bootstrap 5、Font Awesome（CDN）
- 字体：Playfair Display、Source Serif 4、Noto Serif SC、JetBrains Mono

设计 Token 与组件约定见 [docs/design-system.md](docs/design-system.md)。

## 部署

GitHub Actions：push / merge 到 `main` 后测试、构建，并 `rsync` 到服务器。

详见 [docs/deploy.md](docs/deploy.md)。

## 联系

- 微信公众号：wukongnotnull
- 作者：悟空非空也

## 许可证

本项目仅供学习和演示使用。
