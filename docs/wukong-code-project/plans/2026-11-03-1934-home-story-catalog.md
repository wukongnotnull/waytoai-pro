# 十张作品剧情扩展计划

目标：其余十张升级为表达各自特点的剧情，最终13片保持3:2与自然循环。
架构：复用原story registry和播放器，三组独立绘景/时间线/三语copy；共享轻量frame与sequence。保留无copy的旧组件调用和原三片字节。
技术栈：Astro、DOM/SVG/CSS、原生WAAPI、Vitest、CUA。
规范：[十张剧情spec](../specs/2026-11-03-1934-home-story-catalog-design.md)。

全局约束：每片12000ms、linear公共主时钟，WAAPI只动transform/opacity；外框border-box3:2、8px内框、三语4幕与静态完整成果。沿用暂停/离屏/后台/reduce/dispose，整卡唯一导航。原三片不改字节。

1. root将入口契约扩至13片运行red；建立frame.js/sequence.js及样式并验证。三组接口按spec。
2. creation代理负责Motion Prompt/Spider/灵感绘；tools代理负责Git/Chrono/Vole/Wukong Code；platforms代理负责NiukX/知识库/社群。各只编辑对应组模块、timeline/CSS/test及三语copy模块，先red后green，阅读真实本地产品能力。
3. root注册render/timeline、合并三语copy、引入样式；运行入口和播放器回归。必要时生成字体子集。
4. root CUA逐片关键帧、三语桌面/手机、平板比例、自然循环和静态回退；代理按发现修复并做只读终审。保存到qa/home-story-catalog。
5. 按更新的AGENTS分层验收：首轮全量探测后，聚焦实际失败及受影响场景/播放器/首页/三语/字体，不重复无关全量与未改的Block游戏97项；build/i18n与diff必查。同步设计文档/spec/QA/#83，核实分支/worktree，无提交/推送/合并/部署。

## 执行结果

5步完成，全部13张已接入剧情。十片独立场景/三语、12秒闭环与3:2；原三片9文件和三语copy条目保持。全量跨模块探测发现的8项格式/过时断言已通过聚焦226项分层复核解决，最后Vole局部20/20与构建重新通过；不重复无关全量或游戏97项。CUA117框、60三语两端结果图、十片自然跨轮、暂停/离屏/减少动态/无JS静态均验证。详见 [QA](../qa/home-story-catalog/README.md)。设计文档已更新；保留在制分支/worktree与独立提交，无可安全清理对象。未提交/推送/合并/部署。
