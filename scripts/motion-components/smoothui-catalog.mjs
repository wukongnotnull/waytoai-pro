import {fiftySmoothSamples} from './fifty-catalog.mjs'
// Reviewed pinned SmoothUI interfaces; graphical variants remain one entry.
export const smoothuiSamples = [
  {
    "pack": "smoothui",
    "slug": "pinned-list",
    "id": "S001",
    "export": "PinnedListDemo",
    "component": "PinnedList",
    "path": "packages/smoothui/components/pinned-list/index.tsx",
    "taxonomy": [
      "layout",
      "arrangement"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "分组置顶与弹簧归位列表",
      "zh-TW": "分組置頂與彈簧歸位清單",
      "en": "Keyboard Pinnable Group List"
    },
    "meaning": {
      "zh-CN": "点按或按P把项目送入置顶组，余下行弹簧补位；支持最大置顶数与保持焦点。",
      "zh-TW": "點按或按P把項目送入置頂組，其餘列彈簧補位；支援最大置頂數與保留焦點。",
      "en": "Click or press P to move rows into the pinned group; remaining rows spring into place while focus and a maximum pinned count are preserved."
    },
    "use": {
      "zh-CN": "用于可置顶任务或收藏列表；区别于按列排序，不是自动排序演示。",
      "zh-TW": "用於可置頂任務或收藏清單；區別於按欄排序，不是自動排序示範。",
      "en": "Use for pinnable tasks or favorites rather than column sorting."
    },
    "parameters": {
      "maxPinned": 2,
      "items": [
        {
          "id": "plan",
          "title": "Plan the release",
          "meta": "Planning"
        },
        {
          "id": "review",
          "title": "Review the source",
          "meta": "Quality",
          "pinned": true
        },
        {
          "id": "notes",
          "title": "Write local notes",
          "meta": "Documentation"
        }
      ]
    }
  },
  {
    "pack": "smoothui",
    "slug": "duration-picker",
    "id": "S002",
    "export": "DurationPickerDemo",
    "component": "DurationPicker",
    "path": "packages/smoothui/components/duration-picker/index.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "时分秒进位滚动输入",
      "zh-TW": "時分秒進位捲動輸入",
      "en": "Segmented Carrying Duration Input"
    },
    "meaning": {
      "zh-CN": "横向拖动或键入时分秒片段，按方向键进位与借位，数字滚动到总时长。",
      "zh-TW": "橫向拖曳或鍵入時分秒片段，按方向鍵進位與借位，數字捲動至總時長。",
      "en": "Scrub or type separate hours, minutes and seconds; arrow changes carry and borrow across segments as the digits roll."
    },
    "use": {
      "zh-CN": "用于任务时长和计时参数；是总时长，不是一天内时刻。",
      "zh-TW": "用於任務時長和計時參數；是總時長，不是一天內時刻。",
      "en": "Use for elapsed durations and timers rather than a time of day."
    },
    "parameters": {
      "defaultValue": 3599,
      "min": 0,
      "max": 7200,
      "units": [
        "hours",
        "minutes",
        "seconds"
      ],
      "step": 1,
      "scrub": true,
      "label": "Task duration"
    }
  },
  {
    "pack": "smoothui",
    "slug": "emoji-reaction",
    "id": "S003",
    "export": "EmojiReactionDemo",
    "component": "EmojiReaction",
    "path": "packages/smoothui/components/emoji-reaction/index.tsx",
    "taxonomy": [
      "actions",
      "buttons"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "多表情计数与扩展选择器",
      "zh-TW": "多表情計數與擴充選擇器",
      "en": "Counted Emoji Reaction Picker"
    },
    "meaning": {
      "zh-CN": "表情响应独立计数并弹起粒子，更多表情面板支持方向键和新增类型。",
      "zh-TW": "表情回應獨立計數並彈起粒子，更多表情面板支援方向鍵和新增類型。",
      "en": "Reaction counts roll independently with a small burst; a keyboard emoji picker adds new reaction types."
    },
    "use": {
      "zh-CN": "用于消息回应和协作反馈；不只是一颗爱心的换色或点赞。",
      "zh-TW": "用於訊息回應和協作回饋；不只是一顆愛心的換色或按讚。",
      "en": "Use for message reactions with distinct types and an add-reaction picker."
    },
    "parameters": {
      "reactions": [
        {
          "id": "celebrate",
          "emoji": "🎉",
          "label": "Celebrate",
          "count": 3,
          "reacted": false
        },
        {
          "id": "useful",
          "emoji": "💡",
          "label": "Useful",
          "count": 2,
          "reacted": false
        }
      ],
      "showPicker": true,
      "pickerEmojis": [
        "🎉",
        "💡",
        "👍",
        "❤️"
      ],
      "allowMultiple": true,
      "burst": true,
      "size": "md"
    }
  },
  {
    "pack": "smoothui",
    "slug": "vector-editor-toolbar",
    "id": "S004",
    "export": "VectorToolbarDemo",
    "component": "VectorEditorToolbar",
    "path": "packages/smoothui/components/vector-editor-toolbar/index.tsx",
    "taxonomy": [
      "navigation",
      "menus"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "长按变体矢量工具栏",
      "zh-TW": "長按變體向量工具列",
      "en": "Long-press Vector Tool Variants"
    },
    "meaning": {
      "zh-CN": "工具组提供长按变体、快捷键及随选择移动的背景；浮动面板可在画布内拖动。",
      "zh-TW": "工具組提供長按變體、快捷鍵及隨選取移動的背景；浮動面板可在畫布內拖曳。",
      "en": "Tool groups expose long-press variants and single-key shortcuts; the active icon and spring pill update inside a draggable floating panel."
    },
    "use": {
      "zh-CN": "用于设计编辑器的真实工具选择；区别于展开消息或钱包内容的工具面板。",
      "zh-TW": "用於設計編輯器的真實工具選取；區別於展開訊息或錢包內容的工具面板。",
      "en": "Use for editor tool selection and nested tool variants rather than content panels."
    },
    "parameters": {
      "floating": true,
      "orientation": "horizontal",
      "shortcutsEnabled": true
    }
  },
  {
    "pack": "smoothui",
    "slug": "wallet-card",
    "id": "S005",
    "export": "WalletCardDemo",
    "component": "WalletCard",
    "path": "packages/smoothui/components/wallet-card/index.tsx",
    "taxonomy": [
      "pages",
      "commerce"
    ],
    "triggers": [
      "click",
      "pointer"
    ],
    "name": {
      "zh-CN": "账户卡堆切换与余额遮蔽",
      "zh-TW": "帳戶卡堆切換與餘額遮蔽",
      "en": "Selectable Wallet Cards and Balance Mask"
    },
    "meaning": {
      "zh-CN": "方向键切换账户实体卡的前后层次，显示或隐藏余额时数字逐字模糊替换。",
      "zh-TW": "方向鍵切換帳戶實體卡的前後層次，顯示或隱藏餘額時數字逐字模糊替換。",
      "en": "Arrow through actual account cards to reorder their depth; hiding the balance replaces its digits through a staggered blur."
    },
    "use": {
      "zh-CN": "用于账户卡选择和隐私显示；使用虚构本地余额，不连接支付网络。",
      "zh-TW": "用於帳戶卡選取和隱私顯示；使用虛構本機餘額，不連接支付網路。",
      "en": "Use for local fictional account selection and privacy controls, without a payment connection."
    },
    "parameters": {
      "accounts": [
        {
          "id": "studio",
          "label": "Studio",
          "balance": 1280.5,
          "currency": "USD",
          "holder": "LOCAL STUDIO",
          "last4": "1101",
          "expiry": "12/29",
          "network": "generic"
        },
        {
          "id": "travel",
          "label": "Travel",
          "balance": 480,
          "currency": "USD",
          "holder": "LOCAL STUDIO",
          "last4": "2202",
          "expiry": "11/29",
          "network": "generic"
        },
        {
          "id": "reserve",
          "label": "Reserve",
          "balance": 300,
          "currency": "USD",
          "holder": "LOCAL STUDIO",
          "last4": "3303",
          "expiry": "10/29",
          "network": "generic"
        }
      ],
      "members": [],
      "stackOffset": 7
    }
  },
  {
    "pack": "smoothui",
    "slug": "dither-chart",
    "id": "S006",
    "export": "DitherChartDemo",
    "component": "DitherChart",
    "path": "packages/smoothui/components/dither-chart/index.tsx",
    "taxonomy": [
      "data",
      "charts"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "Bayer像素抖动数据图",
      "zh-TW": "Bayer像素抖動資料圖",
      "en": "Bayer-dithered Data Chart"
    },
    "meaning": {
      "zh-CN": "真实数据先绘入低分辨率缓冲区，再以Bayer矩阵量化透明度，放大为清晰像素图。",
      "zh-TW": "真實資料先繪入低解析度緩衝區，再以Bayer矩陣量化透明度，放大為清晰像素圖。",
      "en": "Real data is painted into a low-resolution buffer, alpha-quantized through a Bayer matrix and scaled into crisp animated pixels."
    },
    "use": {
      "zh-CN": "用于复古数据面板；图类和像素参数合并为一项，不把不同配色单独收录。",
      "zh-TW": "用於復古資料面板；圖類和像素參數合併為一項，不把不同配色單獨收錄。",
      "en": "Use for pixel dashboards; chart variants remain one entry and retain a readable data fallback."
    },
    "parameters": {
      "width": 256,
      "height": 84,
      "pixelSize": 3,
      "matrix": 4,
      "variant": "line",
      "animate": true,
      "palette": [
        "#766052",
        "#525f69"
      ],
      "label": "Local weekly activity",
      "data": [
        {
          "name": "Visits",
          "points": [
            {
              "label": "Mon",
              "value": 12
            },
            {
              "label": "Tue",
              "value": 28
            },
            {
              "label": "Wed",
              "value": 18
            },
            {
              "label": "Thu",
              "value": 36
            },
            {
              "label": "Fri",
              "value": 25
            }
          ]
        }
      ]
    }
  },
  {
    "pack": "smoothui",
    "slug": "contribution-graph",
    "id": "S007",
    "export": "ContributionGraphDemo",
    "component": "ContributionGraph",
    "path": "packages/smoothui/components/contribution-graph/index.tsx",
    "taxonomy": [
      "data",
      "charts"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "逐日贡献热图与日期提示",
      "zh-TW": "逐日貢獻熱圖與日期提示",
      "en": "Calendar Contribution Heatmap"
    },
    "meaning": {
      "zh-CN": "按年排出53周七行的真实日期热图；悬停、聚焦或点按日期显示当日数值提示。",
      "zh-TW": "按年排出53週七列的真實日期熱圖；懸停、聚焦或點按日期顯示當日數值提示。",
      "en": "A 53-week calendar maps daily values to intensity; hover, focus or tap a date to reveal its exact count."
    },
    "use": {
      "zh-CN": "用于年度贡献和习惯记录；区别于比例方格图或服务上线率条。",
      "zh-TW": "用於年度貢獻和習慣紀錄；區別於比例方格圖或服務上線率條。",
      "en": "Use for annual daily activity rather than a proportion waffle chart or uptime bars."
    },
    "parameters": {
      "year": 2026,
      "showLegend": true,
      "showTooltips": true,
      "data": [
        {
          "date": "2026-01-01",
          "count": 3,
          "level": 3
        },
        {
          "date": "2026-01-02",
          "count": 1,
          "level": 1
        },
        {
          "date": "2026-01-03",
          "count": 4,
          "level": 4
        },
        {
          "date": "2026-01-04",
          "count": 2,
          "level": 2
        }
      ]
    }
  },
  {
    "pack": "smoothui",
    "slug": "book",
    "id": "S008",
    "export": "BookDemo",
    "component": "Book",
    "path": "packages/smoothui/components/book/index.tsx",
    "taxonomy": [
      "media",
      "products"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "有页边厚度的实体书封面",
      "zh-TW": "有頁邊厚度的實體書封面",
      "en": "Solid Book Cover with Page-edge Depth"
    },
    "meaning": {
      "zh-CN": "实体书保留封面、背封与页边厚度，侧转时露出纸页边缘和书脊反光。",
      "zh-TW": "實體書保留封面、背封與頁邊厚度，側轉時露出紙頁邊緣和書脊反光。",
      "en": "A solid book keeps a front, back and real page-edge thickness; turning it reveals the paper edge and binding highlight."
    },
    "use": {
      "zh-CN": "用于电子书或文档产品展示；不是平面倾斜、翻面或翻页效果，点击和键盘可侧转。",
      "zh-TW": "用於電子書或文件產品展示；不是平面傾斜、翻面或翻頁效果，點擊和鍵盤可側轉。",
      "en": "Use for book or document product covers, with an accessible turn control and static reduced-motion shape."
    },
    "parameters": {
      "title": "The Local Field Guide",
      "variant": "stripe",
      "width": 118,
      "color": "#b97d5b"
    }
  },
  {
    "pack": "smoothui",
    "slug": "music-toggle",
    "id": "S009",
    "export": "MusicToggleDemo",
    "component": "MusicToggle",
    "path": "packages/smoothui/components/music-toggle/index.tsx",
    "taxonomy": [
      "media",
      "playback"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "唱片旋转与环形进度定位",
      "zh-TW": "唱片旋轉與環形進度定位",
      "en": "Record Rotation and Ring Seek Controls"
    },
    "meaning": {
      "zh-CN": "播放状态控制唱片旋转和节奏条，环形进度可用方向键定位，滑杆支持触屏调整。",
      "zh-TW": "播放狀態控制唱片旋轉和節奏條，環形進度可用方向鍵定位，滑桿支援觸控調整。",
      "en": "Playback state turns a record and equalizer bars; arrow keys seek its progress ring and a range input supports touch seeking."
    },
    "use": {
      "zh-CN": "用于唱片式播放器外观；本站是明确标记的本地模拟控件，不播放音频、不申请权限。",
      "zh-TW": "用於唱片式播放器外觀；本站是明確標記的本機模擬控制，不播放音訊、不申請權限。",
      "en": "Use for record-player controls. This labeled visual demo has no audio source or permission request."
    },
    "parameters": {
      "title": "Local Motion",
      "artist": "Visual control demo",
      "size": 80,
      "bars": 18,
      "defaultPlaying": false
    }
  },
  {
    "pack": "smoothui",
    "slug": "swap-panel",
    "id": "S010",
    "export": "SwapPanelDemo",
    "component": "SwapPanel",
    "path": "packages/smoothui/components/swap-panel/index.tsx",
    "taxonomy": [
      "forms",
      "submission"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "双资产换向与本地报价面板",
      "zh-TW": "雙資產換向與本機報價面板",
      "en": "Reordering Asset Swap Quote Panel"
    },
    "meaning": {
      "zh-CN": "切换支付与接收资产时两个面板按身份重排，输入与Max按钮驱动滚动报价及费用信息。",
      "zh-TW": "切換支付與接收資產時兩個面板按身分重排，輸入與Max按鈕驅動捲動報價及費用資訊。",
      "en": "Pay and receive asset panels reorder by identity on flip; amount and Max update a rolling quote with fee and impact details."
    },
    "use": {
      "zh-CN": "用于双资产兑换界面演示；使用固定本地虚构报价，不接钱包、网络或真实交易。",
      "zh-TW": "用於雙資產兌換介面示範；使用固定本機虛構報價，不接錢包、網路或真實交易。",
      "en": "Use for two-asset quote interfaces with local fictional values, without wallets, network quotes or transactions."
    },
    "parameters": {
      "from": {
        "name": "Local Credits",
        "symbol": "LOC",
        "balance": 100
      },
      "to": {
        "name": "Demo Points",
        "symbol": "PTS",
        "balance": 50
      },
      "slippage": 0.005
    }
  }
]
smoothuiSamples.push({"pack": "smoothui", "slug": "emboss-surface", "id": "S011", "export": "EmbossSurfaceDemo", "component": "EmbossSurface", "path": "packages/smoothui/components/emboss-surface/index.tsx", "taxonomy": ["graphics", "shapes"], "triggers": ["pointer", "click"], "name": {"zh-CN": "指针光照浮雕材质表面", "zh-TW": "指標光照浮雕材質表面", "en": "Pointer-lit Embossed Surface"}, "meaning": {"zh-CN": "成对明暗阴影随指针光向移动；可用键盘调整光角并切换凸印与凹印，文字保持同一材质。", "zh-TW": "成對明暗陰影隨指標光向移動；可用鍵盤調整光角並切換凸印與凹印，文字保持同一材質。", "en": "Paired light and dark relief shadows follow pointer lighting. Adjust the light angle by keyboard and switch raised or inset material."}, "use": {"zh-CN": "用于材质字标与压印界面；区别于普通卡片倾斜或光斑，直接改变文字与表面的阴影方向。", "zh-TW": "用於材質字標與壓印介面；區別於普通卡片傾斜或光斑，直接改變文字與表面的陰影方向。", "en": "Use for material wordmarks and stamped interfaces. The relief shadow direction changes rather than tilting a card or moving a spotlight."}, "parameters": {"depth": 3, "softness": 0.4, "color": "#ded5c7", "interactive": true}})
smoothuiSamples.push(...[
  {
    "pack": "smoothui",
    "slug": "folder-reveal",
    "id": "S012",
    "component": "FolderReveal",
    "path": "packages/smoothui/components/folder-reveal/index.tsx",
    "taxonomy": [
      "layout",
      "cards"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "文件夹前盖与文档扇出",
      "zh-TW": "檔案夾前蓋與文件扇出",
      "en": "Folder flap and document fan"
    },
    "meaning": {
      "zh-CN": "前盖沿底轴开启，内部文档按错峰展开；键盘与点击均可开合。",
      "zh-TW": "前蓋沿底軸開啟，內部文件按錯峰展開；鍵盤與點擊均可開合。",
      "en": "Open a hinged folder flap and stagger its documents into a fan using keyboard or pointer."
    },
    "use": {
      "zh-CN": "用于文件夹前盖与文档扇出；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於檔案夾前蓋與文件扇出；僅本機範例資料，不連接外部服務。",
      "en": "Use for folder flap and document fan with local sample data and no external services."
    },
    "parameters": {
      "size": 160,
      "spread": 25,
      "rotation": 7,
      "trigger": "click",
      "label": "Project folder"
    },
    "export": "FolderRevealDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "time-machine-stack",
    "id": "S013",
    "component": "TimeMachineStack",
    "path": "packages/smoothui/components/time-machine-stack/index.tsx",
    "taxonomy": [
      "layout",
      "arrangement"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "键盘穿行景深归档栈",
      "zh-TW": "鍵盤穿行景深歸檔堆疊",
      "en": "Keyboard depth archive stack"
    },
    "meaning": {
      "zh-CN": "滚轮、纵向手势和方向键切换归档索引；前片退出，后片沿景深前移。",
      "zh-TW": "滾輪、縱向手勢和方向鍵切換歸檔索引；前片退出，後片沿景深前移。",
      "en": "Move through indexed archive panels with wheel, vertical gestures or arrow keys; the front panel exits and deeper panels advance."
    },
    "use": {
      "zh-CN": "用于键盘穿行景深归档栈；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於鍵盤穿行景深歸檔堆疊；僅本機範例資料，不連接外部服務。",
      "en": "Use for keyboard depth archive stack with local sample data and no external services."
    },
    "parameters": {
      "depth": 40,
      "offsetY": 12,
      "visibleCount": 3,
      "scaleStep": 0.05
    },
    "export": "TimeMachineStackDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "ai-context-meter",
    "id": "S014",
    "component": "AIContextMeter",
    "path": "packages/smoothui/components/ai-context-meter/index.tsx",
    "taxonomy": [
      "data",
      "metrics"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "上下文容量阈值与用量分解",
      "zh-TW": "上下文容量閾值與用量分解",
      "en": "Context capacity thresholds and breakdown"
    },
    "meaning": {
      "zh-CN": "按真实用量绘制环形比例，跨阈值改色；聚焦展开不同内容占用。",
      "zh-TW": "按真實用量繪製環形比例，跨閾值改色；聚焦展開不同內容佔用。",
      "en": "Draw actual context usage as an arc, change hue at thresholds, and reveal a content breakdown on focus."
    },
    "use": {
      "zh-CN": "用于上下文容量阈值与用量分解；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於上下文容量閾值與用量分解；僅本機範例資料，不連接外部服務。",
      "en": "Use for context capacity thresholds and breakdown with local sample data and no external services."
    },
    "parameters": {
      "limit": 10000,
      "used": 4500,
      "warningAt": 0.8,
      "dangerAt": 0.95
    },
    "export": "AIContextMeterDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "ai-approval",
    "id": "S015",
    "component": "AIApproval",
    "path": "packages/smoothui/components/ai-approval/index.tsx",
    "taxonomy": [
      "forms",
      "submission"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "一次决策收拢为确认收据",
      "zh-TW": "一次決策收攏為確認收據",
      "en": "One-shot choice collapse receipt"
    },
    "meaning": {
      "zh-CN": "选择后所有候选收拢，选中项扩展为确认收据；本地重置可再次演示。",
      "zh-TW": "選擇後所有候選收攏，選中項擴展為確認收據；本機重設可再次示範。",
      "en": "After one choice, collapse alternatives into an expanded decision receipt; reset locally to repeat."
    },
    "use": {
      "zh-CN": "用于一次决策收拢为确认收据；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於一次決策收攏為確認收據；僅本機範例資料，不連接外部服務。",
      "en": "Use for one-shot choice collapse receipt with local sample data and no external services."
    },
    "parameters": {
      "question": "Publish local draft?",
      "options": [
        {
          "id": "keep",
          "label": "Keep draft"
        },
        {
          "id": "publish",
          "label": "Publish locally"
        }
      ]
    },
    "export": "AIApprovalDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "ai-task-list",
    "id": "S016",
    "component": "AITaskList",
    "path": "packages/smoothui/components/ai-task-list/index.tsx",
    "taxonomy": [
      "overlays",
      "feedback"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "嵌套任务计数与勾号描绘",
      "zh-TW": "巢狀任務計數與勾號描繪",
      "en": "Nested task counts and drawn checks"
    },
    "meaning": {
      "zh-CN": "父子步骤共享完成计数；运行行有游走下划线，完成与失败使用不同描边。",
      "zh-TW": "父子步驟共享完成計數；執行列有遊走底線，完成與失敗使用不同描邊。",
      "en": "Derive completion counts from nested tasks, underline running rows and draw separate success and failure marks."
    },
    "use": {
      "zh-CN": "用于嵌套任务计数与勾号描绘；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於巢狀任務計數與勾號描繪；僅本機範例資料，不連接外部服務。",
      "en": "Use for nested task counts and drawn checks with local sample data and no external services."
    },
    "parameters": {
      "label": "Local release plan"
    },
    "export": "AITaskListDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "switchboard-card",
    "id": "S017",
    "component": "SwitchboardCard",
    "path": "packages/smoothui/components/switchboard-card/index.tsx",
    "taxonomy": [
      "graphics",
      "atmosphere"
    ],
    "triggers": [
      "click",
      "pointer"
    ],
    "name": {
      "zh-CN": "三态微灯网格与图案编排",
      "zh-TW": "三態微燈網格與圖案編排",
      "en": "Three-state light board patterns"
    },
    "meaning": {
      "zh-CN": "微灯按灭、弱、强状态过渡；可切换固定图案与随机灯光。",
      "zh-TW": "微燈按滅、弱、強狀態過渡；可切換固定圖案與隨機燈光。",
      "en": "Transition micro lights through off, medium and high states; switch between programmed patterns and randomized activity."
    },
    "use": {
      "zh-CN": "用于三态微灯网格与图案编排；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於三態微燈網格與圖案編排；僅本機範例資料，不連接外部服務。",
      "en": "Use for three-state light board patterns with local sample data and no external services."
    },
    "parameters": {
      "columns": 12,
      "rows": 4,
      "transitionDuration": 200
    },
    "export": "SwitchboardCardDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "country-picker",
    "id": "S018",
    "component": "CountryPicker",
    "path": "packages/smoothui/components/country-picker/index.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "国家搜索弹层与键盘选择",
      "zh-TW": "國家搜尋彈層與鍵盤選擇",
      "en": "Country search and keyboard selection"
    },
    "meaning": {
      "zh-CN": "搜索匹配国家名称与区号，方向键选择并恢复触发器焦点；带遮罩与弹簧面板。",
      "zh-TW": "搜尋比對國家名稱與區碼，方向鍵選擇並恢復觸發器焦點；帶遮罩與彈簧面板。",
      "en": "Search country names and dialing codes, navigate with arrow keys and restore trigger focus after selecting in the spring dialog."
    },
    "use": {
      "zh-CN": "用于国家搜索弹层与键盘选择；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於國家搜尋彈層與鍵盤選擇；僅本機範例資料，不連接外部服務。",
      "en": "Use for country search and keyboard selection with local sample data and no external services."
    },
    "parameters": {
      "countries": [
        {
          "code": "CN",
          "name": "China",
          "dialCode": "+86"
        },
        {
          "code": "JP",
          "name": "Japan",
          "dialCode": "+81"
        },
        {
          "code": "SG",
          "name": "Singapore",
          "dialCode": "+65"
        }
      ]
    },
    "export": "CountryPickerDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "pixel-brush-canvas",
    "id": "S019",
    "component": "PixelBrushCanvas",
    "path": "packages/smoothui/components/pixel-brush-canvas/index.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "可撤销像素画笔与键盘填色",
      "zh-TW": "可復原像素畫筆與鍵盤填色",
      "en": "Undoable pixel brush and keyboard painting"
    },
    "meaning": {
      "zh-CN": "逐格绘制、擦除和填充，方向键移动光标；工具高亮跟随选择，支持撤销。",
      "zh-TW": "逐格繪製、擦除和填滿，方向鍵移動游標；工具高亮跟隨選擇，支援復原。",
      "en": "Paint, erase and fill discrete cells with a pointer or keyboard; tool highlights follow selection and strokes can be undone."
    },
    "use": {
      "zh-CN": "用于可撤销像素画笔与键盘填色；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於可復原像素畫筆與鍵盤填色；僅本機範例資料，不連接外部服務。",
      "en": "Use for undoable pixel brush and keyboard painting with local sample data and no external services."
    },
    "parameters": {
      "width": 8,
      "height": 6,
      "pixelSize": 16,
      "showTools": false,
      "palette": [
        "#9b6b4c",
        "#4c789b",
        "#f4e8d2"
      ]
    },
    "export": "PixelBrushCanvasDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "morph-icon",
    "id": "S020",
    "component": "MorphIcon",
    "path": "packages/smoothui/components/morph-icon/index.tsx",
    "taxonomy": [
      "graphics",
      "icons"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "同一图标骨架的几何变形",
      "zh-TW": "同一圖示骨架的幾何變形",
      "en": "Shared glyph geometry morphs"
    },
    "meaning": {
      "zh-CN": "同一SVG骨架在网格、菜单及播放状态间改变几何；按钮控制激活态。",
      "zh-TW": "同一SVG骨架在網格、選單及播放狀態間改變幾何；按鈕控制啟用態。",
      "en": "Morph geometry within a shared SVG glyph skeleton, with interactive grid, menu and play states."
    },
    "use": {
      "zh-CN": "用于同一图标骨架的几何变形；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於同一圖示骨架的幾何變形；僅本機範例資料，不連接外部服務。",
      "en": "Use for shared glyph geometry morphs with local sample data and no external services."
    },
    "parameters": {
      "size": 44,
      "duration": 0.3,
      "strokeWidth": 2
    },
    "export": "MorphIconDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "unlock-face-id",
    "id": "S021",
    "component": "UnlockFaceId",
    "path": "packages/smoothui/components/unlock-face-id/index.tsx",
    "taxonomy": [
      "overlays",
      "feedback"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "模拟扫描括角与解锁内容",
      "zh-TW": "模擬掃描括角與解鎖內容",
      "en": "Simulated scan brackets and content unlock"
    },
    "meaning": {
      "zh-CN": "括角与面部路径依序描绘，扫光后切换成功勾号并解除内容模糊。",
      "zh-TW": "括角與面部路徑依序描繪，掃光後切換成功勾號並解除內容模糊。",
      "en": "Draw brackets and face paths, sweep a scan band, then display a success check and reveal blurred local content."
    },
    "use": {
      "zh-CN": "用于模拟扫描括角与解锁内容；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於模擬掃描括角與解鎖內容；僅本機範例資料，不連接外部服務。",
      "en": "Use for simulated scan brackets and content unlock with local sample data and no external services."
    },
    "parameters": {
      "size": 64,
      "scanDuration": 600,
      "label": "Simulate scan"
    },
    "export": "UnlockFaceIdDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "image-metadata-preview",
    "id": "S022",
    "component": "ImageMetadataPreview",
    "path": "packages/smoothui/components/image-metadata-preview/index.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "图像抬升与元数据折展面板",
      "zh-TW": "影像抬升與中繼資料折展面板",
      "en": "Lifted image metadata panel"
    },
    "meaning": {
      "zh-CN": "打开信息时图片按面板实测高度抬升，元数据以模糊淡入方式显示。",
      "zh-TW": "開啟資訊時圖片按面板實測高度抬升，中繼資料以模糊淡入方式顯示。",
      "en": "Lift an image by the measured metadata panel height and reveal details through a blur and opacity transition."
    },
    "use": {
      "zh-CN": "用于图像抬升与元数据折展面板；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於影像抬升與中繼資料折展面板；僅本機範例資料，不連接外部服務。",
      "en": "Use for lifted image metadata panel with local sample data and no external services."
    },
    "parameters": {
      "filename": "local-study.svg",
      "description": "Locally drawn geometric study",
      "metadata": {
        "by": "Local demo",
        "created": "2026-11-04",
        "updated": "2026-11-04",
        "source": "Inline SVG"
      }
    },
    "export": "ImageMetadataPreviewDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "phototab",
    "id": "S023",
    "component": "Phototab",
    "path": "packages/smoothui/components/phototab/index.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "照片覆盖胶囊导航与游标光片",
      "zh-TW": "照片覆蓋膠囊導覽與游標光片",
      "en": "Photo capsule navigation and hover plate"
    },
    "meaning": {
      "zh-CN": "图上胶囊导航随悬停露出，背景光片按实际按钮尺寸移动；键盘切换图片。",
      "zh-TW": "圖上膠囊導覽隨停留露出，背景光片按實際按鈕尺寸移動；鍵盤切換圖片。",
      "en": "Reveal capsule navigation over a photo and move a measured hover plate between buttons; switch images by keyboard."
    },
    "use": {
      "zh-CN": "用于照片覆盖胶囊导航与游标光片；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於照片覆蓋膠囊導覽與游標光片；僅本機範例資料，不連接外部服務。",
      "en": "Use for photo capsule navigation and hover plate with local sample data and no external services."
    },
    "parameters": {
      "height": 120
    },
    "export": "PhototabDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "ascii-render",
    "id": "S024",
    "component": "AsciiRender",
    "path": "packages/smoothui/components/ascii-render/index.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "本地图像亮度字符画转换",
      "zh-TW": "本機影像亮度字元畫轉換",
      "en": "Local image luminance ASCII renderer"
    },
    "meaning": {
      "zh-CN": "以像素亮度选择字符密度，可切换反相与采样列数；无视频输入。",
      "zh-TW": "以像素亮度選擇字元密度，可切換反相與取樣欄數；無影片輸入。",
      "en": "Map local image luminance to character density, toggle inversion and change sampling columns without video inputs."
    },
    "use": {
      "zh-CN": "用于本地图像亮度字符画转换；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於本機影像亮度字元畫轉換；僅本機範例資料，不連接外部服務。",
      "en": "Use for local image luminance ascii renderer with local sample data and no external services."
    },
    "parameters": {
      "columns": 32,
      "fontSize": 6,
      "charset": "@%#*+=-:. "
    },
    "export": "AsciiRenderDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "ransom-note",
    "id": "S025",
    "component": "RansomNote",
    "path": "packages/smoothui/components/ransom-note/index.tsx",
    "taxonomy": [
      "text",
      "headlines"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "种子化剪纸字块重组排版",
      "zh-TW": "種子化剪紙字塊重組排版",
      "en": "Seeded paper scrap letter assembly"
    },
    "meaning": {
      "zh-CN": "每个字块保留独立纸色、斜切与旋转；改变种子重新组合，支持静态终态。",
      "zh-TW": "每個字塊保留獨立紙色、斜切與旋轉；改變種子重新組合，支援靜態終態。",
      "en": "Assemble paper letters with seeded colors, skew and rotation; reseed the composition and retain a static accessible state."
    },
    "use": {
      "zh-CN": "用于种子化剪纸字块重组排版；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於種子化剪紙字塊重組排版；僅本機範例資料，不連接外部服務。",
      "en": "Use for seeded paper scrap letter assembly with local sample data and no external services."
    },
    "parameters": {
      "text": "MAKE",
      "seed": 3,
      "intensity": 0.6,
      "rotation": 8,
      "fonts": [
        "serif",
        "monospace",
        "sans-serif"
      ]
    },
    "export": "RansomNoteDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "ai-reasoning",
    "id": "S026",
    "component": "AIReasoning",
    "path": "packages/smoothui/components/ai-reasoning/index.tsx",
    "taxonomy": [
      "overlays",
      "panels"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "完成后自动收起的过程摘要",
      "zh-TW": "完成後自動收起的過程摘要",
      "en": "Auto-collapsing process trace"
    },
    "meaning": {
      "zh-CN": "工作时摘要微光，完成后显示耗时并收起；用户主动开合后保留选择。",
      "zh-TW": "工作時摘要微光，完成後顯示耗時並收起；使用者主動開合後保留選擇。",
      "en": "Shimmer while working, show elapsed time and collapse on completion; respect subsequent manual expansion."
    },
    "use": {
      "zh-CN": "用于完成后自动收起的过程摘要；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於完成後自動收起的過程摘要；僅本機範例資料，不連接外部服務。",
      "en": "Use for auto-collapsing process trace with local sample data and no external services."
    },
    "parameters": {
      "duration": 1.2,
      "collapseWhenDone": true
    },
    "export": "AIReasoningDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "ai-artifact",
    "id": "S027",
    "component": "AIArtifact",
    "path": "packages/smoothui/components/ai-artifact/index.tsx",
    "taxonomy": [
      "pages",
      "apps"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "预览与源码有向滑动工作区",
      "zh-TW": "預覽與原始碼定向滑動工作區",
      "en": "Directional preview and source workspace"
    },
    "meaning": {
      "zh-CN": "预览与源码沿同一横轴反向进出；选中标签共用背景板，不发起模型请求。",
      "zh-TW": "預覽與原始碼沿同一橫軸反向進出；選取標籤共用背景板，不發起模型請求。",
      "en": "Slide preview and source panes along a consistent axis while sharing the selected tab plate; no model requests."
    },
    "use": {
      "zh-CN": "用于预览与源码有向滑动工作区；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於預覽與原始碼定向滑動工作區；僅本機範例資料，不連接外部服務。",
      "en": "Use for directional preview and source workspace with local sample data and no external services."
    },
    "parameters": {
      "title": "Local artifact",
      "code": "<button>Local action</button>"
    },
    "export": "AIArtifactDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "social-selector",
    "id": "S028",
    "component": "SocialSelector",
    "path": "packages/smoothui/components/social-selector/index.tsx",
    "taxonomy": [
      "navigation",
      "switching"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "平台选择环与地址逐段切换",
      "zh-TW": "平台選擇環與位址逐段切換",
      "en": "Platform selection ring and address swap"
    },
    "meaning": {
      "zh-CN": "圆形指示环跨平台移动，域名与账号沿轴替换；演示使用本地链接。",
      "zh-TW": "圓形指示環跨平台移動，網域與帳號沿軸替換；示範使用本機連結。",
      "en": "Move a circular selector across platform controls while swapping domain and handle on a shared axis, using local links."
    },
    "use": {
      "zh-CN": "用于平台选择环与地址逐段切换；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於平台選擇環與位址逐段切換；僅本機範例資料，不連接外部服務。",
      "en": "Use for platform selection ring and address swap with local sample data and no external services."
    },
    "parameters": {
      "handle": "local-demo"
    },
    "export": "SocialSelectorDailyDemo"
  },
  {
    "pack": "smoothui",
    "slug": "pixel-flow-field",
    "id": "S029",
    "component": "PixelFlowField",
    "path": "packages/smoothui/components/pixel-flow-field/index.tsx",
    "taxonomy": [
      "graphics",
      "shapes"
    ],
    "triggers": [
      "click",
      "pointer"
    ],
    "name": {
      "zh-CN": "文字采样受力像素流场重组",
      "zh-TW": "文字取樣受力像素流場重組",
      "en": "Text-sampled force pixel field"
    },
    "meaning": {
      "zh-CN": "文字采样为网格单元，指针施力扰动，点击散开后回归字形；减少动态保留静态字形。",
      "zh-TW": "文字取樣為網格單元，指標施力擾動，點擊散開後回歸字形；減少動態保留靜態字形。",
      "en": "Sample text into cells, disturb them with pointer forces and scatter before reforming the glyph; retain a static glyph for reduced motion."
    },
    "use": {
      "zh-CN": "用于文字采样受力像素流场重组；仅本地样例数据，不连接外部服务。",
      "zh-TW": "用於文字取樣受力像素流場重組；僅本機範例資料，不連接外部服務。",
      "en": "Use for text-sampled force pixel field with local sample data and no external services."
    },
    "parameters": {
      "text": "FLOW",
      "cellSize": 5,
      "gap": 2,
      "pointerRadius": 70,
      "pointerStrength": 1,
      "speed": 1
    },
    "export": "PixelFlowFieldDailyDemo"
  }
])
smoothuiSamples.push({pack:'smoothui',slug:'ai-citation',id:'S030',export:'CitationNextDemo',component:'AICitation',path:'packages/smoothui/components/ai-citation/index.tsx',taxonomy:['overlays','panels'],triggers:['pointer'],name:{'zh-CN':'引用上标原点展开来源卡','zh-TW':'引用上標原點展開來源卡',en:'Citation-origin Source Peek'},meaning:{'zh-CN':'聚焦或悬停引用上标，从标记原点向上展开来源标题与摘录，Escape关闭。','zh-TW':'聚焦或懸停引用上標，從標記原點向上展開來源標題與摘錄，Escape關閉。',en:'Focus or hover a citation marker to grow its source excerpt upward from the marker; Escape closes it.'},use:{'zh-CN':'用于正文引用溯源；区别于通用菜单，保留指针跨越间隙的关闭宽限。','zh-TW':'用於正文引用溯源；區別於通用選單，保留指標跨越間隙的關閉寬限。',en:'Use for inline provenance peeks with a pointer-gap close grace period, rather than a command menu.'},parameters:{label:1,title:'Local source license',description:'Licensed source · MIT',url:'/motion-prompt/components/licenses/smoothui.txt'}})
smoothuiSamples.push(...[
  {
    "pack": "smoothui",
    "slug": "ai-sources",
    "id": "S031",
    "export": "NextAiSourcesDemo",
    "component": "AISources",
    "path": "packages/smoothui/components/ai-sources/index.tsx",
    "taxonomy": [
      "overlays",
      "panels"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "来源图标堆栈展开证据列表",
      "zh-TW": "來源圖示堆疊展開證據列表",
      "en": "Source-stack Evidence Disclosure"
    },
    "meaning": {
      "zh-CN": "重叠来源图标在聚焦时扇开，点击后共享图标移到各来源行。",
      "zh-TW": "重疊來源圖示在聚焦時扇開，點擊後共享圖示移到各來源列。",
      "en": "Focus fans overlapping source marks; opening moves each mark into its evidence row."
    },
    "use": {
      "zh-CN": "区别于单引用卡，集中呈现多来源且共享图标保持身份。",
      "zh-TW": "區別於單引用卡，集中呈現多來源且共享圖示保持身分。",
      "en": "Unlike a single citation peek, this exposes several evidence rows with shared icon identity."
    },
    "parameters": {
      "defaultOpen": false,
      "label": "Evidence"
    }
  },
  {
    "pack": "smoothui",
    "slug": "ai-conversation",
    "id": "S032",
    "export": "NextAiConversationDemo",
    "component": "AIConversation",
    "path": "packages/smoothui/components/ai-conversation/index.tsx",
    "taxonomy": [
      "layout",
      "arrangement"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "尊重阅读位置的会话追随滚动",
      "zh-TW": "尊重閱讀位置的會話追隨捲動",
      "en": "Reader-aware Conversation Following"
    },
    "meaning": {
      "zh-CN": "接近底部时跟随新增消息；向上阅读后停止跟随，按钮返回最新。",
      "zh-TW": "接近底部時跟隨新增訊息；向上閱讀後停止跟隨，按鈕返回最新。",
      "en": "Follow growing content only near the bottom; scrolling up exposes a jump-to-latest control."
    },
    "use": {
      "zh-CN": "区别于普通滚动揭示，依据真实滚动距离决定是否追随内容。",
      "zh-TW": "區別於普通捲動揭示，依據真實捲動距離決定是否追隨內容。",
      "en": "Unlike scroll reveals, this preserves the reader position while messages grow."
    },
    "parameters": {}
  },
  {
    "pack": "smoothui",
    "slug": "ai-response",
    "id": "S033",
    "export": "NextAiResponseDemo",
    "component": "AIResponse",
    "path": "packages/smoothui/components/ai-response/index.tsx",
    "taxonomy": [
      "text",
      "reading"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "到达词元增量揭示与引用解析",
      "zh-TW": "到達詞元增量揭示與引用解析",
      "en": "Arrival-driven Tokens and Citations"
    },
    "meaning": {
      "zh-CN": "只对新增词元做淡入去模糊，保留已显示词，并将方括号来源变为引用标记。",
      "zh-TW": "只對新增詞元做淡入去模糊，保留已顯示詞，並將方括號來源變為引用標記。",
      "en": "Animate only newly supplied tokens, preserve painted words and parse bracketed citation markers."
    },
    "use": {
      "zh-CN": "区别于固定打字机，显式追加文本驱动，无模型或网络流。",
      "zh-TW": "區別於固定打字機，明確追加文字驅動，無模型或網路串流。",
      "en": "Unlike a timer typewriter, explicit local text appends drive the reveal; no model or service."
    },
    "parameters": {
      "isStreaming": false
    }
  },
  {
    "pack": "smoothui",
    "slug": "ai-suggestions",
    "id": "S034",
    "export": "NextAiSuggestionsDemo",
    "component": "AISuggestions",
    "path": "packages/smoothui/components/ai-suggestions/index.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "中心向外错峰的平权建议片",
      "zh-TW": "中心向外錯峰的平權建議片",
      "en": "Center-out Equal-weight Suggestions"
    },
    "meaning": {
      "zh-CN": "建议按钮从中央向两侧错峰入场，选中后回调当前建议对象。",
      "zh-TW": "建議按鈕從中央向兩側錯峰進場，選中後回呼目前建議物件。",
      "en": "Suggestion buttons enter from the center outward and return the chosen suggestion object."
    },
    "use": {
      "zh-CN": "区别于推荐卡片和可编辑chips，本项为中心对称入场的短提示按钮组。",
      "zh-TW": "區別於推薦卡片和可編輯chips，本項為中心對稱進場的短提示按鈕組。",
      "en": "Unlike recommendation cards or editable chips, these short prompts have center-symmetric entry."
    },
    "parameters": {
      "label": "Continue with",
      "suggestions": [
        {
          "id": "summarize",
          "label": "Summarize"
        },
        {
          "id": "compare",
          "label": "Compare"
        },
        {
          "id": "explain",
          "label": "Explain"
        }
      ]
    }
  },
  {
    "pack": "smoothui",
    "slug": "file-tree",
    "id": "S035",
    "export": "NextFileTreeDemo",
    "component": "FileTree",
    "path": "packages/smoothui/components/file-tree/index.tsx",
    "taxonomy": [
      "navigation",
      "menus"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "字母跳转与独立选择的文件树",
      "zh-TW": "字母跳轉與獨立選取的檔案樹",
      "en": "Typeahead and Selection File Tree"
    },
    "meaning": {
      "zh-CN": "箭头键展开、收拢或移动焦点，字母跳转匹配文件；选择与焦点独立。",
      "zh-TW": "方向鍵展開、收合或移動焦點，字母跳轉符合檔案；選取與焦點獨立。",
      "en": "Arrow keys navigate and expand folders; typeahead and selection remain independent of focus."
    },
    "use": {
      "zh-CN": "区别于M009折叠树，本项含可见节点索引、父节点回退和字母循环定位。",
      "zh-TW": "區別於M009摺疊樹，本項含可見節點索引、父節點返回和字母循環定位。",
      "en": "Unlike M009 disclosure folders, this adds visible-node navigation, parent fallback and cycling typeahead."
    },
    "parameters": {
      "showLines": true,
      "items": [
        {
          "id": "src",
          "name": "Source",
          "type": "folder",
          "children": [
            {
              "id": "app",
              "name": "App.tsx",
              "type": "file"
            },
            {
              "id": "style",
              "name": "Styles.css",
              "type": "file"
            }
          ]
        },
        {
          "id": "license",
          "name": "License.txt",
          "type": "file"
        }
      ]
    }
  },
  {
    "pack": "smoothui",
    "slug": "exposure-slider",
    "id": "S036",
    "export": "NextExposureSliderDemo",
    "component": "ExposureSlider",
    "path": "packages/smoothui/components/exposure-slider/index.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "双向曝光刻度尺与正负圆弧",
      "zh-TW": "雙向曝光刻度尺與正負圓弧",
      "en": "Exposure Ruler with Signed Arcs"
    },
    "meaning": {
      "zh-CN": "拖动刻度尺吸附整数，中心刻度高亮，正负值分别绘制两侧圆弧。",
      "zh-TW": "拖動刻度尺吸附整數，中央刻度高亮，正負值分別繪製兩側圓弧。",
      "en": "Drag a snapping notch ruler; signed values paint separate positive and negative arcs."
    },
    "use": {
      "zh-CN": "区别于D011文字拖改与普通slider，本项移动刻度并以相反方向圆弧编码正负。",
      "zh-TW": "區別於D011文字拖改與普通slider，本項移動刻度並以相反方向圓弧編碼正負。",
      "en": "Unlike D011 scrubbing, moving notches and opposing arcs encode signed exposure."
    },
    "parameters": {
      "min": -10,
      "max": 10,
      "step": 1,
      "defaultValue": 0,
      "showIndicator": true
    }
  },
  {
    "pack": "smoothui",
    "slug": "card-swipe-deck",
    "id": "S037",
    "export": "NextCardSwipeDeckDemo",
    "component": "CardSwipeDeck",
    "path": "packages/smoothui/components/card-swipe-deck/index.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "方向印章与移除决策卡堆",
      "zh-TW": "方向印章與移除決策卡堆",
      "en": "Stamped Decision-removal Deck"
    },
    "meaning": {
      "zh-CN": "拖动顶部卡片出现方向印章，越过阈值后抛出并移除；左右键也能决策。",
      "zh-TW": "拖動頂部卡片出現方向印章，越過門檻後拋出並移除；左右鍵也能決策。",
      "en": "Dragging reveals directional stamps; crossing the threshold throws and removes the card; arrows also decide."
    },
    "use": {
      "zh-CN": "区别于循环照片栈，本项有方向决策、速度阈值及空栈终态。",
      "zh-TW": "區別於循環照片堆疊，本項有方向決策、速度門檻及空堆疊終態。",
      "en": "Unlike cycling photos, decisions remove items and end in an empty deck."
    },
    "parameters": {
      "threshold": 70,
      "stackOffset": 8,
      "stackSize": 3,
      "labels": {
        "left": "Skip",
        "right": "Keep"
      }
    }
  },
  {
    "pack": "smoothui",
    "slug": "app-download-stack",
    "id": "S038",
    "export": "NextAppDownloadStackDemo",
    "component": "AppDownloadStack",
    "path": "packages/smoothui/components/app-download-stack/index.tsx",
    "taxonomy": [
      "forms",
      "submission"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "应用图标堆叠到批量选择收据",
      "zh-TW": "應用圖示堆疊到批次選取收據",
      "en": "App-stack Batch Selection Receipt"
    },
    "meaning": {
      "zh-CN": "悬浮图标堆展开为勾选网格，再聚拢演示处理状态与完成收据。",
      "zh-TW": "懸浮圖示堆疊展開為勾選網格，再聚攏示範處理狀態與完成收據。",
      "en": "Floating app marks expand into a selection grid, then gather into a simulated processing receipt."
    },
    "use": {
      "zh-CN": "本地演示，不下载或安装软件；区别于单保存按钮的多对象选择与共享布局。",
      "zh-TW": "本機示範，不下載或安裝軟體；區別於單一儲存按鈕的多物件選取與共享版面。",
      "en": "Local simulation installs nothing; multiple selections and shared icon layout differ from a save button."
    },
    "parameters": {
      "title": "Local starter tools"
    }
  },
  {
    "pack": "smoothui",
    "slug": "interactive-image-selector",
    "id": "S039",
    "export": "NextInteractiveImageSelectorDemo",
    "component": "InteractiveImageSelector",
    "path": "packages/smoothui/components/interactive-image-selector/index.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "图片批选共享删除与复原",
      "zh-TW": "圖片批選分享刪除與還原",
      "en": "Gallery Batch Selection and Restore"
    },
    "meaning": {
      "zh-CN": "切换批选后选择图片，分享回调或本地删除；复原恢复原始图库。",
      "zh-TW": "切換批選後選取圖片，分享回呼或本機刪除；還原恢復原始圖庫。",
      "en": "Enter selection mode, share the chosen IDs or remove them locally, then restore the original gallery."
    },
    "use": {
      "zh-CN": "区别于单照片导航，具有可撤回批量删除及选择计数；分享仅回调，无外部服务。",
      "zh-TW": "區別於單一照片導覽，具有可還原批次刪除及選取計數；分享僅回呼。",
      "en": "Unlike single-photo navigation, this exposes reversible batch deletion; sharing is a local callback."
    },
    "parameters": {
      "selectable": false
    }
  },
  {
    "pack": "smoothui",
    "slug": "code-block",
    "id": "S040",
    "export": "NextCodeBlockDemo",
    "component": "CodeBlock",
    "path": "packages/smoothui/components/code-block/index.tsx",
    "taxonomy": [
      "text",
      "reading"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "本地词法着色与逐字源码窗",
      "zh-TW": "本機詞法著色與逐字原始碼窗",
      "en": "Local-tokenized Typing Code Window"
    },
    "meaning": {
      "zh-CN": "本地解析源码词法与行号，支持高亮指定行和逐字揭示，保留可选择文本。",
      "zh-TW": "本機解析原始碼詞法與行號，支援標示指定列和逐字揭示，保留可選取文字。",
      "en": "Local lexical tokens, line numbers, marked lines and typing reveal retain selectable source text."
    },
    "use": {
      "zh-CN": "区别于artifact双页工作区，本项负责源码排版与词法；沙箱内使用手选文本回退。",
      "zh-TW": "區別於artifact雙頁工作區，本項負責原始碼排版與詞法；沙箱使用手選文字回退。",
      "en": "Unlike the artifact workspace, this focuses on lexical code presentation; sandbox text remains manually selectable."
    },
    "parameters": {
      "code": "const total = 2 + 3;\nconsole.log(total);",
      "filename": "sample.ts",
      "language": "ts",
      "showLineNumbers": true,
      "highlightLines": [
        1
      ],
      "maxHeight": 110,
      "typingSpeed": 120,
      "copyable": false
    }
  },
  {
    "pack": "smoothui",
    "slug": "holographic-foil",
    "id": "S041",
    "export": "NextHolographicFoilDemo",
    "component": "HolographicFoil",
    "path": "packages/smoothui/components/holographic-foil/index.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "随指针折射的多层全息箔",
      "zh-TW": "隨指標折射的多層全息箔",
      "en": "Pointer-refracted Holographic Foil"
    },
    "meaning": {
      "zh-CN": "指针移动联动箔纹色相、光斑与轻微透视，静态模式保留材质叠层。",
      "zh-TW": "指標移動連動箔紋色相、光斑與輕微透視，靜態模式保留材質疊層。",
      "en": "Pointer motion couples foil hue, glare and subtle perspective; static mode preserves the printed layers."
    },
    "use": {
      "zh-CN": "区别于金属按钮和浮雕，本项以多层混合材质与指针色偏呈现印刷箔，不请求传感器。",
      "zh-TW": "區別於金屬按鈕和浮雕，本項以多層混合材質與指標色偏呈現印刷箔，不要求感測器。",
      "en": "Unlike metal buttons or relief lighting, layered foil shifts hue; device orientation stays disabled."
    },
    "parameters": {
      "pattern": "prism",
      "intensity": 0.75,
      "glare": 0.6,
      "tilt": true,
      "useDeviceOrientation": false
    }
  },
  {
    "pack": "smoothui",
    "slug": "dither-image",
    "id": "S042",
    "export": "NextDitherImageDemo",
    "component": "DitherImage",
    "path": "packages/smoothui/components/dither-image/index.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "真实图像误差扩散与有序抖动",
      "zh-TW": "真實影像誤差擴散與有序抖動",
      "en": "Image Error-diffusion Dithering"
    },
    "meaning": {
      "zh-CN": "将真实本地图片量化为多色阶网点，可切换有序与误差扩散核。",
      "zh-TW": "將真實本機圖片量化為多色階網點，可切換有序與誤差擴散核心。",
      "en": "Quantize a local image into tone ramps with ordered or error-diffusion kernels."
    },
    "use": {
      "zh-CN": "区别于S006图表和S024字符画，本项量化图像像素，Canvas不可用时显示原图。",
      "zh-TW": "區別於S006圖表和S024字元畫，本項量化影像像素，Canvas不可用時顯示原圖。",
      "en": "Unlike S006 charts or S024 text art, this quantizes image pixels and falls back to the source image."
    },
    "parameters": {
      "alt": "Local gradient artwork",
      "width": 240,
      "height": 100,
      "levels": 3,
      "pixelSize": 3,
      "progressive": false,
      "palette": [
        "#171717",
        "#9b6b4c",
        "#faf9f6"
      ]
    }
  },
  {
    "pack": "smoothui",
    "slug": "magnetic-field",
    "id": "S043",
    "export": "NextMagneticFieldDemo",
    "component": "MagneticField",
    "path": "packages/smoothui/components/magnetic-field/index.tsx",
    "taxonomy": [
      "graphics",
      "cursors"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "多对象吸引排斥与轨道力场",
      "zh-TW": "多物件吸引排斥與軌道力場",
      "en": "Multi-object Magnetic Force Field"
    },
    "meaning": {
      "zh-CN": "同一指针力场驱动多个对象，各对象按距离计算衰减、吸引、排斥或切向轨道。",
      "zh-TW": "同一指標力場驅動多個物件，各物件依距離計算衰減、吸引、排斥或切向軌道。",
      "en": "A shared pointer field drives independent distance falloff with attraction, repulsion or tangential orbit."
    },
    "use": {
      "zh-CN": "区别于V001单按钮磁吸与N010鸟群，相互独立对象受同一指针力场，无邻居对齐。",
      "zh-TW": "區別於V001單按鈕磁吸與N010鳥群，各物件受同一指標力場，無鄰居對齊。",
      "en": "Unlike a magnetic button or boids, independent objects share pointer forces without neighbor alignment."
    },
    "parameters": {
      "radius": 180,
      "strength": 0.8,
      "rotate": true
    }
  },
  {
    "pack": "smoothui",
    "slug": "cursor-image-trail",
    "id": "S044",
    "export": "NextCursorImageTrailDemo",
    "component": "CursorImageTrail",
    "path": "packages/smoothui/components/cursor-image-trail/index.tsx",
    "taxonomy": [
      "graphics",
      "cursors"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "速度伸缩与定长对象池图片尾迹",
      "zh-TW": "速度伸縮與定長物件池圖片尾跡",
      "en": "Velocity-scaled Image Pool Trail"
    },
    "meaning": {
      "zh-CN": "指针移动超过距离阈值才产生下一张图片，速度决定缩放与寿命，使用固定对象池。",
      "zh-TW": "指標移動超過距離門檻才產生下一張圖片，速度決定縮放與壽命，使用固定物件池。",
      "en": "A fixed pool spawns images after distance thresholds, with velocity affecting scale and lifetime."
    },
    "use": {
      "zh-CN": "区别于持续发射粒子，尾迹由本地图像序列构成；触屏与减少动态显示静态缩略图。",
      "zh-TW": "區別於持續發射粒子，尾跡由本機影像序列構成；觸控與減少動態顯示靜態縮圖。",
      "en": "Unlike particle emitters, this cycles local image marks; touch and reduced motion retain still thumbnails."
    },
    "parameters": {
      "distance": 18,
      "imageSize": 44,
      "lifetime": 900,
      "poolSize": 6,
      "rotate": 8
    }
  },
  {
    "pack": "smoothui",
    "slug": "drawing-cursor",
    "id": "S045",
    "export": "NextDrawingCursorDemo",
    "component": "DrawingCursor",
    "path": "packages/smoothui/components/drawing-cursor/index.tsx",
    "taxonomy": [
      "graphics",
      "cursors"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "速度变宽与渐隐的曲线笔迹",
      "zh-TW": "速度變寬與漸隱的曲線筆跡",
      "en": "Velocity-tapered Fading Cursor Ink"
    },
    "meaning": {
      "zh-CN": "合并指针采样为二次曲线，移动速度调节笔宽，笔迹按寿命消散并可清空。",
      "zh-TW": "合併指標採樣為二次曲線，移動速度調節筆寬，筆跡依壽命消散並可清空。",
      "en": "Coalesced pointer samples form quadratic ink strokes with speed-based taper, decay and clear control."
    },
    "use": {
      "zh-CN": "区别于S019像素画笔，本项为临时曲线指针装饰；触屏和无Canvas保留静态笔迹示意。",
      "zh-TW": "區別於S019像素畫筆，本項為暫時曲線指標裝飾；觸控和無Canvas保留靜態筆跡示意。",
      "en": "Unlike S019 pixel editing, this is ephemeral vector-like cursor ink with a static fallback."
    },
    "parameters": {
      "color": "#9b6b4c",
      "lineWidth": 5,
      "decay": 1500,
      "clearOnLeave": false,
      "smoothing": 0.65,
      "taper": true
    }
  },
  {
    "pack": "smoothui",
    "slug": "orbital-image-wheel",
    "id": "S046",
    "export": "NextOrbitalImageWheelDemo",
    "component": "OrbitalImageWheel",
    "path": "packages/smoothui/components/orbital-image-wheel/index.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "可吸附与惯性拖动的图片圆轨",
      "zh-TW": "可吸附與慣性拖動的圖片圓軌",
      "en": "Snapping Inertial Image Orbit"
    },
    "meaning": {
      "zh-CN": "拖动圆轨带动所有图片旋转，松开后惯性衰减并吸附；箭头和点按同样选图。",
      "zh-TW": "拖動圓軌帶動所有圖片旋轉，放開後慣性衰減並吸附；方向鍵與點按同樣選圖。",
      "en": "Drag a circular photo orbit with momentum and snap; arrow keys and direct selection also rotate it."
    },
    "use": {
      "zh-CN": "区别于平面carousel和phototab，图片沿圆周定位并以最靠近顶部的对象为当前项。",
      "zh-TW": "區別於平面carousel和phototab，圖片沿圓周定位並以最靠近頂部的物件為目前項。",
      "en": "Unlike planar carousels or phototab, circular geometry selects the mark nearest the top."
    },
    "parameters": {
      "radius": 32,
      "snap": true,
      "autoRotate": false,
      "faceOutward": false
    }
  },
  {
    "pack": "smoothui",
    "slug": "photo-stack",
    "id": "S047",
    "export": "NextPhotoStackDemo",
    "component": "PhotoStack",
    "path": "packages/smoothui/components/photo-stack/index.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "拖动后循环到底部的照片堆",
      "zh-TW": "拖動後循環到底部的照片堆",
      "en": "Drag-to-back Cycling Photo Stack"
    },
    "meaning": {
      "zh-CN": "点按或拖动前景照片，将它送至堆底；后方照片按独立位移和缩放补位。",
      "zh-TW": "點按或拖動前景照片，將它送至堆底；後方照片依獨立位移和縮放補位。",
      "en": "Tap or drag the front photo to the back while offset and scaled rear photos move forward."
    },
    "use": {
      "zh-CN": "区别于决策移除卡与景深归档，本项循环保留全部照片并有键盘下一张。",
      "zh-TW": "區別於決策移除卡與景深歸檔，本項循環保留全部照片並有鍵盤下一張。",
      "en": "Unlike removal decisions or archive depth, this cycles all photos without discarding them."
    },
    "parameters": {}
  },
  {
    "pack": "smoothui",
    "slug": "svg-clip-mask",
    "id": "S048",
    "export": "NextSvgClipMaskDemo",
    "component": "SvgClipMask",
    "path": "packages/smoothui/components/svg-clip-mask/index.tsx",
    "taxonomy": [
      "media",
      "transitions"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "匹配路径插值的图像裁切遮罩",
      "zh-TW": "符合路徑插值的影像裁切遮罩",
      "en": "Matching-path Image Clip Morph"
    },
    "meaning": {
      "zh-CN": "使用objectBoundingBox SVG路径裁切图像，匹配命令结构时在形状间平滑插值。",
      "zh-TW": "使用objectBoundingBox SVG路徑裁切影像，符合命令結構時在形狀間平滑插值。",
      "en": "Clip imagery with objectBoundingBox SVG paths whose matching commands interpolate between shapes."
    },
    "use": {
      "zh-CN": "区别于整页揭示，遮罩绑定单个图像；本地按钮切换路径，减少动态直接呈现所选形状。",
      "zh-TW": "區別於整頁揭示，遮罩綁定單一影像；本機按鈕切換路徑，減少動態直接呈現所選形狀。",
      "en": "Unlike page reveals, a single image has a state-selected clip path; reduced motion settles immediately."
    },
    "parameters": {
      "shape": "custom",
      "animate": "none"
    }
  },
  {
    "pack": "smoothui",
    "slug": "ai-prompt-input",
    "id": "S049",
    "export": "NextAiPromptInputDemo",
    "component": "AIPromptInput",
    "path": "packages/smoothui/components/ai-prompt-input/index.tsx",
    "taxonomy": [
      "forms",
      "submission"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "附件与发送停止态的伸缩输入器",
      "zh-TW": "附件與傳送停止態的伸縮輸入器",
      "en": "Attachment-aware Send-stop Composer"
    },
    "meaning": {
      "zh-CN": "文本域随内容伸缩，附件以对象身份进出，发送按钮变为停止并保留当前草稿状态。",
      "zh-TW": "文字區隨內容伸縮，附件依物件身分進出，傳送按鈕變為停止並保留目前草稿狀態。",
      "en": "The composer grows with text, keeps attachment identity and morphs send into stop during a local run."
    },
    "use": {
      "zh-CN": "区别于query单行与email编辑器，提供附件移除、Shift Enter换行和本地发送停止回调，无模型上传。",
      "zh-TW": "區別於query單列與email編輯器，提供附件移除、Shift Enter換列和本機傳送停止回呼，無模型上傳。",
      "en": "Unlike a query field or email editor, this has attachment removal, multiline input and local send-stop callbacks."
    },
    "parameters": {
      "aria-label": "Local prompt",
      "maxLength": 160,
      "placeholder": "Write a local prompt"
    }
  }
])
smoothuiSamples.push(...fiftySmoothSamples)
export const smoothuiSettings=Object.fromEntries(smoothuiSamples.map(e=>[e.slug,e.parameters]))
