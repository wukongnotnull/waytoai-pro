# 本仓库协作：Issue 与 GitHub Projects

仓库：[wukongnotnull/waytoai-pro](https://github.com/wukongnotnull/waytoai-pro)。默认分支：`main`。

本文件是本仓库的 agent 协作规则。要改这些规则，改本文件。

## PR 门槛

未向人类展示完整 diff 并获得明确批准前，不要开 PR。下文的 Issue、Projects 与交付规则都不覆盖这一门槛。

开 PR 仍须同时满足：

- 关联对应 issue。
- 仓库里若有 `.github/PULL_REQUEST_TEMPLATE.md`，完整填写。当前没有该文件；不要编造模板项，也不要为了开 PR 去新建模板。
- 已搜索 open 与 closed PR。已有对应项则不要重复开。
- 披露身份：model、harness、harness version、全部已装插件（或写明手写、无 agent）。
- 只针对 `main`。

合并代表代码交付。关闭但未合并的 PR 必须留下关闭原因；不能据此声称功能已完成。

## Issue：记录与跟踪

当用户对本仓库提出需求或功能、报告 Bug，或发起咨询与一般讨论时，主动在本仓库创建或更新 issue。用户已授权该行为，无需每次再确认。

### 创建前

- 搜索 open 和 closed issues，以及相关 PR。已有对应项：在已有 issue 上补充评论，不重复开。
- 选用仓库里实际存在的模板，并填实每一项。不要留空占位，不要编造缺失信息。模板以仓库内文件为准。
- 每个 issue 披露 model、harness、harness version、全部已装插件（或写明手写、无 agent）。
- 标题和正文从用户消息整理：背景、需求或问题、已知信息、待办。咨询与一般讨论另见下。

### 模板与标签

以仓库内文件和已有标签为准。2026-10-13 核对：本仓库没有 `.github/ISSUE_TEMPLATE/`，因此没有 `bug_report.md`、`feature_request.md`、`platform_support.md`，也没有 `config.yml`。没有模板时用 GitHub API 或 CLI 写正文。不要为了套用某一类 issue 去新建模板或改仓库设置，除非人类另行要求。

已有标签包括：`bug`、`enhancement`、`question`、`documentation`、`duplicate`、`good first issue`、`help wanted`、`invalid`、`wontfix`。没有 `platform-support`。标签不存在时，不要创建或编造。

| 类型 | 做法 | 标签 |
| --- | --- | --- |
| Bug | 无专用模板。用 API/CLI 写正文 | `bug` |
| 功能 / 需求 | 无专用模板。用 API/CLI 写正文 | `enhancement` |
| 新 IDE / 平台支持 | 无专用模板。用 API/CLI 写正文。不要加不存在的 `platform-support` | 不加该标签 |
| 咨询 / 一般讨论 | 无专用模板。用 API/CLI 创建或更新，不要套用 Bug 或功能请求的结构 | 已有 `question`，加上 |

**Bug。** 信息可用时写复现步骤、预期行为、实际行为，并写 Environment（系统、浏览器或运行方式、相关版本）。未亲自验证则不要写已确认可复现，也不要勾选任何未核实的确认项。有 debug log 或 transcript 则附上；没有则写明没有。

**功能请求。** 写亲身遇到的问题、具体方案、考虑过的替代，以及这次改动是否适合放进本仓库（官网：页面、文案、i18n、设计系统、部署）。「会很酷」不是问题陈述。

**平台支持。** 写 IDE 或平台名称与链接、是否有插件系统、是否尝试过手动安装及结果。没有的字段标明未知，不要编造。

**咨询 / 一般讨论。** 标题和正文写清讨论主题、待确认事项、已达成的结论。没有的字段标明未知，不要编造。后续相关对话继续写回同一 issue。

本仓库没有 `.github/ISSUE_TEMPLATE/config.yml`。咨询类 issue 直接用 GitHub API 或 CLI 记录。README 的联系方式（微信公众号 wukongnotnull）是对外联系渠道，不能代替本仓库的 issue 跟踪。

### 创建或更新后

把 issue 链接发给用户。后续进展、验证、结论写回同一 issue。

若无法确定仓库，或 GitHub 权限与工具不可用：明确说明尚未创建或更新 issue，以及原因。不要声称已完成记录。

## Grilling 共识：记 Issue，不落盘 spec

当 grilling（或同等的逐题问清楚）与人类伙伴达成共识后：

- 把共识记到本仓库 GitHub issue：背景、已做决定、未决问题、后续跟进。用户已授权创建或更新 issue，无需每次再确认。先搜索 open 和 closed issues；已有对应项则补充，不重复开。
- 不要把该共识落盘成 spec 作为系统记录。禁止新建 `docs/wukong-code/specs/` 下的文件，禁止新建 spec markdown，禁止以 design spec 文件作为共识的权威来源。已有带日期的 specs 与 plans 只作历史参考。
- 本仓库目前没有 `docs/prd.md`。若以后出现，把它当作产品快照：不要为 grilling 结论再写一份 spec，也不要用新 spec 去同步或替代 PRD。grilling 结论仍然写进对应 issue。
- 其他 skill 里若有「写入 spec 并提交」的交接步骤，对本仓库不适用。共识的系统记录是 GitHub issue，不是 spec 文件。本文件优先于那一步。

## GitHub Projects

先查询本仓库是否关联 GitHub Project。未查到看板时：不要编造项目名、列名、board ID，也不要写「已自动入板」。继续只在 issue 中记录。

2026-10-13 核对：本仓库 Projects v2 关联为空，当时可见范围内也没有用户级 Projects v2 看板。仓库 `has_projects: true` 只表示功能开关开着，不是已有看板，也不是自动入板。之后每次仍要当场查询，不要把这段核对当成永久事实。

当 Project 看板可用时：

- 创建或更新 issue、创建 PR 后，检查该条目是否已在板上。未入板则补上；已在板上不要重复添加。
- 不要声称仓库已启用 issue 或 PR 自动入板，除非当场验证了该自动入板规则。
- 状态用该看板 Status 字段的实际选项名，不要发明列。若选项正好是 Todo / In Progress / Done，则：Todo = 待处理，In Progress = 正在实施或评审，Done = 已完成。开始工作和交付时同步状态，并在关联 issue 中记录进展、验证与结论。

历史设计与实施计划：先查阅已有 issue 与 PR，以及仓库内已存在的 [docs/wukong-code/specs/](docs/wukong-code/specs/) 和 [docs/wukong-code/plans/](docs/wukong-code/plans/)。这些只作参考：不要据此新建 spec，不要把已有文档复述成新需求，也不要从中推断未完成状态。若看板有 README 或索引，一并查阅。

若 Projects 权限或工具不可用：继续在 issue 中记录，并明确说明未同步项目状态。不得声称已入板或已更新状态。
