# Shotcraft 来源与适配审查

指定网站当前 124 张卡片包含 150 种样式。全部样式按 `scripts/motion-shotcraft/manifest.json` 映射到真实 TSX；没有将 124 张卡片误计为 124 个效果，也没有收录 `_legacy` 或不在网站清单中的 ClipCardLooping、CrashImpactReal。

来源为 `Vincentwei1021/video-shotcraft@59f3e9b9e936ff2bce0e18446226d770a3f2f61f`，Apache-2.0，`Copyright 2026 Wei Yihao`。导入器通过该提交的 Git blob 读取文件，记录原始及适配后 SHA-256；上游配方、清单、翻译及许可均锁定。上游没有独立根 NOTICE；保留 `references/shots/ATTRIBUTION.md` 的研究来源说明。没有下载其参考影片。

Remotion、Player、motion-blur 使用 4.0.484。Remotion / Player 自有许可证与 Apache-2.0 分开保存，原文来自同版本 Git tag；用户已明确个人或不超过 3 人团队。motion-blur 的同版本 package.json 和文档明确声明 MIT，不能因包名前缀将它标为 Remotion License；该发布包没有独立许可证或版权原文，因此保留真实 author 字段，并附带 SPDX v3.26.0 MIT 模板，明确不填写未经提供的版权人与年份。React、React DOM、scheduler 等实际打包依赖的完整许可证随预览与导出提供。导出分别带普通和 motion-blur 两种实际安装生成的 npm 锁文件。

## 与存量的差异

这些条目交付完整的逐帧场景，名称明确标注“时序演示 / Timeline”，提供定位、暂停、重播。自动光标、输入、点击和数据变化属于演示，不宣称为可直接操作的产品组件。按最终场景用途归入现有分类，没有按来源另设分类。

| 近似存量 | 本批差异与场景 |
| --- | --- |
| `motion--typewriter`、`web-motion--typewriter-rotating-words` | 错误重打、文档多层展开、整句词槽轮换等有不同分段时序和完整画面；保留原存量，不以名称或颜色作为新增理由 |
| `web-motion--blur-in-quote` | blur-slide 同时编排标题、副标题、材质及退出；渐变扫字、字重节拍、字形骨架描画等另有可核实的算法差异 |
| `lp2--stacking-cards`、`web-motion--stack-to-fan` | 本批包含发牌落位、三维卡片轮播、层深回声、研究卡片滚动等场景，不代替存量滚动/拖拽交互 |
| `web-motion--speed-gauge`、`kokonut--liquid-gauge` | 仪表自检先扫满回零再读数；固定指针下滚动数字带与液位不同 |
| `motion--mask-transition`、`smoothui--aperture-blur-transition` | 圆形匹配、门扇分开、字形穿越、百叶切片和墨渗各自有不同遮罩与前后景关系 |
| `affectui--layer-stack` 等层叠组件 | 镜头俯冲、擦面巡游、子页面停放、跨层穿越使用完整场景坐标和镜头轨迹 |

逐项来源、原描述、分类及存量近邻见 `scene-comparison.json`。近邻按文字相似度生成，只用于审查定位，不把该分数当作自动语义去重结果。150 个本站 ref、上游 style key 和组件路径均唯一；网站组卡中的变体按其实际不同编排分别收录。

## 本站展示适配

- 原品牌名称、仓库推广、口号改为 `motion-prompt` 或中性演示文案，来源/版权原文不改。
- 共享品牌图形替换为中性双三角；输入框变标志组件使用独立图元拼装，因此单独适配为四条竖柱，保留收缩、落体、回弹、让位和字标入场的原时序。
- 几何字标补充 `m/n/p` 单线字形，保持原字高、同步描画和湖景背景。
- 原网页截图不导入；以原 layout 坐标生成本站原创 SVG 界面素材，保持镜头落点、切片和遮挡关系。SVG 文本转义 XML 字符。
- flash-cut 上游只有十帧叠层；本站增加两场景包装，展示原白闪插值，不新增第 151 项。
- 修改过的源文件携带显式修改说明。素材、导出与目录全部由脚本生成，不手改生成物。

## 复现

```sh
node scripts/motion-shotcraft/import.mjs /path/to/checkout-at-59f3e9b9e936ff2bce0e18446226d770a3f2f61f
npm run build:motion-shotcraft
npm run build:motion-sorting
```

导入需要固定版本 checkout；常规构建只使用已提交 vendor 与 npm lock，不访问上游。已有来源未升级，项目版本仍为 1.0.0。
