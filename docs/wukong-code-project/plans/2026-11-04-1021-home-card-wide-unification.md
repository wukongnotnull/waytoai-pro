# 首页宽屏作品卡统一实施计划

目标：把用户认可的Motion Prompt样板推广至全部13张首页作品卡。

采用首页皮肤隔离统一外壳；三张原样片仅在自身CSS中补必要的首页容纳规则。原有DOM、字幕数据及12秒播放器保持。技术为现有CSS、DOM/SVG和WAAPI，无新依赖。

约束：2.18:1、24px内边距、分类小字12px及语言行高、无画框角标/字幕；原gap/导航/正文/顺序/ARIA/时序保留；Showcase不改变。

1. `spotlight-stories/ratio.test.js`：补首页覆盖与共享皮肤隔离的行为检查，先运行失败。
2. `styles/ds/skins/home.css`：替换Motion独占试样为首页13卡的外壳/分类/比例/chrome规则。
3. `spotlight-stories/qnoto.css`、`blockhoops.css`、`pangu.css`：释放各自字幕槽，并按实际容纳风险最小适配。
4. 运行直接专项并检查样式差异；浏览器执行13卡×三语×三尺寸的局部布局检查及逐卡截图，关键场景有问题才针对性修正。
5. 更新设计系统的当前首页说明、QA与Issue #83；检查并保留活跃工作区和独立提交，清理本轮确有的闲置项。
