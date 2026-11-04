# AI之道 Design System

设计语言对齐 [Anthropic 设计系统](./anthropic-design-system.md)：**暖白纸感底色 + 无衬线标题 + 衬线正文 + 零阴影层级**。

本文件是规格书，`src/styles/` 是它的实现。两者不一致时以本文件为准。

## 0. 打包与加载

全站只认一个样式枢纽：`ds-core.css`。页面按需再挂一张皮肤，不再有并行的 `styles.css` / `vendor.css` 公共入口。

`ds-core` 内部顺序：Bootstrap 已用子集 → `_variables.css` → `ds-themes.css` → `_base.css` → `_components.css` → `_animations.css` → `ds/product-shell.css`。Bootstrap 在前，设计系统规则覆盖其视觉。

| 页面 | 样式表 |
|---|---|
| 首页 | 字体 + `ds-core` + `home`（引入共享 `spotlight-visuals`） |
| 产品落地页 | 字体 + `ds-core` +（可选 `product-chrome`）+ `*-landing` |
| Chrono Bee 隐私 / 支持 | 字体 + `ds-core` |
| Design System Showcase | 字体 + `ds-core` + `showcase`（引入共享 `spotlight-visuals`） |

皮肤在 `src/styles/ds/skins/`。皮肤只写页面布局和页面独有模块，不另起一套按钮、色板或字号。产品落地页的主栏用 Bootstrap `row` / `col-*`；组件内部微布局可以继续用 flex / CSS grid。次级 CTA 用 `.btn-outline-light`，不要用 `.btn-secondary`（它对应三级按钮）。

---

## 1. 品牌与气质

关键词：**克制、温暖、可读**。

四条决策定义了整套视觉：

1. **纸感底色 + 墨黑文字**。主背景 `#f9f8f2`（ivory-medium），文字 `#141413`（非纯黑）。浅色页面采用截图暖白，次级分区用纯白 `#ffffff`；文字和描边保持暖中性色。
2. **无衬线做标题，衬线做正文**。标题 Inter，正文 Source Serif 4。正文用衬线体是刻意的：它让页面读起来像出版物而不是 SaaS 控制台。中文排印只认这三套角色（Sans / Serif / Mono），详见 §4.1。
3. **等宽体只做元数据**。JetBrains Mono 仅用于标签、日期、技术关键词，常配 `uppercase`。
4. **零阴影**。层级完全由「暖中性背景色差 + 1px 半透明描边」表达，不使用 `box-shadow`、不使用渐变填充。

---

## 2. Token 架构

三层，**组件只允许消费第二层和第三层**：

```
L1 原语              L2 语义（主题作用域）        L3 组件契约
--swatch-*      →    --background / --text   →   --btn-bg / --btn-text
                     --border / --card
--size-*        →    --space-* / --gap-*
                     --section-*
                     --fs-* / --lh-* / --ls-*
```

规则：

- **组件 CSS 不得直接引用 `--swatch-*`**。要换肤，改的是 L2 而不是组件。
- **L2 颜色 token 全部定义在主题类里**，`:root` 只放与主题无关的量（字体栈、字号、间距、圆角、缓动）。
- **组件变体只重指 L3 变量**，不重写视觉属性。

---

## 3. 色彩

### 3.1 L1 原语色板（`--swatch-*`）

**Slate（深中性）**

| Token | 值 | 用途 |
|---|---|---|
| `--swatch-slate-dark` | `#141413` | 深色底、浅色主题文字 |
| `--swatch-slate-medium` | `#3d3d3a` | 深色主题次级表面 |
| `--swatch-slate-light` | `#5e5d59` | 深色主题次级表面 hover |
| `--swatch-slate-a10` | `rgba(20,20,19,.10)` | 浅色主题描边 |
| `--swatch-slate-a20` | `rgba(20,20,19,.20)` | 浅色主题描边 hover |

**Ivory（浅中性）**

| Token | 值 | 用途 |
|---|---|---|
| `--swatch-ivory-light` | `#faf9f5` | 深色主题文字、卡片层级用浅阶 |
| `--swatch-ivory-medium` | `#f9f8f2` | 页面底 |
| `--swatch-ivory-dark` | `#e8e6dc` | 保留的浅中性色阶 |
| `--swatch-ivory-a10` | `rgba(250,249,245,.10)` | 深色主题描边 |
| `--swatch-ivory-a20` | `rgba(250,249,245,.20)` | 深色主题描边 hover |

**Cloud（灰中性）**

| Token | 值 | 用途 |
|---|---|---|
| `--swatch-cloud-light` | `#d1cfc5` | 表面 hover、分隔线 |
| `--swatch-cloud-medium` | `#b0aea5` | 弱化文字 |
| `--swatch-cloud-dark` | `#87867f` | 弱化文字（深底） |

**强调与暖色**

