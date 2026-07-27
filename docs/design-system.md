# AI之道 Design System

从官网现有 CSS（`src/styles/`）提炼的设计规范。视觉语言以线上实现为准，不另造色板。

## 1. 品牌与气质

精致极简 + 暖色人文。强调色为琥珀金。关键词：**优雅、温暖、专业**。

页面以暖白背景承载衬线标题与正文，交互反馈克制（轻位移、柔和阴影），避免高饱和霓虹与厚重卡片堆叠。

## 2. 设计 Token

来源：`src/styles/_variables.css`。

### 色板 · 背景

| Token | 值 | 用途 |
|-------|-----|------|
| `--bg-primary` | `#FAF8F5` | 主背景 |
| `--bg-secondary` | `#F0EBE3` | 次背景 / 交替区块 |
| `--bg-tertiary` | `#E5DFD7` | 三级背景 |
| `--bg-inverse` | `#1C1917` | 反色背景 |

### 色板 · 表面

| Token | 值 | 用途 |
|-------|-----|------|
| `--surface-raised` | `#FAF8F5` | 抬升表面 |
| `--surface-overlay` | `rgba(250, 248, 245, 0.95)` | 导航毛玻璃等 |
| `--surface-inverse` | `rgba(255, 255, 255, 0.05)` | 深色表面 |
| `--surface-inverse-hover` | `rgba(255, 255, 255, 0.08)` | 深色表面悬停 |

### 色板 · 强调

| Token | 值 | 用途 |
|-------|-----|------|
| `--accent` | `#C9A87C` | 主强调（琥珀金） |
| `--accent-hover` | `#B8976A` | 强调悬停 |
| `--accent-light` | `#DFC9A8` | 浅强调 / 分割线 |
| `--accent-dark` | `#A68B5B` | 深强调 / outline 文字 |
| `--accent-muted` | `rgba(201, 168, 124, 0.15)` | 弱强调底 |

### 色板 · 文字

| Token | 值 | 用途 |
|-------|-----|------|
| `--text-primary` | `#2D2A26` | 标题 / 主文字 |
| `--text-secondary` | `#5A5650` | 正文 |
| `--text-muted` | `#8A8580` | 弱化说明 |
| `--text-inverse` | `#FAF8F5` | 深底 / 主按钮文字 |
| `--text-inverse-secondary` | `rgba(250, 248, 245, 0.7)` | 反色次文字 |
| `--text-inverse-muted` | `rgba(250, 248, 245, 0.5)` | 反色弱文字 |
| `--text-inverse-subtle` | `rgba(250, 248, 245, 0.6)` | 反色微妙文字 |

### 色板 · 边框 / 特效

| Token | 值 | 用途 |
|-------|-----|------|
| `--border-default` | `rgba(45, 42, 38, 0.08)` | 默认边框 |
| `--border-accent` | `rgba(201, 168, 124, 0.2)` | 强调边框 |
| `--border-inverse` | `rgba(250, 248, 245, 0.1)` | 反色边框 |
| `--glow-warm` | `rgba(240, 235, 227, 0.6)` | 暖光 |
| `--glow-white` | `rgba(255, 255, 255, 0.1)` | 白光 |
| `--glow-accent` | `rgba(201, 168, 124, 0.3)` | 强调光晕 |
| `--noise-opacity` | `0.03` | 噪点层透明度 |

### 阴影

| Token | 值 |
|-------|-----|
| `--shadow-color` | `rgba(45, 42, 38, 0.06)` |
| `--shadow-xs` | `0 1px 2px var(--shadow-color)` |
| `--shadow-sm` | `0 2px 8px var(--shadow-color)` |
| `--shadow-md` | `0 4px 16px rgba(45, 42, 38, 0.08)` |
| `--shadow-lg` | `0 8px 32px rgba(45, 42, 38, 0.10)` |
| `--shadow-xl` | `0 16px 48px rgba(45, 42, 38, 0.12)` |
| `--shadow-accent` | `0 8px 32px rgba(201, 168, 124, 0.25)` |
| `--shadow-accent-sm` | `0 4px 16px rgba(201, 168, 124, 0.3)` |
| `--shadow-accent-lg` | `0 8px 24px rgba(201, 168, 124, 0.4)` |

### 字体

