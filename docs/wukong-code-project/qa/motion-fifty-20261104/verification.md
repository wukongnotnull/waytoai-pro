# 五十项批次验收入口

本轮以fresh fetch后的不可变main `445c4f5fd2192c7ffa18decd56e872e8e0aa3261`为基线（527总项/135外部）。目标新增至少50项：S050–S088与N012–N022；实现、候选和正式上线分开计算，未执行不计通过。spec依用户长期授权自审通过。

唯一持续更新验收记录：`/Users/wukong/.codex/automations/motion-prompt/run-20261104-50/acceptance-final.json`。新增清单、真实来源/许可、去重暂缓、输入指纹、各门禁结果、失败重试/未测项、CI与发布链接、完整墙钟和清理统一记于该记录；原始报告、必要成功截图和所有失败证据在同目录。此文件只作入口，不重复整理历史过程。

本地实际检查：先有逐项结果检查与失败证据，再进行精确适配；包含真实图库父子iframe中途减少动态、WebGL真实链接/画面、可见几何终态与键盘输入。完整必要验收、独立工程与发布状态按唯一记录核实，不能把早期预检或DOM存在计作最终通过。

发布按同一实现PR的必要CI、普通合并及现有`ci-cd.yml`/`docs/deploy.md`执行，之后运行`npm run smoke:deploy`及生产新增逐项交互/来源/原生复制。最终集中记录在[issue68](https://github.com/wukongnotnull/waytoai-pro/issues/68)，不另开记账PR或重复部署；不操作GitHub Projects。
