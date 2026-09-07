# NiukX 产品页设计规格

日期：2026-09-07
状态：视觉方向已选择，等待实施前审阅

## 1. 目标

在 AI之道官网新增 NiukX 产品页，让访客立刻明白两件事：可以进入已有的牛人社区，也可以自己用 Docker 跑起一份社交网络。页面属于现有产品页家族，不重做 NiukX 产品实例首页。

核心转化（权重相同）：

1. 点击「进入社区」，前往 `https://niukx.waytoai.cn`。
2. 点击「一键自托管」，滚到安装区；安装区提供可复制的 `docker run` 命令，并链到 [GitHub/NiukX](https://github.com/wukongnotnull/NiukX) 与 [Docker Hub `wukongnotnull/sns`](https://hub.docker.com/r/wukongnotnull/sns)。

产品事实来源：NiukX 公开仓 README 与 `latest.json`（当前镜像文案为 `wukongnotnull/sns:1.1.1`，安装命令用 `:latest`）。设计期间 `https://niukx.waytoai.cn` 曾无法打开；按钮仍指向该地址，页面不得写成「现已在线可访问」之类需要现场探测的承诺。

## 2. 已选择的视觉方向

采用视觉探索第 1 张「星座桅杆」（居中首屏 + 纸上节点连线）。视觉基准：

- `assets/niukx-landing-option-1.png`

页面属于现有 AI之道产品站家族。识别来自居中桅杆和首屏下方的星座图，不新增吉祥物、独立品牌色或字体。不要把产品实例首页的活力橙 SaaS 风格搬进官网。

### 2.1 视觉原则

- 暖白纸感背景、墨黑文字、陶土橙只做强调。
- 标题 Sans，正文 Serif，元数据与 Docker 命令 Mono。
- 不使用阴影、渐变、玻璃拟态或蓝紫 / 活力橙 SaaS 配色。
- 层级靠留白、暖中性色差和 1px 半透明描边。
- 卡片只用于独立对象；六项能力不做六张同构色块卡。
- 星座图是按槽位单独导出的栅格图，禁止用 CSS 点线、手绘 SVG 或 div 画近似图。`assets/niukx-landing-option-1.png` 只做版式对照，不得整张当作页面 `<img>`。
- 首版落地页与现有产品页一样走纸感浅色。深色主题只保证文字、按钮、描边达到 WCAG AA；星座装饰不另做暗色稿，深色下可降低不透明度或隐藏，不把整页改成活力橙皮肤。
- 复用现有设计系统语义 Token，页面 CSS 不直接消费原语色值。
- `latest.json` 只作为文案里的静态链接，页面不在运行时拉取版本或在线状态。

## 3. 信息架构与文案

中文是事实来源。繁中与英文做语义等价，不添加中文稿没有的能力、人数或 SLA。

「连接 1000 位牛人」是愿景句，不是当前用户数。页面任何位置都不得把它写成已达成的统计。

### 3.1 顶栏

复用现有产品页 Chrome：

- 左侧：AI之道 → 首页；产品名 NiukX → 本页。
- 右侧：简 / 繁 / EN，切换后留在 `/niukx/` 对应语言路径。

### 3.2 Hero

居中、宽松，对齐所选视觉稿：

- 眉题（等宽小字）：`SELF-HOSTED SOCIAL`
- 主标题（唯一 `<h1>`）：连接 1000 位牛人
- 副题：让每个人拥有自己的社交网络
- 主按钮：进入社区 → `https://niukx.waytoai.cn`（新标签，`noopener noreferrer`）
- 次按钮：一键自托管 → 页内 `#install`
- 信任条：`Docker · 2核4G · 数据在你的机器上`
- 星座图：按钮下方，居中，装饰性，`alt` 为空或标注为装饰。

### 3.3 痛点

- 眉题：痛点
- 标题：社交关系不该锁在别人的平台里
- 导语：粉丝、学员、同行散落在别人的产品里。规则一变，关系就断。你该有一份自己能带走的网络。
- 三条陈述，窄阅读列，不用三张相同卡片：
  - 人在别人家里：关系存在别人的账号体系里，你带不走。
  - 规则说变就变：平台改推荐、改分成、改封禁，社区跟着晃。
  - 想自己办，又太重：从零搭一套社区，成本和运维都不值。

### 3.4 六项能力

- 眉题：能力
- 标题：社区该有的事，放在你自己的网上
- 桌面：左标题、右六条编号轨道；窄屏改为顺序列表。名称沿用仓库，说明写成人话：

| 名称 | 说明 |
| --- | --- |
| 私域社区 | 给会员一个只属于你们的空间。人留下，关系也留下。 |
| 知识付费 | 课程、专栏、打赏，内容可以直接变成收入。 |
| 粉丝圈 | 创作者和粉丝在同一块阵地上说话，不用绕去别的应用。 |
| 垂直社区 | 按行业、兴趣或地域聚在一起，找得到同路人。 |
| 轻电商 | 商品、订单、支付就在社区里，不用把人赶到外面。 |
| 即时社交 | 消息、群聊、提醒，让社区是活的。 |

### 3.5 两条路

- 眉题：两条路
- 标题：先来看看，或自己跑起来
- 两列等权，用分隔线分区，不做成套娃卡片：
  - 进入社区：先到牛人社区看看。按钮「进入社区」同 Hero 主按钮。
  - 拥有自己的网络：一条命令跑起你的实例。按钮「去安装」→ `#install`。

### 3.6 三步自托管

- 眉题：用法
- 标题：三步，把社区跑在自己的机器上
- 步骤：
  1. 跑起来：执行安装区的 `docker run`。机器要求写进步骤旁注：Docker 20+，2 核 / 4GB / 20GB，放行 80。
  2. 拿账号：`docker logs sns` 里找「自托管初始账号」，或读 `/data/initial-admin.txt`。会有 `admin` 与 `super_admin`。
  3. 打开：前台 `http://<公网IP>/`，后台 `http://<公网IP>/admin/`。首次约 1–2 分钟。

### 3.7 安装区

- `id="install"`
- 标题：一条命令，跑起你的网络
- 命令（可复制，等宽展示，与 README 一致）：

```bash
docker run -d \
  --name sns \
  -p 80:80 \
  -m 4g \
  -v sns-data:/data \
  -v /var/run/docker.sock:/var/run/docker.sock \
  --restart unless-stopped \
  wukongnotnull/sns:latest
```

- 按钮：复制命令 · 打开 GitHub · Docker Hub
- 辅助：更完整的环境变量、升级与备份见 Docker Hub。检查更新走 `https://raw.githubusercontent.com/wukongnotnull/NiukX/main/latest.json`。

### 3.8 信任

- 标题：数据在你的机器上
- 三条：自托管写进你挂的 Docker 卷；官网社区与自托管实例分开，互不冒充；更新清单公开可查，不编造许可证或付费套餐。

### 3.9 FAQ

| 问 | 答 |
| --- | --- |
| 必须自己有服务器吗？ | 进入社区不用。自托管需要一台能跑 Docker 的机器：20+，2 核 / 4GB / 20GB，放行 80。 |
| 「1000 位牛人」是现在的人数吗？ | 不是。那是愿景，不是统计。 |
| 数据在哪里？ | 自托管在你挂载的卷里。进入社区则使用 `niukx.waytoai.cn` 上的官方实例。 |
| 初始账号怎么拿？ | 看 `docker logs sns` 或容器内 `/data/initial-admin.txt`。 |
| 怎么升级？ | 按 Docker Hub 与公开 `latest.json` 换镜像。页面不承诺无人值守升级。 |
| 和微信群有什么不同？ | 你拥有实例和数据，规则在你这边。 |
| 收费吗？ | 公开安装路径按仓库说明使用。本页不承诺商业 SLA、不编造价格。 |

### 3.10 终局 CTA

深色反转区块：

- 标题：社交网络，可以是你的。
- 正文：先到社区里走走，或在自己的机器上跑一份。
- 主按钮：进入社区
- 次按钮：一键自托管（`#install`）

### 3.11 页脚

复用产品页页脚：返回首页；一行 `NiukX · 悟空非空也`。不编造许可证名称。

### 3.12 官网首页

NiukX 进入产品矩阵，与现有产品并列，不替换任何现有产品：

- 导航「产品」增加一项：NiukX / 让每个人拥有自己的社交网络 / `/niukx/` / `tone: 'niukx'`（陶土强调，不复用 qnoto / vole / chrono 的 tone）
- 产品灯增加一项，kicker 用现有「新品」口径，`visual: 'constellation'`（纸上节点连线，不复用其他产品的 notch / tape / plan-apply 装饰）
- OG 卡用现有 `build-og-images.mjs` 生成 `public/og/niukx.png`：NiukX 字标 + 星座母题，不编造独立 Logo 文件
- 更新首页 `meta.description`、`package.json` 的 `description`、`README.md` 与 `assets/readme/hero.svg` 里锁定的产品名单，使 `src/i18n/home-meta.test.js` 与 README 断言继续成立
- 不改首页主视觉气质，只加入口

## 4. 交互与行为

- 「进入社区」一律指向 `https://niukx.waytoai.cn`，新标签 + `noopener noreferrer`。
- 「一键自托管」与「去安装」滚到 `#install`。
- 「复制命令」复制完整 `docker run`；失败时命令仍可选中。复制成功用现有产品页已有的简短反馈模式，不新做 toast 体系。
- 语言切换保留 `/niukx/` 路径前缀规则。
- 尊重 `prefers-reduced-motion`。星座图不做循环闪烁。
- 关闭 JavaScript 后：全文、两条外链、安装命令、锚点仍可用；复制按钮可以不工作。

## 5. 响应式

- 大屏：产品页约 64rem shell；Hero 居中；能力区左标题右轨道。
- 窄屏：按钮换行；星座图缩小且不裁切关键节点；两条路改纵向；命令块可横向滚动内部，页面本身不横向溢出。
- 中文不强制单字断行。

## 6. 可访问性

- 单一 `<h1>`，分区标题顺序正确。
- 星座图装饰性处理，不作为唯一信息。
- 深浅主题对比度达到 WCAG AA。
- 焦点可见；链接与按钮不用颜色当唯一状态。
- FAQ 用语义化问答（`details`/`summary` 或等价），键盘可操作。

## 7. 技术与复用边界

沿用现有 Astro 静态站 + 产品页 builder，不另起站点：

- 路由：`/niukx/`、`/zh-TW/niukx/`、`/en/niukx/`，`indexable: true`
- 新建：`src/site/niukx/build-landing.js`、`chrome.js`、页面 CSS skin、`src/i18n/{zh-CN,zh-TW,en}/niukx-landing.js`、消息读取器、builder 测试
- 登记：`src/site/registry.js` 的 `PAGES`；同步更新 `registry.test.js` 的 `EXPECTED_INVENTORY`
- SEO：`src/seo/og-image.js` 增加 `niukx`，用现有 OG 生成脚本补 `public/og/niukx.png`
- JSON-LD：`SoftwareApplication`，名称 NiukX，`applicationCategory` 用 `SocialNetworkingApplication`，`operatingSystem` 用 `Linux`；另加 FAQ JSON-LD
- Umami：外链与复制按钮挂上现有产品页同一套事件属性约定，不新造分析后端
- CSS 只消费语义 Token；缺口先扩语义层
- 不修改 Qnoto、Chrono Bee、Vole、Wukong Code、灵感绘的既有区块视觉，只在首页清单中追加 NiukX
- 不改 NiukX 产品实例（社区广场那套前端）的代码

## 8. SEO

- 三语独立 title / description / canonical / hreflang
- 建议 title：`NiukX — 让每个人拥有自己的社交网络`
- 建议 description：`连接 1000 位牛人是愿景。进入社区，或用 Docker 在自己的机器上跑起一份社交网络。`
- 加入 sitemap
- 不使用「最好」「唯一」「已有 1000 位牛人」等无依据表述

## 9. 验收标准

1. 三语路由在开发服务器与生产构建中可访问。
2. 区块覆盖第 3 节全部文案，不引入稿中没有的功能、人数、价格或在线状态。
3. 视觉对齐 `assets/niukx-landing-option-1.png`：居中 Hero、双按钮、星座图在按钮下、纸感家族气质。
4. 只使用设计系统允许的三类字体角色与语义色。
5. 桌面 / 平板 / 移动无页面级横向溢出；两条 CTA 与复制命令可用。
6. 关闭 JavaScript 后，阅读、外链、锚点、命令文本仍在。
7. 测试覆盖路由、三语消息、关键结构、CTA href、复制命令文本、SEO、registry 清单与 i18n 构建产物。
8. 全量测试、构建和 i18n 产物断言通过。
9. Design QA：所选视觉稿与本地渲染放在同一比较输入中，至少修一轮可见差异。

## 10. 非目标

- 不重做 `niukx.waytoai.cn` 或本地产品实例首页。
- 不实现注册、支付、或在官网内嵌真实社区广场。
- 不新增独立设计系统、吉祥物或活力橙皮肤。
- 不承诺托管 SLA、付费套餐或「现在有 1000 位牛人」。
- 本次不部署生产、不发 GitHub PR，除非另有明确要求。
