# Motion Prompt 重新分类共识确认稿

状态：2026-11-01 用户确认完整共识并授权实施；已实现并验证。仅限 /motion-prompt 及专用资源。

## 已确认规则

- 全部392项保留，每张唯一主归属；一级按使用对象与场景，按主要交付对象判断，完整功能按整体用途、局部动效按作用对象。
- 最多三级，按需要增加；本次草案以二级为主，单一子类不增加无意义的点击。
- 通用运动原则归图形与装饰/运动基础；演示外壳不决定归类。
- 运动手法与触发方式分开、多选；同组任一满足（OR），跨组同时满足（AND）。
- 标签允许留空，只标记主要效果和真实触发；不将自动演示或键盘等价操作误当触发。
- 分类逐级展开，各层全部包含后代；结果统一按英文名称A–Z。
- 切换上级清除下级分类，但保留搜索和标签；空结果显示当前条件并提供清除全部。
- URL使用可读分类/标签名称，记录筛选与搜索，支持分享、刷新及前后退恢复。

## 已批准分类树

### 文字与排版 · 36

- 强调与阅读：10
- 标题与字形：23
- 滚动文字与字幕：3

### 图形与装饰 · 35

- 背景与氛围：9
- 运动基础：11
- 光标与指针：2
- 形状、线条与粒子：10
- 图标与角色：3

### 按钮与操作 · 6

- 按钮与操作反馈：6

### 输入与表单 · 23

- 完整表单与提交：4
- 输入框与辅助：11
- 选择与数值：6
- 筛选：2

### 导航与定位 · 26

- 页内跳转与阅读进度：6
- 页头与当前位置：9
- 菜单与入口：7
- 内容切换与分页：4

### 浮层与消息 · 26

- 提示、通知与状态反馈：12
- 对话框与弹出面板：14

### 卡片、列表与布局 · 21

- 卡片交互：9
- 列表、网格与排布：12

### 图片、视频与媒体 · 31

- 音视频播放与录制：7
- 图片展示：17
- 产品模型与结构：4
- 图片切换：3

### 数据、图表与地图 · 27

- 地图与空间信息：7
- 统计图表：14
- 指标、仪表与进度：4
- 数据表：2

### 页面与区块 · 76

- 应用功能与工具：18
- 首屏与功能展示：13
- 页面结构与切换：15
- 交易与定价：8
- 活动与奖励：10
- 评价、信任与转化：12

### 镜头、剪辑与影像风格 · 85

- 光线、色调与画面效果：25
- 镜头运动：16
- 视角、景别与对焦：10
- 剪辑与画面转场：26
- 时间与拍摄节奏：8

## 规范运动手法（42项）

- 基础运动：位移滑动、缩放、旋转、翻转、展开收起、弹跳回弹、抖动震动、脉冲呼吸、漂浮摆动、挤压拉伸、路径运动
- 显隐与编排：淡入淡出、遮罩揭示、交错顺序、布局重排、拆解组装、破碎撕裂
- 形态与视觉：形状变形、液态波浪、粒子聚散、运动拖尾、涟漪扩散、扫光发光、渐变流动、模糊聚焦、故障像素
- 文字与数字：描边绘制、逐字呈现、乱码解码、数字滚动、跑马灯
- 空间与交互：视差、指针跟随、倾斜透视、滚动停靠、吸附惯性
- 镜头与时间：镜头运动、时间变速、逐帧定格、剪辑拼接、声画错位、逐帧手绘

## 触发方式（8项）

自动、滚动、悬停、指针移动、点击、长按、拖拽、输入。

输入指主要行为响应文字或数值输入；Enter激活按钮等键盘替代操作沿用对应交互含义。

## 逐卡归属草案

以下是语义分类草案，依据完整名称、说明、用途与规格；不是392张卡片的浏览器逐张视觉验收。运动手法及触发方式需在实施时逐项应用上述词表，并核对真实行为，不进行纯关键词自动贴标。

