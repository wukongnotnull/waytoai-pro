# 首屏蝴蝶实施计划

目标：实现已获批的首屏蝴蝶、视线追随及温柔停栖互动。
架构：独立蝴蝶状态模型与 DOM 控制器通过 Hero 内部事件向头像传递注视和回应姿态；头像保留原有物理与表情逻辑。
技术栈：Astro、原生 JavaScript、WebGL、CSS、Vitest、透明 WebP。

## 全局约束（摘自 spec）
- 保留蓝紫轻漫画风格及图片透明背景；不改变首屏文字、主布局或头像原有表情资源。
- 手机端保留纵向滚动，不因蝴蝶交互阻止正常滑动。
- 页面隐藏、首屏离开视口时暂停动效，恢复时不累积后台时间。
- 不添加声音、文字气泡或无限循环入场。

## 文件和任务
1. 新增 portrait/butterfly.mjs 与 butterfly.test.js：状态转换、路径、问候姿态及暂停时间。先写测试并执行 npm test -- src/components/portrait/butterfly.test.js，确认缺失行为失败；实现后运行通过。
2. 新增 portrait/butterfly.js 与控制器测试：素材就绪后入场、可见性暂停、响应系统偏好、拖拽中断、重播及错误回退。
3. 修改 hero.js、三语言 home.js、_sections.css 和 home-client.js：语义按钮、透明素材、独立左右振翅、响应式样式和初始化。
4. 修改 portrait/index.js 并扩展现有测试：接收注视目标与问候姿态，拖拽优先并发送中断事件；验证手机追随、问候眨眼和恢复原视线。
5. 转换附件为 WebP。运行全部 npm test、npm run build、git diff --check；浏览器检查桌面/手机/减少动态效果和控制台。记录结果到 Issue #46。

Spec: ../specs/2026-10-31-2303-hero-butterfly-design.md（用户已批准）。功能代码保留工作区供用户审阅，不自动部署。