| Token | 值 | 用途 |
|---|---|---|
| `--swatch-clay` | `#d97757` | 品牌主色（陶土橙） |
| `--swatch-accent` | `#c6613f` | 强调色，clay 的深调 |
| `--swatch-kraft` | `#d4a27f` | 牛皮纸棕 |
| `--swatch-oat` | `#e3dacc` | 燕麦（tinted 主题底） |
| `--swatch-manilla` | `#ebdbbc` | 马尼拉黄 |

**辅助色（分类标识用，不承载 UI 语义）**

`--swatch-cactus` `#bcd1ca` · `--swatch-olive` `#788c5d` · `--swatch-sky` `#6a9bcc` · `--swatch-coral` `#ebcece` · `--swatch-fig` `#c46686` · `--swatch-heather` `#cbcadb`

### 3.2 L2 语义层

每个主题类必须定义全部 12 个表面/文字 token + 18 个按钮 token：

```css
/* 表面 */
--background            /* 区块底 */
--surface               /* 次级表面、交替区块 */
--surface-hover
--card                  /* 卡片实底 */
--card-faded            /* 卡片半透明底 */
--card-faded-hover

/* 文字 */
--text
--text-muted

/* 描边 */
--border
--border-hover

/* 链接 */
--link
--link-hover

/* 按钮 3 级 × (bg/border/text) × (默认/hover) */
--button-{primary|secondary|tertiary}-{bg|border|text}
--button-{primary|secondary|tertiary}-{bg|border|text}-hover
```

### 3.3 四个主题类

挂在 `<body>` 或任意容器上即可整段换肤。

| 类名 | background | text | card | 用途 |
|---|---|---|---|---|
| `.theme-light` | ivory-medium | slate-dark | white | 默认（`--surface` → white；`--surface-hover` → cloud-light） |
| `.theme-dark` | slate-dark | ivory-light | slate-medium | 反转深色区块；官网 `#about` 已挂 |
| `.theme-tinted` | oat | slate-dark | ivory-light | 暖色调区块（次级表面用半透明黑） |
| `.theme-clay` | clay | ivory-light | ivory-a10 | 品牌色强调区块 |

按钮语义在浅色主题下：

| 层级 | bg | border | text | hover |
|---|---|---|---|---|
| primary | slate-dark | slate-dark | ivory-light | bg / border → slate-medium |
| secondary | transparent | slate-dark | slate-dark | 反转填充 slate-dark / ivory-light |
| tertiary | transparent | `--border` | `--text` | 仅 border → `--text` |

深色主题镜像互换（primary 变 ivory 底 + slate 文字）。

> **修正 Anthropic 的一处缺陷**：参考站点 4 个主题的 `link--text` 都硬写成 `slate-dark`，深色主题下裸链接对比度不足。本系统的 `--link` 一律跟随 `--text`，`--link-hover` 用 `--swatch-clay`（浅底）/ `--swatch-kraft`（深底）。

---

## 4. 排印

中文排印**只保留三套字体角色**（Sans / Serif / Mono）。系统中文字体仅作栈内兜底；不允许再为中文引入第四套网字或自托管展示体（楷体、书法体、额外黑体/宋体角色等）。拉丁文沿用同一三栈，不另立角色。

### 4.1 字体栈（中文唯一许可）

| 角色 | Token | 主字体 | CJK 伴生 | 典型用途 |
|---|---|---|---|---|
| **Sans** | `--font-sans` | Inter | Noto Sans SC / TC | 顶栏品牌、语言切换、区块标题、按钮、导航、统计数字 |
| **Serif** | `--font-serif` | Source Serif 4 | Noto Serif SC / TC | 正文、说明段落、Hero 副标/描述、使命愿景（默认 body） |
| **Mono** | `--font-mono` | JetBrains Mono | （拉丁为主） | 「CHRONO BEE」、时间轴与元数据标签、FAQ 眉标、技术词条 |

栈定义（简中 / `en`）：

```css
--font-sans: 'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
--font-serif: 'Source Serif 4', 'Noto Serif SC', 'Songti SC', Georgia, serif;
--font-mono: 'JetBrains Mono', 'SF Mono', Monaco, 'Fira Code', monospace;
```

对应 Anthropic 自研 Sans / Serif / Mono 的可获取替代：Inter 为中性 grotesque；Source Serif 4 为过渡期衬线；JetBrains Mono 即参照站所用等宽体。系统中文字体（PingFang / Songti / Microsoft YaHei 等）**仅作栈内兜底**，不算第四角色。

**中文硬约束**

- 中文页面只通过上述三个 token 声明字体，禁止为中文组件写死其它 `font-family`。
- 已移除：Playfair Display、LXGW WenKai（霞鹜文楷）、`--font-quote`。
- 新增中文字库必须先改本文件 §4.1，再改 `src/i18n/fonts.js` 与 CSS — 不得绕过文档新增。

字重：`--fw-regular` 400 / `--fw-medium` 500 / `--fw-semibold` 600 / `--fw-bold` 700。

### 4.2 三族字号

字号按**角色**分族，不用通用 t-shirt 尺码。小字号固定，大字号 `clamp()` 流式。