| 英文名称 | 中文名称 | 分类路径 |
|---|---|---|
| 3D tilt on hover | 3D 倾斜 | 卡片、列表与布局 → 卡片交互 |
| Accordion | 折叠面板 | 卡片、列表与布局 → 列表、网格与排布 |
| AI answer with traceable sources | 可溯源 AI 回答 | 浮层与消息 → 提示、通知与状态反馈 |
| AI image generation from noise | 噪点生成 AI 图片 | 页面与区块 → 应用功能与工具 |
| AI TL;DR that folds long text | AI 长文摘要折叠 | 页面与区块 → 应用功能与工具 |
| Animated gradient | 动态渐变 | 图形与装饰 → 背景与氛围 |
| Animated shape divider | 动态形状分隔线 | 图形与装饰 → 背景与氛围 |
| Anticipation | 预备动作 | 图形与装饰 → 运动基础 |
| Ask-first notification permission | 先询问再通知 | 浮层与消息 → 提示、通知与状态反馈 |
| Auto-advancing feature tabs | 自动轮播功能标签 | 页面与区块 → 首屏与功能展示 |
| Back-to-top button | 回到顶部按钮 | 导航与定位 → 页内跳转与阅读进度 |
| Background color change on scroll | 滚动切换背景色 | 页面与区块 → 页面结构与切换 |
| Background that shifts per section | 分区变换背景 | 页面与区块 → 页面结构与切换 |
| Background video | 背景视频 | 图片、视频与媒体 → 音视频播放与录制 |
| Backlighting | 逆光 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Badge | 徽标 | 浮层与消息 → 提示、通知与状态反馈 |
| Barrel roll | 横滚镜头 | 镜头、剪辑与影像风格 → 镜头运动 |
| Before/after slider | 前后对比滑块 | 图片、视频与媒体 → 图片展示 |
| Bird's-eye view | 鸟瞰镜头 | 镜头、剪辑与影像风格 → 视角、景别与对焦 |
| Black and white | 黑白 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Blinds transition | 百叶窗转场 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Blue hour | 蓝调时刻 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Blur-up photo loading | 照片渐清加载 | 图片、视频与媒体 → 图片展示 |
| Bokeh | 散景 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Booking slot that splits to confirm | 预约时段拆分确认 | 输入与表单 → 完整表单与提交 |
| Bottom sheet | 底部面板 | 浮层与消息 → 对话框与弹出面板 |
| Bottom sheet with three detents | 三档底部面板 | 浮层与消息 → 对话框与弹出面板 |
| Bounce | 弹跳 | 图形与装饰 → 运动基础 |
| Bouncing map pin drop | 弹跳地图标记 | 数据、图表与地图 → 地图与空间信息 |
| Breadcrumbs | 面包屑导航 | 导航与定位 → 页头与当前位置 |
| Brushable parallel coordinates | 可刷选平行坐标 | 数据、图表与地图 → 统计图表 |
| Bullet time | 子弹时间 | 镜头、剪辑与影像风格 → 时间与拍摄节奏 |
| Burst | 放射爆发 | 按钮与操作 → 按钮与操作反馈 |
| Butterfly lighting | 蝴蝶光 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Button that morphs into a form | 按钮变形为表单 | 输入与表单 → 输入框与辅助 |
| Card that expands into detail | 卡片展开详情 | 卡片、列表与布局 → 卡片交互 |
| Carousel | 轮播图 | 图片、视频与媒体 → 图片展示 |
| Cart drawer with free-shipping bar | 购物车与免运进度 | 页面与区块 → 交易与定价 |
| Category chip bar that follows scroll | 跟随滚动的分类标签 | 导航与定位 → 页内跳转与阅读进度 |
| Chromatic aberration | 色差 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Circular-reveal dark mode | 圆形揭幕深色模式 | 页面与区块 → 页面结构与切换 |
| Cloud autosave indicator | 云端自动保存指示 | 浮层与消息 → 提示、通知与状态反馈 |
| Code-revealing x-ray lens | 代码透视放大镜 | 页面与区块 → 应用功能与工具 |
| Coffee cup that fits its size | 容量自适应咖啡杯 | 页面与区块 → 交易与定价 |
| Coin-scratch instant ticket | 硬币刮奖票 | 页面与区块 → 活动与奖励 |
| Collapsing large title | 折叠大标题 | 导航与定位 → 页头与当前位置 |
| Contact form that adapts to the request | 自适应联系表单 | 输入与表单 → 完整表单与提交 |
| Cookie consent with a bite | 咬痕饼干同意弹窗 | 浮层与消息 → 对话框与弹出面板 |
| Count-up | 数字递增 | 数据、图表与地图 → 指标、仪表与进度 |
| Count-up site preloader | 数字递增加载页 | 页面与区块 → 页面结构与切换 |
| Countdown timer | 倒计时 | 数据、图表与地图 → 指标、仪表与进度 |
| Country-aware phone number input | 智能国际区号输入 | 输入与表单 → 输入框与辅助 |
| Crane up | 升镜头 | 镜头、剪辑与影像风格 → 镜头运动 |
| Cross dissolve | 交叉溶解 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Cross-cutting | 交叉剪辑 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Cube transition | 立方体转场 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Cursor follower | 光标跟随 | 图形与装饰 → 光标与指针 |
| Cursor-dropped photo trail | 光标照片拖尾 | 图片、视频与媒体 → 图片展示 |
| Cursor-following aurora background | 光标跟随极光背景 | 图形与装饰 → 背景与氛围 |
| Cursor-linked constellation mesh | 光标星座连线 | 图形与装饰 → 形状、线条与粒子 |
| Cursor-lit glowing card borders | 光标照亮卡片边框 | 卡片、列表与布局 → 卡片交互 |
| Cursor-magnified app dock | 光标放大应用栏 | 导航与定位 → 菜单与入口 |
| Cursor-parallax floating UI hero | 光标视差悬浮首屏 | 页面与区块 → 首屏与功能展示 |
| Curtain page transition | 幕布页面转场 | 页面与区块 → 页面结构与切换 |
| Curtain-reveal footer | 幕布揭晓页脚 | 页面与区块 → 页面结构与切换 |
| Cutaway | 切出镜头 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Cycling customer logo wall | 客户标志循环墙 | 页面与区块 → 评价、信任与转化 |
| Deep focus | 深焦镜头 | 镜头、剪辑与影像风格 → 视角、景别与对焦 |
| Delivery promise with order cutoff | 截单时间与配送承诺 | 页面与区块 → 交易与定价 |
| Detail side panel from a list row | 列表详情侧面板 | 浮层与消息 → 对话框与弹出面板 |
| Device that assembles on scroll | 滚动组装设备 | 图片、视频与媒体 → 产品模型与结构 |
| Dolly in | 推镜头 | 镜头、剪辑与影像风格 → 镜头运动 |
| Dolly zoom (Vertigo) | 滑动变焦 | 镜头、剪辑与影像风格 → 镜头运动 |
| Domain search with live availability | 实时域名查询 | 输入与表单 → 完整表单与提交 |
| Don’t-show-today event popup | 今日不再显示弹窗 | 浮层与消息 → 对话框与弹出面板 |
| Dot grid waves from the cursor | 光标触发点阵波浪 | 图形与装饰 → 形状、线条与粒子 |
| Double exposure | 双重曝光 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Drag-and-snap card carousel | 拖拽吸附卡片轮播 | 卡片、列表与布局 → 列表、网格与排布 |
| Drag-to-move kanban cards | 拖动看板卡片 | 卡片、列表与布局 → 列表、网格与排布 |
| Drag-to-refit regression line | 拖动重拟合回归线 | 数据、图表与地图 → 统计图表 |
| Drag-to-resize responsive preview | 拖拽缩放响应预览 | 页面与区块 → 应用功能与工具 |
| Drag-to-trash bin | 拖入垃圾桶 | 按钮与操作 → 按钮与操作反馈 |
| Drawer (Off-canvas) | 抽屉面板 | 浮层与消息 → 对话框与弹出面板 |
| Dropdown (select) | 下拉选择框 | 输入与表单 → 输入框与辅助 |
| Duotone | 双色调 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Dutch angle | 荷兰角 | 镜头、剪辑与影像风格 → 视角、景别与对焦 |
| Easing | 缓动 | 图形与装饰 → 运动基础 |
| Email input that catches typos | 邮箱拼写纠错 | 输入与表单 → 输入框与辅助 |
| Empty state | 空状态 | 卡片、列表与布局 → 列表、网格与排布 |
| Endlessly appending feed | 无限追加信息流 | 卡片、列表与布局 → 列表、网格与排布 |
| Enter-side overlay tiles | 方向感应覆盖卡片 | 卡片、列表与布局 → 卡片交互 |
| Establishing shot | 定场镜头 | 镜头、剪辑与影像风格 → 视角、景别与对焦 |
| Exit-intent popup | 离站挽留弹窗 | 浮层与消息 → 对话框与弹出面板 |
| Expandable product details | 展开产品详情 | 页面与区块 → 评价、信任与转化 |
| Exploded view | 爆炸图 | 图片、视频与媒体 → 产品模型与结构 |
| Extreme close-up | 大特写 | 镜头、剪辑与影像风格 → 视角、景别与对焦 |
| Face-changing satisfaction slider | 表情满意度滑块 | 输入与表单 → 选择与数值 |
| Fade to black | 淡出到黑场 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Fade-in on scroll | 滚动淡入 | 页面与区块 → 首屏与功能展示 |
| Feature request board that reorders on votes | 投票排序需求看板 | 卡片、列表与布局 → 列表、网格与排布 |
| Feedback pins on the page | 页面反馈标记 | 浮层与消息 → 提示、通知与状态反馈 |
| Fill-to-level-up XP bar | 升级经验进度条 | 页面与区块 → 活动与奖励 |
| Film grain | 胶片颗粒 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Filmstrip page speed audit | 胶片式性能检测 | 页面与区块 → 应用功能与工具 |
| Filter chips | 筛选标签 | 输入与表单 → 筛选 |
| Filter drawer with live result count | 实时结果筛选抽屉 | 输入与表单 → 筛选 |
| Filter-and-reflow gallery | 筛选重排画廊 | 卡片、列表与布局 → 列表、网格与排布 |
| Filterable changelog | 可筛选更新日志 | 页面与区块 → 页面结构与切换 |
| Fisheye lens | 鱼眼镜头 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Five underline hovers | 五种下划线悬停 | 文字与排版 → 强调与阅读 |
| Flick-to-spin prize wheel | 拨动抽奖转盘 | 页面与区块 → 活动与奖励 |
| Flip | 翻转 | 卡片、列表与布局 → 卡片交互 |
| Flipping-cell waffle chart | 翻转单元华夫图 | 数据、图表与地图 → 统计图表 |
| Floating animation | 悬浮动画 | 图形与装饰 → 背景与氛围 |
| Floating label | 浮动标签 | 输入与表单 → 输入框与辅助 |
| Flowing gradient headline and thinking text | 流动渐变思考文字 | 文字与排版 → 标题与字形 |
| Fly-through | 穿越镜头 | 镜头、剪辑与影像风格 → 镜头运动 |
| Follow shot | 背后跟拍 | 镜头、剪辑与影像风格 → 镜头运动 |
| Follow-through | 跟随动作 | 图形与装饰 → 运动基础 |
| Font pairing and type scale | 字体搭配与字号阶梯 | 页面与区块 → 应用功能与工具 |
| Form validation that takes you to errors | 定位错误的表单验证 | 输入与表单 → 输入框与辅助 |
| FPV drone shot | FPV 穿越机镜头 | 镜头、剪辑与影像风格 → 镜头运动 |
| Freeze frame | 定格 | 镜头、剪辑与影像风格 → 时间与拍摄节奏 |
| Glitch | 故障效果 | 文字与排版 → 标题与字形 |
| Glitching signal title | 故障信号标题 | 文字与排版 → 标题与字形 |
| Glow-border sign-up CTA | 发光边框注册按钮 | 页面与区块 → 评价、信任与转化 |
| Glowing unlockable badges | 发光解锁徽章 | 页面与区块 → 活动与奖励 |
| Golden hour | 黄金时刻 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Grid-beam hero background | 网格光束背景 | 图形与装饰 → 背景与氛围 |
| Grid-to-list morph | 网格列表变形 | 卡片、列表与布局 → 列表、网格与排布 |
| Growing streak flame | 连续打卡火焰 | 页面与区块 → 活动与奖励 |
| Hamburger menu | 汉堡菜单 | 导航与定位 → 菜单与入口 |
| Hand-drawn annotations | 手绘注释标记 | 文字与排版 → 强调与阅读 |
| Handheld | 手持镜头 | 镜头、剪辑与影像风格 → 镜头运动 |
| Hidden line inside the cursor | 光标中的隐藏线条 | 文字与排版 → 强调与阅读 |
| Hide-on-scroll header | 滚动隐藏页头 | 导航与定位 → 页头与当前位置 |
| Hide-on-scroll header | 滚动隐藏页头 | 导航与定位 → 页头与当前位置 |
| High angle | 高角度镜头 | 镜头、剪辑与影像风格 → 视角、景别与对焦 |
| High-key | 高调 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Highlighter animation | 荧光笔标记动画 | 文字与排版 → 强调与阅读 |
| Hold-to-warp starfield | 按住跃迁星空 | 图形与装饰 → 背景与氛围 |
| Horizontal scroll | 横向滚动 | 卡片、列表与布局 → 列表、网格与排布 |
| Hotspots | 图片热点 | 图片、视频与媒体 → 图片展示 |
| Hover image reveal | 悬停图片预览 | 图片、视频与媒体 → 图片展示 |
| Hover lift | 悬停抬升 | 卡片、列表与布局 → 卡片交互 |
| Hover-scrub video previews | 悬停拖看视频预览 | 图片、视频与媒体 → 音视频播放与录制 |
| Hyperlapse | 移动延时 | 镜头、剪辑与影像风格 → 时间与拍摄节奏 |
| Image optimizer with shrinking size | 压缩图片体积 | 页面与区块 → 应用功能与工具 |
| Image swap on hover | 悬停切换图片 | 图片、视频与媒体 → 图片展示 |
| Image zoom on hover | 悬停图片放大 | 图片、视频与媒体 → 图片展示 |
| Impact shake | 冲击震动 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Infinite scroll | 无限滚动 | 卡片、列表与布局 → 列表、网格与排布 |
| Inline validation | 实时校验 | 输入与表单 → 输入框与辅助 |
| Insert shot | 插入镜头 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Install command tabs by package manager | 包管理器安装标签 | 页面与区块 → 应用功能与工具 |
| Iris out | 圈出 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| J-cut | J 型剪辑 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Jittery-needle speed test | 抖动指针测速 | 数据、图表与地图 → 指标、仪表与进度 |
| Jump cut | 跳切 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Kaleidoscope | 万花筒 | 图形与装饰 → 形状、线条与粒子 |
| Kinetic typography | 动态排版 | 文字与排版 → 标题与字形 |
| L-cut | L 型剪辑 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Language switch with text swap | 语言切换文字替换 | 导航与定位 → 菜单与入口 |
| Laptop that wakes when opened | 打开唤醒笔记本 | 图片、视频与媒体 → 产品模型与结构 |
| Layered mountain parallax | 分层山峦视差 | 图形与装饰 → 背景与氛围 |
| Lazy loading | 懒加载 | 图片、视频与媒体 → 图片展示 |
| Leader-lined product hotspots | 产品热点引导线 | 图片、视频与媒体 → 图片展示 |
| Lens flare | 镜头眩光 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Light leak | 漏光 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Light sweep | 扫光 | 图形与装饰 → 图标与角色 |
| Lightbox | 灯箱 | 图片、视频与媒体 → 图片展示 |
| Like button animation | 点赞动画 | 按钮与操作 → 按钮与操作反馈 |
| Line boil | 线条抖动 | 图形与装饰 → 形状、线条与粒子 |
| Line draw | 线条描绘 | 图形与装饰 → 形状、线条与粒子 |
| Line-by-line mask reveal headline | 逐行遮罩标题 | 文字与排版 → 标题与字形 |
| Link shortener that folds long URLs | 长链接折叠缩短 | 页面与区块 → 应用功能与工具 |
| Liquid motion | 液态动效 | 图形与装饰 → 形状、线条与粒子 |
| Liquid transition | 液态转场 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Liquid-wave onboarding | 液体波浪引导页 | 页面与区块 → 页面结构与切换 |
| List that leans with velocity | 随速度倾斜列表 | 卡片、列表与布局 → 列表、网格与排布 |
| Live display settings panel | 实时显示设置 | 浮层与消息 → 对话框与弹出面板 |
| Live dotted globe | 实时点阵地球 | 数据、图表与地图 → 地图与空间信息 |
| Live search result preview | 实时搜索结果预览 | 输入与表单 → 输入框与辅助 |
| Live table with incoming orders | 实时订单表格 | 数据、图表与地图 → 数据表 |
| Living bento feature grid | 动态便当盒功能网格 | 页面与区块 → 首屏与功能展示 |
| Loading button | 加载按钮 | 按钮与操作 → 按钮与操作反馈 |
| Locked-off shot | 固定镜头 | 镜头、剪辑与影像风格 → 镜头运动 |
| Long exposure | 长曝光 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Long take | 长镜头 | 镜头、剪辑与影像风格 → 时间与拍摄节奏 |
| Long-press message peek | 长按预览消息 | 浮层与消息 → 对话框与弹出面板 |
| Low angle | 低角度镜头 | 镜头、剪辑与影像风格 → 视角、景别与对焦 |
| Low-key | 低调 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Magnetic button | 磁吸按钮 | 按钮与操作 → 按钮与操作反馈 |
| Marquee | 跑马灯 | 文字与排版 → 滚动文字与字幕 |
| Mask reveal | 遮罩显现 | 文字与排版 → 标题与字形 |
| Mask transition | 遮罩转场 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Match cut | 匹配剪辑 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Mega menu | 巨型菜单 | 导航与定位 → 菜单与入口 |
| Mention list that follows @ | 跟随 @ 的提及列表 | 输入与表单 → 输入框与辅助 |
| Mid-article membership paywall | 文章会员付费墙 | 页面与区块 → 评价、信任与转化 |
| Mini player that docks on scroll | 滚动停靠迷你播放器 | 图片、视频与媒体 → 音视频播放与录制 |
| Modal dialog | 模态对话框 | 浮层与消息 → 对话框与弹出面板 |
| Montage | 蒙太奇 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Month-reshuffling review word cloud | 按月重排评价词云 | 数据、图表与地图 → 统计图表 |
| Month-switching chord diagram | 按月切换弦图 | 数据、图表与地图 → 统计图表 |
| Morph cut | 变形剪切 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Morphing mega menu | 变形巨型菜单 | 导航与定位 → 菜单与入口 |
| Motion path | 运动路径 | 图形与装饰 → 运动基础 |
| Motion trail | 运动拖尾 | 图形与装饰 → 形状、线条与粒子 |
| Northbound cherry-blossom hex map | 樱花北上六边形地图 | 数据、图表与地图 → 地图与空间信息 |
| One-door-a-day advent calendar | 每日开启倒数日历 | 页面与区块 → 活动与奖励 |
| One-touch passkey sign-in | 一键通行密钥登录 | 输入与表单 → 完整表单与提交 |
| Open-source star button with star history | 开源星标与增长历史 | 页面与区块 → 评价、信任与转化 |
| Orbit (Arc shot) | 环绕镜头 | 镜头、剪辑与影像风格 → 镜头运动 |
| Orbiting integrations | 环绕集成图标 | 页面与区块 → 首屏与功能展示 |
| Order summary that recalculates with a promo code | 优惠码价格重算 | 页面与区块 → 交易与定价 |
| Over-the-shoulder | 过肩镜头 | 镜头、剪辑与影像风格 → 视角、景别与对焦 |
| Overshoot | 过冲回弹 | 图形与装饰 → 运动基础 |
| Padlock toggle with lifting shackle | 锁梁抬起开关 | 输入与表单 → 选择与数值 |
| Page curl | 翻页转场 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Page transition | 页面转场 | 页面与区块 → 页面结构与切换 |
| Pagination | 分页 | 导航与定位 → 内容切换与分页 |
| Pan | 水平摇镜头 | 镜头、剪辑与影像风格 → 镜头运动 |
| Panning shot | 追随拍摄 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Parallax | 视差 | 图形与装饰 → 背景与氛围 |
| Parallax scrolling | 视差滚动 | 图形与装饰 → 背景与氛围 |
| Particles | 粒子效果 | 图形与装饰 → 形状、线条与粒子 |
| Particles that form words | 粒子汇聚文字 | 文字与排版 → 标题与字形 |
| Pedestal | 垂直升降镜头 | 镜头、剪辑与影像风格 → 镜头运动 |
| Phone screens that follow the text | 跟随正文的手机屏幕 | 页面与区块 → 首屏与功能展示 |
| Photo stack that fans out | 扇形展开照片堆 | 图片、视频与媒体 → 图片展示 |
| Photo-following work list | 图片跟随作品列表 | 图片、视频与媒体 → 图片展示 |
| Picture-in-picture corner throw | 画中画甩入角落 | 图片、视频与媒体 → 音视频播放与录制 |
| Ping-pong loop | 往返循环 | 图形与装饰 → 运动基础 |
| Pinning | 滚动固定 | 页面与区块 → 首屏与功能展示 |
| Pixel-dissolve photo transition | 像素消散照片转场 | 图片、视频与媒体 → 图片切换 |
| Pixelate | 像素化转场 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Plan comparison with differences only | 套餐差异对比 | 页面与区块 → 交易与定价 |
| Platform-aware download section | 识别平台下载区 | 页面与区块 → 评价、信任与转化 |
| Pop-in | 弹性入场 | 图形与装饰 → 图标与角色 |
| Popover | 气泡卡片 | 浮层与消息 → 对话框与弹出面板 |
| POV shot | POV 镜头 | 镜头、剪辑与影像风格 → 视角、景别与对焦 |
| Preloader | 预加载画面 | 页面与区块 → 页面结构与切换 |
| Product compare tray | 产品对比托盘 | 页面与区块 → 交易与定价 |
| Proximity-weighted letters | 邻近感应字重 | 文字与排版 → 标题与字形 |
| Pulse | 脉冲动画 | 图形与装饰 → 运动基础 |
| Push navigation stack | 推入式导航堆栈 | 页面与区块 → 页面结构与切换 |
| Push transition | 推入转场 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Quarter-by-quarter app growth bubbles | 季度应用增长气泡 | 数据、图表与地图 → 统计图表 |
| Rack focus | 焦点转移 | 镜头、剪辑与影像风格 → 视角、景别与对焦 |
| Range slider | 范围滑块 | 输入与表单 → 选择与数值 |
| Rank-swapping bar race | 排名交换柱状图 | 数据、图表与地图 → 统计图表 |
| Recent purchase notification | 最近购买通知 | 浮层与消息 → 提示、通知与状态反馈 |
| Regrouping budget bubbles | 预算气泡重新分组 | 数据、图表与地图 → 统计图表 |
| Rembrandt lighting | 伦勃朗光 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Repeater | 中继器 | 图形与装饰 → 形状、线条与粒子 |
| Review filter by star bars | 星级条筛选评价 | 页面与区块 → 评价、信任与转化 |
| Rim light | 轮廓光 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Ripple effect | 涟漪效果 | 按钮与操作 → 按钮与操作反馈 |
| Rippling letter logo | 波纹字母标志 | 文字与排版 → 标题与字形 |
| Rising contour map | 升起等高线地图 | 数据、图表与地图 → 地图与空间信息 |
| Rising isometric data blocks | 等距数据积木 | 数据、图表与地图 → 统计图表 |
| Rocket back-to-top button | 火箭回到顶部 | 导航与定位 → 页内跳转与阅读进度 |
| Rolling chapter numbers | 滚动章节编号 | 导航与定位 → 页头与当前位置 |
| Rolling drum time picker | 滚筒时间选择器 | 输入与表单 → 选择与数值 |
| Rolling trending searches | 滚动热门搜索 | 页面与区块 → 应用功能与工具 |
| Rolling word cube | 滚动单词立方体 | 文字与排版 → 标题与字形 |
| Rotating-example AI prompt box | 轮换示例 AI 输入框 | 输入与表单 → 输入框与辅助 |
| Save offer before canceling | 取消前挽留优惠 | 页面与区块 → 评价、信任与转化 |
| Scatter and reassemble letters | 文字散开重组 | 文字与排版 → 标题与字形 |
| Score-or-rank slope chart | 分数排名斜率图 | 数据、图表与地图 → 统计图表 |
| Scramble-decoding headline | 乱码解码标题 | 文字与排版 → 标题与字形 |
| Scroll progress bar | 滚动进度条 | 导航与定位 → 页内跳转与阅读进度 |
| Scroll snap | 滚动吸附 | 页面与区块 → 页面结构与切换 |
| Scroll text reveal | 滚动文字显现 | 文字与排版 → 强调与阅读 |
| Scroll-down cue | 向下滚动提示 | 导航与定位 → 页内跳转与阅读进度 |
| Scroll-drawn travel route | 滚动绘制旅行路线 | 数据、图表与地图 → 地图与空间信息 |
| Scroll-driven marquee rows | 滚动驱动跑马灯 | 文字与排版 → 滚动文字与字幕 |
| Scroll-filled sentence | 滚动填色句子 | 文字与排版 → 强调与阅读 |
| Scroll-following table of contents | 滚动跟随目录 | 导航与定位 → 页头与当前位置 |
| Scroll-to-fill intro video | 滚动填充介绍视频 | 图片、视频与媒体 → 音视频播放与录制 |
| Scrollspy | 滚动监听 | 导航与定位 → 页头与当前位置 |
| Scrubbable contact index | 滑动联系人索引 | 导航与定位 → 页头与当前位置 |
| Search-to-fill shipping address | 搜索填写配送地址 | 输入与表单 → 输入框与辅助 |
| Seat-based price calculator | 按席位计算价格 | 页面与区块 → 交易与定价 |
| Segmented control | 分段控制器 | 导航与定位 → 内容切换与分页 |
| Selection quote-share tooltip | 选中文字分享浮层 | 浮层与消息 → 提示、通知与状态反馈 |
| Self-typing terminal demo | 自动输入终端演示 | 页面与区块 → 首屏与功能展示 |
| Sentence-following reading focus | 跟随句子的阅读焦点 | 文字与排版 → 强调与阅读 |
| Shape morph | 形状变形 | 图形与装饰 → 图标与角色 |
| Shape transition | 图形转场 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Share dialog with link access | 链接权限分享对话框 | 浮层与消息 → 对话框与弹出面板 |
| Shatter | 玻璃碎裂 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Shining expandable announcement pill | 发光展开公告标签 | 浮层与消息 → 提示、通知与状态反馈 |
| Shrinking sticky card stack | 收缩吸附卡片堆叠 | 卡片、列表与布局 → 卡片交互 |
| Shuffle-to-generate color palette | 随机配色生成器 | 页面与区块 → 应用功能与工具 |
| Side-expanding photo panels | 侧向展开照片面板 | 图片、视频与媒体 → 图片展示 |
| Silhouette | 剪影 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Skeleton screen | 骨架屏 | 卡片、列表与布局 → 列表、网格与排布 |
| Slide-to-cancel voice recorder | 滑动取消录音 | 图片、视频与媒体 → 音视频播放与录制 |
| Slow motion | 慢动作 | 镜头、剪辑与影像风格 → 时间与拍摄节奏 |
| Smash cut | 突切 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Smooth scroll | 平滑滚动 | 导航与定位 → 页内跳转与阅读进度 |
| Sort list with flying rows | 飞行行项排序 | 数据、图表与地图 → 数据表 |
| Speed ramp | 速度渐变 | 镜头、剪辑与影像风格 → 时间与拍摄节奏 |
| Spin-and-open soda can | 旋转开启汽水罐 | 图片、视频与媒体 → 产品模型与结构 |
| Spinner | 加载转圈 | 浮层与消息 → 提示、通知与状态反馈 |
| Spinning circular text badge | 旋转圆形文字徽章 | 文字与排版 → 标题与字形 |
| Split lighting | 分割光 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Split screen | 分屏 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Split-curtain menu | 对开幕布菜单 | 导航与定位 → 菜单与入口 |
| Splitting map clusters | 地图聚合点拆分 | 数据、图表与地图 → 地图与空间信息 |
| Spotlight hover | 聚光灯悬停 | 卡片、列表与布局 → 卡片交互 |
| Spring tuning bench | 弹簧参数调节台 | 页面与区块 → 应用功能与工具 |
| Springy relationship network | 弹性关系网络 | 数据、图表与地图 → 统计图表 |
| Squash & stretch | 挤压与拉伸 | 图形与装饰 → 运动基础 |
| Stack-the-blocks page builder | 积木式页面构建器 | 页面与区块 → 应用功能与工具 |
| Stacking cards | 堆叠卡片 | 卡片、列表与布局 → 卡片交互 |
| Stagger | 交错动画 | 图形与装饰 → 运动基础 |
| Staggered hero entrance | 首屏交错入场 | 页面与区块 → 首屏与功能展示 |
| Staggered scroll-in feature cards | 滚动交错入场卡片 | 页面与区块 → 首屏与功能展示 |
| Stamp-collecting coffee card | 咖啡集章卡 | 页面与区块 → 活动与奖励 |
| Status page with uptime bars | 服务状态与在线率 | 页面与区块 → 应用功能与工具 |
| Steadicam | 斯坦尼康 | 镜头、剪辑与影像风格 → 镜头运动 |
| Step indicator | 步骤指示器 | 导航与定位 → 内容切换与分页 |
| Step-by-step automation flow | 分步自动化流程 | 页面与区块 → 应用功能与工具 |
| Step-by-step domain connection | 分步连接域名 | 页面与区块 → 应用功能与工具 |
| Step-in mobile submenu | 逐级进入移动菜单 | 导航与定位 → 菜单与入口 |
| Stepper (+/−) | 步进器 | 输入与表单 → 选择与数值 |
| Sticky buy bar with option sheet | 吸底购买栏与选项面板 | 页面与区块 → 交易与定价 |
| Sticky header | 吸顶页头 | 导航与定位 → 页头与当前位置 |
| Stop-motion style | 定格动画风格 | 镜头、剪辑与影像风格 → 时间与拍摄节奏 |
| Store locator map synced with a list | 门店地图与列表联动 | 数据、图表与地图 → 地图与空间信息 |
| Support chat from a launcher bubble | 悬浮客服聊天窗 | 浮层与消息 → 对话框与弹出面板 |
| Sweeping highlighter | 扫过式荧光标记 | 文字与排版 → 强调与阅读 |
| Swirling flow field | 旋涡流场 | 图形与装饰 → 形状、线条与粒子 |
| Synced-cursor small multiples | 同步光标多图表 | 数据、图表与地图 → 统计图表 |
| Tabs | 标签页 | 导航与定位 → 内容切换与分页 |
| Tap-through stories | 点击浏览快拍 | 图片、视频与媒体 → 音视频播放与录制 |
| Tap-to-reveal spoiler cover | 点击揭晓剧透遮罩 | 文字与排版 → 强调与阅读 |
| Tap-to-verify security badges | 点击验证安全徽章 | 页面与区块 → 评价、信任与转化 |
| Target-shaped morphing cursor | 目标形状变形光标 | 图形与装饰 → 光标与指针 |
| Teal and orange | 青橙色调 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Team invites through to acceptance | 团队邀请与接受 | 页面与区块 → 应用功能与工具 |
| Tear-off discount coupon | 撕下折扣优惠券 | 页面与区块 → 活动与奖励 |
| Text flowing along a wave | 沿波浪流动文字 | 文字与排版 → 标题与字形 |
| Text mask | 文字遮罩 | 文字与排版 → 标题与字形 |
| Text on a path | 路径文字 | 文字与排版 → 标题与字形 |
| Text roll on hover | 悬停文字翻滚 | 文字与排版 → 标题与字形 |
| Text scramble | 文字乱码效果 | 文字与排版 → 标题与字形 |
| Tilt | 垂直摇镜头 | 镜头、剪辑与影像风格 → 镜头运动 |
| Tilt-shift | 移轴效果 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Tilt-to-flat product screen | 倾斜产品屏幕展平 | 页面与区块 → 首屏与功能展示 |
| Time-lapse | 延时摄影 | 镜头、剪辑与影像风格 → 时间与拍摄节奏 |
| Timeline on scroll | 滚动时间轴 | 页面与区块 → 页面结构与切换 |
| Timeline that lights up | 逐段点亮时间线 | 页面与区块 → 页面结构与切换 |
| Toast notification | 轻提示 | 浮层与消息 → 提示、通知与状态反馈 |
| Toggle switch | 开关 | 输入与表单 → 选择与数值 |
| Tooltip | 文字提示 | 浮层与消息 → 提示、通知与状态反馈 |
| Tracking shot | 跟拍 | 镜头、剪辑与影像风格 → 镜头运动 |
| Try-it API example | 可试用 API 示例 | 页面与区块 → 应用功能与工具 |
| Two-column testimonial wall | 双列用户评价墙 | 页面与区块 → 评价、信任与转化 |
| Type-the-name delete confirmation | 输入名称确认删除 | 浮层与消息 → 对话框与弹出面板 |
| Typewriter | 打字机效果 | 文字与排版 → 标题与字形 |
| Typewriter rotating keyword | 打字机轮换关键词 | 文字与排版 → 标题与字形 |
| Underline animation | 下划线动画 | 文字与排版 → 强调与阅读 |
| Unribbon-and-open gift box | 解开缎带礼盒 | 页面与区块 → 活动与奖励 |
| Unsaved changes bar | 未保存更改提示栏 | 浮层与消息 → 提示、通知与状态反馈 |
| Usage meter that warns near the limit | 接近限额用量计 | 数据、图表与地图 → 指标、仪表与进度 |
| Variable font animation | 可变字体动画 | 文字与排版 → 标题与字形 |
| Venetian-blind slide flip | 百叶窗翻转幻灯片 | 图片、视频与媒体 → 图片切换 |
| Vertical scroll, horizontal track | 纵向滚动横向轨道 | 页面与区块 → 首屏与功能展示 |
| Video-through-text headline | 视频穿透文字标题 | 文字与排版 → 标题与字形 |
| View transition (shared element) | 视图过渡 | 页面与区块 → 页面结构与切换 |
| Vignette | 暗角 | 镜头、剪辑与影像风格 → 光线、色调与画面效果 |
| Waitlist position that moves up with referrals | 邀请提升候补排名 | 页面与区块 → 活动与奖励 |
| Watch under the loupe | 放大镜下的手表 | 图片、视频与媒体 → 图片展示 |
| Wave text | 波浪文字 | 文字与排版 → 标题与字形 |
| Wave-flipping tile picture | 波浪翻转拼图 | 图片、视频与媒体 → 图片切换 |
| Webinar sign-up card with a growing crowd | 报名人数增长卡片 | 页面与区块 → 评价、信任与转化 |
| Whip pan | 甩镜头转场 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Widening photo reveal | 横向展开照片 | 图片、视频与媒体 → 图片展示 |
| Wiggle | 随机抖动 | 图形与装饰 → 运动基础 |
| Wipe | 划像转场 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Word-by-word focus quote | 逐词聚焦引言 | 页面与区块 → 评价、信任与转化 |
| Word-by-word kinetic captions | 逐词动态字幕 | 文字与排版 → 滚动文字与字幕 |
| Year-by-year population pyramid | 逐年人口金字塔 | 数据、图表与地图 → 统计图表 |
| Year-shifting temperature ridgeline | 逐年温度山脊图 | 数据、图表与地图 → 统计图表 |
| Zoom in | 变焦推近 | 镜头、剪辑与影像风格 → 镜头运动 |
| Zoom on scroll | 滚动放大 | 图片、视频与媒体 → 图片展示 |
| Zoom through | 穿越缩放 | 镜头、剪辑与影像风格 → 剪辑与画面转场 |
| Zoom through the keyhole | 穿越锁孔缩放 | 页面与区块 → 首屏与功能展示 |