| Token | 栈 | 用途 |
|-------|-----|------|
| `--font-display` | Playfair Display, Noto Serif SC, Georgia, serif | 标题、品牌 |
| `--font-body` | Source Serif 4, Noto Serif SC, Songti SC, serif | 正文、按钮 |
| `--font-mono` | JetBrains Mono, SF Mono, Monaco, Fira Code, monospace | 技术标签、代码感文案 |

### 字重

| Token | 值 |
|-------|-----|
| `--fw-light` | 300 |
| `--fw-regular` | 400 |
| `--fw-medium` | 500 |
| `--fw-semibold` | 600 |
| `--fw-bold` | 700 |

### 字号

| Token | 值 |
|-------|-----|
| `--fs-xs` | `0.75rem` |
| `--fs-sm` | `0.875rem` |
| `--fs-base` | `1rem` |
| `--fs-md` | `1.125rem` |
| `--fs-lg` | `1.25rem` |
| `--fs-xl` | `1.5rem` |
| `--fs-2xl` | `2rem` |
| `--fs-3xl` | `2.5rem` |
| `--fs-4xl` | `3.5rem` |
| `--fs-5xl` | `clamp(3.25rem, 7vw, 5.5rem)` |

### 行高 / 字距

| Token | 值 | Token | 值 |
|-------|-----|-------|-----|
| `--lh-tight` | 1.15 | `--ls-tight` | `-0.02em` |
| `--lh-snug` | 1.3 | `--ls-normal` | 0 |
| `--lh-normal` | 1.7 | `--ls-wide` | `0.01em` |
| `--lh-relaxed` | 1.8 | `--ls-wider` | `0.05em` |
| | | `--ls-caps` | `0.1em` |

### 圆角

| Token | 值 |
|-------|-----|
| `--radius-xs` | 4px |
| `--radius-sm` | 8px |
| `--radius-md` | 12px |
| `--radius-lg` | 20px |
| `--radius-xl` | 28px |
| `--radius-full` | 9999px（胶囊按钮） |

### 间距

| Token | 值 |
|-------|-----|
| `--space-xs` | 8px |
| `--space-sm` | 16px |
| `--space-md` | 24px |
| `--space-lg` | 48px |
| `--space-xl` | 80px |
| `--space-2xl` | 120px |

### 缓动

| Token | 值 | 用途 |
|-------|-----|------|
| `--ease-out` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | 常规过渡 |
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Hero / 入场 |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | 弹性反馈 |

## 3. 排版规范

| 角色 | 选择器 / 约定 | 说明 |
|------|---------------|------|
| Hero 主标题 | `.hero-title` | Display；桌面 `nowrap`，小屏 `balance` |
| Hero 渐变词 | `.text-gradient` | 琥珀金渐变裁切文字 |
| Hero 副标题 | `.hero-subtitle` | muted 色 |
| Hero 描述 | `.hero-description` | 次文字，可含 `<strong>` |
| 区块标题 | `.section-title` | Display，`clamp(2.25rem, 5vw, 3.5rem)` |
| 区块副标题 | `.section-subtitle` | muted |
| 分割装饰 | `.section-divider` + `.section-divider-icon` | 两侧渐变线 + 钻石图标 |
| 正文 | `body` | `--font-body`，`--text-secondary`，`--fs-md` |
| 等宽标签 | `.tech-item` / `.mono` | `--font-mono` |

## 4. 组件清单

### Button

| 项 | 内容 |
|----|------|
| 用途 | 主 CTA / 次 CTA |
| 变体 | `primary`（实心渐变）、`outline`（描边） |
| 关键 class | `.btn.btn-primary` / `.btn.btn-outline-light`；尺寸常加 `.btn-lg` |
| 状态 | default；hover：上移 `translateY(-3px) scale(1.02)`、阴影增强；primary 的 `::before` 必须在文字下方（`isolation` + `z-index: -1`） |
| 规范 | 两变体同用 `1.5px` 边框盒模型，保证并排等高 |

### SectionHeader

| 项 | 内容 |
|----|------|
| 用途 | 各区块标题组 |
| 变体 | 有/无 `.section-divider` |
| 关键 class | `.section-title`、`.section-subtitle`、可选 `.section-divider` |
| 状态 | 静态 |

### ServiceCard

| 项 | 内容 |
|----|------|
| 用途 | 服务能力展示 |
| 关键 class | `.service-card`、`.service-icon` |
| 状态 | hover：描边强调、轻微抬升、底部/侧向装饰线展开、图标略放大 |

