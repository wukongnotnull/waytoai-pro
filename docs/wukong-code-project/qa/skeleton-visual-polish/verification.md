# 静态骨架视觉优化验证

日期：2026-11-03。基线：origin/main 0222e4b。分支：codex/skeleton-visual-polish。
对应 [spec](../../specs/2026-11-03-1956-skeleton-visual-polish-design.md) 与 [issue #89](https://github.com/wukongnotnull/waytoai-pro/issues/89)。实现验收后用户已授权发布；实际发布结果补充在原 issue 和本地归档，见[发布范围](release.md)。

## 修改与证据

产品改动仅为 src/styles/loading-state.css：移除白色留边和大面积灰块，使用主题底色、随宿主宽高展开的静态预览线框；目录为 16:9 细线缩略框加长短标题条；状态文案统一留白，重试按钮保留可见焦点且增至至少 44px 高。服务器标记、JS、200ms/10s、就绪、重试、三语和缓存协议无改动。

发布前用户指出初版线框过小，已取消宽度32%/160px上限：覆盖层保持100%宿主尺寸，轮廓宽高各约88%（面积约77%，四周各6%留白），内容线宽44%。手机真实测量：加载区350×196.875，覆盖层350×196.875，轮廓308×173.25；没有扩大或缩小真实内容布局。新尺寸重新通过相同60项加载契约、构建及7个代表浏览器场景；结果文件与下方“调整后”截图已更新为新尺寸。

用户指出的同一条目「画中画甩入角落」通过真实延迟 `/motion-prompt/lucian/previews/347.html` 截图；仅在比较旧版截图时替换为基线 CSS，页面及占位标记相同。

| 调整前 | 调整后 |
| --- | --- |
| ![旧版](card-before.png) | ![新版](card-after.png) |

目录与失败反馈：[桌面目录](gallery-desktop-light.png)、[手机英文错误及键盘焦点](detail-phone-en-error-keyboard.png)。产品小屏：[等待](qnoto-pending.png)、[英文慢提示](qnoto-slow.png)。

## 实际执行结果

- `npx vitest run src/site/loading-head.test.js src/site/loading-state.test.js src/site/product-loading.test.js src/site/motion-prompt/loading.test.js`：4 文件 / 60 测试通过，退出 0。
- `npm run build`：46 页成功，构建内置发布安全检查覆盖 2148 文件，退出 0。既有 Node 模块类型、Sass 弃用和大包提示仍存在，无新增构建错误。
- `node scripts/assert-i18n-dist.mjs`：通过，退出 0。
- `git diff --check`：通过，退出 0。
- Chromium 代表页面 7 个场景通过：桌面浅色目录；手机繁中深色目录；同一卡片桌面/手机；手机英文详情失败与真实键盘重试；深色 3D 占位及就绪；英文 Qnoto 小屏从 pending 到 slow 再到 ready。明暗检查使用站点已有主题类，不引入产品主题开关。

目录确认六张占位、响应列宽、内容就绪退出；单卡确认重试按钮仍隐藏且没有额外停靠点；详情确认 44px 重试、可见键盘焦点与恢复；3D 确认延迟入口时占位、实际就绪移除。结果见 [results.json](results.json)。

Qnoto 在 390×844 下只延迟壁纸：底层 MacBook 图片先 ready，上层编辑器等待期间可真实点击输入；内屏约 274×178，10s 后英文慢提示两行 42px，加 44px 按钮完整位于宿主内；释放后壁纸 ready 且反馈移除。结果见 [qnoto-result.json](qnoto-result.json)。

## 范围与失败归因

本次为可逆纯样式修改，使用既有加载契约测试和上述代表性视觉检查；未重跑全站组件交互、复制、上游参考工程等矩阵。没有新增仅复述 CSS 值的测试。

初次截图脚本选中了过滤后隐藏的首张卡片，已修正为可见卡片。Qnoto 首跑使用非本站尾斜杠路径而得到 404；随后尝试点击已经自动展开的 notch，被其面板拦截。修正为真实无尾斜杠 URL、直接操作已展开的编辑器，全部状态与尺寸断言随后通过；没有强制点击或修改产品交互。原始 harness 说明保留在本工作区 `.audit/skeleton-style/`，最终尺寸复验位于 `.audit/skeleton-size/`。

## 工作区收尾

已获取并检查远程分支状态。仅 main/origin/main 为已合并基线；其余分支有独立提交、未提交工作或正在占用的工作区，无可安全删除的闲置分支/worktree。本次分支与截图证据保留供评审和后续发布；首页、CI/CD、动效整合任务的工作区均保持原状。
