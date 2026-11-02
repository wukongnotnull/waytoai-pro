# Motion Prompt 限定目录CSP修复

## 问题与目标
PR #75已经部署，但生产三语父页CSP只允许Lucian目录，拒绝components/previews，真实浏览器V005输入框超时。既有全站smoke未检查CSP，导致HTTP200掩盖动效不可用。用户要求修复限定目录并复验线上交互。spec按长期授权自查通过，直接实施。

## 架构与边界
仅改权威Nginx vhost的路径映射及针对它的回归/部署验收，不改动效算法、来源版本、依赖或沙箱。只允许Motion Prompt简繁英HTML页嵌入两个绝对路径目录：https://waytoai.cn/motion-prompt/lucian/previews/ 和 https://waytoai.cn/motion-prompt/components/previews/。其他页面/资源frame-src仍为'none'。精确页路径及index.html形式可带查询参数，不匹配相似前缀/子路径。

## 接口、数据与行为
外部预览在不透明origin iframe中使用内嵌Inter WOFF2；仅/motion-prompt/components/previews/<合法小写文件名>.html响应的font-src允许'self' data:，其他页面/资源仍仅'self'，不扩大至全站。沙箱继续allow-scripts，不增加same-origin。其他CSP指令/Permissions-Policy保持原值。

部署smoke新增三语父页、Lucian/外部预览、非图库页面/资源的CSP精确检查，缺失、旧目录列表、通配或越界放行均失败。保留原URL/下载/私有路径验收。浏览器对所有15项外部组件、Lucian及Canvas代表项检查真实挂载、字体、可操作能力、暂停/减少动态、末尾来源、复制；三语双尺寸覆盖V005与旧5项，并保存截图。

## 约束、兼容与非目标
不新增来源、过滤器、模型、Pro内容或发布通道。上次失败后三份已确认归属文档保留并纳入本次记录，主工作区不变。不调整HTTPS/缓存/分析服务等其他配置。

## 错误处理与运维
PR测试和CI通过后普通合并。配置安装按docs/deploy.md：先核实线上原文件与旧权威版本一致，锁定内容摘要并备份，安装新权威副本，nginx -t通过才reload；校验或reload失败恢复备份，拒绝覆盖并发变更。现有CI/CD继续部署静态产物。三语响应头、完整smoke和实际线上iframe均通过才标记完成。

## 验收标准与测试
先添加会拒绝当前旧映射的回归测试并确认失败，再实现最小映射修复和smoke。运行Nginx头部专项、全量Vitest+Node、生产构建/i18n；实际Nginx临时fixture或完整候选配置校验、生产配置逐字一致检查。记录安装备份和最终CI/CD。线上失败时停止并保留诊断，不以本地预览或HTTP200代替真实验收。
