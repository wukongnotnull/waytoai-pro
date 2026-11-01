# Block Hoops 作品迁移

状态：依据用户 2026-11-01 长期授权自动批准。关联 issue #47。

## 问题与目标
将 `/Users/wukong/Documents/blockhoops` 的完整篮球模拟接入本站，参考 Spider Turret 的作品展示模式。使用独立 worktree，源项目与主工作区不变。

## 架构与组件边界
在 `src/site/blockhoops` 保存模拟、渲染、UI 与音频模块；沿用 registry、PRODUCT、ProductLayout 与顶栏。原项目 Three.js 0.160 使用独立 npm alias，现有 Spider Turret 依赖不变。CSS 限定在作品容器，镜头按容器尺寸计算。

## 接口、数据与行为
新增 `/block-hoops/` 与 `/en/block-hoops/`、`/zh-TW/block-hoops/`，加入首页作品列表、sitemap 与 SEO。页面采用本站顶栏与本地字体，保留篮球场景的配色和控制体验。页面语言决定作品语言，移除重复的面板语言选择。简繁英静态与动态文案同步。每次进入声音默认关闭；其他设置与比赛胜场沿用独立 localStorage 键。

## 约束、兼容性与非目标
完整保留 4v4 模拟、比赛规则、球队 AI、镜头、昼夜天气、音效与结算统计。不引入 CDN、远程字体或 iframe。不修改原始 blockhoops 项目。按用户后续明确授权，提交当前分支、创建 PR、CI 通过后合并并通过现有 GitHub Actions 发布。

## 错误处理与运维
提供加载、JavaScript 关闭及 WebGL/模块加载失败提示；文案使用当前页面语言。保留上游纯逻辑回归测试。

## 验收标准与测试
三语路由有正确 canonical 与语言链接，首页可进入；单一 h1，顶栏与控制按钮互不遮挡；桌面与手机场景按容器显示。模拟回归、迁移测试、本站全量 Vitest、构建与产物安全检查通过；浏览器验证场景、暂停、控制面板、天气、语言及窄屏布局。

2026-11-01 修订：根据用户明确要求，公开路由统一改为 `/block-hoops`（含三语路径、首页入口、语言链接与 SEO）；内部模块目录保持原名。

2026-11-01 发布修订：用户明确要求提交、PR、合并与发布。测试脚本须兼容 CI 的 Node 20 与 Node 22，使用 shell 展开原作测试文件列表。发布后检查三语作品页与线上冒烟测试。
