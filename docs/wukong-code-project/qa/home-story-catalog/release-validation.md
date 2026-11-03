# 首页剧情动画发布验证

2026-11-03。用户已明确要求“发布”。

## 发布闭包

从 origin/main `092271938c7f038de00367a0323a3f23d4733786` 建立独立发布工作区，仅迁入首页13张剧情、三语文案、3:2外框、共享播放器及对应验收记录。保留 main 的加载骨架、locale 参数、编码修复与CI配置。原工作区并行修改的Nginx、部署说明、Motion Prompt说明及字体JSON补字脚本未纳入。

10份字体用当前main既有的 `npm run fonts:subset` 对合并后源码重建，覆盖1758个源码字符，含最新main“累”字及新增字幕。没有搬用旧工作区生成的字体；历史样片QA中的JSON补字流水线仍是阶段历史，非本次发布所用脚本。

历史日志由忽略的 `.log` 转为 `.txt` 保存；仅清理行尾空白及多余文件尾空行，测试正文和结果未改。

## 本地发布检查

- `npx vitest run src/components/spotlight-stories src/components/spotlight-motion.test.js src/components/product-spotlight.test.js src/site/design-system.test.js src/styles/hero-buttons-size.test.js src/site/home-client.test.js`：15文件、165测试通过，见 [日志](release-tests.txt)。
- 字体覆盖/多语言字体专项：2文件、11测试通过，见 [日志](release-font-tests.txt)。
- 字体子集重建成功，见 [日志](release-fonts.txt)。
- 字体完成后重新 `npm run test:i18n-dist`：46页、2148产物文件，三语断言通过，见 [日志](release-build-final.txt)。
- 浏览器发布构建 http://127.0.0.1:4322：1280/390px × 简/繁/英共78个视觉区，全部3:2（像素误差≤0.00521px）、无页面横向溢出。三语实际启动后均观测41个当前可见故事轨道，全部running、12000ms、无限循环。暂停按钮使轨道暂停，Space恢复。完整动画逐项验收仍见本目录和原样片记录。
- 独立审查保留main页面参数，未带入无关并行任务。

## 自动发布

通过PR检查后合并main，使用仓库原CI/CD的构建产物、服务器暂存同步与线上冒烟。生产结果与准确PR/提交/运行链接追加到 [Issue #83](https://github.com/wukongnotnull/waytoai-pro/issues/83)。
