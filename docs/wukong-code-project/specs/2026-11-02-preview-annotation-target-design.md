# 列表预览区独立定位

用户确认列表预览区改为 div，添加独立名称和定位标识，方便内置浏览器 Annotate 选中；视觉保持不变。所有392张卡片的 .tile-stage 从span改为div，保持现有CSS、16:9比例、canvas/iframe及外层链接行为。以已有稳定ref生成id=preview-{ref}及data-preview={ref}，加入role=img和本语言aria-label（例如“大特写预览区”）。列表内iframe/canvas仍非交互且从无障碍树隐藏；详情交互区域不套用img角色。本次不加可见文字、不额外嵌套div、不调整预览内容。

验证三语392项标识唯一、名称正确、div容器、Canvas/DOM内容和点击详情行为，构建与实际页面尺寸检查。Annotate选取属于内置浏览器功能，不把DOM检查等同于已实际操作Annotate。

审批：按用户确认执行；spec依据长期授权通过。

## 整卡结构确认
用户确认整卡、预览、标题均提供独立定位：外层.tile-box添加id=card-{ref}，.tile-stage为div并添加上述preview属性，标题区.tile-cap改为div，.tile-name添加id=title-{ref}。保留一层a包裹全部内容、一个原生Tab停靠点、Enter打开详情及关闭后焦点返回，不插入新交互控件。所有392张三语卡片应用同一结构，现有CSS不变。

## 整页结构统一
用户确认扩展至整个Motion Prompt展示页，三语同步，保持视觉与交互。补齐顶栏/品牌/语言切换、主体、搜索与播放、筛选附属区、结果、分组与列表、页脚来源、详情各块的稳定id；已有运行时id不重命名、不增加包裹层。补齐三级筛选本语言名称；卡片集合声明list/listitem；搜索关联结果容器。详情预览根据Canvas/DOM分别使用img/group及当前卡片名称，不隐藏DOM交互；动态指南以条目ref和内容key提供稳定id，并将语义section关联现有标题。共享顶栏/语言组件通过可选idPrefix启用，仅Motion Prompt传入，其他产品输出不变。不增加toolbar键盘模型或整表live region；保留统计live status、焦点管理、筛选/URL/懒加载和现有布局。

验证三语静态及运行时id唯一、名称与语义、全库打开切换、共享组件默认输出、卡片点击/Tab/详情DOM交互、筛选搜索及桌面/手机布局。实际Annotate不由DOM检查替代。