**Display（标题，`--font-sans`）**

| Token | 映射 | 实际范围 |
|---|---|---|
| `--fs-display-xxl` | `--size-4-5` | 44 → 72px |
| `--fs-display-xl` | `--size-4` | 40 → 64px |
| `--fs-display-l` | `--size-3` | 36 → 48px |
| `--fs-display-m` | `--size-2` | 28 → 32px |
| `--fs-display-s` | `1.5rem` | 24px |
| `--fs-display-xs` | `1.25rem` | 20px |

**Paragraph（正文，`--font-serif`）**

| Token | 值 | px |
|---|---|---|
| `--fs-para-l` | `1.5rem` | 24 |
| `--fs-para-m` | `1.25rem` | 20 ← body 默认 |
| `--fs-para-s` | `1.125rem` | 18 |
| `--fs-para-xs` | `1rem` | 16 |

**Detail（UI 文字，`--font-sans`）**

| Token | 值 | px |
|---|---|---|
| `--fs-detail-xl` / `-l` / `-m` / `-s` / `-xs` | 1.25 / 1.125 / 1 / .875 / .75 rem | 20 / 18 / 16 / 14 / 12 |

**Mono**：`--fs-mono` = `1.125rem`（18px）；小号元数据用 `--fs-detail-xs`。

### 4.3 行高与字距

| Token | 值 | 用于 |
|---|---|---|
| `--lh-flat` | 1 | 按钮 |
| `--lh-tight` | 1.1 | display xxl / xl / l / m |
| `--lh-snug` | 1.3 | display s / xs、detail s / xs |
| `--lh-normal` | 1.4 | paragraph、detail m 以上 |
| `--lh-loose` | 1.5 | mono、长正文 |

| Token | 值 | 用于 |
|---|---|---|
| `--ls-none` | 0 | 默认 |
| `--ls-tight` | `-.005em` | 按钮 |
| `--ls-tighter` | `-.02em` | 特大标题 |
| `--ls-caps` | `.08em` | uppercase 元数据 |

### 4.4 排印工具类

工具类**先声明 `--text-style-*` 契约再消费**，父级可以只覆写单项而不破坏其余规则：

```css
.u-display-l {
  --text-style-font: var(--font-sans);
  --text-style-size: var(--fs-display-l);
  --text-style-weight: var(--fw-bold);
  --text-style-lh: var(--lh-tight);
  --text-style-ls: var(--ls-none);

  font-family: var(--text-style-font);
  font-size: var(--text-style-size);
  font-weight: var(--text-style-weight);
  line-height: var(--text-style-lh);
  letter-spacing: var(--text-style-ls);
  text-wrap: balance;
}
```

| 类名 | 字体 | 字重 | 行高 | 断行 |
|---|---|---|---|---|
| `.u-display-xxl` / `-xl` / `-l` | sans | 700 | 1.1 | balance |
| `.u-display-m` / `-s` | sans | 600 | 1.1 / 1.3 | balance |
| `.u-display-xs` | sans | 700 | 1.3 | balance |
| `.u-para-l` / `-m` / `-s` / `-xs` | serif | 400 | 1.4 | pretty |
| `.u-detail-l` / `-m` | sans | 400 | 1.4 | pretty |
| `.u-detail-s` / `-xs` | sans | 400 | 1.3 | pretty |
| `.u-mono` | mono | 400 | 1.5 | — |

修饰类：`.u-font-{sans,serif,mono}`、`.u-caps`（uppercase + `--ls-caps`）、`.u-balance` / `.u-pretty`、`.u-muted`。

**硬约定**：标题一律 `text-wrap: balance`，正文一律 `text-wrap: pretty`。

### 4.5 中文排印修正

§4.3 那组行高与字距是**拉丁文的度量**，直接套在汉字上有两处不对。修正挂在 `:lang(zh)` 上（同时匹配 `zh-CN` 与 `zh-TW`），只覆写 token、不碰任何组件 CSS：

```css
:lang(zh) {
  --lh-tight: 1.25;   /* ← 1.1  */
  --lh-snug: 1.45;    /* ← 1.3  */
  --lh-normal: 1.65;  /* ← 1.4  */
  --lh-loose: 1.8;    /* ← 1.5  */

  --ls-tight: 0;      /* ← -.005em */
  --ls-tighter: 0;    /* ← -.02em  */

  --measure-title: 14em;   /* ← 24ch；ch≈半角，汉字测字宽用 em */
  --measure-body: 36em;    /* ← 70ch */
  --measure-hero: 36em;    /* ← 40ch */

  text-spacing-trim: trim-start; /* 压全角标点空白 */
  text-autospace: normal;        /* 中西文边界自动窄空格 */
  line-break: strict;
}
```

理由：

