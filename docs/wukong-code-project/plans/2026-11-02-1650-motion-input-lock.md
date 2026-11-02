# Motion导入输入锁定实施计划

目标：导入只消费锁定提交对象和摘要已验证的本地许可。

架构：输入锁文件集中记录版本；共享模块用Git提交对象创建输入快照；原导入器在写vendor前完成验证并沿用原转换。

技术栈：Node.js内置模块、Git、Vitest；不新增依赖。

全局约束：不改变九项效果、分类、提示词或来源展示；不新增依赖，不升级上游。sources.json继续只输出三库repo/ref，保留现有构建消费者兼容。

1. 新建校验模块的Vitest测试，用真实临时仓库确认错误版本、脏文件、本地许可篡改及提交对象导入行为；运行确认失败。
2. 增加input-lock.json，核实并锁定现有Inter许可；实现校验模块，导入器在写入前校验全部输入，再从临时Git快照复制，finally清理。
3. 用现有三库checkout实际导入、比较vendor字节；运行专项、图库、全量测试及构建/i18n，更新README缺口和本计划验证结果，记录issue。

## 验证结果

- 先运行新测试，确认11项因缺失输入校验失败；实现并补充边界后专项15项通过，包括错误提交、修改/暂存/删除/未跟踪文件、assume-unchanged、export属性、Git replacement、本地许可缺失/篡改、越界路径、锁定路径缺失、全部来源预检及临时快照清理。
- 核实Inter锁定提交的官方许可与现有文本字节一致，SHA-256已写入input-lock.json。禁用全局fetch执行真实三库导入成功，91个vendor文件导入前后SHA-256逐项相同。真实CLI输入缺失checkout时失败，91个vendor文件仍保持原样。
- `npx vitest run --maxWorkers=2`：110个测试文件、1109项通过；`npm run test:blockhoops`：97项通过。`npm run build`生成46页并通过1992文件产物检查；`node scripts/assert-i18n-dist.mjs`通过；diff检查通过。
- 浏览器抽查Velora Magnetic Button详情，真实预览、对应提示词和详情末尾许可正常显示；本次未改变预览源码或视觉，无新增效果。
- 已更新README：输入锁定及Git对象导入校验标记为已实现；数量/许可测试限制、三库耦合、逐项溯源清单和持续自动重建仍为待办。保留此前AGENTS与README规则整理的未提交修改，本次未提交或推送。
