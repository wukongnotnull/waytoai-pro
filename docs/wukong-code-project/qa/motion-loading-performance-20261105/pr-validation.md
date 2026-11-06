# PR 验证补充

用户于 2026-11-05 授权推送、创建 PR，并在相关检查通过后合并部署。
PR：[113](https://github.com/wukongnotnull/waytoai-pro/pull/113)。发布最终状态以 PR、Actions 与 [issue 112](https://github.com/wukongnotnull/waytoai-pro/issues/112) 的发布记录为准；`verification.md` 保留实施阶段的本地验收快照。

首轮 [CI 42009233762](https://github.com/wukongnotnull/waytoai-pro/actions/runs/42009233762) 的主环境测试、生产构建和三语断言通过。Node 20 任务有 1 项排序测试超时：一个用例连续验证三种时间排序下的所有分类，耗时 5088ms，超过默认 5000ms；其余 1775 项通过，没有排序结果断言失败。

相同提交在本地 Node 20.19.0 单独运行该用例通过（测试耗时 1.88s）。将三个独立排序契约拆成参数化用例，各自保留完整目录和分类断言、默认超时；没有禁用测试或修改产品逻辑。

修改后定向命令：

```sh
npx --yes --package=node@20.19.0 node node_modules/vitest/vitest.mjs run src/site/motion-prompt/sorting.test.js
```

结果：1 文件、19 用例通过，0 失败，退出码 0。原来一个复合用例拆为三个，数量增加 2，不表示新增产品行为。原始本地结果保存在 `.audit/motion-loading/release/node20-sorting.txt`。修订提交推送后必须等待对应 CI 成功，才可合并发布。