## 实施与验收

- 归类映射与原动画包解耦，保持原绘图、预览、复制代码和名称锚点可用。
- 简繁英分类、手法、触发文案与搜索别名一致；保留此前无编号、无来源品牌、简洁页脚等展示要求。
- 验证392项唯一归属、无遗漏，树深不超过3，词表有效，排序、筛选组合、URL与历史恢复、详情导航和旧链接兼容。
- 浏览器检查桌面/手机布局及代表性动效；运行相关测试、全量测试、构建和三语产物检查。

## 2026-11-01 简化修订（用户直接授权）

移除「运动手法与触发方式」筛选面板及多选状态，仅保留多级分类、搜索、条件清除与链接恢复。旧 motion/trigger 参数不再筛选结果并从地址移除，避免看不见的条件。标签数据仍用于名称/别名搜索与详情说明。只修改该展示页及其专用资源。

后续用户修订：移除当前条件摘要与清除全部条件栏，使用原分类「全部」及搜索框恢复结果；分类路径、筛选和历史状态继续保留。

布局修订：按用户标注，分类路径移到子分类按钮之后，单独占一行。

布局修订：按用户要求，搜索、一级/子分类及分类路径整体吸顶，滚动时固定在站点导航下方；桌面和手机使用各自导航高度。

布局修订：示例数量状态行并入搜索/分类吸顶区域，滚动时保持可见，仍实时播报筛选结果数量。

布局修订：结果数量下的水平分隔线归入吸顶数量行；首个可见分类不再因前面有隐藏分类而产生随内容滚动的重复顶线，多个可见分类之间仍有分隔线。

布局修订：按用户最新标注删除分类路径行及其生成逻辑、三语文案与样式；分类按钮、搜索、数量及分隔线吸顶保留。

布局优化：桌面一级分类采用两行六列等宽按钮，统一数量对齐；子分类与结果数量共用底行，手机保留分类横向浏览且数量另行显示。搜索仍位于最上方，整体保持吸顶与底部分隔线。
