export const fiftySmoothSamples = [
  {
    "pack": "smoothui",
    "slug": "dynamic-island",
    "id": "S050",
    "export": "FiftyDynamicIslandDemo",
    "component": "DynamicIsland",
    "path": "packages/smoothui/components/dynamic-island/index.tsx",
    "taxonomy": [
      "overlays",
      "feedback"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "动态岛多状态尺寸变形",
      "zh-TW": "動態島多狀態尺寸變形",
      "en": "Multi-state Morphing Status Island"
    },
    "meaning": {
      "zh-CN": "来电、计时和闲置共用一个黑色胶囊，切换时内容与容器宽高一起弹簧变形。",
      "zh-TW": "來電、計時和閒置共用一個黑色膠囊，切換時內容與容器寬高一起彈簧變形。",
      "en": "A single black capsule changes its measured geometry and content between incoming-call, timer and idle states."
    },
    "use": {
      "zh-CN": "用于持续任务、来电和计时状态的紧凑展示，不申请真实电话或通知权限。",
      "zh-TW": "用於持續任務、來電和計時狀態的緊湊展示，不申請真實電話或通知權限。",
      "en": "Use for compact ongoing-task, call and timer status without requesting telephony or notification access."
    },
    "parameters": {
      "view": "idle",
      "idleContent": "Local status",
      "ringContent": "Local incoming call",
      "timerContent": "Local timer 01:00"
    }
  },
  {
    "pack": "smoothui",
    "slug": "power-off-slide",
    "id": "S051",
    "export": "FiftyPowerOffSlideDemo",
    "component": "PowerOffSlide",
    "path": "packages/smoothui/components/power-off-slide/index.tsx",
    "taxonomy": [
      "actions",
      "buttons"
    ],
    "triggers": [
      "drag",
      "click"
    ],
    "name": {
      "zh-CN": "越过阈值才确认的滑动开关",
      "zh-TW": "越過閾值才確認的滑動開關",
      "en": "Threshold Slide to Confirm"
    },
    "meaning": {
      "zh-CN": "拖动电源旋钮超过阈值才进入确认状态，不足则回弹；是本地确认而非设备关机。",
      "zh-TW": "拖曳電源旋鈕超過閾值才進入確認狀態，不足則回彈；是本機確認而非裝置關機。",
      "en": "Slide a power knob past its threshold to confirm; a short drag springs back. This is a local confirmation, not a device shutdown."
    },
    "use": {
      "zh-CN": "用于需要明确手势阈值的本地确认，键盘提供等价入口；不操作系统电源。",
      "zh-TW": "用於需要明確手勢閾值的本機確認，鍵盤提供等價入口；不操作系統電源。",
      "en": "Use for threshold-based local confirmation with an equivalent keyboard action, without controlling system power."
    },
    "parameters": {
      "label": "Slide to confirm locally",
      "duration": 2000,
      "disabled": false
    }
  },
  {
    "pack": "smoothui",
    "slug": "clip-corners-button",
    "id": "S052",
    "export": "FiftyClipCornersButtonDemo",
    "component": "ClipCornersButton",
    "path": "packages/smoothui/components/clip-corners-button/index.tsx",
    "taxonomy": [
      "actions",
      "buttons"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "四角三角切口联动按钮",
      "zh-TW": "四角三角切口連動按鈕",
      "en": "Four-corner Cutout Button"
    },
    "meaning": {
      "zh-CN": "悬停时四个独立三角切口向中心同步滑移，按钮本体和标签保持不动。",
      "zh-TW": "懸停時四個獨立三角切口向中心同步滑移，按鈕本體和標籤保持不動。",
      "en": "Four triangular corner cutouts move inward on hover while the button body and its label stay fixed."
    },
    "use": {
      "zh-CN": "用于几何切角风格的主要操作，保持标签与点击范围稳定。",
      "zh-TW": "用於幾何切角風格的主要操作，保持標籤與點擊範圍穩定。",
      "en": "Use for geometric cutout actions whose label and hit area stay fixed."
    },
    "parameters": {
      "children": "Inspect corners"
    }
  },
  {
    "pack": "smoothui",
    "slug": "perspective-text-3d",
    "id": "S053",
    "export": "FiftyPerspectiveText3DDemo",
    "component": "PerspectiveText3D",
    "path": "packages/smoothui/components/perspective-text-3d/index.tsx",
    "taxonomy": [
      "text",
      "headlines"
    ],
    "triggers": [
      "pointer"
    ],
    "name": {
      "zh-CN": "指针驱动的分层文字透视平面",
      "zh-TW": "指標驅動的分層文字透視平面",
      "en": "Layered Perspective Text Plane"
    },
    "meaning": {
      "zh-CN": "每行文字处于不同Z深度，指针旋转共同透视平面；减少动态时恢复普通段落。",
      "zh-TW": "每行文字處於不同Z深度，指標旋轉共同透視平面；減少動態時恢復普通段落。",
      "en": "Lines occupy separate Z planes inside a shared pointer-rotated perspective; reduced motion restores a plain paragraph."
    },
    "use": {
      "zh-CN": "用于分层品牌标题与多行排印，在一个透视场内保持各行独立深度。",
      "zh-TW": "用於分層品牌標題與多行排印，在一個透視場內保持各列獨立深度。",
      "en": "Use for layered brand headlines and multi-line type with independent depth per line."
    },
    "parameters": {
      "text": "Depth\nAcross\nLines",
      "driver": "pointer",
      "depth": 35,
      "rotateX": 20,
      "rotateY": 25
    }
  },
  {
    "pack": "smoothui",
    "slug": "agent-avatar",
    "id": "S054",
    "export": "FiftyAgentAvatarDemo",
    "component": "AgentAvatar",
    "path": "packages/smoothui/components/agent-avatar/index.tsx",
    "taxonomy": [
      "graphics",
      "shapes"
    ],
    "triggers": [
      "auto",
      "click"
    ],
    "name": {
      "zh-CN": "种子像素代理头像脉冲",
      "zh-TW": "種子像素代理頭像脈衝",
      "en": "Seeded Pixel Agent Avatar"
    },
    "meaning": {
      "zh-CN": "字符串种子决定圆形像素图案与调色板，像素独立脉冲并形成对角波扫光；换种子重建真实画布。",
      "zh-TW": "字串種子決定圓形像素圖案與調色盤，像素獨立脈衝並形成對角波掃光；換種子重建真實畫布。",
      "en": "A string seed creates a deterministic circular pixel avatar; individual pulses, diagonal waves and a glow ring animate its actual canvas."
    },
    "use": {
      "zh-CN": "用于可重现的代理身份图案和助手头像，不读取用户照片。",
      "zh-TW": "用於可重現的代理身分圖案和助手頭像，不讀取使用者照片。",
      "en": "Use for reproducible agent identity patterns without reading user photos."
    },
    "parameters": {
      "seed": "local-agent-0",
      "size": 96,
      "animated": true
    }
  },
  {
    "pack": "smoothui",
    "slug": "coverflow-carousel",
    "id": "S055",
    "export": "FiftyCoverflowCarouselDemo",
    "component": "CoverflowCarousel",
    "path": "packages/smoothui/components/coverflow-carousel/index.tsx",
    "taxonomy": [
      "navigation",
      "switching"
    ],
    "triggers": [
      "drag",
      "click"
    ],
    "name": {
      "zh-CN": "旋转侧翼与纵深封面流",
      "zh-TW": "旋轉側翼與縱深封面流",
      "en": "Rotating Side-wing Coverflow"
    },
    "meaning": {
      "zh-CN": "中心封面正对读者，两侧封面绕Y轴旋转并退入纵深；拖动或按键可改变真实中心项。",
      "zh-TW": "中央封面正對讀者，兩側封面繞Y軸旋轉並退入縱深；拖曳或按鍵可改變真實中央項。",
      "en": "The centered cover faces forward while side covers rotate around Y and recede in depth; drag or keys change the real centered item."
    },
    "use": {
      "zh-CN": "用于封面、相册与内容选择，居中项与键盘选择始终一致。",
      "zh-TW": "用於封面、相簿與內容選擇，置中項與鍵盤選擇始終一致。",
      "en": "Use for cover, album and content selection with a synchronized centered item."
    },
    "parameters": {
      "index": 0,
      "spacing": 100,
      "depth": 80,
      "rotation": 50
    }
  },
  {
    "pack": "smoothui",
    "slug": "morph-surface",
    "id": "S056",
    "export": "FiftyMorphSurfaceDemo",
    "component": "MorphSurface",
    "path": "packages/smoothui/components/morph-surface/index.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "紧凑助手坞展开输入面",
      "zh-TW": "緊湊助手塢展開輸入面",
      "en": "Assistant Dock to Input Surface"
    },
    "meaning": {
      "zh-CN": "紧凑助手坞共享边界展开为输入面，提交后回到原坞并显示短暂成功状态；只处理本地演示。",
      "zh-TW": "緊湊助手塢共用邊界展開為輸入面，提交後回到原塢並顯示短暫成功狀態；只處理本機示範。",
      "en": "A compact assistant dock expands its shared boundary into a text surface, then folds back with local success feedback after submission."
    },
    "use": {
      "zh-CN": "用于从紧凑助手入口展开完整编辑区，只处理本地输入与确认回调。",
      "zh-TW": "用於從緊湊助手入口展開完整編輯區，只處理本機輸入與確認回呼。",
      "en": "Use for expanding a compact assistant entry into a full editor with local confirmation."
    },
    "parameters": {}
  },
  {
    "pack": "smoothui",
    "slug": "hover-image-list",
    "id": "S057",
    "export": "FiftyHoverImageListDemo",
    "component": "HoverImageList",
    "path": "packages/smoothui/components/hover-image-list/index.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "列表行速度倾斜随行预览图",
      "zh-TW": "清單列速度傾斜隨行預覽圖",
      "en": "Velocity-skewed Row Image Preview"
    },
    "meaning": {
      "zh-CN": "悬停列表行显示对应图片，图片跟随指针并按速度倾斜；键盘聚焦或触屏时改为固定位置图片。",
      "zh-TW": "懸停清單列顯示對應圖片，圖片跟隨指標並依速度傾斜；鍵盤聚焦或觸控時改為固定位置圖片。",
      "en": "Rows reveal their corresponding image in a pointer-following, velocity-skewed layer; keyboard focus and touch use a fixed-position image."
    },
    "use": {
      "zh-CN": "用于作品集与资源清单的随行预览，聚焦和触控有固定位置的图片反馈。",
      "zh-TW": "用於作品集與資源清單的隨行預覽，聚焦和觸控有固定位置的圖片回饋。",
      "en": "Use for portfolio and resource rows with corresponding image previews and fixed-position focus/touch feedback."
    },
    "parameters": {
      "imageSize": 100,
      "follow": true,
      "revealMode": "cursor"
    }
  },
  {
    "pack": "smoothui",
    "slug": "image-generation-panel",
    "id": "S058",
    "export": "FiftyImageGenerationPanelDemo",
    "component": "ImageGenerationPanel",
    "path": "packages/smoothui/components/image-generation-panel/index.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "本地帧渐清与分片进度图板",
      "zh-TW": "本機影格漸清與分片進度圖板",
      "en": "Mosaic-to-sharp Local Frame Panel"
    },
    "meaning": {
      "zh-CN": "每张本地图像以不同进度窗从马赛克渐清，保留提示词、比例选择与选中回调；不调用生成模型。",
      "zh-TW": "每張本機圖像以不同進度窗從馬賽克漸清，保留提示詞、比例選擇與選中回呼；不調用生成模型。",
      "en": "Each local frame resolves from its own mosaic-to-sharp progress window, with a prompt, aspect selection and image selection callback. No generation model is called."
    },
    "use": {
      "zh-CN": "用于展示图片批次的生成进度界面，示例只回放自建SVG，不代表真实图像生成。",
      "zh-TW": "用於展示圖片批次的生成進度介面，示例只回放自建SVG，不代表真實圖像生成。",
      "en": "Use for image-batch progress interfaces; the sample resolves local SVG artwork and does not generate images."
    },
    "parameters": {
      "count": 2,
      "chrome": "minimal",
      "progress": 1
    }
  },
  {
    "pack": "smoothui",
    "slug": "parallax-layers",
    "id": "S059",
    "export": "FiftyParallaxLayersDemo",
    "component": "ParallaxLayers",
    "path": "packages/smoothui/components/parallax-layers/index.tsx",
    "taxonomy": [
      "graphics",
      "atmosphere"
    ],
    "triggers": [
      "scroll",
      "pointer"
    ],
    "name": {
      "zh-CN": "可独立深度与透明度的多层视差",
      "zh-TW": "可獨立深度與透明度的多層視差",
      "en": "Independent-depth Layered Parallax"
    },
    "meaning": {
      "zh-CN": "同一场景中各层按独立深度改变位移，并可设置各自模糊与透明度；滚动和指针共同驱动。",
      "zh-TW": "同一場景中各層按獨立深度改變位移，並可設置各自模糊與透明度；捲動和指標共同驅動。",
      "en": "Scene layers move by independent depth, with separate blur and opacity values; scrolling and pointer position drive the shared scene."
    },
    "use": {
      "zh-CN": "用于有前景、中景和远景的插画场景；不是整个卡片一起倾斜。",
      "zh-TW": "用於有前景、中景和遠景的插畫場景；不是整個卡片一起傾斜。",
      "en": "Use for foreground, middle and background scenes with independent layer motion."
    },
    "parameters": {
      "range": 45,
      "pointerParallax": true
    }
  },
  {
    "pack": "smoothui",
    "slug": "inline-testimonials",
    "id": "S060",
    "export": "FiftyInlineTestimonialsDemo",
    "component": "InlineTestimonials",
    "path": "packages/smoothui/components/inline-testimonials/index.tsx",
    "taxonomy": [
      "overlays",
      "panels"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "段落内人名展开评价浮卡",
      "zh-TW": "段落內人名展開評價浮卡",
      "en": "Inline-name Testimonial Popovers"
    },
    "meaning": {
      "zh-CN": "正文中的姓名保持行内排版，携带头像并展开完整评价；浮卡按剩余空间定位，Escape关闭。",
      "zh-TW": "正文中的姓名保持行內排版，攜帶頭像並展開完整評價；浮卡按剩餘空間定位，Escape關閉。",
      "en": "Names stay inline with prose and reveal avatar-backed review cards positioned within available viewport space; Escape closes the active card."
    },
    "use": {
      "zh-CN": "用于案例引言和社会证明，把证据关联到具体姓名。",
      "zh-TW": "用於案例引言和社會證明，把證據關聯到具體姓名。",
      "en": "Use in case-study introductions to attach review evidence to names within prose."
    },
    "parameters": {
      "avatarSize": 22
    }
  },
  {
    "pack": "smoothui",
    "slug": "mac-terminal",
    "id": "S061",
    "export": "FiftyMacTerminalDemo",
    "component": "MacTerminal",
    "path": "packages/smoothui/components/mac-terminal/index.tsx",
    "taxonomy": [
      "pages",
      "apps"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "可最小化与关闭的逐行终端窗",
      "zh-TW": "可最小化與關閉的逐行終端窗",
      "en": "Minimizable Typed Terminal Window"
    },
    "meaning": {
      "zh-CN": "点击启动真实逐行命令与输出时序，交通灯控制关闭和最小化；恢复窗口保留演示状态。",
      "zh-TW": "點擊啟動真實逐行命令與輸出時序，交通燈控制關閉和最小化；恢復窗口保留演示狀態。",
      "en": "Activate a command/output timeline with real typing delays, minimize the terminal through its traffic light and restore its window state."
    },
    "use": {
      "zh-CN": "用于需要窗口操作的命令演示；只展示本地字符串，不执行命令。",
      "zh-TW": "用於需要窗口操作的命令演示；只展示本機字串，不執行命令。",
      "en": "Use for command demonstrations with window controls; displayed strings are never executed."
    },
    "parameters": {
      "autoPlay": false,
      "typingSpeed": 30,
      "maxHeight": 140,
      "title": "Local"
    }
  },
  {
    "pack": "smoothui",
    "slug": "expandable-navbar",
    "id": "S062",
    "export": "FiftyExpandableNavbarDemo",
    "component": "ExpandableNavbar",
    "path": "packages/smoothui/components/expandable-navbar/index.tsx",
    "taxonomy": [
      "navigation",
      "menus"
    ],
    "triggers": [
      "click",
      "pointer"
    ],
    "name": {
      "zh-CN": "导航胶囊共享面板高度伸缩",
      "zh-TW": "導航膠囊共享面板高度伸縮",
      "en": "Expanding Shared Navigation Capsule"
    },
    "meaning": {
      "zh-CN": "导航项目与内容共用一个边界，面板根据选中内容测量并伸展，切换项目时旧内容退出再换入。",
      "zh-TW": "導航項目與內容共用一個邊界，面板根據選中內容測量並伸展，切換項目時舊內容退出再換入。",
      "en": "Navigation items and content share one capsule boundary; its panel measures content height and exchanges the selected panel in sequence."
    },
    "use": {
      "zh-CN": "用于紧凑导航及少量工具面板；保留Escape和点击外部关闭。",
      "zh-TW": "用於緊湊導航及少量工具面板；保留Escape和點擊外部關閉。",
      "en": "Use for compact navigation with a small set of tool panels and Escape/outside dismissal."
    },
    "parameters": {
      "openOnHover": false,
      "width": 320
    }
  },
  {
    "pack": "smoothui",
    "slug": "gravity-letters",
    "id": "S063",
    "export": "FiftyGravityLettersDemo",
    "component": "GravityLetters",
    "path": "packages/smoothui/components/gravity-letters/index.tsx",
    "taxonomy": [
      "text",
      "headlines"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "可逐字碰撞落地与恢复的文字",
      "zh-TW": "可逐字碰撞落地與恢復的文字",
      "en": "Colliding Gravity Letter Drop"
    },
    "meaning": {
      "zh-CN": "文字字符独立受重力、摩擦和反弹驱动落向容器底部，再恢复原始文字位置；支持真实点击与键盘。",
      "zh-TW": "文字字符獨立受重力、摩擦和反彈驅動落向容器底部，再恢復原始文字位置；支持真實點擊與鍵盤。",
      "en": "Individual glyphs fall with gravity, friction and bounce, settle against the stage and re-form at their original positions through pointer or keyboard control."
    },
    "use": {
      "zh-CN": "用于可交互标题和物理文字实验，区别于一次性随机散开。",
      "zh-TW": "用於可互動標題和物理文字實驗，區別於一次性隨機散開。",
      "en": "Use for interactive headlines with physical falling and reforming rather than a one-shot random scatter."
    },
    "parameters": {
      "text": "FALL",
      "trigger": "click",
      "gravity": 0.7,
      "bounce": 0.6
    }
  },
  {
    "pack": "smoothui",
    "slug": "gravity-stars",
    "id": "S064",
    "export": "FiftyGravityStarsDemo",
    "component": "GravityStars",
    "path": "packages/smoothui/components/gravity-stars/index.tsx",
    "taxonomy": [
      "graphics",
      "atmosphere"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "指针引力井与分层辉光星场",
      "zh-TW": "指標引力井與分層輝光星場",
      "en": "Pointer Gravity-well Starfield"
    },
    "meaning": {
      "zh-CN": "星点在指针引力井周围加速与偏转，亮度、景深与辉光独立变化；数量根据视口缩减。",
      "zh-TW": "星點在指標引力井周圍加速與偏轉，亮度、景深與輝光獨立變化；數量根據視口縮減。",
      "en": "Stars accelerate and bend around a pointer gravity well, with depth-dependent brightness, independent twinkle and a glow sprite."
    },
    "use": {
      "zh-CN": "用于可操控的星空背景；没有音频、外部纹理或设备输入。",
      "zh-TW": "用於可操控的星空背景；沒有音頻、外部紋理或設備輸入。",
      "en": "Use for controllable starfield backgrounds with no audio, external textures or device input."
    },
    "parameters": {
      "count": 40,
      "connect": true,
      "gravity": 1.2
    }
  },
  {
    "pack": "smoothui",
    "slug": "svg-draw-on-scroll",
    "id": "S065",
    "export": "FiftySvgDrawOnScrollDemo",
    "component": "SvgDrawOnScroll",
    "path": "packages/smoothui/components/svg-draw-on-scroll/index.tsx",
    "taxonomy": [
      "graphics",
      "shapes"
    ],
    "triggers": [
      "scroll"
    ],
    "name": {
      "zh-CN": "多段SVG顺序绘制与端点标记",
      "zh-TW": "多段SVG順序繪制與端點標記",
      "en": "Sequential SVG Draw with Tip Marker"
    },
    "meaning": {
      "zh-CN": "滚动范围被分配给多条SVG路径，路径按顺序绘制，标记沿真实路径几何移动；可设置完成后不回退。",
      "zh-TW": "捲動範圍被分配給多條SVG路徑，路徑按順序繪制，標記沿真實路徑幾何移動；可設置完成後不回退。",
      "en": "Scrolling is allocated across sequential SVG paths, with a marker following actual path geometry and an optional latch-on-completion mode."
    },
    "use": {
      "zh-CN": "用于分笔插图和过程图形，不依赖固定地图路线或外部SVG资源。",
      "zh-TW": "用於分筆插圖和過程圖形，不依賴固定地圖路線或外部SVG資源。",
      "en": "Use for multi-stroke illustrations and process graphics with locally defined paths."
    },
    "parameters": {
      "paths": [
        "M10 80 Q80 0 150 80",
        "M150 80 Q220 160 290 80"
      ],
      "viewBox": "0 0 300 160",
      "once": false,
      "offset": [
        "start 0.95",
        "end 0.95"
      ]
    }
  },
  {
    "pack": "smoothui",
    "slug": "scroll-image-reveal",
    "id": "S066",
    "export": "FiftyScrollImageRevealDemo",
    "component": "ScrollImageReveal",
    "path": "packages/smoothui/components/scroll-image-reveal/index.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "scroll"
    ],
    "name": {
      "zh-CN": "多遮罩滚动揭图与反向视差",
      "zh-TW": "多遮罩捲動揭圖與反向視差",
      "en": "Scroll Mask Reveal and Counter-parallax"
    },
    "meaning": {
      "zh-CN": "滚动将图片从遮罩中揭开，同时图片沿相反方向平移；遮罩模式与方向由真实参数控制。",
      "zh-TW": "捲動將圖片從遮罩中揭開，同時圖片沿相反方向平移；遮罩模式與方向由真實參數控制。",
      "en": "Scrolling opens an image mask while the image counter-translates inside it; actual mask and direction parameters control the reveal."
    },
    "use": {
      "zh-CN": "用于滚动叙事的图片区段；减少动态时保留完整可读图片。",
      "zh-TW": "用於捲動敘事的圖片區段；減少動態時保留完整可讀圖片。",
      "en": "Use for image-led scrolling sections; reduced motion retains the complete image."
    },
    "parameters": {
      "mask": "blinds",
      "direction": "left",
      "parallax": 35
    }
  },
  {
    "pack": "smoothui",
    "slug": "dot-morph-button",
    "id": "S067",
    "export": "FiftyDotMorphButtonDemo",
    "component": "DotMorphButton",
    "path": "packages/smoothui/components/dot-morph-button/index.tsx",
    "taxonomy": [
      "actions",
      "buttons"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "圆点压缩为竖向胶囊的按钮",
      "zh-TW": "圓點壓縮為豎向膠囊的按鈕",
      "en": "Dot-to-vertical-pill Action Button"
    },
    "meaning": {
      "zh-CN": "悬停时前置圆点收窄并拉长成为竖向胶囊，离开恢复；按钮标签和点击区保持稳定。",
      "zh-TW": "懸停時前置圓點收窄並拉長成為豎向膠囊，離開恢復；按鈕標籤和點擊區保持穩定。",
      "en": "The leading dot narrows and elongates into a vertical pill on hover while the label and hit target remain stable."
    },
    "use": {
      "zh-CN": "用于保留文字位置的轻量操作反馈；不做背景填满或标签替换。",
      "zh-TW": "用於保留文字位置的輕量操作反饋；不做背景填滿或標籤替換。",
      "en": "Use for lightweight action feedback that preserves the label position."
    },
    "parameters": {
      "label": "Shape action"
    }
  },
  {
    "pack": "smoothui",
    "slug": "ai-orb-face",
    "id": "S068",
    "export": "FiftyAIOrbFaceDemo",
    "component": "AIOrbFace",
    "path": "packages/smoothui/components/ai-orb-face/index.tsx",
    "taxonomy": [
      "graphics",
      "icons"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "可切换眼形与注视的球形代理",
      "zh-TW": "可切換眼形與注視的球形代理",
      "en": "Expressive Orb Agent with Gaze"
    },
    "meaning": {
      "zh-CN": "球体材质和独立SVG眼形共同组成代理，指针控制注视方向，表达式切换改变眼形和身体姿态。",
      "zh-TW": "球體材質和獨立SVG眼形共同組成代理，指標控制注視方向，表達式切換改變眼形和身體姿態。",
      "en": "A material orb and independent SVG eyes form an agent; pointer gaze and expression changes alter eye geometry and body posture."
    },
    "use": {
      "zh-CN": "用于具有表达状态的助手头像；不采集人脸、音频或设备数据。",
      "zh-TW": "用於具有表達狀態的助手頭像；不採集人臉、音頻或設備數據。",
      "en": "Use for expressive assistant avatars without collecting face, audio or device data."
    },
    "parameters": {
      "size": 100,
      "gaze": true,
      "expression": "neutral"
    }
  },
  {
    "pack": "smoothui",
    "slug": "kinetic-type-scroll",
    "id": "S069",
    "export": "FiftyKineticTypeScrollDemo",
    "component": "KineticTypeScroll",
    "path": "packages/smoothui/components/kinetic-type-scroll/index.tsx",
    "taxonomy": [
      "text",
      "reading"
    ],
    "triggers": [
      "scroll"
    ],
    "name": {
      "zh-CN": "逐词独立窗口的字重缩放滚动排印",
      "zh-TW": "逐詞獨立窗口的字重縮放捲動排印",
      "en": "Scroll-window Variable-weight Typography"
    },
    "meaning": {
      "zh-CN": "每个词有自己的滚动激活窗口，字重、字距、缩放、透明度和抬升由同一进度连续驱动。",
      "zh-TW": "每個詞有自己的捲動激活窗口，字重、字距、縮放、透明度和抬升由同一進度連續驅動。",
      "en": "Each word has its own scroll window that continuously drives variable weight, tracking, scale, opacity and lift."
    },
    "use": {
      "zh-CN": "用于强调信息层次的滚动排印，区别于只填色的句子或普通逐词入场。",
      "zh-TW": "用於強調信息層次的捲動排印，區別於只填色的句子或普通逐詞入場。",
      "en": "Use for continuous scrolling type hierarchy rather than color fill or a one-shot word entrance."
    },
    "parameters": {
      "words": [
        "Read",
        "Shape",
        "Move"
      ],
      "weightRange": [
        400,
        800
      ],
      "trackingRange": [
        0,
        3
      ]
    }
  },
  {
    "pack": "smoothui",
    "slug": "aurora-curtain",
    "id": "S070",
    "export": "FiftyAuroraCurtainDemo",
    "component": "AuroraCurtain",
    "path": "packages/smoothui/components/aurora-curtain/index.tsx",
    "taxonomy": [
      "graphics",
      "atmosphere"
    ],
    "triggers": [
      "auto",
      "click"
    ],
    "name": {
      "zh-CN": "连续光带与胶片颗粒极光幕",
      "zh-TW": "連續光帶與膠片顆粒極光幕",
      "en": "Ribbon Aurora with Film Grain"
    },
    "meaning": {
      "zh-CN": "真实Canvas绘制连续起伏的极光带，边缘柔度、流动方向及逐帧胶片颗粒独立控制。",
      "zh-TW": "真實Canvas繪制連續起伏的極光帶，邊緣柔度、流動方向及逐影格膠片顆粒獨立控制。",
      "en": "A real canvas paints continuous aurora ribbons with independent edge softness, direction and newly seeded film grain."
    },
    "use": {
      "zh-CN": "用于有帘幕轮廓与颗粒质感的背景，区别于大块模糊渐变。",
      "zh-TW": "用於有簾幕輪廓與顆粒質感的背景，區別於大塊模糊漸變。",
      "en": "Use for ribbon-shaped, grain-textured backdrops rather than blurred gradient blobs."
    },
    "parameters": {
      "bands": 3,
      "noise": 0.3,
      "direction": "up"
    }
  },
  {
    "pack": "smoothui",
    "slug": "liquid-metal",
    "id": "S071",
    "export": "FiftyLiquidMetalDemo",
    "component": "LiquidMetal",
    "path": "packages/smoothui/components/liquid-metal/index.tsx",
    "taxonomy": [
      "graphics",
      "atmosphere"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "可变形流场与字形裁切液态金属",
      "zh-TW": "可變形流場與字形裁切液態金屬",
      "en": "Warped Liquid Metal with Text Mask"
    },
    "meaning": {
      "zh-CN": "金属材质通过域扭曲和指针扰动流动，可切换整面材质或按字形裁切。",
      "zh-TW": "金屬材質通過域扭曲和指標擾動流動，可切換整面材質或按字形裁切。",
      "en": "Domain warp and pointer disturbance drive a liquid metallic material that can fill a surface or be clipped to text."
    },
    "use": {
      "zh-CN": "用于完整材质表面和金属字形，区别于按钮上的反射装饰。",
      "zh-TW": "用於完整材質表面和金屬字形，區別於按鈕上的反射裝飾。",
      "en": "Use for full material surfaces and metallic lettering rather than button reflections."
    },
    "parameters": {
      "distortion": 1,
      "pointerInfluence": true,
      "maskText": false
    }
  },
  {
    "pack": "smoothui",
    "slug": "animated-tags",
    "id": "S072",
    "export": "FiftyAnimatedTagsDemo",
    "component": "AnimatedTags",
    "path": "packages/smoothui/components/animated-tags/index.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "候选与已选两区迁移标签",
      "zh-TW": "候選與已選兩區遷移標籤",
      "en": "Tags Migrating Between Two Pools"
    },
    "meaning": {
      "zh-CN": "点击候选将标签迁入已选区域，删除时返回候选，其他标签以布局动画补位并从模糊中出现。",
      "zh-TW": "點擊候選將標籤遷入已選區域，刪除時返回候選，其他標籤以佈局動畫補位並從模糊中出現。",
      "en": "Tags migrate from an available pool to a selected pool and back, while neighbors reflow and new chips resolve from blur."
    },
    "use": {
      "zh-CN": "用于已有候选的标签选择，不是输入文字创建新标签。",
      "zh-TW": "用於已有候選的標籤選擇，不是輸入文字創建新標籤。",
      "en": "Use for choosing from predefined tags rather than creating chips from typed text."
    },
    "parameters": {
      "initialTags": [
        "Clay",
        "Blue",
        "Green"
      ]
    }
  },
  {
    "pack": "smoothui",
    "slug": "animated-avatar-group",
    "id": "S073",
    "export": "FiftyAnimatedAvatarGroupDemo",
    "component": "AnimatedAvatarGroup",
    "path": "packages/smoothui/components/animated-avatar-group/index.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "pointer"
    ],
    "name": {
      "zh-CN": "悬停舒展与余量计数头像组",
      "zh-TW": "懸停舒展與餘量計數頭像組",
      "en": "Expanding Avatar Group with Overflow"
    },
    "meaning": {
      "zh-CN": "相互覆盖的头像在悬停时舒展间距，保留最大可见数与真实余量计数。",
      "zh-TW": "相互覆蓋的頭像在懸停時舒展間距，保留最大可見數與真實餘量計數。",
      "en": "Overlapping avatars spread their spacing on hover while retaining a visible limit and actual overflow count."
    },
    "use": {
      "zh-CN": "用于密集成员摘要；不是报名后追加人数的卡片。",
      "zh-TW": "用於密集成員摘要；不是報名後追加人數的卡片。",
      "en": "Use for dense member summaries, with spacing feedback and a real overflow count."
    },
    "parameters": {
      "maxVisible": 3,
      "size": 40,
      "overlap": 0.4
    }
  },
  {
    "pack": "smoothui",
    "slug": "sidebar",
    "id": "S074",
    "export": "FiftySidebarDemo",
    "component": "Sidebar",
    "path": "packages/smoothui/components/sidebar/index.tsx",
    "taxonomy": [
      "navigation",
      "menus"
    ],
    "triggers": [
      "click",
      "pointer"
    ],
    "name": {
      "zh-CN": "文字淡出与流动追踪的折叠侧栏",
      "zh-TW": "文字淡出與流動追蹤的折疊側欄",
      "en": "Collapsible Rail with Fluid Row Tracking"
    },
    "meaning": {
      "zh-CN": "完整侧栏缩为图标轨，标签独立淡出，悬停追踪背景和活动行状态保持可用。",
      "zh-TW": "完整側欄縮為圖示軌，標籤獨立淡出，懸停追蹤背景和活動行狀態保持可用。",
      "en": "A full sidebar contracts to an icon rail with independently fading labels, a fluid hover tracker and persistent active-row state."
    },
    "use": {
      "zh-CN": "用于应用工作区导航，折叠后仍保留可访问图标按钮。",
      "zh-TW": "用於應用工作區導航，折疊後仍保留可訪問圖示按鈕。",
      "en": "Use for application workspaces whose navigation stays accessible after collapsing."
    },
    "parameters": {
      "defaultCollapsed": false
    }
  },
  {
    "pack": "smoothui",
    "slug": "squircle",
    "id": "S075",
    "export": "FiftySquircleDemo",
    "component": "Squircle",
    "path": "packages/smoothui/components/squircle/index.tsx",
    "taxonomy": [
      "graphics",
      "basics"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "半径与平滑度独立的连续曲率形状",
      "zh-TW": "半徑與平滑度獨立的連續曲率形狀",
      "en": "Independent-radius Smooth-corner Geometry"
    },
    "meaning": {
      "zh-CN": "按真实尺寸生成连续曲率路径，半径和平滑度独立改变，路径同时裁切子内容。",
      "zh-TW": "按真實尺寸生成連續曲率路徑，半徑和平滑度獨立改變，路徑同時裁切子內容。",
      "en": "A measured path generates continuous corner curvature with independent radius and smoothing, clipping real child content."
    },
    "use": {
      "zh-CN": "用于交互调节连续圆角及容器材质，不用普通border-radius冒充。",
      "zh-TW": "用於互動調節連續圓角及容器材質，不用普通border-radius冒充。",
      "en": "Use for interactive continuous-corner geometry and clipped content, beyond ordinary border-radius."
    },
    "parameters": {
      "radius": 40,
      "smoothing": 0.2
    }
  },
  {
    "pack": "smoothui",
    "slug": "arcade-pixel",
    "id": "S076",
    "export": "FiftyArcadePixelDemo",
    "component": "ArcadePixel",
    "path": "packages/smoothui/components/arcade-pixel/index.tsx",
    "taxonomy": [
      "graphics",
      "shapes"
    ],
    "triggers": [
      "auto",
      "click"
    ],
    "name": {
      "zh-CN": "内置点阵字库与CRT扫描像素屏",
      "zh-TW": "內置點陣字庫與CRT掃描像素屏",
      "en": "Pixel-font Display with CRT Scanlines"
    },
    "meaning": {
      "zh-CN": "内置5×7字库把字符串绘为真实像素屏，支持逐列揭示、磷光辉光和CRT扫描纹理。",
      "zh-TW": "內置5×7字庫把字串繪為真實像素屏，支持逐列揭示、磷光輝光和CRT掃描紋理。",
      "en": "A built-in 5×7 font renders text into a pixel display with column reveals, phosphor bloom and CRT scanline treatment."
    },
    "use": {
      "zh-CN": "用于复古文字和索引色精灵，不是随机字符矩阵。",
      "zh-TW": "用於復古文字和索引色精靈，不是隨機字符矩陣。",
      "en": "Use for retro text or indexed-color sprites rather than randomly mutating glyph matrices."
    },
    "parameters": {
      "text": "PLAY",
      "pixelSize": 5,
      "animate": "wipe",
      "scanlines": true
    }
  },
  {
    "pack": "smoothui",
    "slug": "shader-reveal-transition",
    "id": "S077",
    "export": "FiftyShaderRevealTransitionDemo",
    "component": "ShaderRevealTransition",
    "path": "packages/smoothui/components/shader-reveal-transition/index.tsx",
    "taxonomy": [
      "media",
      "transitions"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "噪声场驱动的内容遮罩转场",
      "zh-TW": "噪聲場驅動的內容遮罩轉場",
      "en": "Noise-field Shader Scene Reveal"
    },
    "meaning": {
      "zh-CN": "噪声场跨越遮罩阈值覆盖旧内容并揭示新内容；其他模式作为同一组件参数保留，只计一项。",
      "zh-TW": "噪聲場跨越遮罩閾值覆蓋舊內容並揭示新內容；其他模式作為同一組件參數保留，只計一項。",
      "en": "A noise field crosses its mask threshold to cover old content and reveal the next scene. Other modes remain parameters of this single entry."
    },
    "use": {
      "zh-CN": "用于局部内容切换；WebGL不可用时直接呈现新内容。",
      "zh-TW": "用於局部內容切換；WebGL不可用時直接呈現新內容。",
      "en": "Use for local scene changes, with immediate content fallback when WebGL is unavailable."
    },
    "parameters": {
      "variant": "noise",
      "duration": 600
    }
  },
  {
    "pack": "smoothui",
    "slug": "prism-sweep-transition",
    "id": "S078",
    "export": "FiftyPrismSweepTransitionDemo",
    "component": "PrismSweepTransition",
    "path": "packages/smoothui/components/prism-sweep-transition/index.tsx",
    "taxonomy": [
      "media",
      "transitions"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "折射棱脊扫过的光谱转场",
      "zh-TW": "折射稜脊掃過的光譜轉場",
      "en": "Refractive Prism Sweep Transition"
    },
    "meaning": {
      "zh-CN": "带色散的多道棱脊沿方向扫过，波动场弯折边界，在扫光中点交换内容。",
      "zh-TW": "帶色散的多道稜脊沿方向掃過，波動場彎折邊界，在掃光中點交換內容。",
      "en": "Multiple dispersive prism ridges sweep across a warped boundary and swap content around the sweep midpoint."
    },
    "use": {
      "zh-CN": "用于带明确折射光带的场景切换，区别于普通渐变擦除。",
      "zh-TW": "用於帶明確折射光帶的場景切換，區別於普通漸變擦除。",
      "en": "Use for scene changes with refractive spectral ridges rather than a flat gradient wipe."
    },
    "parameters": {
      "direction": "left",
      "duration": 600,
      "tone": "prism"
    }
  },
  {
    "pack": "smoothui",
    "slug": "sdf-blob-transition",
    "id": "S079",
    "export": "FiftySdfBlobTransitionDemo",
    "component": "SdfBlobTransition",
    "path": "packages/smoothui/components/sdf-blob-transition/index.tsx",
    "taxonomy": [
      "media",
      "transitions"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "距离场液滴合并遮罩转场",
      "zh-TW": "距離場液滴合併遮罩轉場",
      "en": "Signed-distance Blob Merge Transition"
    },
    "meaning": {
      "zh-CN": "有机距离场液滴膨胀并平滑合并成覆盖层，然后收回以显露新场景。",
      "zh-TW": "有機距離場液滴膨脹並平滑合併成覆蓋層，然後收回以顯露新場景。",
      "en": "Signed-distance blobs expand and smoothly merge into a cover before receding to reveal the next scene."
    },
    "use": {
      "zh-CN": "用于有机液滴合并转场，其他距离场模式归为同项参数。",
      "zh-TW": "用於有機液滴合併轉場，其他距離場模式歸為同項參數。",
      "en": "Use for organic merging-blob transitions; other distance-field modes remain one component."
    },
    "parameters": {
      "variant": "merge",
      "duration": 600
    }
  },
  {
    "pack": "smoothui",
    "slug": "aperture-blur-transition",
    "id": "S080",
    "export": "FiftyApertureBlurTransitionDemo",
    "component": "ApertureBlurTransition",
    "path": "packages/smoothui/components/aperture-blur-transition/index.tsx",
    "taxonomy": [
      "media",
      "transitions"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "焦外光圈与扩散模糊转场",
      "zh-TW": "焦外光圈與擴散模糊轉場",
      "en": "Defocused Aperture Blur Transition"
    },
    "meaning": {
      "zh-CN": "光圈形扩散域和焦外模糊共同覆盖内容，新的内容在扩散场退去后恢复清晰。",
      "zh-TW": "光圈形擴散域和焦外模糊共同覆蓋內容，新的內容在擴散場退去後恢復清晰。",
      "en": "An aperture-like diffusion field and defocus blur cover the old scene before the new scene resolves into focus."
    },
    "use": {
      "zh-CN": "用于镜头光圈式切换，不使用视频或外部纹理。",
      "zh-TW": "用於鏡頭光圈式切換，不使用視頻或外部紋理。",
      "en": "Use for lens-aperture scene changes without video or external textures."
    },
    "parameters": {
      "duration": 600
    }
  },
  {
    "pack": "smoothui",
    "slug": "chroma-blur-transition",
    "id": "S081",
    "export": "FiftyChromaBlurTransitionDemo",
    "component": "ChromaBlurTransition",
    "path": "packages/smoothui/components/chroma-blur-transition/index.tsx",
    "taxonomy": [
      "media",
      "transitions"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "色散错位与柔焦扩散转场",
      "zh-TW": "色散錯位與柔焦擴散轉場",
      "en": "Chromatic Offset Blur Transition"
    },
    "meaning": {
      "zh-CN": "分离的色彩场沿柔焦边缘错位扩散，在色散覆盖时切换内容并回到清晰终态。",
      "zh-TW": "分離的色彩場沿柔焦邊緣錯位擴散，在色散覆蓋時切換內容並回到清晰終態。",
      "en": "Separated color fields offset around a soft-focus edge, exchange content under the chromatic cover and return to a clear final state."
    },
    "use": {
      "zh-CN": "用于色散光学切换，不是故障文字或简单透明度淡入。",
      "zh-TW": "用於色散光學切換，不是故障文字或簡單透明度淡入。",
      "en": "Use for chromatic optical scene changes rather than text glitches or opacity fades."
    },
    "parameters": {
      "duration": 600
    }
  },
  {
    "pack": "smoothui",
    "slug": "animated-file-upload",
    "id": "S082",
    "export": "FiftyAnimatedFileUploadDemo",
    "component": "AnimatedFileUpload",
    "path": "packages/smoothui/components/animated-file-upload/index.tsx",
    "taxonomy": [
      "forms",
      "submission"
    ],
    "triggers": [
      "drag",
      "click"
    ],
    "name": {
      "zh-CN": "大小校验与可删除文件清单",
      "zh-TW": "大小驗證與可移除檔案清單",
      "en": "Size-checked Removable File Queue"
    },
    "meaning": {
      "zh-CN": "原生选择或拖入文件后形成可删除清单，并检查1MB大小上限；.txt仅为选择器提示，不声称内容或类型验证。",
      "zh-TW": "原生選擇或拖入檔案後形成可移除清單，並檢查1MB大小上限；.txt僅為選擇器提示，不聲稱內容或類型驗證。",
      "en": "Native picking or dropping creates a removable queue with a 1 MB size check. The .txt accept value is a picker hint, not content or type validation."
    },
    "use": {
      "zh-CN": "用于带校验与清单管理的文件输入，区别于只列文件名的拖放区。",
      "zh-TW": "用於帶校驗與清單管理的文件輸入，區別於只列文件名的拖放區。",
      "en": "Use for validated file input and queue management, beyond a name-only drop zone."
    },
    "parameters": {
      "multiple": true,
      "maxSize": 1048576,
      "accept": ".txt"
    }
  },
  {
    "pack": "smoothui",
    "slug": "product-card",
    "id": "S083",
    "export": "FiftyProductCardDemo",
    "component": "ProductCard",
    "path": "packages/smoothui/components/product-card/index.tsx",
    "taxonomy": [
      "media",
      "products"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "收藏与加入购物车状态商品卡",
      "zh-TW": "收藏與加入購物車狀態商品卡",
      "en": "Wishlist and Cart-state Product Card"
    },
    "meaning": {
      "zh-CN": "商品图悬停缩放，心形收藏可逆切换，加入购物车以按钮状态反馈实际本地回调。",
      "zh-TW": "商品圖懸停縮放，心形收藏可逆切換，加入購物車以按鈕狀態反饋實際本機回呼。",
      "en": "The product image zooms on hover, a reversible wishlist heart changes state, and cart actions give real local button feedback."
    },
    "use": {
      "zh-CN": "用于含收藏与单商品操作的卡片；不连接支付或实际购物车服务。",
      "zh-TW": "用於含收藏與單商品操作的卡片；不連接支付或實際購物車服務。",
      "en": "Use for item-level wishlist and cart actions without payment or a commerce backend."
    },
    "parameters": {
      "title": "Local ceramic",
      "price": 24,
      "originalPrice": 30,
      "rating": 4.5
    }
  },
  {
    "pack": "smoothui",
    "slug": "social-hover-card",
    "id": "S084",
    "export": "FiftySocialHoverCardDemo",
    "component": "SocialHoverCard",
    "path": "packages/smoothui/components/social-hover-card/index.tsx",
    "taxonomy": [
      "overlays",
      "panels"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "资料悬浮卡与关注计数状态",
      "zh-TW": "資料懸浮卡與關注計數狀態",
      "en": "Profile Hover Card with Follow State"
    },
    "meaning": {
      "zh-CN": "姓名触发展开头像、简介和统计，数字在打开时滚入，关注按钮改变真实本地关注状态。",
      "zh-TW": "姓名觸發展開頭像、簡介和統計，數字在打開時滾入，關注按鈕改變真實本機關注狀態。",
      "en": "A trigger reveals an avatar, biography and counted statistics, with a follow button that changes actual local follow state."
    },
    "use": {
      "zh-CN": "用于社交资料快速查看与关注状态演示，不发送外部请求。",
      "zh-TW": "用於社交資料快速查看與關注狀態演示，不發送外部請求。",
      "en": "Use for quick profile inspection and local follow-state demonstrations without external requests."
    },
    "parameters": {
      "openDelay": 100,
      "placement": "bottom"
    }
  },
  {
    "pack": "smoothui",
    "slug": "favicon-search",
    "id": "S085",
    "export": "FiftyFaviconSearchDemo",
    "component": "FaviconSearch",
    "path": "packages/smoothui/components/favicon-search/index.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "带站点图标与键盘高亮的搜索框",
      "zh-TW": "帶站點圖示與鍵盤高亮的搜索框",
      "en": "Local Favicon Result Combobox"
    },
    "meaning": {
      "zh-CN": "查询匹配标题片段，结果行保留本地站点图标，方向键移动活动行并回车选择。",
      "zh-TW": "查詢匹配標題片段，結果行保留本機站點圖示，方向鍵移動活動行並回車選擇。",
      "en": "Queries highlight matching title spans in favicon-backed result rows; arrow keys move the active row and Enter selects."
    },
    "use": {
      "zh-CN": "用于本地页面搜索，示例显式提供本地图标，不连接外部图标服务。",
      "zh-TW": "用於本機頁面搜索，示例顯式提供本機圖示，不連接外部圖示服務。",
      "en": "Use for local page search with explicitly local icons and no external favicon service."
    },
    "parameters": {
      "showShortcut": false,
      "maxResults": 3
    }
  },
  {
    "pack": "smoothui",
    "slug": "auth-form",
    "id": "S086",
    "export": "FiftyAuthFormDemo",
    "component": "AuthForm",
    "path": "packages/smoothui/components/auth-form/index.tsx",
    "taxonomy": [
      "forms",
      "submission"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "登录注册换形与密码规则反馈",
      "zh-TW": "登錄註冊換形與密碼規則反饋",
      "en": "Auth-mode Morphing and Password Rules"
    },
    "meaning": {
      "zh-CN": "登录与注册模式切换会调整字段与底部操作，密码规则逐项反馈；提交只显示本地成功状态。",
      "zh-TW": "登錄與註冊模式切換會調整欄位與底部操作，密碼規則逐項反饋；提交只顯示本機成功狀態。",
      "en": "Sign-in and sign-up modes adjust fields and actions with per-rule password feedback; submission only produces local success."
    },
    "use": {
      "zh-CN": "用于账户流程界面原型，不创建账户、不发送凭据。",
      "zh-TW": "用於賬戶流程介面原型，不創建賬戶、不發送憑據。",
      "en": "Use for account-flow prototypes without creating accounts or transmitting credentials."
    },
    "parameters": {
      "mode": "sign-in",
      "showMagicLink": false
    }
  },
  {
    "pack": "smoothui",
    "slug": "rolling-text",
    "id": "S087",
    "export": "FiftyRollingTextDemo",
    "component": "RollingText",
    "path": "packages/smoothui/components/rolling-text/index.tsx",
    "taxonomy": [
      "text",
      "headlines"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "字母列滚轮逐格落字",
      "zh-TW": "字母列滾輪逐格落字",
      "en": "Alphabet-column Rolling Text"
    },
    "meaning": {
      "zh-CN": "每个字母列先滚过可配置字符序列，再按独立延迟落到目标字形，支持手动重播。",
      "zh-TW": "每個字母列先滾過可配置字符序列，再按獨立延遲落到目標字形，支持手動重播。",
      "en": "Each letter column rolls through a configurable glyph ramp before landing on its target with per-character timing and manual replay."
    },
    "use": {
      "zh-CN": "用于字母型滚轮标题，区别于数字计数和整词立方体翻转。",
      "zh-TW": "用於字母型滾輪標題，區別於數字計數和整詞立方體翻轉。",
      "en": "Use for alphabetic rolling headlines rather than numeric counters or whole-word cubes."
    },
    "parameters": {
      "duration": 500,
      "stagger": 40,
      "rampLength": 5,
      "trigger": "manual"
    }
  },
  {
    "pack": "smoothui",
    "slug": "grid-loader",
    "id": "S088",
    "export": "FiftyGridLoaderDemo",
    "component": "GridLoader",
    "path": "packages/smoothui/components/grid-loader/index.tsx",
    "taxonomy": [
      "overlays",
      "feedback"
    ],
    "triggers": [
      "auto",
      "click"
    ],
    "name": {
      "zh-CN": "确定性三乘三图案状态指示",
      "zh-TW": "確定性三乘三圖案狀態指示",
      "en": "Deterministic Three-by-three Pattern Loader"
    },
    "meaning": {
      "zh-CN": "九格按确定性图案依次亮起、错峰脉冲或切换序列，形状由真实矩阵控制。",
      "zh-TW": "九格按確定性圖案依次亮起、錯峰脈衝或切換序列，形狀由真實矩陣控制。",
      "en": "Nine cells follow deterministic patterns through sequential illumination, staggered pulses or matrix changes."
    },
    "use": {
      "zh-CN": "用于有明确图案状态的加载提示，区别于随机闪烁背景格。",
      "zh-TW": "用於有明確圖案狀態的載入提示，區別於隨機閃爍背景格。",
      "en": "Use for patterned status indication rather than random flickering background cells."
    },
    "parameters": {
      "pattern": "plus-full",
      "mode": "stagger",
      "size": 80
    }
  }
]
export const fiftyAnimataSamples = [
  {
    "pack": "animata",
    "slug": "shopping-list",
    "id": "N012",
    "export": "FiftyShoppingListDemo",
    "component": "ShoppingList",
    "path": "animata/widget/shopping-list.tsx",
    "taxonomy": [
      "pages",
      "apps"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "可逆完成态与划线的购物清单",
      "zh-TW": "可逆完成態與划線的購物清單",
      "en": "Reversible Shopping Checklist"
    },
    "meaning": {
      "zh-CN": "真实复选状态切换方框填充与对勾，并让商品文字淡化划线，列表支持独立滚动。",
      "zh-TW": "真實復選狀態切換方框填充與對勾，並讓商品文字淡化划線，清單支持獨立捲動。",
      "en": "Actual checkbox state changes the filled check tile and fades/strikes the item text inside an independently scrolling list."
    },
    "use": {
      "zh-CN": "用于本地清单完成状态，不创建或上传购物订单。",
      "zh-TW": "用於本機清單完成狀態，不創建或上傳購物訂單。",
      "en": "Use for local checklist completion without creating or uploading orders."
    },
    "parameters": {
      "title": "Local shopping",
      "items": [
        {
          "id": "milk",
          "title": "Local milk"
        },
        {
          "id": "bread",
          "title": "Local bread"
        }
      ]
    }
  },
  {
    "pack": "animata",
    "slug": "transaction-list",
    "id": "N013",
    "export": "FiftyTransactionListDemo",
    "component": "TransactionList",
    "path": "animata/list/transaction-list.tsx",
    "taxonomy": [
      "pages",
      "commerce"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "交易行共享元素变形成付款回单",
      "zh-TW": "交易行共享元素變形成付款回單",
      "en": "Transaction Row to Payment Receipt"
    },
    "meaning": {
      "zh-CN": "交易图标、名称与金额共享布局标识，从列表行展开到含付款方式、尾号及日期的回单，再返回原行。",
      "zh-TW": "交易圖示、名稱與金額共享佈局標識，從清單行展開到含付款方式、尾號及日期的回單，再返回原行。",
      "en": "The icon, name and amount share layout identity from a transaction row into a receipt containing payment method, card suffix and date, then return to the row."
    },
    "use": {
      "zh-CN": "用于本地交易明细，区别于普通卡片放大；数据为演示记录。",
      "zh-TW": "用於本機交易明細，區別於普通卡片放大；數據為演示記錄。",
      "en": "Use for local transaction detail receipts with sample records."
    },
    "parameters": {}
  },
  {
    "pack": "animata",
    "slug": "fund-widget",
    "id": "N014",
    "export": "FiftyFundWidgetDemo",
    "component": "FundWidget",
    "path": "animata/widget/fund-widget.tsx",
    "taxonomy": [
      "data",
      "metrics"
    ],
    "triggers": [
      "drag",
      "click"
    ],
    "name": {
      "zh-CN": "垂直刷卡与拖动模糊的资产摘要",
      "zh-TW": "垂直刷卡與拖動模糊的資產摘要",
      "en": "Vertical Fund Cards with Drag Blur"
    },
    "meaning": {
      "zh-CN": "上下拖动资产卡时模糊与旋转跟随距离，释放后切换摘要，侧边刻度伸长标识当前项。",
      "zh-TW": "上下拖動資產卡時模糊與旋轉跟隨距離，釋放後切換摘要，側邊刻度伸長標識當前項。",
      "en": "Vertical drags control blur and rotation before switching fund summaries; the corresponding side marker elongates for the active item."
    },
    "use": {
      "zh-CN": "用于多个资产摘要的轻量切换，只使用静态演示数值。",
      "zh-TW": "用於多個資產摘要的輕量切換，只使用靜態演示數值。",
      "en": "Use for switching multiple fund summaries using static sample values."
    },
    "parameters": {
      "funds": [
        {
          "value": "120",
          "change": 12,
          "label": "Growth"
        },
        {
          "value": "240",
          "change": -3,
          "label": "Reserve"
        }
      ]
    }
  },
  {
    "pack": "animata",
    "slug": "music-stack-interaction",
    "id": "N015",
    "export": "FiftyMusicStackInteractionDemo",
    "component": "MusicStackInteraction",
    "path": "animata/widget/music-stack-interaction.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "专辑网格与透视书脊堆叠互换",
      "zh-TW": "專輯網格與透視書脊堆疊互換",
      "en": "Album Grid to Perspective Spines"
    },
    "meaning": {
      "zh-CN": "相同封面从规则网格转为相互覆盖的Y轴透视书脊，标题与封面共享布局过渡，按钮可逆切换。",
      "zh-TW": "相同封面從規則網格轉為相互覆蓋的Y軸透視書脊，標題與封面共享佈局過渡，按鈕可逆切換。",
      "en": "The same covers move between a regular grid and overlapping Y-rotated spines, with shared cover/title layout and reversible controls."
    },
    "use": {
      "zh-CN": "用于专辑封面的布局比较，不播放媒体或请求音乐服务。",
      "zh-TW": "用於專輯封面的佈局比較，不播放媒體或請求音樂服務。",
      "en": "Use for comparing album-cover layouts without playback or music-service requests."
    },
    "parameters": {}
  },
  {
    "pack": "animata",
    "slug": "category-skeleton",
    "id": "N016",
    "export": "FiftyCategorySkeletonDemo",
    "component": "CategorySkeleton",
    "path": "animata/skeleton/category-skeleton.tsx",
    "taxonomy": [
      "graphics",
      "icons"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "分类符号骨架的结构性悬停变化",
      "zh-TW": "分類符號骨架的結構性懸停變化",
      "en": "Structural Category Glyph Skeleton"
    },
    "meaning": {
      "zh-CN": "按分类绘制语义SVG符号，悬停使符号部件独立位移或旋转；三种演示图形归同一条目。",
      "zh-TW": "按分類繪制語義SVG符號，懸停使符號部件獨立位移或旋轉；三種演示圖形歸同一條目。",
      "en": "Semantic SVG category glyphs move or rotate independent parts on hover; three demonstrated glyphs remain one entry."
    },
    "use": {
      "zh-CN": "用于有类别含义的占位符，不是全站加载骨架或随机闪烁。",
      "zh-TW": "用於有類別含義的佔位符，不是全站載入骨架或隨機閃爍。",
      "en": "Use for category-aware placeholders rather than a global loading overlay or random flicker."
    },
    "parameters": {
      "variant": "fabs"
    }
  },
  {
    "pack": "animata",
    "slug": "text-explode-imessage",
    "id": "N017",
    "export": "FiftyTextExplodeIMessageDemo",
    "component": "TextExplodeIMessage",
    "path": "animata/text/text-explode-imessage.tsx",
    "taxonomy": [
      "text",
      "headlines"
    ],
    "triggers": [
      "click",
      "pointer"
    ],
    "name": {
      "zh-CN": "消息字形收缩抖动与爆散复原",
      "zh-TW": "消息字形收縮抖動與爆散復原",
      "en": "Message Glyph Shrink, Jitter and Burst"
    },
    "meaning": {
      "zh-CN": "文字先收缩与抖动，再按各字独立弹道爆散并复原；由真实点击触发，保留静态可读终态。",
      "zh-TW": "文字先收縮與抖動，再按各字獨立彈道爆散並復原；由真實點擊觸發，保留靜態可讀終態。",
      "en": "Text shrinks and jitters before its glyphs follow independent burst trajectories and re-form, triggered by actual interaction with a readable static state."
    },
    "use": {
      "zh-CN": "用于消息表达反馈，区别于字符落地的重力标题。",
      "zh-TW": "用於消息表達反饋，區別於字符落地的重力標題。",
      "en": "Use for expressive message feedback rather than a falling-letter headline."
    },
    "parameters": {
      "text": "HELLO",
      "mode": "hover"
    }
  },
  {
    "pack": "animata",
    "slug": "aperture-reveal",
    "id": "N018",
    "export": "FiftyApertureRevealDemo",
    "component": "ApertureReveal",
    "path": "animata/scroll/aperture-reveal.tsx",
    "taxonomy": [
      "layout",
      "arrangement"
    ],
    "triggers": [
      "scroll",
      "click"
    ],
    "name": {
      "zh-CN": "字间开口扩张到全幅图片的滚动叙事",
      "zh-TW": "字間開口擴張到全幅圖片的捲動敘事",
      "en": "Inline Aperture to Full-frame Scroll Story"
    },
    "meaning": {
      "zh-CN": "标题词之间的开口按实际几何扩张为图片舞台，随后逐词读入说明并启用操作，减少动态时按阅读顺序展开。",
      "zh-TW": "標題詞之間的開口按實際幾何擴張為圖片舞台，隨後逐詞讀入說明並啟用操作，減少動態時按閱讀順序展開。",
      "en": "An opening between headline words expands from measured geometry into an image stage, then reads in captions and enables an action; reduced motion uses normal reading order."
    },
    "use": {
      "zh-CN": "用于完整滚动故事，不是单一图片遮罩；所有图片为本地SVG。",
      "zh-TW": "用於完整捲動故事，不是單一圖片遮罩；所有圖片為本機SVG。",
      "en": "Use for complete scrolling stories using local SVG media."
    },
    "parameters": {
      "viewportHeight": 155,
      "length": 3
    }
  },
  {
    "pack": "animata",
    "slug": "split-reveal",
    "id": "N019",
    "export": "FiftySplitRevealDemo",
    "component": "SplitReveal",
    "path": "animata/preloader/split-reveal/index.tsx",
    "taxonomy": [
      "overlays",
      "feedback"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "任务进度驱动的上下双闸预加载",
      "zh-TW": "任務進度驅動的上下雙閘預載入",
      "en": "Task-progress Split Shutter Reveal"
    },
    "meaning": {
      "zh-CN": "外部任务完成数驱动真实进度条，准备好后进度界面淡出，上下两扇遮罩分离揭示内容。",
      "zh-TW": "外部任務完成數驅動真實進度條，準備好後進度介面淡出，上下兩扇遮罩分離揭示內容。",
      "en": "Actual reported task counts drive a progress track; when ready, the progress UI fades and upper/lower shutters separate to reveal the content."
    },
    "use": {
      "zh-CN": "用于应用预加载的进度与就绪契约；演示手动完成本地任务，不虚构网络加载。",
      "zh-TW": "用於應用預載入的進度與就緒契約；演示手動完成本機任務，不虛構網絡載入。",
      "en": "Use for app preload progress/readiness contracts; the sample manually completes local tasks without inventing network loading."
    },
    "parameters": {
      "revealDuration": 0.5,
      "holdMs": 50,
      "progressFadeMs": 100,
      "lockScroll": false
    }
  },
  {
    "pack": "animata",
    "slug": "delivery-card",
    "id": "N020",
    "export": "FiftyDeliveryCardDemo",
    "component": "DeliveryCard",
    "path": "animata/widget/delivery-card.tsx",
    "taxonomy": [
      "pages",
      "commerce"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "车辆沿进度轨道到达的配送卡",
      "zh-TW": "車輛沿進度軌道到達的配送卡",
      "en": "Vehicle-on-track Delivery Progress"
    },
    "meaning": {
      "zh-CN": "进度条宽度与车辆位置同步，跨越完成阈值时运输状态和到达标题一起更新。",
      "zh-TW": "進度條寬度與車輛位置同步，跨越完成閾值時運輸狀態和到達標題一起更新。",
      "en": "Track width and vehicle position stay synchronized; crossing completion updates both transit status and arrival headline."
    },
    "use": {
      "zh-CN": "用于物流状态展示，只改变本地模拟进度，不连接真实运输服务。",
      "zh-TW": "用於物流狀態展示，只改變本機模擬進度，不連接真實運輸服務。",
      "en": "Use for delivery-state displays with local simulated progress."
    },
    "parameters": {
      "progress": 42,
      "arrivalTime": "09:26",
      "location": "Local depot"
    }
  },
  {
    "pack": "animata",
    "slug": "alarm-clock",
    "id": "N021",
    "export": "FiftyAlarmClockDemo",
    "component": "AlarmClock",
    "path": "animata/widget/alarm-clock.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "独立闹钟开关与时刻强调",
      "zh-TW": "獨立鬧鐘開關與時刻強調",
      "en": "Independent Alarm Toggles and Time Emphasis"
    },
    "meaning": {
      "zh-CN": "两个闹钟各自切换滑块与时刻强调，启用状态互不覆盖，原生复选输入保留键盘操作。",
      "zh-TW": "兩個鬧鐘各自切換滑塊與時刻強調，啟用狀態互不覆蓋，原生復選輸入保留鍵盤操作。",
      "en": "Two alarms independently change their toggle position and time emphasis while native checkbox inputs retain keyboard control."
    },
    "use": {
      "zh-CN": "用于闹钟设置界面原型，不安排系统提醒或通知。",
      "zh-TW": "用於鬧鐘設置介面原型，不安排系統提醒或通知。",
      "en": "Use for alarm-settings interface prototypes without scheduling system notifications."
    },
    "parameters": {}
  },
  {
    "pack": "animata",
    "slug": "shift-tabs",
    "id": "N022",
    "export": "FiftyShiftTabsDemo",
    "component": "ShiftTabs",
    "path": "animata/tabs/shift-tabs.tsx",
    "taxonomy": [
      "navigation",
      "switching"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "上角铰接倾斜与压边选中标签",
      "zh-TW": "上角鉸接傾斜與壓邊選中標籤",
      "en": "Corner-hinged Shift Tabs"
    },
    "meaning": {
      "zh-CN": "未选中标签绕右上角轻转，选中后归正并压出底边，焦点与活动项分别管理。",
      "zh-TW": "未選中標籤繞右上角輕轉，選中後歸正並壓出底邊，焦點與活動項分別管理。",
      "en": "Unselected tabs hinge around the upper-right corner, while selection straightens the tab and exposes a lower edge; focus and active selection are managed separately."
    },
    "use": {
      "zh-CN": "用于具有纸片层次的标签导航，区别于共享滑动胶囊。",
      "zh-TW": "用於具有紙片層次的標籤導航，區別於共享滑動膠囊。",
      "en": "Use for layered paper-like tabs rather than a shared sliding selection pill."
    },
    "parameters": {}
  }
]
