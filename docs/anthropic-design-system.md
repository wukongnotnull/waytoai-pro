# Anthropic 设计系统提炼

> 来源：[anthropic.com](https://www.anthropic.com/) 线上样式表实测提取（CSS 自定义属性 + 计算样式 + @font-face + 媒体查询），非官方文档。
> 提取时间：2026-08-07。站点由 Webflow 构建，token 命名保留了 Webflow Variables 的三连字符风格（`--_group---name`）。

---

## 1. 设计语言总览

Anthropic 的视觉体系可以概括为四个决策：

1. **纸感底色 + 墨黑文字**：主背景 `#faf9f5`（ivory-light，微暖白），文字 `#141413`（slate-dark，非纯黑）。深色场景反转，不使用纯白/纯黑。
2. **无衬线做标题、衬线做正文**：标题用 `Anthropic Sans`（700/600），正文用 `Anthropic Serif`（400）。这是与多数 AI 公司站点最明显的差异点——正文是衬线体，带来「出版物」而非「SaaS 控制台」的气质。
3. **等宽体作元数据**：`Anthropic Mono` 只用于标签、日期、分类这类小字号信息，常配 `uppercase`。
4. **语义主题层 + 三级按钮语义**：所有颜色不直接引用色板，而经过 `--_color-theme---*` 语义层，切换 4 个主题类即可整段换肤。

三层 token 架构：

```
原始色板 / 尺寸原语        语义层                     组件层
--swatch--*          →   --_color-theme---*     →   --_button-style---*
--size--*            →   --_spacing---space--*  →   --_spacing---gap--*
                         --_typography---*      →   --_text-style---*
```

---

## 2. 色彩

### 2.1 原始色板（`--swatch--*`）

**中性色 · Slate（深）**

| Token | 值 | 用途 |
|---|---|---|
| `--swatch--slate-dark` | `#141413` | 深色主背景、浅色主题文字 |
| `--swatch--slate-medium` | `#3d3d3a` | 深色主题次级背景 / 卡片 |
| `--swatch--slate-light` | `#5e5d59` | 深色主题次级背景 hover |
| `--swatch--slate-faded-10` | `#1414131a` | 浅色主题描边（10% 黑） |
| `--swatch--slate-faded-20` | `#14141333` | 浅色主题描边 hover（20% 黑） |

**中性色 · Ivory（浅）**

| Token | 值 | 用途 |
|---|---|---|
| `--swatch--ivory-light` | `#faf9f5` | 页面主背景、深色主题文字 |
| `--swatch--ivory-medium` | `#f0eee6` | 次级背景、主按钮 hover |
| `--swatch--ivory-dark` | `#e8e6dc` | 次级背景 hover、tertiary 填充 |
| `--swatch--ivory-faded-10` | `#faf9f51a` | 深色主题描边（10% 白） |
| `--swatch--ivory-faded-20` | `#faf9f533` | 深色主题描边 hover（20% 白） |

**中性色 · Cloud（灰）**

| Token | 值 | 用途 |
|---|---|---|
| `--swatch--cloud-light` | `#d1cfc5` | |
| `--swatch--cloud-medium` | `#b0aea5` | 弱化文字（`text-agate`） |
| `--swatch--cloud-dark` | `#87867f` | |

**品牌与强调色**

| Token | 值 | 说明 |
|---|---|---|
| `--swatch--clay` | `#d97757` | 品牌主色（Claude 陶土橙），按钮 hover / 图标底 |
| `--swatch--accent` | `#c6613f` | 强调色，导航按钮默认底（hover 转 clay） |
| `--swatch--kraft` | `#d4a27f` | 牛皮纸棕 |

**辅助色（Pastel，用于分类插画与 `u-theme-color-*` 底色）**

| Token | 值 | | Token | 值 |
|---|---|---|---|---|
| `--swatch--cactus` | `#bcd1ca` | | `--swatch--coral` | `#ebcece` |
| `--swatch--olive` | `#788c5d` | | `--swatch--fig` | `#c46686` |
| `--swatch--sky` | `#6a9bcc` | | `--swatch--heather` | `#cbcadb` |
| `--swatch--manilla` | `#ebdbbc` | | `--swatch--oat` | `#e3dacc` |

**工具值**：`--swatch--white: white`、`--swatch--transparent: transparent`、`--swatch--brand-text: var(--swatch--slate-dark)`

> 色板特征：所有中性色都带暖偏移（R > G > B），没有一个真正的冷灰。这是整站「纸质感」的来源。

### 2.2 语义层（`--_color-theme---*`）

共 4 个主题类，挂在 section 或容器上即可局部换肤：

| 类名 | 背景 | 文字 | 卡片 | 定位 |
|---|---|---|---|---|
| `.u-theme-light` | `ivory-light` | `slate-dark` | `white` | 默认浅色 |
| `.u-theme-dark` | `slate-dark` | `ivory-light` | `slate-medium` | 反转深色 |
| `.u-theme-color-light` | `ivory-light` | `slate-dark` | `white` | 彩色区块用（次级背景改为半透明黑） |
| `.u-theme-color-dark` | `olive` | `slate-dark` | `ivory-light` | 彩色底 + 深色文字 |

每个主题需定义的语义 token（共 31 个）：

```css
/* 表面 */
--_color-theme---background
--_color-theme---background-secondary
--_color-theme---background-secondary-hover
--_color-theme---card
--_color-theme---card-faded
--_color-theme---card-faded-hover

/* 文字 */
--_color-theme---text
--_color-theme---text-agate          /* 弱化文字 */

/* 描边 */
--_color-theme---border
--_color-theme---border-hover

/* 链接 */
--_color-theme---link--text
--_color-theme---link--text-hover
--_color-theme---link--text-active

/* 按钮 × 3 级 × (bg / border / text) × (默认 / hover) = 18 个 */
--_color-theme---button-{primary|secondary|tertiary}--{background|border|text}[-hover]
```

浅色主题的按钮语义（深色主题镜像互换）：

| 层级 | 背景 | 描边 | 文字 | hover |
|---|---|---|---|---|
| primary | `slate-dark` | `slate-dark` | `ivory-light` | 背景/描边 → `slate-medium` |
| secondary | `transparent` | `slate-dark` | `slate-dark` | 反转填充为 `slate-dark` / `ivory-light` |
| tertiary | `transparent` | `--border`（10% 黑） | `--text` | 仅描边变为 `--text`，其余不变 |

> 注意：4 个主题里 `--_color-theme---link--text` 都写成了 `slate-dark`（含 `.u-theme-dark`）。深色主题下这会导致裸链接对比度不足，实际站点靠组件层覆盖规避。自己实现时应改为 `var(--_color-theme---text)`。

---

## 3. 字体排印

### 3.1 字体族

三套自研可变字体，字重轴 `300–800`，各含 Roman + Italic：

| Token | 字体栈 |
|---|---|
| `--_typography---font--display-sans` | `"Anthropic Sans", Arial, sans-serif` |
| `--_typography---font--display-serif-family` | `"Anthropic Serif", Georgia, sans-serif` |
| `--_typography---font--paragraph-text` | `"Anthropic Serif", Georgia, sans-serif` |
| `--_typography---font--detail` | `"Anthropic Sans", Arial, sans-serif` |
| `--_typography---font--mono` | `"Anthropic Mono", Arial, sans-serif` |

加载方式（woff2，`font-weight: 300 800` 可变轴）：

```css
@font-face {
  font-family: "Anthropic Sans";
  src: url("AnthropicSans-Roman-Web.woff2") format("woff2");
  font-weight: 300 800;
  font-style: normal;
}
/* Serif / Mono 同构，各含 -Italic-Web 版本 */
```

另外站点仍加载了 `JetBrains Mono` Regular（代码块遗留用途）。

**字重语义 token**

| Token | 值 |
|---|---|
| `display-sans-medium` / `-semibold` / `-bold` | 500 / 600 / 700 |
| `display-serif-regular` / `-semibold` | 400 / 600 |
| `paragraph-regular` / `-medium` | 400 / 500 |
| `detail-regular` / `-medium` | 400 / 500 |
| `mono-regular` / `-medium` | 400 / 500 |

### 3.2 字号阶梯

小字号固定，大字号用 `clamp()` 流式缩放。**流式区间统一为视口 375px → 1600px**（所有 clamp 公式反解后一致）。

**Display（标题，Anthropic Sans）**

| Token | 值 | 实际范围 |
|---|---|---|
| `display-xxxl` | `--size--6rem` | 56 → 96px |
| `display-xxl` | `--size--4-5rem` | 44 → 72px |
| `display-xl` | `--size--4rem` | 40 → 64px |
| `display-l` | `--size--3rem` | 36 → 48px |
| `display-m` | `--size--2rem` | 28 → 32px |
| `display-s` | `--size--1-5rem` | 24px（固定） |
| `display-xs` | `--size--1-25rem` | 20px（固定） |

**Paragraph（正文，Anthropic Serif）**

| Token | 值 | px |
|---|---|---|
| `paragraph-l` | `--size--1-5rem` | 24 |
| `paragraph-m` | `--size--1-25rem` | 20 |
| `paragraph-s` | `--size--1-125rem` | 18 |
| `paragraph-xs` | `--size--1rem` | 16 |

**Detail（UI 文字，Anthropic Sans）**

| Token | 值 | px |
|---|---|---|
| `detail-xl` / `-l` / `-m` / `-s` / `-xs` | 1.25 / 1.125 / 1 / 0.875 / 0.75 rem | 20 / 18 / 16 / 14 / 12 |

**Monospace**：`--_typography---font-size--monospace: --size--1-125rem`（18px）

### 3.3 行高 / 字距 / 字形

```css
--_typography---line-height--1     : 1     /* 按钮 */
--_typography---line-height--1-05  : 1.05
--_typography---line-height--1-1   : 1.1   /* display xl/xxl/l/m */
--_typography---line-height--1-3   : 1.3   /* display s/xs、detail s/xs */
--_typography---line-height--1-4   : 1.4   /* paragraph、detail m/l/xl */
--_typography---line-height--1-5   : 1.5   /* mono */

--_typography---letter-spacing--0em      : 0em      /* 默认 */
--_typography---letter-spacing--0-005em  : -.005em  /* 按钮 */
--_typography---letter-spacing--0-02em   : -.02em   /* 特大标题收紧 */
```

**光学裁边（trim）token** — 用于消除首尾行的行高空隙，让文字块边界对齐容器：

| 字体 | trim-top | trim-bottom |
|---|---|---|
| Sans / Detail | `.34em` | `.4em` |
| Serif（display） | `.48em` | `.3em` |
| Paragraph | `.44em` | `.27em` |
| Mono | `.19em` | `.33em` |

### 3.4 文字样式契约（`--_text-style---*`）

每个排印工具类不直接写死属性，而是先设置一组局部变量，再统一消费。这让「换一个 class 就换整套排印规则」成为可能：

```css
.u-display-xl {
  /* 1. 声明契约 */
  --_text-style---font-family    : var(--_typography---font--display-sans);
  --_text-style---font-size      : var(--_typography---font-size--display-xl);
  --_text-style---line-height    : var(--_typography---line-height--1-1);
  --_text-style---font-weight    : var(--_typography---font--display-sans-bold);
  --_text-style---letter-spacing : var(--_typography---letter-spacing--0em);
  --_text-style---text-transform : var(--_typography---text-transform--none);
  --_text-style---margin-top     : var(--_spacing---space--7);
  --_text-style---margin-bottom  : var(--_spacing---space--6);
  --_text-style---trim-top       : var(--_typography---font--display-sans-trim-top);
  --_text-style---trim-bottom    : var(--_typography---font--display-sans-trim-bottom);

  /* 2. 消费契约 */
  font-family    : var(--_text-style---font-family);
  font-size      : var(--_text-style---font-size);
  line-height    : var(--_text-style---line-height);
  font-weight    : var(--_text-style---font-weight);
  letter-spacing : var(--_text-style---letter-spacing);
  text-transform : var(--_text-style---text-transform);

  text-wrap : balance;   /* 标题：平衡断行 */
  display   : flow-root; /* 隔离 margin 折叠，保证 trim 生效 */
}
```

**排印工具类全表**

| 类名 | 字体 | 字重 | 行高 | 断行 | 默认上/下间距 |
|---|---|---|---|---|---|
| `.u-display-xxl` | Sans | 700 | 1.1 | balance | space-7 / space-6 |
| `.u-display-xl` | Sans | 700 | 1.1 | balance | space-7 / space-6 |
| `.u-display-l` | Sans | 700 | 1.1 | balance | space-7 / space-6 |
| `.u-display-m` | Sans | 600 | 1.1 | balance | space-7 / space-5 |
| `.u-display-s` | Sans | 600 | 1.3 | balance | space-7 / space-5 |
| `.u-display-xs` | Sans | 700 | 1.3 | balance | space-7 / space-4 |
| `.u-paragraph-l/m/s/xs` | Serif | 400 | 1.4 | pretty | space-4 / space-4 |
| `.u-detail-xl/l/m` | Sans | 400（`.u-weight-medium` → 500/700） | 1.4 | pretty | space-4 / space-4 |
| `.u-detail-s/xs` | Sans | 400 | 1.3 | balance / pretty | space-4 / space-2 |

**修饰类**

```
字体族      .u-font-display-sans  .u-font-display-serif  .u-font-paragraph-text
            .u-font-detail  .u-font-mono
大小写      .u-text-transform-{uppercase|lowercase|capitalize|none}
断行        .u-text-wrap-{balance|pretty|wrap}
字重        .u-weight-medium
```

> 关键约定：**标题用 `text-wrap: balance`，正文用 `text-wrap: pretty`**。同时 `.u-display-m.u-font-display-serif` 提供「衬线大标题」变体，用于叙事性区块（如首页 `Anthropic is built on hard questions.`）。

---

## 4. 间距

### 4.1 尺寸原语（`--size--*`）

**固定档**（≤ 1.5rem，不缩放）：`0`、`.125`、`.25`、`.375`、`.5`、`.75`、`.875`、`1`、`1.125`、`1.25`、`1.5rem`，另有固定 `16rem`。

**流式档**（≥ 2rem，`clamp()` 在 375→1600px 间插值），每 0.5rem 一档到 `9.5rem`，再到 `10/11/12/13/14/15rem`：

| Token | 最小 | 最大 |
|---|---|---|
| `--size--2rem` | 1.75rem (28px) | 2rem (32px) |
| `--size--2-5rem` | 2rem (32) | 2.5rem (40) |
| `--size--3rem` | 2.25rem (36) | 3rem (48) |
| `--size--4rem` | 2.5rem (40) | 4rem (64) |
| `--size--5rem` | 3rem (48) | 5rem (80) |
| `--size--6rem` | 3.5rem (56) | 6rem (96) |
| `--size--8rem` | 4.5rem (72) | 8rem (128) |
| `--size--10rem` | 5.5rem (88) | 10rem (160) |
| `--size--12rem` | 6rem (96) | 12rem (192) |
| `--size--14rem` | 7rem (112) | 14rem (224) |

通用公式：

```
--size--Nrem: clamp(MIN, (MIN - 375/16 × R)rem + (R × 100)vw, N rem)
其中 R = (N − MIN) / (1600 − 375) × 16
```

### 4.2 间距阶梯（`--_spacing---space--*`）

| Token | 映射 | 实际 |
|---|---|---|
| `space--1` | `0.25rem` | 4px |
| `space--2` | `0.5rem` | 8px |
| `space--3` | `0.75rem` | 12px |
| `space--4` | `1rem` | 16px |
| `space--5` | `1.5rem` | 24px |
| `space--6` | `2rem` | 28→32px |
| `space--7` | `2.5rem` | 32→40px |
| `space--8` | `3rem` | 36→48px |
| `space--9` | `4rem` | 40→64px |
| `space--10` | `5rem` | 48→80px |
| `space--11` | `6rem` | 56→96px |
| `space--12` | `10rem` | 88→160px |

**Gap 语义**（组件内间距只允许用这 5 档）

| Token | 映射 | 实际 |
|---|---|---|
| `gap--gap-xs` | `space--2` | 8px |
| `gap--gap-s` | `space--4` | 16px |
| `gap--gap-m` | `space--5` | 24px |
| `gap--gap-l` | `space--8` | 36→48px |
| `gap--gap-xl` | `space--9` | 40→64px |

**Section 节奏**（区块垂直留白）

| Token | 映射 | 实际 |
|---|---|---|
| `section-space--none` | `0` | 0 |
| `section-space--extra-small` | `2rem` | 28→32px |
| `section-space--small` | `4rem` | 40→64px |
| `section-space--medium` | `6rem` | 56→96px |
| `section-space--main` | `10rem` | 88→160px ← 默认 |
| `section-space--large` | `14rem` | 112→224px |
| `section-space--page-top` | `12rem` | 96→192px |

---

## 5. 布局与栅格

```css
--site--column-count : 12
--site--width        : 89.5rem              /* 1432px */
--site--max-width    : min(var(--site--width), 100vw)
--site--margin       : clamp(2rem, …, 5rem) /* 32 → 80px，同 375→1600 区间 */
--site--gutter       : var(--_spacing---space--6)  /* 28 → 32px */
--site--gutter-total : calc(gutter × 11)
```

**容器**

| Token | 计算 |
|---|---|
| `--container--main` | `max-width − margin × 2` |
| `--container--small` | 8 列宽（12 − 4） |
| `--container--full` | `calc(100% - 4rem)` |

**列宽 / 列偏移**：`--column-width--1..12` 与 `--column-margin--0..12`，均由 `--column-width--plus-gutter`（1 列 + 1 沟槽）推导，便于非 grid 场景下按列对齐。

**Grid 模板**

```css
--grid-1 … --grid-12 : repeat(N, minmax(0, 1fr))
--grid-main          : repeat(12, minmax(0, 1fr))

/* Breakout：内容居中但允许元素撑满视口 */
--breakout-start : [full-start] minmax(0, 1fr) [content-start]
--breakout-end   : [content-end] minmax(0, 1fr) [full-end]
--grid-breakout        : var(--breakout-start) repeat(12, minmax(0, var(--column-width--1))) var(--breakout-end)
--grid-breakout-single : var(--breakout-start) minmax(0, var(--container--main)) var(--breakout-end)
```

**对齐 token**：`--align--flex-{start|center|end}`、`--align--text-{left|center|right}`，通过 `--_alignment---flex` / `--_alignment---text` 供组件消费。

**断点**（Webflow 标准 + 少量自定义）

| 断点 | 用途 |
|---|---|
| `max-width: 991px` | 平板横向及以下 |
| `max-width: 767px` | 平板纵向及以下 |
| `max-width: 479px` | 手机 |
| `min-width: 768px` | 桌面增强 |
| `max-width: 676px` / `501px`、`width < 56em` | 局部组件微调 |

响应式工具类后缀：`.cc-desktop-up`、`.cc-tablet-down`、`.cc-landscape-down`。

---

## 6. 形状与描边

```css
--border-width--main : .0625rem   /* 1px，全站唯一描边宽度 */

--radius--small : .25rem   /* 4px  */
--radius--main  : .5rem    /* 8px  — 按钮、输入框 */
--radius--large : 1rem     /* 16px — 卡片、媒体容器 */
--radius--round : 100vw    /* 胶囊 / 圆形 */

--focus--width        : .125rem   /* 2px */
--focus--offset-outer : .25rem
--focus--offset-inner : -.125rem
```

阴影：**全站不使用投影**。层级只靠背景色差（`background` / `background-secondary` / `card`）与 1px 描边表达。

---

## 7. 组件规范

### 7.1 按钮

基础类 `.btn_main_wrap`：

```css
.btn_main_wrap {
  display        : inline-flex;
  justify-content: center;
  align-items    : center;
  position       : relative;
  vertical-align : middle;

  min-height     : 2.25rem;              /* 36px */
  padding        : var(--size--0-5rem) var(--size--1rem);  /* 8px 16px */
  gap            : var(--_spacing---gap--gap-xs);          /* 8px */

  border         : var(--border-width--main) solid var(--_button-style---border);
  border-radius  : var(--radius--main);                    /* 8px */
  background     : var(--_button-style---background);
  color          : var(--_button-style---text);

  font-family    : var(--_typography---font--detail);      /* Anthropic Sans */
  font-size      : var(--size--1rem);                      /* 16px */
  line-height    : 1;
  letter-spacing : var(--_typography---letter-spacing--0-005em);
  text-align     : center;

  /* 默认取 primary 语义 */
  --_button-style---border           : var(--_color-theme---button-primary--border);
  --_button-style---background       : var(--_color-theme---button-primary--background);
  --_button-style---text             : var(--_color-theme---button-primary--text);
  --_button-style---border-hover     : var(--_color-theme---button-primary--border-hover);
  --_button-style---background-hover : var(--_color-theme---button-primary--background-hover);
  --_button-style---text-hover       : var(--_color-theme---button-primary--text-hover);

  transition: border-color .2s, color .2s, background-color .2s;
}

.btn_main_wrap:hover {
  border-color     : var(--_button-style---background-hover);
  background-color : var(--_button-style---background-hover);
  color            : var(--_button-style---text-hover);
}
```

**变体**：`.cc-secondary` / `.tertiary` 只需重指 6 个 `--_button-style---*` 到对应语义组，无需重写任何视觉属性。这是整套系统最值得抄的设计。

**修饰器**

| 类名 | 效果 |
|---|---|
| `.is-nav` | 底色 `--swatch--accent`，hover → `--swatch--clay`，无描边 |
| `.is-text-only` | 去背景/描边/内距，`min-height: auto`，文字色 `--swatch--brand-text` |
| `.is-tertiary-fill` | tertiary 语义 + `ivory-dark` 填充 |
| `.cc-code` | 切换到 Mono 排印（18px / 1.5 / weight 500），底色 `background-secondary` |
| `.is-combo` | 右侧圆角归零 + `nowrap`，用于按钮组拼接（配 `.nav_btn_combo_wrap`，左内距 12px） |
| `.cc-claude` | 2rem 正方形图标按钮，底色 `clay`，绝对定位右下角偏移 `.5rem` |
| `.is-full-black` | 纯黑底 + 透明描边 |

按钮文字 `.btn_main_text` 固定 `0.9375rem`（15px），`z-index: 2`。

### 7.2 卡片

```css
.card {
  min-width     : 250px;
  height        : 100%;
  flex          : 1 1 0;
  padding       : var(--_spacing---space--6);   /* 28→32px */
  border-radius : var(--radius--large);         /* 16px */
  background    : var(--_color-theme---card);
  color         : var(--_color-theme---text);
  position      : relative;
  overflow      : clip;
  transition    : color .2s;
}

.card.is-faded {
  height     : auto;
  background : var(--_color-theme---card-faded);        /* 10% 透明 */
  transition : background-color .2s;
}
.card.is-faded:hover { background: var(--_color-theme---card-faded-hover); }  /* 20% */

.card.u-bg-dark { background: var(--_color-theme---background-secondary); }
```

变体：留白版（`padding: 0`、无圆角、透明底、居中）与宽松版（`padding: space--9`，40→64px）。

### 7.3 导航

```css
--nav--banner-height        : 2.75rem   /* 44px 顶部公告条 */
--nav--height               : 4.25rem   /* 68px 主导航 */
--nav--height-total         : calc(banner + height)   /* 112px */

--nav--dropdown-open-duration : 200ms
--nav--dropdown-delay         : 0ms
--nav--menu-open-duration     : 400ms
--nav--menu-close-duration    : 400ms

--nav--hamburger-gap       : .4rem
--nav--hamburger-thickness : var(--border-width--main)   /* 1px */
--nav--hamburger-rotate    : 45
```

汉堡按钮宽 `1.5rem`，线条圆角 `100rem`，最后一根线宽 `1rem`（视觉不等长）。移动端导航文字用 Sans `display-s`（24px）/ 700，桌面端降为 `detail-m`（16px）/ 400 且字距 `-0.0025em`、hover 加下划线。

---

## 8. 动效

**时长梯度**：`0.1s`（微反馈）→ `0.2s`（默认，颜色/描边）→ `0.3s`（阴影、位移）→ `0.4s`（导航展开）→ `500ms` / `800ms`（滚动进场）

**缓动曲线**

| 曲线 | 名称 | 用途 |
|---|---|---|
| `ease` | — | 颜色 / 描边 / 背景，`0.2s` |
| `cubic-bezier(0.165, 0.84, 0.44, 1)` | easeOutQuart | 背景与阴影，`0.3s`（仅出现在 Webflow 默认 `.button` 上，设计系统本体未用） |
| `cubic-bezier(0.16, 1, 0.3, 1)` | easeOutExpo | 滚动进场（`opacity` + `transform`），`500ms` / `800ms` |
| `cubic-bezier(.77, 0, .175, 1)` | easeInOutQuart | 导航菜单开合，`400ms` |
| `ease-out` | — | 轻量渐显，`0.3s` |

**默认动效模式**：仅 `opacity` 与 `transform`，不动 `width`/`height`/`top`。首页 H1 使用逐词进场（`word-animation-processed`）。

**降级**：站点同时声明 `@media (prefers-reduced-motion: no-preference)`（包裹动画）与 `(prefers-reduced-motion: reduce)` / `(prefers-reduced-motion)`（关闭动画），并支持 `(prefers-color-scheme: light)`。

---

## 9. 落地用 CSS 骨架

可直接复制的最小可用 token 集：

```css
:root {
  /* ── 色板 ───────────────────────────── */
  --slate-dark: #141413;   --slate-medium: #3d3d3a;  --slate-light: #5e5d59;
  --slate-a10: #1414131a;  --slate-a20: #14141333;
  --ivory-light: #faf9f5;  --ivory-medium: #f0eee6;  --ivory-dark: #e8e6dc;
  --ivory-a10: #faf9f51a;  --ivory-a20: #faf9f533;
  --cloud-light: #d1cfc5;  --cloud-medium: #b0aea5;  --cloud-dark: #87867f;
  --clay: #d97757;         --accent: #c6613f;        --kraft: #d4a27f;
  --cactus: #bcd1ca; --olive: #788c5d; --sky: #6a9bcc; --manilla: #ebdbbc;
  --coral: #ebcece;  --fig: #c46686;   --heather: #cbcadb; --oat: #e3dacc;

  /* ── 字体 ───────────────────────────── */
  --font-sans : "Anthropic Sans", Arial, sans-serif;
  --font-serif: "Anthropic Serif", Georgia, serif;
  --font-mono : "Anthropic Mono", ui-monospace, monospace;

  /* ── 流式尺寸（375 → 1600px）─────────── */
  --size-2   : clamp(1.75rem, 1.6735rem + 0.3265vw, 2rem);
  --size-2-5 : clamp(2rem,    1.8469rem + 0.6531vw, 2.5rem);
  --size-3   : clamp(2.25rem, 2.0204rem + 0.9796vw, 3rem);
  --size-4   : clamp(2.5rem,  2.0408rem + 1.9592vw, 4rem);
  --size-4-5 : clamp(2.75rem, 2.2143rem + 2.2857vw, 4.5rem);
  --size-5   : clamp(3rem,    2.3878rem + 2.6122vw, 5rem);
  --size-6   : clamp(3.5rem,  2.7347rem + 3.2653vw, 6rem);
  --size-10  : clamp(5.5rem,  4.1224rem + 5.8776vw, 10rem);
  --size-12  : clamp(6rem,    4.1633rem + 7.8367vw, 12rem);
  --size-14  : clamp(7rem,    4.8571rem + 9.1429vw, 14rem);

  /* ── 字号 ───────────────────────────── */
  --fs-display-xxl: var(--size-4-5);  --fs-display-xl: var(--size-4);
  --fs-display-l  : var(--size-3);    --fs-display-m : var(--size-2);
  --fs-display-s  : 1.5rem;           --fs-display-xs: 1.25rem;
  --fs-para-l: 1.5rem; --fs-para-m: 1.25rem; --fs-para-s: 1.125rem; --fs-para-xs: 1rem;
  --fs-detail-xl: 1.25rem; --fs-detail-l: 1.125rem; --fs-detail-m: 1rem;
  --fs-detail-s: .875rem;  --fs-detail-xs: .75rem;  --fs-mono: 1.125rem;

  /* ── 间距 ───────────────────────────── */
  --space-1: .25rem;  --space-2: .5rem;   --space-3: .75rem;  --space-4: 1rem;
  --space-5: 1.5rem;  --space-6: var(--size-2);  --space-7: var(--size-2-5);
  --space-8: var(--size-3);  --space-9: var(--size-4);
  --space-10: var(--size-5); --space-11: var(--size-6); --space-12: var(--size-10);

  --section-sm: var(--size-4); --section-md: var(--size-6);
  --section-main: var(--size-10); --section-lg: var(--size-14);

  /* ── 形状 / 布局 ─────────────────────── */
  --border-w: .0625rem;
  --radius-sm: .25rem; --radius-md: .5rem; --radius-lg: 1rem; --radius-round: 100vw;
  --site-width: 89.5rem;
  --site-margin: clamp(2rem, 1.0816rem + 3.9184vw, 5rem);
  --site-gutter: var(--space-6);

  /* ── 动效 ───────────────────────────── */
  --dur-fast: .1s; --dur-base: .2s; --dur-slow: .3s; --dur-nav: .4s;
  --dur-reveal: 800ms;
  --ease-out-quart: cubic-bezier(.165, .84, .44, 1);
  --ease-out-expo : cubic-bezier(.16, 1, .3, 1);
  --ease-in-out-quart: cubic-bezier(.77, 0, .175, 1);
}

/* 语义层：浅色 */
.theme-light {
  --bg: var(--ivory-light);       --bg-2: var(--ivory-medium);
  --bg-2-hover: var(--ivory-dark);
  --text: var(--slate-dark);      --text-muted: var(--cloud-medium);
  --border: var(--slate-a10);     --border-hover: var(--slate-a20);
  --card: #fff; --card-faded: var(--slate-a10); --card-faded-hover: var(--slate-a20);
  --btn-1-bg: var(--slate-dark);  --btn-1-bg-hover: var(--slate-medium);
  --btn-1-text: var(--ivory-light);
  --btn-2-bg: transparent; --btn-2-border: var(--slate-dark);
  --btn-2-text: var(--slate-dark);
  --btn-2-bg-hover: var(--slate-dark); --btn-2-text-hover: var(--ivory-light);
}

/* 语义层：深色（镜像） */
.theme-dark {
  --bg: var(--slate-dark);        --bg-2: var(--slate-medium);
  --bg-2-hover: var(--slate-light);
  --text: var(--ivory-light);     --text-muted: var(--cloud-medium);
  --border: var(--ivory-a10);     --border-hover: var(--ivory-a20);
  --card: var(--slate-medium);
  --card-faded: var(--ivory-a10); --card-faded-hover: var(--ivory-a20);
  --btn-1-bg: var(--ivory-light); --btn-1-bg-hover: var(--ivory-medium);
  --btn-1-text: var(--slate-dark);
  --btn-2-bg: transparent; --btn-2-border: var(--ivory-light);
  --btn-2-text: var(--ivory-light);
  --btn-2-bg-hover: var(--ivory-light); --btn-2-text-hover: var(--slate-dark);
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-serif);
  font-size: 1.25rem;      /* 20px */
  line-height: 1.4;
}
h1, h2, h3 { font-family: var(--font-sans); line-height: 1.1; text-wrap: balance; }
h1 { font-size: var(--fs-display-xl); font-weight: 700; }
h2 { font-size: var(--fs-display-l);  font-weight: 700; }
h3 { font-size: var(--fs-display-s);  font-weight: 600; line-height: 1.3; }
p  { font-family: var(--font-serif); font-weight: 400; text-wrap: pretty; }
.mono { font-family: var(--font-mono); font-size: var(--fs-mono);
        line-height: 1.5; text-transform: uppercase; }
```

---

## 10. 复用要点

值得直接借鉴的五条：

1. **三层 token + 语义主题类**。组件只消费 `--_color-theme---*`，换肤是给容器加一个 class，不是维护第二套 CSS。
2. **按钮变体只重指变量，不重写属性**。`.cc-secondary` 全部内容就是 6 行变量重指向，杜绝了视觉属性在变体间漂移。
3. **`--_text-style---*` 契约模式**。排印类先声明变量再消费，父级可局部覆写单项（如只改 `letter-spacing`）而不破坏其余规则。
4. **统一的流式插值区间**。所有 `clamp()` 共用 375→1600px，保证字号与间距同步缩放，版式比例在任意视口都成立。
5. **零阴影层级表达**。层级完全由「暖中性背景色差 + 1px 半透明描边」承担，配合暖偏移色板得到纸质观感。

需要注意的两点：

- 深色主题下 `--_color-theme---link--text` 仍为 `slate-dark`，是可复现的对比度缺陷，移植时应改为跟随 `--text`。
- 站点残留了两套并行的流式字号 token（`--_typography---font-size--*` 与三连字符前缀的 `---font-size--*`），以及未清理的 `"Tiempos Text"` 硬编码回退和 Webflow 默认 `.button` 蓝色样式。移植时只取 `--_typography---*` 一套。
