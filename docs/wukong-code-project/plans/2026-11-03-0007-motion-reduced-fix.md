# 减少动态修复实施记录

目标：修复3项功能终态，并完成原20项的完整复验和发布，不新增卡片。
架构：仅本站宿主暴露reduced/veil状态并用隔离CSS提供即时终态；上游、输入锁及全局时钟守卫不动。React/TypeScript/CSS、Playwright、Vitest、Vite。

全局约束：保留427目录、35外部组件、全部ID/深链/分类/三语/复制/署名契约，不新增来源筛选。不把修复计入新20项。不取消全局暂停/减少动态、不引入轮询、不放宽CSP/Permissions-Policy或沙箱。

文件：primitives.tsx与preview.css（局部修复）、reduced-checks.mjs与reduced.mjs（有效可见性持续测试）、live.mjs/extra-lifecycle.mjs（复用严格断言）、ci-cd.yml（现有浏览器阶段加入回归）、生成产物、README及本记录；保留上轮3份诊断。

步骤：
1. 浏览器失败测试：未修复构建+preview，首次reduce/动态切换，3项各自红；保存几何/opacity及截图。
2. 最小wrapper/CSS修复；同一测试由红转绿，全36组及正常/关闭/重开/模式恢复通过。
3. 全量测试、构建/i18n；还原五来源工程安装构建，并在独立primitives工程确认减少动态终态。
4. 本地全210组与20项生命周期，检查截图；再提交/PR/CI/普通合并/部署/smoke/生产完整重验。

状态：spec已自查并按长期授权通过；开始TDD。用户本轮明确授权继续上轮停止后的修复和发布；上轮失败不抹去。


## 本地实施与验证

- 分支codex/motion-reduced-fix从main7663584创建，保留上轮3份未提交诊断；spec903dea7，自查后默认通过。首次git fetch遭网络瞬时错误，独立重试成功，未重置工作区。
- 几何/可见性浏览器TDD：6/6正确失败（98px、裁切交集0、8层opacity错误）；3个宿主状态属性与7条隔离CSS规则修复后全36组通过。第一轮全量包含宽度余量294px及CSS默认180deg被浏览器省略的序列化断言问题，分别修正可用宽度计算和实际方向解析，没有改上游mask算法。四工具切换/可见内容/重复关闭/外点/Escape均验证，关闭时处理冻结AnimatePresence残留面板。
- 复制激活诊断：原生产策略下延迟6秒writeText（isActive=false）被拒绝；即使测试浏览器授予读写仍失败。原生write(ClipboardItem)在点击中开始、Promise<Blob>6秒后提供数据成功（clipboard-promise.log）。原copyCode在fetch后才writeText，因此修订spec增加最小共享复制时序修复。
- 复制TDD：修正测试fixture的重复hashchange与实际英文反馈后，对旧main运行2失败/1通过；修复后3通过。分别证明同步调用真实write早于fetch、数据完整、原后备和网络失败反馈不冒称成功。未修改提示词复制或服务器权限策略。
- 最终1144 Vitest/118文件、97 Node、生产46页/2050文件安全检查及i18n通过；输入锁/字体/分类/许可契约保留。未动vendor、来源ref、依赖、Nginx、全局frame/mount。
- 7份导出工程独立npm install/Vite build：VeloraFileDrop、FluidDropdown、LibrariesMetalFX、MagicFileTree、Primitives的3修复项。临时目录见.audit/reduced-reference.log；3修复项在680×382及342×192独立Vite预览、OS减少动态交互也全部通过（reduced-reference-browser.log），无需图库html状态。
- 本地最终35×3语×2宽210组件组+12旧Canvas/Lucian完整复制通过（reduced-local-full.log/results.json）；20项像素/时钟暂停、实际筛选/滚动卸载、3能力降级/touch通过（reduced-local-lifecycle）。严格36组与6组6秒慢资源复制通过，新命令接入现有CI浏览器阶段，不访问生产；测试服务直接Node启动并结束时关闭。
- 手机搜索300px/面板完整内容/Reveal后清晰图案的截图已查看；完整三语双尺寸截图在.audit/reduced-previews。网络慢响应测试保留真实代码内容、原生API结果，属于明确的故障注入，不与未拦截生产验收混淆。
- 自主源码/文档格式检查通过；生成代码附原样第三方许可CRLF保留，不手改产物。下一步PR CI→普通merge→现有CI/CD→smoke→真实生产210+12/严格36/生命周期/慢资源6组，最终结果另同步issue与PR，不提前宣称生产已修复。
