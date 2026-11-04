# 首页宽屏卡片与控制区移除：合并验证

2026-11-04，用户进一步要求“合并到远程main”。不操作GitHub Projects。

## 合并范围

从最新`origin/main=720be8f`建立独立分支`codex/home-wide-cards-20261104`，只带入已确认的13张首页宽屏卡片样板和移除暂停按钮：9个源码/测试/设计系统文件，以及对应spec、计划与两组本地验收证据。未复制旧工作区其他配置、字体、图库及部署改动。

根工作区旧`build-home.js`缺少远程已修复的两处`locale`传参；实际合并文件以远程为底，只删除按钮块与无用导入，保留二维码弹窗、页脚的语言参数。共享播放器及12秒剧情未改变。

## 本地分层验证

在独立分支运行：

```
npx vitest run src/components/spotlight-stories/ratio.test.js src/components/spotlight-stories/integration.test.js src/components/spotlight-stories/catalog.test.js src/components/spotlight-stories/player.test.js src/components/spotlight-stories/qnoto.test.js src/components/spotlight-stories/blockhoops.test.js src/components/spotlight-stories/pangu.test.js src/components/spotlight-motion.test.js src/site/design-system.test.js src/styles/hero-buttons-size.test.js
```

10文件107测试通过，退出码0。原始输出见[专项日志](home-card-wide-unification/merge-tests.txt)。源码差异检查通过。另有独立只读审查确认合并范围及语言参数保留。

复用实施阶段的117个三语/尺寸布局截图、关键帧、实际循环及减少动态检查；此次移植只保留远程语言修复，没有重新修改已验收视觉。没有在本地重跑全量测试或全站构建；远程既有CI负责site范围的测试、生产构建、三语产物检查及`Test & Build`汇总。PR通过后按用户授权合并，main自动部署结果在PR与Issue #83补充，以实际工作流状态为准。

## 首轮CI后的契约修正

[PR #100首轮CI](https://github.com/wukongnotnull/waytoai-pro/actions/runs/41764162053)的site测试为1434通过、3失败，失败均为`product-spotlight.test.js`中仍要求渲染暂停按钮的三语旧断言。此前局部验证漏选了这一直接相关文件。单文件本地复现同样3失败/13通过，确认是旧契约与新需求冲突，未恢复已要求删除的按钮。

将原有三语组件用例更新为无按钮/无空容器且保留13张卡；移除integration中新增的同义三用例，覆盖集中到既有组件契约，没有跳过测试。播放器无按钮生命周期用例仍保留。本次只调整测试及记录，不改运行时实现；原根工作区同步这两处测试修订，未覆盖其他改动。

把`src/components/product-spotlight.test.js`加入上述局部命令后，11文件120测试全部通过，退出码0。见[复现日志](home-card-wide-unification/legacy-control-red.txt)与[最终局部日志](home-card-wide-unification/merge-followup-tests.txt)。后续等待更新提交对应CI重新验收。

## 工作区保护

原根工作区含未提交工作与验收证据，保持不变；daily工作区仍有独立提交且被服务使用，保留。新建的合并分支与worktree将在成功合并后核实clean及远程合并状态，再清理。验收证据随PR保存，未清空原目录。
