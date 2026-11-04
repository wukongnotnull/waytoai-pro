# Motion Prompt 新一轮至少50项真实新增

## 问题与目标
用户在前轮20项已合并上线后要求再跑一轮，新增不少于50项。基线为fresh fetch origin/main实际445c4f5fd2192c7ffa18decd56e872e8e0aa3261（527总项/135外部）；前轮S030–S049与全部存量不重复计数。spec按用户长期授权自行审查通过。

## 架构与组件边界
沿用输入锁、Git对象快照导入器、现有11来源pack、隔离iframe与既有分类。优先SmoothUI已锁提交bc49c8cf58607b94a4bb07c0cc54d613c3edacbd中尚未收录实现；候选须逐项源码/依赖/许可/最近存量比较。只收录至少一种真实视觉、交互或用途差异的完整组件；同一组件的多个shader、配色或方向参数仍只算一项。候选不等于新增，失败或重复须替换。数量达到50实际验收后停止扩张。

## 接口、数据与行为
每项独立ID、slug、三语名称/说明/规格/用途/可复制提示词，使用现有taxonomy；源码版本、本地完整许可和来源在详情最末，完整导出Vite工程含本地依赖闭包/样式/参数。新增UI和演示保持真实行为，模拟回调明确标注本地，不申请网络或设备权限。资源本地化；既有clock、reduced偏好中途切换、暂停、可见性和卸载契约不放宽。

## 约束、兼容与非目标
原始main不可变基线生成validation-plan；不升级锁定上游、不手改vendor/生成物。无Pro、视频/模型；不改变既有ID、深链、分类过滤/排序和沙箱allow-scripts。主工作区用户改动不动，在codex/motion-daily-20261104-50隔离工作树执行。不上看板。一个实现PR，必要CI通过后普通merge由现有ci-cd.yml上线，无额外通道。

## 错误处理与运维
依赖或许可不明、重复、核心效果/移动端不可用不收录。行为修复先写实际风险失败检查后改适配。保留所有失败证据，修复重跑失败与受影响范围，不重复无关成功检查；输入变更重新冻结计划。合并/部署失败暂停后续发布，记录真实阻塞。唯一最终记录位于/Users/wukong/.codex/automations/motion-prompt/run-20261104-50/acceptance-final.json，其余位置引用，不把尚未执行当成功。

## 验收标准与测试
50项各自真实效果/关键操作、桌面/手机布局与适用键盘/触摸/暂停/reduced/回退检查；三语文案/唯一分类/输入/资源/许可和完整导出自动契约，代表三语浏览器排版。所有新增原生提示词与代码复制单流；同语言实现不机械重复。完整导出逐项闭包检查，共用模板选代表实际独立安装构建，特殊路径分别验证。定向检查后冻结输入，按现有工具真实计划运行必要daily/live，必要本地build与静态契约，仓库CI按影响范围不可跳过。生产smoke后逐项真实交互/来源/复制，代表手机/三语/reduced及修复风险。记录实际新增与正式上线数、差距、失败重试、未测项、CI/部署链接和完整墙钟。只清理本任务已合并闲置分支/worktree，保留用户正在查看的上轮任务及主工作区。

## 首次本地收录时间
新增50项的排序记录采用本任务隔离树中预览首次生成的文件birth time，按UTC整秒分组；原始读取与当前预览摘要保存于证据根first-local-inclusion.json。它表示本地实施时间，既不计作验收通过，也不表示生产发布，既有addedAt保持不变。

## CI失败诊断补充
同提交Node20全套通过，Node22旧Kokonut分支冻结测试出现5秒超时；本地独立及与日更fixture并发37项均通过，根因尚未确认。先在原超时与所有原断言不变的前提下补阶段诊断，并在测试runner超时时由afterEach在关闭页面前留JSON/PNG，现有CI失败时上传这些必要证据；再据真实阶段证据修复。此步骤不改变产品、daily/live运行逻辑或构建产物；以完整文件SHA清单验证v4产品/检查证据与后续CI诊断提交的等价范围，不宣称已有通用缓存或将未执行范围计通过。

## 共享样式许可闭包修订
最后复核发现完整导出共享preview.css包含Velora/Fluid注册表主题、MagicUI及Animata原始CSS和Tailwind预设，但原生成器只附主组件来源和字体/依赖许可证，其他pack缺少相应共享CSS的全文声明。新增全185项导出及本地许可证链接的实际全文契约，先RED再修生成器：保留主来源声明，并按真实共享样式来源追加尚未包含的完整上游许可及锁定版本，不猜作者/年份，不手改vendor/生成物，不变来源pin、预览/交互/沙箱。PR106已合并，原main部署在暂存同步时取消，实时生产探测仍为135外部/527总，尚未发布本轮50；需一次实质性许可修复PR而非收尾记账PR，沿现有CI/CD重新发布。重新核对所有185实际导出及局部版权差异、代表完整工程实际还原安装构建、修改导出的实际原生复制（所有185项简中桌面逐项实际完整代码复制一次；未改提示词/复制实现，复用已有三语/尺寸/行为证据）；已有逐项效果/布局证据仅在真实渲染产物及运行处理器保持逐字节相同时复用，不把未执行项计通过。

## 验收器重复定位修订
PR107云端trace已证明Kokonut冻结测试的各原生操作与可见性检查均成功，但同一文本每次scroll/readable/ink分别重新定位，单次约80ms的重复往返累计耗尽5秒测试预算；另一次元数据检查顺序逐格读取八格也达到全局预算。保留所有原始断言、交互与超时：文本一次解析真实ElementHandle，在同一可见性+墨迹检查内复用并finally释放；元数据八格以一次evaluateAll原子读取，沿用原opacity>.99/可见比例>.98等谓词，仍须实际八格及图像完整、加载与上下位置断言。增加真实浏览器批量可见性反例测试，防空批、透明、裁剪、零尺寸、隐藏及屏外假通过。只改验收往返，不改变产品渲染或许可内容；CI覆盖所有消费者。

- Cloud CI 41856269463 preserved traces show successful repeated `iframe >> enter-frame` selector resolution costing 100–160ms per operation; the complete real edit passes but exceeds the unchanged 5s fixture budget. Cache the exact ready opaque Frame in this fixture once, retain every native action, visibility/geometry assertion, original timeout and sandbox assertion. Verify the same regression locally and both required CI environments. Earlier handle batching alone was insufficient; no product effect change.
