# 本轮来源审查与逐项差异

来源版本不升级；两源均为既有MIT输入锁，依赖来自既有npm锁，字体为本地Inter/OFL。所有新增raw文件由Git对象快照导入，并逐文件核对original/adapted SHA256。

| 本轮正式条目 | 最近存量与差异 |
| --- | --- |
| smoothui--emboss-surface | 154聚光灯/L369照片：成对材质明暗阴影随光向改变，而非光斑或卡片倾斜 |
| smoothui--folder-reveal | L369照片扇出：增加文件夹前盖与受控开合 |
| smoothui--time-machine-stack | L223粘附卡栈：改为索引驱动、手势穿行景深 |
| smoothui--ai-context-meter | M004进度环：实际上下文阈值与来源占用明细 |
| smoothui--ai-approval | A001待决队列：单个决策替换为不可二次选择收据 |
| smoothui--ai-task-list | L201流程图：嵌套列表分母推导和行内描边，不是节点工作流 |
| smoothui--switchboard-card | M002随机格子：三态微灯及用户切换离散编排 |
| smoothui--country-picker | A007筛选菜单：国家/区号搜索、模态焦点与键盘选择 |
| smoothui--pixel-brush-canvas | L387平行坐标刷选：栅格像素编辑/擦除/撤销 |
| smoothui--morph-icon | L380满意度脸：可复用SVG同骨架多形态几何变形 |
| smoothui--unlock-face-id | D016组合锁：模拟扫描括角/成功失败SVG与内容显隐 |
| smoothui--image-metadata-preview | L292过滤图库：单图按实测信息面板高度抬升 |
| smoothui--phototab | F001标签：图片覆盖胶囊与逐按钮实测光片，Radix原生键盘 |
| smoothui--ascii-render | 141像素化：本地图像亮度字符密度转换，可反相重采样 |
| smoothui--ransom-note | 原text入场：种子化每字符纸片材质/字体/斜切组合 |
| smoothui--ai-reasoning | F005思考指示：可开合过程文字，完成摘要和用户控制优先 |
| smoothui--ai-artifact | K007差异审阅：预览/源码双面工作区，不接受拒绝差异 |
| smoothui--social-selector | F001标签：图标选择环与域名/账号双行替换 |
| smoothui--pixel-flow-field | N010群游：采样文字约束的像素流场，不是邻居协同 |
| animata--vpn-widget | 原062开关：连接标签整体滑移并同步安全灯、固定服务指标 |

检索：前期Cult d71b1428、Bund c0746861、UI Beats e1c367ac均有源码/明确MIT，但本轮优先贯通已锁两源。Cult poll/family需要额外Radix/Vaul闭包；Bund磁吸/文字变形/流星重复，UI Beats普通按钮/渐变背景与已有近似，未导入，不计页脚。新搜索animation+React+MIT返回motion、react-spring、react-animations、react-three-fiber、react-move、pixel-art-react、rive-react、rodal：前五为底层运行库，不是直接可验收的新组件；pixel-art-react完整绘图应用与本次像素编辑同用途，未引入；Rive需要另外审查资源许可，不接入；rodal通用模态与049重复。检索失败/空结果不计候选。

排除：Animata notes/storage/study/sleep缺少本次所需真实状态动效或仅静态布局；shopping checkbox通用行为重复。Smooth AI citation与L224重复；exposure slider与D011近似；未为凑数纳入。正式新增仍以最终验收为准。

## 最终生产验收完成

本轮20项正式验收，缺口0，修复不额外计数。最终V10完整本地、必要PR/main CI-CD、官方smoke与真实生产检查全部通过；原失败/取消不覆盖。完整清单、环境、数量/矩阵、重试、证据和时间条件见[验证记录](../qa/motion-daily-20261104/verification.md)。按用户要求不操作Projects；清理在记录PR合并后实施，实际结果写持久验证记录、memory及issue68。