1. **负字距会让汉字相撞。** 拉丁字母之间有可观的侧边距，收紧 2% 是收益；汉字在 em 方框里已是满格排布，侧边距极小，再收就是笔画重叠，遇到 `、。「」` 这类标点尤其明显。
2. **中文需要更松的行高。** 小写拉丁字母只占 x-height，行间视觉留白远大于行高数值；汉字撑满字身，同样的 1.4 看起来密得多。中文正文舒适区在 1.6–1.8。
3. **手工半角空格与 `text-autospace` 叠宽。** 中文文案禁止在汉字与拉丁/数字之间手插空格；由浏览器插入窄空格。断言见 `src/i18n/cjk-autospace-copy.test.js`。

> `--ls-caps`（`.08em`，用于 uppercase 元数据）**不覆写**。正字距用在中文上是合法的疏排手法，不会造成重叠。

**实现约束**：`:lang(zh)` 与 `:root` 特异性相同（都是 `0,1,0`），所以**必须声明在定义 `--lh-*` 的 `:root` 之后**，否则会被覆盖。`src/styles/product-tokens.test.js` 守护这一点：它先把 `ds-core.css` 的 `@import` 按声明位置展开，还原成浏览器实际收到的层叠顺序，再断言两件事——`:lang(zh)` 出现在设置 `--lh-tight` 的 `:root` 之后；且**其后不再有任何 `:root` 重新声明 `:lang(zh)` 覆写过的 token**。第二条是后补的：只锚一个 `--lh-*` 挡不住 `--measure-*`，它就被后面的 `:root` 重置回过 `24ch` / `70ch`。上面那组具体数值（`--ls-tight: 0`、`--lh-tight: 1.25`、`--measure-body: 36em` 等）同样由该文件断言。

### 4.6 繁体字形

`Noto Sans/Serif SC` 覆盖繁体字的码位，但字形采用简体地区规范（`骨`、`次`、`肉` 等字 SC/TC 写法不同），用在繁体内容上台港读者能看出来。

`zh-TW` 页面单独加载 TC 字族并覆写字体栈：

```css
html[lang="zh-TW"] {
  --font-sans: 'Inter', 'Noto Sans TC', …, 'PingFang TC', 'Microsoft JhengHei', sans-serif;
  --font-serif: 'Source Serif 4', 'Noto Serif TC', 'Songti TC', Georgia, serif;
}
```

字族的选择由 `src/i18n/fonts.js` 统一收口（原先 7 处硬编码的 Google Fonts 链接）：

| Locale | CJK 字族 | 说明 |
|---|---|---|
| `zh-CN` | Noto Sans SC + Noto Serif SC | |
| `zh-TW` | Noto Sans TC + Noto Serif TC | 不加载 SC |
| `en` | Noto Sans SC + Noto Serif SC | 页脚 ICP 备案号是中文监管原文，需要 CJK 兜底 |

拉丁与等宽部分（Inter / Source Serif 4 / JetBrains Mono）三语共用。

> Google Fonts 按 `unicode-range` 把 CJK 切成上百个分包，未用到的分块不会下载——这是 CJK 网络字体可用的**唯一前提**。四个静态 HTML 是手写的（进不了 JS 管道），与 `fontsHref()` 的一致性由 `src/i18n/fonts.test.js` 守护。

### 4.7 Hero / 关于区引文

`.hero-subtitle`、`.hero-description` 用 `--font-serif` + `--fs-para-m`。  
`.about-content p`（使命 / 愿景）用 `--font-serif` + `--fs-para-xs` + `--text`（字重 `--fw-medium`，在 `#about.theme-dark` 上提高对比，不放大字号）。  
卡片描述（`.service-card p`、`.product-content p`）用 `--font-serif` + `--fs-para-xs` + `--text-muted`。  
`.tech-item` 保持 `--fs-detail-s`，字重 `--fw-semibold`。

---

## 5. 尺寸与间距

### 5.1 流式插值区间

**所有 `clamp()` 统一在视口 375px → 1600px 之间插值。** 这条约定让字号与间距同步缩放，版式比例在任意宽度都成立，也是能砍掉大部分媒体查询的原因。

公式：

```
--size-N: clamp(MIN, (MIN − 375/16 × R)rem + (R × 100)vw, N rem)
其中 R = (N − MIN) / (1600 − 375) × 16
```

### 5.2 尺寸原语

固定档（≤ 1.5rem 不缩放）：`--size-0`、`--size-0-125`、`--size-0-25`、`--size-0-5`、`--size-0-75`、`--size-1`、`--size-1-25`、`--size-1-5`

流式档：

| Token | 最小 → 最大 |
|---|---|
| `--size-2` | 28 → 32px |
| `--size-2-5` | 32 → 40px |
| `--size-3` | 36 → 48px |
| `--size-4` | 40 → 64px |
| `--size-4-5` | 44 → 72px |
| `--size-5` | 48 → 80px |
| `--size-6` | 56 → 96px |
| `--size-8` | 72 → 128px |
| `--size-10` | 88 → 160px |
| `--size-12` | 96 → 192px |
| `--size-14` | 112 → 224px |

### 5.3 间距阶梯

