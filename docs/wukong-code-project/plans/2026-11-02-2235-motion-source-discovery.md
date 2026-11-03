# 每日20项跨仓库检索与差异审查

检索于2026-11-02，目标是本地真实UI/网页动效。先读取已有407项英文名称、分类与实际目录，逐项候选差异见[spec](../specs/2026-11-02-2235-motion-multi-repository-design.md)。本记录不把候选称为正式收录。

GitHub搜索关键词：`animated components react ui license:mit`、`css interactive animation components license:mit`、`reactbits license:mit`、`animate-ui license:mit`、`motion-primitives license:mit`、`css loaders license:mit`。检索结果含cult-ui、magicui、react-awesome-button、Lightswind、ui-beats、Motion Primitives及React Native项目；原生移动平台项目不属于本站网页范围。本轮实际取得并审查以下6库，不能用搜索引擎license筛选代替全文审查。

| 仓库与实际检查提交 | 在线预览/读取范围 | 决定与原因 |
| --- | --- | --- |
| [magicuidesign/magicui](https://github.com/magicuidesign/magicui/tree/cb679056c9a8dd92598fee0299ba1af14ec1482f) | [在线组件](https://magicui.design/docs/components/glyph-matrix)；真实registry源码、cn、Button/ScrollArea闭包、global关键帧、LICENSE.md | MIT原文版权为Magic UI，无年份，不猜作者；筛选13项。Animated Beam/Border Beam/Marquee等与已收录功能重复，未引入 |
| [ibelick/motion-primitives](https://github.com/ibelick/motion-primitives/tree/120f64f6ca60348e251f929e9c81f11ccbe45eda) | [在线文档](https://motion-primitives.com/docs)；7项core TSX、useClickOutside、cn、LICENCE.md | MIT ©2024 ibelick，筛选7项。Accordion/Dock/Image Comparison/Scroll Progress等与既有条目接近，保留未导入 |
| [imskyleen/animate-ui](https://github.com/imskyleen/animate-ui/tree/dec9850cf8684250d4c289af3e4b3865707ce986) | LICENSE.md全文与registry目录；[预览](https://animate-ui.com/) | 许可为MIT + Commons Clause，明确限制组件本身原样再分发，本站完整源码导出不兼容，整库暂缓；未导入组件或Pro |
| [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits/tree/4dc7b5b7772e1217c8fb8d2a7aa074302180e5b4) | LICENSE.md全文，ts-default动画/背景/组件目录；[预览](https://reactbits.dev/) | 当前MIT + Commons Clause禁止组件本身、移植版及独立工具输出再分发；不可统一当MIT，整库暂缓 |
| [lukehaas/css-loaders](https://github.com/lukehaas/css-loaders/tree/c7fdf5ac73c71fec3142414adf8d592c7d2c6bf4) | LICENSE、README、css/load1.css；[预览](https://lukehaas.me/projects/css-loaders/) | MIT ©2014 Luke Haas；三条柱形伪元素按相位改变height/box-shadow。与现有070 Spinner等基础等待图示差异不足，未为数量拆分加载器变体 |
| [shshaw/Splitting](https://github.com/shshaw/Splitting/tree/d5a8fd0137e90770ae10d2e0e874a4a101161544) | LICENSE.md、src/plugins/chars.js及插件结构；[预览](https://splitting.js.org/) | MIT ©2018 Stephen Shaw；核心是字符/词拆分与CSS变量工具，尚需独立可授权、差异明确的实际效果，不能把库能力冒充20项动画，暂缓 |

## 实际导入和依赖

权威input-lock增加magicui和primitives，原三库ref保持不变。全部5个干净checkout经同一withPinnedInputs预检并从原始Git tree/blob生成快照。新增原始路径共28项；逐文件originalSha256、适配后sha256和适配说明记录在vendor各来源imported-files.json。另用git --no-replace-objects show逐文件复算，18+10个原始内容摘要全部一致，日志`.audit/twenty-source-identity.log`。

Magic UI只保留13组件及Button、ScrollArea、cn所需文件；cn去除Next网站元数据等非组件功能，样式仅抽取accordion-up/down、meteor、line-shadow四组变量/关键帧，不引入上游reset。Motion Primitives只保留7组件、useClickOutside和cn。组件算法保持原样；本地宿主、参数入口、键盘/焦点补充、降级和演示文案明确为本站适配。

新增直接构建依赖为react-use-measure、@radix-ui/react-accordion、@radix-ui/react-slot、class-variance-authority，精确版本写入package.json/package-lock。导出工程按来源选择实际依赖；所有最终bundle依赖许可从安装包收集，Inter OFL全文随所有嵌入该字体的工程附带。不使用上游字体或外链图片/音频/视频。

## 暂不计入的事项

此前已发布V005、CSP修复、旧组件补许可、字体覆盖修复、候选及重复效果均不计新增。本轮最终数量由20项完整验收结果决定；最终验证与部署状态见[实施记录](2026-11-02-2235-motion-multi-repository.md)。
