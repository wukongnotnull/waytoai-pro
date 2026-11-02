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