| Token | 映射 | 实际 |
|---|---|---|
| `--space-1` | `.25rem` | 4px |
| `--space-2` | `.5rem` | 8px |
| `--space-3` | `.75rem` | 12px |
| `--space-4` | `1rem` | 16px |
| `--space-5` | `1.5rem` | 24px |
| `--space-6` | `--size-2` | 28→32px |
| `--space-7` | `--size-2-5` | 32→40px |
| `--space-8` | `--size-3` | 36→48px |
| `--space-9` | `--size-4` | 40→64px |
| `--space-10` | `--size-5` | 48→80px |
| `--space-11` | `--size-6` | 56→96px |
| `--space-12` | `--size-10` | 88→160px |

**Gap 语义**（组件内间距只允许用这 5 档）：

| Token | 映射 | 实际 |
|---|---|---|
| `--gap-xs` | `--space-2` | 8px |
| `--gap-s` | `--space-4` | 16px |
| `--gap-m` | `--space-5` | 24px |
| `--gap-l` | `--space-8` | 36→48px |
| `--gap-xl` | `--space-9` | 40→64px |

**Section 节奏**（区块垂直留白）：

| Token | 映射 | 实际 |
|---|---|---|
| `--section-xs` | `--size-2` | 28→32px |
| `--section-sm` | `--size-4` | 40→64px |
| `--section-md` | `--size-6` | 56→96px |
| `--section-main` | `--size-10` | 88→160px ← 默认 |
| `--section-lg` | `--size-14` | 112→224px |
| `--section-top` | `--size-12` | 96→192px（首屏顶部避让） |

---

## 6. 布局与断点

栅格沿用 Bootstrap 5 的 `container` / `row` / `col-*`，不自造 12 列系统。设计系统只约定容器边距与内容宽度：

| Token | 值 | 说明 |
|---|---|---|
| `--site-margin` | `clamp(2rem, …, 5rem)` | 32 → 80px，与 size 同区间 |
| `--measure-title` | `24ch`（中文 `14em`） | 标题最佳阅读宽度 |
| `--measure-body` | `70ch`（中文 `36em`） | 正文最佳阅读宽度 |
| `--measure-hero` | `40ch`（中文 `36em`） | Hero 描述测字宽 |

`section` 默认 `padding: var(--section-md) 0`，背景取 `var(--background)`，`:nth-child(even)` 取 `var(--surface)`。区块标题用扁平的 `.section-header`（不再套 Bootstrap `col`/`mb-5`）。

断点（沿用 Bootstrap 语义）：

| 断点 | 保留的用途 |
|---|---|
| ≤991.98px | 导航折叠、语言切换器换位 |
| ≤767.98px | 多列网格降列、Hero 按钮转纵向、Spotlight 单列 |
| ≤575.98px | Hero 取消全高、技术标签两列 |

> 流式尺寸接管了字号与间距缩放，**媒体查询里不再出现 `font-size` 覆写**。断点只负责真正的布局重排。

---

## 7. 形状、描边、焦点

| Token | 值 | 用途 |
|---|---|---|
| `--border-w` | `1px` | 全站唯一描边宽度 |
| `--radius-sm` | `.25rem` | 小色块、标签 |
| `--radius-md` | `.5rem` | 按钮、输入框、技术标签 |
| `--radius-lg` | `1rem` | 卡片、媒体容器、模态框 |
| `--radius-round` | `100vw` | 圆形 / 胶囊 |
| `--focus-w` | `.125rem` | 焦点环宽度 |
| `--focus-offset` | `.25rem` | 焦点环外偏移 |

**阴影 token 已全部删除。** 需要表达「浮起」时用 `--card` → `--surface` 的背景色差，或 `--border` → `--border-hover` 的描边加深。

---

## 8. 组件

### Button

一个基础类 + 变体只重指变量。这是整套系统里最重要的模式。

```css
.btn {
  display: inline-flex;
  min-height: 2.25rem;                       /* 36px */
  padding: var(--space-2) var(--space-4);     /* 8px 16px */
  gap: var(--gap-xs);
  border: var(--border-w) solid var(--btn-border);
  border-radius: var(--radius-md);
  background: var(--btn-bg);
  color: var(--btn-text);
  font-family: var(--font-sans);
  font-size: var(--fs-detail-m);
  line-height: var(--lh-flat);
  letter-spacing: var(--ls-tight);
  transition: background-color var(--dur-base) var(--ease),
              border-color var(--dur-base) var(--ease),
              color var(--dur-base) var(--ease);

  /* 默认取 primary */
  --btn-bg: var(--button-primary-bg);
  --btn-border: var(--button-primary-border);
  --btn-text: var(--button-primary-text);
  --btn-bg-hover: var(--button-primary-bg-hover);
  --btn-border-hover: var(--button-primary-border-hover);
  --btn-text-hover: var(--button-primary-text-hover);
}

.btn:hover {
  background: var(--btn-bg-hover);
  border-color: var(--btn-border-hover);
  color: var(--btn-text-hover);
}

/* 变体：只有 6 行变量重指，零视觉属性 */
.btn-outline-light {
  --btn-bg: var(--button-secondary-bg);
  --btn-border: var(--button-secondary-border);
  /* …其余 4 行 */
}
```

