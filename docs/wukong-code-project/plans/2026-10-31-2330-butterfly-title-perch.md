# 蝴蝶标题停栖实施计划

目标：按已批准修订，让蝴蝶落在头顶时人物无声哼歌，之后飞到标题“好”字右上角。
架构：状态模型管理 6 秒入场、3 秒哼唱和 2 秒转场；控制器根据真实字符锚点定位，向头像传递局部嘴型强度并定位音符。WebGL 仅变形嘴部纹理，保留现有表情和自然眨眼。
技术栈：原生 JavaScript、CSS、WebGL、Vitest、Astro。

全局约束（摘自 spec）：
- 保留附件画风和透明 WebP，不修改人物身份、现有头像表情资源和首页文字。
- 嘴型应轻微自然，不大幅拉伸整张脸；哼唱结束后完整恢复。
- 保留页面隐藏/离屏暂停、正常手机滚动、键盘激活与素材失败回退。

1. 修改 butterfly.test.js：验证新时间线、标题落点、从标题重播和各阶段中断。运行测试确认旧行为失败；修改 butterfly.mjs。
2. 修改 butterfly-controller.test.js、hero.test.js：验证真实文字锚点、哼唱传递/清理、重播和减少动态效果。先失败后修改控制器、三语言标题与 Hero 音符元素。
3. 新增 humming.mjs/.test.js 并修改 portrait/index.test.js：验证哼唱包络和嘴型 uniform、停止与拖拽清零；实现局部嘴部纹理变形，移除原剧情点头和眨眼。
4. 运行 npm test、npm run build、git diff --check。浏览器验证桌面/手机完整剧情、嘴型、标题落点与重播；更新 Issue #46。

批准依据：用户“批准修订 spec，采用 A”。规范：../specs/2026-10-31-2323-butterfly-title-perch-design.md。
