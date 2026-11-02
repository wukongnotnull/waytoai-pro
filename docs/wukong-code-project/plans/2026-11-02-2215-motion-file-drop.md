# 文件拖放区实施与验证

目标：收录一个差异明确的本地文件选择组件；沿用React/TypeScript、Git对象输入锁和静态生成架构。
约束：版本不升级、无新依赖、只处理本地File对象、不上传、不改共享过滤/沙箱/部署通道。

文件：输入锁及importer增加单个源码；catalog/settings/velora.tsx/preview.css定义三语条目和紧凑演示；file-drop.test.js覆盖目录和参考工程契约；生成public产物，README记录当前快照。

1. 失败测试：V005不存在，1 failed，见/tmp/motion-file-drop-red.log。分类核实后修正为既有forms/fields，先更新spec。
2. 实现：通过原始Git对象重新导入，保留上游算法与MIT全文；生成产物，运行专项检查。
3. 验证：输入锁、全量测试、生产构建/i18n、字体、独立工程重建、浏览器三语双尺寸和截图。结果待实际运行后写入。
4. 发布：检查完整差异，仅提交本任务文件，PR/CI通过后普通合并及原CI/CD部署，线上smoke和V005复验。失败停止。

## 实测结果

- Git对象导入成功，输入锁专项与新增契约16项通过；全量Vitest 113文件/1125项通过，Node97项通过，退出码均0。
- 生产构建46页，2004文件产物检查通过；i18n断言通过。Bootstrap Sass弃用及Node模块类型警告属于既有警告，无失败。
- V005与velora--magnetic-button两份导出工程真实提取到独立临时目录、npm install、Vite build通过；新工程未新增依赖。
- 字体补充生成完成，简繁新条目内容与共享/详情字体400字重联合字形检查无缺字，原有全字重字体测试通过。
- 三语1280/390浏览器：键盘原生filechooser、拖入/离开/放下、列表大小、多选、空选保留、提示词/代码剪贴板、暂停、减少动态可选文件、过滤卸载、末尾来源许可与目标无裁切通过。截图6张；浏览器零pageerror，外网请求全阻断。
- 既有baseline浏览器：第二批5项×三语×双尺寸及旧Canvas/DOM来源回归通过。共享settings/CSS使全部14份旧工程和三个bundle重新生成，均为可重现生成流程输出，没有手改生成文件。
- 已跟踪差异git diff --check无错误；加入新增导出文件后的暂存检查报告11行原样Microsoft许可证CRLF及生成文件末尾空行，属于保留上游文本/生成格式；排除该新工程后暂存检查无错误，未手改生成产物。主工作区未修改。issue无Project关联，仓库main保护API返回403（私有仓库套餐限制），不声称读取保护配置；PR使用普通合并且仅在CI成功后操作，不使用admin/force。
- PR、CI/CD、部署与线上验收待后续结果写入issue #68及自动化memory；当前记录不宣称发布成功。

浏览器补充脚本首次过滤检查使用英文显示名，繁中搜索后等不到iframe；诊断保存在.audit/file-drop-browser-first-diagnostic.log。按当前搜索契约改用稳定file-drop slug并主动滚入视口，重跑全部三语双尺寸；不修改产品过滤行为。

稳定slug版浏览器重跑退出码0，6组全部通过；截图滚回预览后补等700ms compositor绘制，另存file-drop-visible-{1280,390}.png与frame截图，并实际查看手机截图确认文件列表和反馈可见。

## 首轮发布与线上失败（历史记录）

PR #75已普通合并，main cd32465d979feac0b279547fb1c8a7790c47fb44；PR CI 41457526202和main CI/CD 41458147951均成功。部署后npm run smoke:deploy退出0（42 canonical URL、15私有路径等通过）。

线上catalog含15外部/407总条目，V005预览/工程/许可证HTTP200；真实浏览器setInputFiles等待输入框30秒超时。诊断控制台明确报CSP frame-src只允许Lucian目录，拒绝components/previews/velora--file-drop.html，iframe为chrome-error://chromewebdata/。三语父页响应头均证实；仓库deploy/nginx/waytoai-pro.conf:50同样只有Lucian目录。因此线上验收失败，不宣称本轮完成。

依据用户失败停止要求：停止后续提交推送/部署，不更改线上配置或绕过策略，不重复部署该产物。只读证据保存在.audit/file-drop-live-csp.json、file-drop-online-diagnostic.json、file-drop-online.log和screenshots/file-drop-online-diagnostic.png，#68已更新。README/spec/本记录作为已确认归属的本地诊断改动保留，下次先处理这个阻塞，勿重复导入V005。

下一步：限定Motion Prompt三语页面/本地组件预览目录的Nginx CSP设计、回归与按docs/deploy.md安装，检查字体策略并重新完成真实线上交互。此处仅列待办，未实施策略变更。

用户随后明确要求修复CSP并复验，已进入[限定CSP修复记录](2026-11-02-2215-motion-csp.md)；上述停止发布为首轮故障时的处理，不代表后续修复结果。