### ProductCard

| 项 | 内容 |
|----|------|
| 用途 | 产品矩阵 |
| 关键 class | `.product-card`、`.product-image`、`.product-content` |
| 状态 | hover：抬升与光斑位移 |

### StepCard

| 项 | 内容 |
|----|------|
| 用途 | 会员入会步骤 |
| 关键 class | `.step-card`、`.step-header`、`.step-title`、`.step-content` |
| 状态 | hover：左边强调条展开、右移抬升 |

### StatItem

| 项 | 内容 |
|----|------|
| 用途 | 关于区数据 |
| 关键 class | `.stat-item` |
| 状态 | 静态（数字 `h4` + 标签 `p`） |

### TechItem

| 项 | 内容 |
|----|------|
| 用途 | 技术关键词网格 |
| 关键 class | `.tech-item`（等宽） |
| 状态 | hover：边框/背景强调 |

### Navbar

| 项 | 内容 |
|----|------|
| 用途 | 固定顶栏 |
| 关键 class | `.navbar`、`.navbar-brand`、`.nav-link` |
| 状态 | 毛玻璃 overlay；链接 hover 变强调色；Bootstrap collapse 移动端 |

### Hero

| 项 | 内容 |
|----|------|
| 用途 | 首屏 |
| 关键 class | `.hero-section`、装饰层、`.hero-content`、`.hero-buttons` |
| 状态 | 入场动画 stagger；按钮组列向对齐、等宽（约 300px） |

### SectionShell

| 项 | 内容 |
|----|------|
| 用途 | 带 `id` 的 `<section>` 壳 |
| 关键 class | `section` + 可选 `py-5` / 区块特有 glow |
| 状态 | 奇偶背景交替（`:nth-child(even)` → secondary） |

### Footer

| 项 | 内容 |
|----|------|
| 用途 | 备案与社交 |
| 关键 class | `footer`、`.social-links` |
| 状态 | 社交图标 hover：渐变填充、旋转抬升 |

## 5. 布局与断点

- 栅格：Bootstrap `container` + `row` / `col-*`。
- Section 默认垂直 padding：`--space-2xl`（见 `_components.css` 中 `section`）。
- Hero 按钮组：列布局，`width: min(300px, 100%)`，子项 `width: 100%`。

| 断点 | 行为摘要 |
|------|----------|
| ≤1024px | section padding → `--space-xl` |
| ≤768px | section → `--space-lg`；标题缩小；tech 两列 |
| ≤576px | Hero 非全高；标题 `--fs-2xl` + `balance`；卡片内边距收紧 |

About 统计：`.about-content` 为容器查询根；`.stat-item` 字号/间距用 `cqi` 随卡片宽度缩放，保持三列不溢出。

## 6. 动效

| 名称 | 说明 |
|------|------|
| `fadeInUp` | Hero 与区块入场；配合 `--ease-out-expo` |
| `fadeIn` | 导航链接 stagger |
| `float` / `floatReverse` / `pulse` | Hero 装饰 |
| `.animate-on-scroll` → `.is-visible` | IntersectionObserver 滚动显现（服务/产品/步骤卡等） |
| 按钮 hover | 位移 + 阴影；primary 遮罩 opacity；outline 横向填充 |

过渡时长常见 `0.3s` / `0.4s`，缓动优先 token。

## 7. 无障碍与内容

- 主按钮文字使用 `--text-inverse`，hover 保持可读（遮罩不得盖住文字）。
- 图标社交链接保留 `title`；模态关闭按钮保留 `aria-label`。
- 外链使用 `target="_blank"`（知识库、备案、社交等）。
- 装饰性几何与背景 glow 不承载信息，不依赖其传达内容。

## 8. 使用约定

1. 新 UI 必须使用本文件 Token（CSS 变量），禁止新增硬编码色值。
2. 可复用界面通过 `src/components` 的 `render*` 工厂输出，主站与 Design System Showcase 共用。
3. 内容与结构分离：文案进 `src/data/*`，不在多个 HTML 副本中复制。
4. Showcase 页（`/design-system.html`）为视觉规范展柜，不进入主导航。
5. 历史内联色仅允许存在于受信任的 HTML 片段迁移完成前；新代码不得新增。
