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
export const smoothuiSettings=Object.fromEntries(smoothuiSamples.map(e=>[e.slug,e.parameters]))