| 项 | 内容 |
|---|---|
| 变体 | `.btn-primary`（实心）、`.btn-outline-light`（描边）、`.btn-tertiary`（弱描边） |
| 尺寸 | `.btn-lg` 加大内距与字号，**不改**圆角与描边宽度 |
| 状态 | hover 只换颜色，**无位移、无缩放、无阴影** |
| 等高保证 | 所有变体的 `border-width` 与 `padding` 都来自 `.btn` 基础类，并排必然等高 |
| 类名兼容 | 保留 Bootstrap 的 `.btn-primary` / `.btn-outline-light` 类名，`renderButton` 无需改动 |

> 旧实现里 primary 用 `::before` 渐变遮罩做 hover，需要 `isolation` + `z-index: -1` 才不盖住文字。新实现直接换 `background-color`，**遮罩层已删除，这个坑从结构上消失**。

### Card（service / product / step / about 共用底座）

```css
.card-base {
  padding: var(--space-5); /* 服务 / 产品内容区；about 仍用 --space-8 */
  border: var(--border-w) solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--card);
  color: var(--text);
  transition: background-color var(--dur-base) var(--ease),
              border-color var(--dur-base) var(--ease);
}
.card-base:hover {
  border-color: var(--border-hover);
}
```

| 组件 | 差异 |
|---|---|
| `.service-card` | 居中；内边距 `--space-5`；图标 / 标题间距收紧；网格 `row g-3`；图标为 `--radius-round` 实色块 |
| `.product-card` | 图区 `--surface` 实底、`min-height: 7rem`、内外边距 `--space-5`；列表行更紧；网格 `row g-3` |
| `.step-card` | 会员四步从左到右横排（4 → 2 → 1 列）；卡顶 Mono 序号 `01`…（`--fs-display-xs` + `--accent-strong`）；无「第 N 步」标题；二维码步骤文案与图直接落在 `.step-content` |
| `.about-content` | 容器查询根（`container-type: inline-size`），统计数字用 `cqi` 缩放；官网挂在 `#about.theme-dark` |
| `.tech-item` | `--radius-md`、`--font-mono`、`--fw-semibold`；hover 换 `--card-faded-hover` |

### SectionHeader

`.section-title`（`.u-display-l` 语义）+ 可选 `.section-divider`（改为单条 `--border` 细线，删除原渐变 + 钻石图标）+ `.section-subtitle`（`.u-para-m` + `--text-muted`）。

### Navbar

| 项 | 内容 |
|---|---|
| 高度 | `--nav-height` `4.25rem` |
| 背景 | `var(--background)` **实底**，底部 `--border` 细线。原毛玻璃 `backdrop-filter` 已删除 |
| 品牌 | `--font-sans`、`--fw-bold`、`--fs-display-xs` |
| 链接 | `--font-sans`、`--fs-detail-m`、hover 换 `--link-hover` 并加下划线 |
| API | `renderNavbar({ brand, brandHref, links, langSwitcherHtml })`，`links` 可含 `children` 下拉 |

### Hero

| 项 | 内容 |
|---|---|
| 结构 | `.hero-section` > `.hero-content` > 标题 / 副标题 / 描述 / 按钮组 |
| 标题 | `.hero-title` 用 `--fs-display-xxl`、`--font-sans`、700、`--ls-tighter` |
| 强调词 | `.text-gradient` **类名保留**（i18n 文案与测试引用），但已改为扁平 `--swatch-clay` 实色，不再是渐变裁切 |
| 副标 / 描述 | `--font-serif`、`--fs-para-m`（见 §4.7） |
| 已删除 | 浮动几何装饰（圆 / 三角 / 点阵 / 斜线）、径向 glow、SVG 噪点层 |

### LangSwitcher / Footer / Modal / ChronoBeeSpotlight

| 组件 | 关键变化 |
|---|---|
| `.lang-switcher` | 保持 `\|` 分隔的文本式切换；字体转 `--font-sans` |
| `footer` | 背景 `--surface`；社交图标改 `--border` 描边圆 + hover 换 `--surface-hover`，删除渐变填充与旋转 |
| `.modal-content` | 纸卡片：`--radius-lg` + `--border`；无底栏关闭，仅右上 `btn-close`；二维码框与步骤卡同语汇 |
| `.chronobee-spotlight` | 色带段落改用 `--swatch-*` 实色；hover 只换背景与描边，删除位移与 glow |

---

## 9. 动效

