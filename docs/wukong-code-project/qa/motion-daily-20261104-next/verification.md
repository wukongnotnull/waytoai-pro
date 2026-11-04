# 本轮唯一验证记录

状态：实现与本地验证中；正式上线新增仍0/20，未发布。起始2026-11-04T08:36:32Z；不可变main基线2e9e01dc712fc98af604d1ddd2cda448cdac004a。08:40:12错误自行收尾后按用户要求接续，完整墙钟包含中断区间，不冒称连续有效工作。

## 输入与清单

S030–S049为本轮实际实施20项，目录527/135生成量不等于正式验收量。来源、用途/交互差异、暂缓项及适配约束见本轮spec；所有源码/适配由输入锁、raw Git对象及reviewed-adaptations精确计数生成。MIT原文、54文件原始/适配SHA复核见证据根raw-input-verification.json（最终冻结后重写）。上一批S011–S029及N011不重复计数。初始候选扫描的OTP、新增闭包和近似diff/branch等未收录。

## 唯一证据根

/Users/wukong/.codex/automations/motion-prompt/run-20261104-next

原始入口初筛candidate-input-review.json；最终规划清单planned-entries.json需以实际catalog核对。nearest-baseline.json及spec记述对最相近Lucian源码的直接比较。first-local-inclusion.json保存实际新preview birthtime，排序history按UTC秒记录首次本地生成，不代表生产时间。

## 实际定向验证与失败

首项引用卡3组短框检查及完整工程独立安装构建已贯通（citation-preflight2/results.json、citation-reference.log）。首次缺预览RED保留；短框裁切/冻结透明先失败后适配。

next20-preflight2：60组中32通过28失败。next20-preflight3：55通过5失败；failed3-preflight4：9组7通过2失败；gallery-preflight5：2失败范围重跑2通过。产品根因包括冻结中间态、曝光defaultValue随drag输出重定位、已提交卡退出/原生轨道/SVG目标未收敛。测试夹具问题包括同slug跨pack筛选、图标+文字重复accessible name、对非focusable图片发送Enter取消选中，以及未等待触摸异步结果；均保留原日志/截图，不计成功。

capability-next：4/4真实Canvas缺失回退；native-touch-next首轮5/6，补齐移动端宿主viewport元信息并等待相同预期触摸结果后native-touch-next2为6/6。prompt-ime-red确认IME中的Enter错误发送，已按TDD准备精确guard，尚待复验。

相关Vitest首次501项中495通过6失败，失败为排序新日期记录及补充字库缺字。生成chronology/补充字体后失败范围+新目录36/36通过（failed-contracts-green.log）；不能表述为全项目测试通过。后续代码变更按影响补验。

独立工程citation和dither-image均实际还原安装构建（reference-final1.log），随后IME改动使SmoothUI整包导出变化，不能复用此旧完整指纹；最终须再次重建代表工程并记录导出摘要。

## 尚待门禁

定向最终修复、冻结输入和真实validation-plan、必要相关静态检查/生产构建、计划要求本地浏览器/原生复制与生命周期、最终参考工程、必要PR CI/普通合并/main CI-CD、smoke及真实生产新增逐项检查。未执行不计通过。来源页脚仓库集未变，无本轮页脚专项；未变存量只按实际计划扩大，不无条件复跑历史专项。

## 清理

工作树 /Users/wukong/Documents/waytoai-motion-daily-next，codex/motion-daily-20261104-next。本轮未合并，保留；用户主工作区首页任务不动。最终清理及耗时待交付时补入。

## 首次冻结矩阵的会话夹具根因

local-daily-v1在会话桌面toggle出现阅读位置失败，daily和native复制流均停止；原日志、失败图及interrupted.json保留，不计完整通过。12次直接scrollTop赋值诊断7次失败：初始化平滑滚动最后一帧在setter后到达，旧Jump按钮已存在，不能证明真实向上阅读已完成；追加内容时旧程序滚动又启动。改用真实鼠标滚轮向上、核实实际top再追加，独立12次正常/60ms后MQL均保持top=0，未修改产品源码或断言。持续检查改为同样真实滚轮动作，仍要求新增消息不带离阅读位置、返回最新实际到底；该验证代码变化须重新生成计划，原始V1不复用为完整成功。

## 发布前冻结快照

Node22.23.2、当前package-lock独立npm ci。最终定向43/43与失败契约范围36/36通过；生产构建46页/2274文件安全检查、三语产物检查通过。54输入文件raw Git对象/适配SHA匹配；20导出文件、参数、命名配置、依赖与许可完整性已检查。最终完整SmoothUI导出代表citation重新独立安装构建（reference-final2.log），完整导出指纹export-completeness-final.json；同包同模板/闭包，未声明通用缓存。原始上游源码/生成导出中的尾随空白保留，本站手写文件无diff-check空白问题。

冻结V2由原始不可变base生成（frozen-plan-v2.json），因共享CSS/执行入口按现有实际能力执行135 browser refs、100 daily refs，1800 daily组合与810原生复制+12旧代表；默认daily2worker与唯一原生剪贴板流，不篡改计划。创建草稿PR时这两路尚在进行，不把局部通过计为完整验收或正式上线。PR CI可以与本地执行重叠，合并仍须所有必要结果成功；若失败只在同一PR修复并重验。

本文件为发布前事实快照；最终CI/部署/生产验收、正式新增数、完整墙钟与清理统一见[issue68最终集中记录](https://github.com/wukongnotnull/waytoai-pro/issues/68)及同一证据根acceptance-final.json。后续纯验收状态不另开收尾PR或重复部署。

## 已操作状态暂停缺口（V3）
local-daily-v2完整1800/1800通过、new20-lifecycle初始状态20/20及内建XY回退通过，但不能覆盖绘制后的暂停。active-pause实际产生尾迹/曲线墨迹后先失败，持续active-pause-red再现尾迹恢复残留/暂停清空墨迹和力场复位。修复稳定图片props身份及冗余paused绑定，保持全局冻结clock不变。原V2原生复制流停止，日志/截图/interrupted.json保留，不作完整通过。代码变化必须重新构建/冻结V3并验收；此修复不增加条目数。

V3定向真实暂停/减少动态9/9通过；相关静态、排序与计划测试52/52通过，生产重建46页/2274文件及三语检查通过，最新完整工程drawing-cursor已实际还原安装构建（reference-final-v3.log）。V3计划重新冻结，仍按真实工具要求运行1800 daily与810原生复制+旧12；V2 CI41807576727成功仅为旧输入证据，不能替代V3必要CI。最终执行结果写入外部唯一acceptance-final.json及issue68集中记录，避免纯记账PR/重复部署。
