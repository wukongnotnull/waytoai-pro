# 第二批动效实施计划

目标：按已确认规则向现有三库集合增加5项有差异的动效。

架构：扩充输入锁、导入器、目录/参数与来源演示；沿用沙箱和复制流程，按清单计算数量。

技术栈：Astro、React、Motion、现有Canvas/CSS组件及Vitest；不增加依赖。

全局约束：只导入公共MIT源码，Libraries新包保留各自LICENSE；继续保留原Metal FX的Apache/NOTICE及字体/npm依赖许可。不使用Pro、模型、录音/网络接口。

1. component-sources.test.js增加5项及清单计数断言，运行确认失败；修改builder为动态来源计数及实际包名。
2. 扩充input-lock路径和importer闭包，真实三库导入；增加共享参数、三语元数据、5个真实演示和隔离样式，重新生成。
3. 专项及图库测试通过；按需构建补充字体；从三个来源导出代表工程并独立安装构建，检查5项参数/依赖完整。
4. 全量测试、生产构建/i18n、浏览器5项和适用交互/减少动态/移动端及原条目回归；截图和结果写入记录/issue。

## 验证结果

- 准入/分类：5项均为原锁定提交的公共源码，分别保留Velora、Fluid、Libraries包MIT许可；原Metal FX的Apache/NOTICE、字体和npm许可继续保留。高亮笔、轮换提示输入框因近似已有项暂缓；没有收录未发布voice-ring。
- TDD：第二批存在性测试先1 failed/13 passed；实现后14 passed。浏览器暴露VoiceBeam缺少 `__VOICE_SURFACE__` 编译常量，新增真实生产bundle回归测试确认1 failed/14 passed，再沿用上游默认false修正IIFE与导出配置，15项专项通过；断言模拟输入没有请求麦克风。
- 预览/复制：目录406项，其中外部14项（Velora4、Fluid5、Libraries5），每来源count和全量测试按清单计算；旧ID、深链、类别混排与详情末尾署名保持。5份导出工程分别还原13/33/33/83/83文件，独立npm安装成功，最终源码/样式重建后5份Vite build均退出0。
- 全量：`npx vitest run --maxWorkers=2`通过1111项；`npm run test:blockhoops`通过97项。`npm run build`生成46页，2002文件产物检查通过；`node scripts/assert-i18n-dist.mjs`通过；补充字体脚本及覆盖测试通过，未修改共享字体。
- 浏览器：5项真实效果均正常。连线反向、轮播第三页、思考完成/回车恢复、点阵球searching状态、声强按钮85%及键盘End到100%已验证。5项暂停均收到paused类，5项减少动态均显示静态状态；390×844下5项主要控件无裁切，修正了小视口点阵球间距。抽查原Canvas/DOM及英文、繁中详情，来源仍为d-body最后元素，无来源下拉。
- 截图：`.audit/motion-batch-two-voice.png`、`motion-batch-two-orbs.png`、`motion-batch-two-mobile.png`。浏览器媒体/尺寸覆盖已恢复。未提交或推送本批修改。