| Token | 值 | 用途 |
|---|---|---|
| `--dur-fast` | `.1s` | 微反馈 |
| `--dur-base` | `.2s` | 颜色 / 描边（默认） |
| `--dur-slow` | `.3s` | 复合过渡 |
| `--dur-nav` | `.4s` | 导航开合 |
| `--dur-reveal` | `.8s` | 滚动进场 |
| `--ease` | `ease` | 颜色类过渡 |
| `--ease-out-expo` | `cubic-bezier(.16, 1, .3, 1)` | 进场（opacity + transform） |
| `--ease-out-quart` | `cubic-bezier(.165, .84, .44, 1)` | 复合过渡 |
| `--ease-in-out-quart` | `cubic-bezier(.77, 0, .175, 1)` | 导航菜单 |

**只动 `opacity` 与 `transform`**，不动 `width` / `height` / `top`。

保留的动画：`fadeInUp`（Hero stagger）、`fadeIn`（导航链接 stagger）、`.animate-on-scroll` → `.is-visible`（IntersectionObserver）。

**已删除**：`float` / `floatReverse` / `pulse`（浮动装饰的关键帧）、按钮 hover 位移、卡片 hover 位移与缩放。

首页13张作品卡片均使用原创DOM/SVG剧情，每片为12秒共同时间线，围绕实际功能表现“问题→动作→结果”。4幕三语字幕数据仍在DOM中保留，首页不显示独立旁白栏；各片ARIA剧情摘要保留。保留整卡导航和原正文，首次进入视口从开场播放，之后循环；hover/focus保留进度。三张原样片表现刘海速记与本机保存、传球偏好与团队接应、提炼规则后从受阻点改道。其余十张分别表现样板复用、机械动作与拆解、Git关系与文件变更、计时归档、审阅后整理、失败测试到验证、提示词改稿、社区连接、知识迁移和交流答疑。不同产品各自绘景，不将自动示意当作真实操作。

作品区不显示暂停/播放按钮或控制区占位，全部13片进入视口后自动循环；离屏和隐藏页面暂停。reduce立即取消动画，展示完整静态成果；无JS或动画API时同样可读。播放器保留可选控制接口。SVG动作锚点由各场景明确坐标系，运动层收束后复位、环境层连续，不移动整张卡片。新增十片共用frame/sequence，仅共享外壳、12秒时钟及字幕窗口，场景与因果独立。无story copy的组件调用（含Showcase）保留旧共享静态图形。当前控制区决定见 [移除按钮spec](./wukong-code-project/specs/2026-11-04-home-motion-control-removal-design.md)；[完整剧情spec](./wukong-code-project/specs/2026-11-03-1934-home-story-catalog-design.md) 与 [验收记录](./wukong-code-project/qa/home-story-catalog/README.md)、原 [三张样片精修](./wukong-code-project/specs/2026-11-03-1609-home-story-polish-design.md)作为历史依据。

首页全部13张作品卡片沿用用户认可的Motion Prompt宽屏样板：`border-box` 2.18:1视觉外框、24px卡片内边距、8px画内留白、12px等宽分类小字与8px分类下距，语言行高沿用本站token。各端上图下文，原图文gap与卡间gap保留。首页皮肤隐藏产品角标、剧情示意及独立字幕/分隔线，并释放其占用的布局行；动画内部的比分、控件、材料、规则和功能文字保留。Qnoto、Block Hoops、盘古各自补首页限定的场景容纳规则。Showcase及共享基础仍使用3:2静态图形。当前决定见 [统一宽屏spec](./wukong-code-project/specs/2026-11-04-1021-home-card-wide-unification-design.md)；[3:2尺寸验收](./wukong-code-project/qa/home-visual-three-two/README.md)及[16:9验收](./wukong-code-project/qa/home-visual-ratio/README.md)作为阶段历史保留。

**降级**：全部进场动画包在 `@media (prefers-reduced-motion: no-preference)` 内；`reduce` 下动画时长归零。

---

## 10. 无障碍

- 焦点可见：交互元素 `:focus-visible` 用 `outline: var(--focus-w) solid var(--text)` + `--focus-offset`，不得 `outline: none`。
- `--link` 跟随 `--text`，禁止在深色主题下沿用浅色主题的链接色。

**实测对比度**（WCAG 2.1 相对亮度，非估算）：

| 主题 | `--text` / `--background` | `--text-muted` / `--background` |
|---|---|---|
| `.theme-light` | 17.33:1 | 6.20:1 |
| `.theme-dark` | 17.5:1 | 11.8:1 |
| `.theme-tinted` | 13.3:1 | 4.8:1 |
| `.theme-clay` | 5.9:1 | 同 `--text` |

两条由实测推出的硬约束：

- **`.theme-clay` 只有 AA（5.9:1），不得承载长正文**，且饱和底上不设弱化文字层级（`slate-medium` 在 clay 上仅 3.5:1）。链接 hover 靠下划线而非换色。
- **`--swatch-cloud-dark` / `cloud-medium` 不得用于小字号文字**。`cloud-dark` 在 ivory 底上只有 3.5:1。它们只用于分隔线与装饰。参照系统把 `cloud-medium` 用作 `text-agate`，直接照搬会不可读。
- `--accent-strong`（`#c6613f`）在 `#f9f8f2` 底上为 3.81:1，**仅可用于大字号**（≥ 24px 或 ≥ 19px 粗体），如 Hero 的 `.text-gradient` 强调词。`--accent`（clay）**只做装饰，绝不承载文字**。
- 图标社交链接保留 `title`；模态关闭按钮保留 `aria-label`。
- 装饰性元素一律 `aria-hidden="true"` 且不承载信息。
- 语言切换器 `role="navigation"` + `aria-label`，当前项 `aria-current="true"`。
- 外链使用 `target="_blank"` + `rel="noopener noreferrer"`。

---

## 11. 本地化（i18n）

路径式三语，**不做**浏览器语言自动跳转。Design System Showcase 固定简中，不参与 locale 路由。

目录页一律**无尾斜杠**——`localePath()` 用 `stripTrailingSlash` 收口，canonical、hreflang、`og:url`、`sitemap.xml` 全部指向这一版；带斜杠的形式由 nginx 301 回无斜杠（见 `docs/deploy.md` §1.2，那条 301 曾经反着来，把三语簇拆散了几个月）。

| Locale | 首页 | Chrono Bee |
|---|---|---|
| `zh-CN`（默认） | `/` | `/chronobee` |
| `zh-TW` | `/zh-TW` | `/zh-TW/chronobee` |
| `en` | `/en` | `/en/chronobee` |

| 模块 | 职责 |
|---|---|
| `src/i18n/locales.js` / `paths.js` | locale 常量、`localePath` / `switchLocalePath` / `detectLocaleFromPath` |
| `src/i18n/fonts.js` | `fontFamilies` / `fontsHref` / `fontLinksHtml`：按 locale 分流 CJK 字形（见 §4.6） |
| `src/i18n/{zh-CN,zh-TW,en}/` | 文案目录（`home`、`common`、Chrono Bee 页） |
| `getHomeMessages` / `getChronoBeeMessages` | 首页与 Chrono Bee **分拆**加载，避免首页 bundle 带入法律页全文 |
| `buildHomeHtml(locale)` / Chrono Bee builders | 按 locale 拼 HTML；构建时 emit 静态多语言页 |

约定：

- 用户可见文案进 locale catalogs，不在多个 HTML 副本里复制。
- ICP / 备案号保持中文监管原文，不随 EN 翻译。
- 切换语言时保留当前页面路径（仅改 locale 前缀）。
- 验证：`npm test`；构建冒烟 `npm run test:i18n-dist`。

---

## 12. 使用约定

1. **组件 CSS 只消费 L2 / L3 token**。直接写 `var(--swatch-*)` 或硬编码色值等同于破坏主题能力。
2. **新增视觉属性前先问能不能靠重指变量解决**。按钮、卡片的变体一律走变量重指。
3. **不引入 `box-shadow`**。需要层级就用背景色差 + 描边。
4. **不引入渐变填充**。需要强调就用 `--swatch-clay` 实色。
5. **媒体查询里不写 `font-size`**。字号缩放交给 `clamp()`；断点只做布局重排。
6. **不给中文加负字距**。语言相关的排印差异统一走 `:lang()` 覆写 token（见 §4.5），不在组件里写 `letter-spacing`。
7. **新增页面不要手写 Google Fonts 链接**，用 `fontLinksHtml(locale)`。新页面只挂 `ds-core` 加可选皮肤，不要再引入 `styles.css` 或独立 `vendor.css`。
8. **中文不引入第四套字体。** 中文字体角色只有 Sans / Serif / Mono（§4.1）；CJK 伴生与系统兜底跟栈走，不算新角色。
8. 可复用界面通过 `src/components` 的 `render*` 工厂输出，主站与 Showcase 共用。
9. 内容与结构分离：文案进 `src/i18n/`；`src/data/*` 仅保留非文案结构。
10. Showcase 页（`/design-system.html`）为视觉规范展柜，不进主导航，不做 locale 路由。

---

## 附：与 Anthropic 原系统的取舍

| Anthropic 做法 | 本项目 | 原因 |
|---|---|---|
| Anthropic Sans / Serif / Mono 自研字体 | Inter / Source Serif 4 / JetBrains Mono | 原字体商用授权不可得，选同类替代并补 CJK 兜底 |
| 自造 12 列 breakout 栅格 | 沿用 Bootstrap 栅格 | 项目已深度依赖 Bootstrap，重造收益低于迁移成本 |
| `--_group---name` 三连字符命名 | 常规单连字符 | 那是 Webflow Variables 的产物，脱离 Webflow 后没有意义 |
| 主题 `link--text` 硬写为 slate-dark | `--link` 跟随 `--text` | 原实现在深色主题下对比度不足，是缺陷不是设计 |
| 光学裁边 `trim-top` / `trim-bottom` token | 未引入 | 需要配套的 `flow-root` + 负 margin 机制，当前排版密度下收益不明显 |
| 保留了两套并行字号 token 与 Webflow 默认 `.button` | 只有一套 | 那是未清理的历史残留 |
