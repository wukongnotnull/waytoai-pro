import {fiftyAnimataSamples} from './fifty-catalog.mjs'
// Reviewed upstream behavior and nearest-effect comparisons are in the Animata spec.
export const animataSamples = [
  {
    "pack": "animata",
    "slug": "water-tracker",
    "id": "N001",
    "export": "WaterTrackerDemo",
    "component": "WaterTracker",
    "path": "animata/widget/water-tracker.tsx",
    "taxonomy": [
      "data",
      "metrics"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "逐次饮水目标液位累积",
      "zh-TW": "逐次飲水目標液位累積",
      "en": "Incremental Water-goal Level"
    },
    "meaning": {
      "zh-CN": "每次饮水增加实际毫升数，侧边液位缓动升高；达到目标后停止增加。",
      "zh-TW": "每次飲水增加實際毫升數，側邊液位緩動升高；達到目標後停止增加。",
      "en": "Each sip increments the real millilitre total and eases the vertical level upward; the action stops at the goal."
    },
    "use": {
      "zh-CN": "用于每日饮水或可累积目标；不读取健康数据。",
      "zh-TW": "用於每日飲水或可累積目標；不讀取健康資料。",
      "en": "Use for incremental daily goals; the preview reads no health data."
    },
    "parameters": {
      "dailyGoal": 2000,
      "sipMl": 250,
      "defaultIntake": 750
    }
  },
  {
    "pack": "animata",
    "slug": "survey-card",
    "id": "N002",
    "export": "SurveyCardDemo",
    "component": "SurveyCard",
    "path": "animata/card/survey-card.tsx",
    "taxonomy": [
      "data",
      "charts"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "焦点揭示票数比例柱",
      "zh-TW": "焦點揭示票數比例柱",
      "en": "Focus-revealed Vote Proportions"
    },
    "meaning": {
      "zh-CN": "悬停或聚焦时，等长占位柱过渡为真实票数比例，并突出最高票；触屏点按也可聚焦。",
      "zh-TW": "懸停或聚焦時，等長預留柱過渡為真實票數比例，並突出最高票；觸控點按也可聚焦。",
      "en": "Hover or focus expands equal placeholder bars into actual vote proportions and highlights the winner; tapping can focus the card."
    },
    "use": {
      "zh-CN": "用于调查结果快速预览，不执行投票或按星级过滤。",
      "zh-TW": "用於調查結果快速預覽，不執行投票或按星級篩選。",
      "en": "Use for previewing a supplied survey tally, without voting or filtering by rating."
    },
    "parameters": {
      "surveyTitle": "Preferred work mode",
      "items": [
        {
          "vote": 12,
          "itemName": "Remote"
        },
        {
          "vote": 6,
          "itemName": "Hybrid"
        },
        {
          "vote": 2,
          "itemName": "Office"
        }
      ]
    }
  },
  {
    "pack": "animata",
    "slug": "reminder-scheduler",
    "id": "N003",
    "export": "ReminderSchedulerDemo",
    "component": "ReminderScheduler",
    "path": "animata/card/reminder-scheduler.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "重复提醒频率与日期翻片",
      "zh-TW": "重複提醒頻率與日期翻片",
      "en": "Repeat Schedule and Day Tiles"
    },
    "meaning": {
      "zh-CN": "重复开关滑动并启用频率选择；星期按钮在普通和高亮日期片之间纵向翻换。",
      "zh-TW": "重複開關滑動並啟用頻率選擇；星期按鈕在普通和高亮日期片之間縱向翻換。",
      "en": "A sliding repeat switch enables frequency selection; weekday buttons swap vertically between plain and selected tiles."
    },
    "use": {
      "zh-CN": "用于本地提醒设置外观；不建立系统提醒或发送通知。",
      "zh-TW": "用於本機提醒設定外觀；不建立系統提醒或傳送通知。",
      "en": "Use for a local repeat-schedule interface; this preview creates no system reminder or notification."
    },
    "parameters": {
      "daysOfWeek": [
        "Mo",
        "Tu",
        "We",
        "Th",
        "Fr",
        "Sa",
        "Su"
      ],
      "initialRepeating": false,
      "initialInterval": "Weekly"
    }
  },
  {
    "pack": "animata",
    "slug": "calendar-widget",
    "id": "N004",
    "export": "CalendarWidgetDemo",
    "component": "CalendarWidget",
    "path": "animata/widget/calendar-widget.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click",
      "scroll"
    ],
    "name": {
      "zh-CN": "横向日期轨与当天事件",
      "zh-TW": "橫向日期軌與當天事件",
      "en": "Centered Date Rail and Day Events"
    },
    "meaning": {
      "zh-CN": "点选日期时，圆形选择背景弹簧移动、日期滚动居中，下方切换对应事件或空状态。",
      "zh-TW": "點選日期時，圓形選取背景彈簧移動、日期捲動置中，下方切換對應事件或空狀態。",
      "en": "Selecting a day springs a circular highlight along the date rail, centers the day and updates its event list or empty state."
    },
    "use": {
      "zh-CN": "用于本地单日事件浏览；本示例固定2026年11月的30天，不提供跨月排期或时间段预订。",
      "zh-TW": "用於本機單日事件瀏覽；本示例固定2026年11月的30天，不提供跨月排程或時段預訂。",
      "en": "Use for local day-event browsing. This sample fixes the 30 days of November 2026, with no cross-month scheduling or time-slot booking."
    },
    "parameters": {
      "month": 11,
      "year": 2026,
      "initialSelectedDate": 1,
      "initialShowEvents": true,
      "eventsData": [
        {
          "date": 1,
          "title": "Review local notes",
          "time": "09:00"
        },
        {
          "date": 3,
          "title": "Design workshop",
          "time": "14:00"
        },
        {
          "date": 3,
          "title": "Ship sample",
          "time": "16:30"
        }
      ]
    }
  },
  {
    "pack": "animata",
    "slug": "score-card",
    "id": "N005",
    "export": "ScoreCardDemo",
    "component": "LiveScoreWidget",
    "path": "animata/card/score-card.tsx",
    "taxonomy": [
      "data",
      "metrics"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "进球比分闪动与播报展开",
      "zh-TW": "進球比分閃動與播報展開",
      "en": "Goal-score Flash and Expanding Update"
    },
    "meaning": {
      "zh-CN": "模拟进球时比分闪动后增加，外框展开进球者信息，再收回紧凑比分。",
      "zh-TW": "模擬進球時比分閃動後增加，外框展開進球者資訊，再收回精簡比分。",
      "en": "A local goal flashes and increments the score, expands a scorer update and then returns to the compact score card."
    },
    "use": {
      "zh-CN": "用于赛况状态变化；按钮只演示本地得分，不连接赛事数据。",
      "zh-TW": "用於賽況狀態變化；按鈕只示範本機得分，不連接賽事資料。",
      "en": "Use for score-event status transitions. The button changes local sample data and connects to no sports feed."
    },
    "parameters": {
      "homeTeam": {
        "name": "North",
        "logo": ""
      },
      "awayTeam": {
        "name": "South",
        "logo": ""
      },
      "homeScore": 2,
      "awayScore": 1,
      "matchTime": "72′",
      "scorer": "Sample player"
    }
  },
  {
    "pack": "animata",
    "slug": "team-clock",
    "id": "N006",
    "export": "TeamClockDemo",
    "component": "TeamClock",
    "path": "animata/widget/team-clock.tsx",
    "taxonomy": [
      "data",
      "metrics"
    ],
    "triggers": [
      "click",
      "pointer"
    ],
    "name": {
      "zh-CN": "团队相对时差与时针联动",
      "zh-TW": "團隊相對時差與時針連動",
      "en": "Team Offsets and Linked Clock Hand"
    },
    "meaning": {
      "zh-CN": "展开成员列表，点选或聚焦成员时，将其相对本地时差映射为时针旋转和扇形差值；再次点选可取消。",
      "zh-TW": "展開成員清單，點選或聚焦成員時，將其相對本機時差映射為時針旋轉和扇形差值；再次點選可取消。",
      "en": "Expand a team list and select a member to map their relative local-time offset onto the hour hand and a sector; select again to clear."
    },
    "use": {
      "zh-CN": "用于团队相对时间对照；仅按整数小时偏移，不宣称 IANA 时区或夏令时换算。",
      "zh-TW": "用於團隊相對時間對照；僅按整數小時偏移，不宣稱 IANA 時區或日光節約時間換算。",
      "en": "Use for relative team-time comparison. Integer-hour offsets are not IANA time zones or daylight-saving conversion."
    },
    "parameters": {
      "users": [
        {
          "name": "Ari",
          "city": "Local +2",
          "country": "Sample",
          "timeDifference": "+2",
          "pfp": ""
        },
        {
          "name": "Sam",
          "city": "Local -3",
          "country": "Sample",
          "timeDifference": "-3",
          "pfp": ""
        }
      ],
      "clockSize": 72,
      "animationDuration": 0.3,
      "accentColor": "#6366f1",
      "backgroundColor": "#ffffff",
      "textColor": "#171717",
      "borderColor": "#dedede",
      "hoverBackgroundColor": "#eef2ff",
      "showSeconds": false,
      "use24HourFormat": true
    }
  },
  {
    "pack": "animata",
    "slug": "gooey-tabs",
    "id": "N007",
    "export": "GooeyTabsDemo",
    "component": "GooeyTabs",
    "path": "animata/tabs/gooey-tabs.tsx",
    "taxonomy": [
      "navigation",
      "switching"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "SVG粘连图标标签展开",
      "zh-TW": "SVG黏連圖示標籤展開",
      "en": "Gooey Icon-label Tab Expansion"
    },
    "meaning": {
      "zh-CN": "选中图标时展开文字网格并推开相邻项，SVG模糊与颜色矩阵令标签边缘粘连；方向键移动、Enter确认。",
      "zh-TW": "選取圖示時展開文字網格並推開相鄰項，SVG模糊與色彩矩陣令標籤邊緣黏連；方向鍵移動、Enter確認。",
      "en": "Selecting an icon expands its label grid and separates neighbors through an SVG goo filter; arrows move focus and Enter confirms."
    },
    "use": {
      "zh-CN": "用于紧凑图标导航与内容切换，区别于滑动背景胶囊或加号展开动作菜单。",
      "zh-TW": "用於精簡圖示導覽與內容切換，區別於滑動背景膠囊或加號展開動作選單。",
      "en": "Use for compact icon navigation and content switching, distinct from a sliding pill or an expanding plus-action menu."
    },
    "parameters": {
      "defaultActiveIndex": 0,
      "intensity": 6,
      "contrast": 18,
      "lightness": -7,
      "labels": [
        "Overview",
        "Activity",
        "Settings"
      ]
    }
  },
  {
    "pack": "animata",
    "slug": "sibling-focus-nav",
    "id": "N008",
    "export": "SiblingFocusNavDemo",
    "component": "SiblingFocusNav",
    "path": "animata/container/sibling-focus-nav.tsx",
    "taxonomy": [
      "navigation",
      "menus"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "非焦点导航兄弟弱化",
      "zh-TW": "非焦點導覽同層弱化",
      "en": "Sibling-dimming Focus Navigation"
    },
    "meaning": {
      "zh-CN": "悬停或键盘聚焦一个链接时，只有其他同级链接变暗或模糊；点击保留真实本地导航状态。",
      "zh-TW": "懸停或鍵盤聚焦一個連結時，只有其他同層連結變暗或模糊；點擊保留真實本機導覽狀態。",
      "en": "Hover or keyboard-focus one link to dim or blur only its siblings; clicking updates the real local navigation state."
    },
    "use": {
      "zh-CN": "用于导航项目的注意力引导；减少动态时移除模糊，保留链接和焦点。",
      "zh-TW": "用於導覽項目的注意力引導；減少動態時移除模糊，保留連結和焦點。",
      "en": "Use for attention guidance in navigation. Reduced motion removes blur while retaining links and focus."
    },
    "parameters": {
      "mode": "opacity",
      "spacingAxis": "y",
      "labels": [
        "Overview",
        "Library",
        "Settings"
      ]
    }
  },
  {
    "pack": "animata",
    "slug": "ring-chart",
    "id": "N009",
    "export": "RingChartDemo",
    "component": "RingChart",
    "path": "animata/graphs/ring-chart.tsx",
    "taxonomy": [
      "data",
      "metrics"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "三目标同心进度描边",
      "zh-TW": "三目標同心進度描邊",
      "en": "Three-goal Concentric Progress"
    },
    "meaning": {
      "zh-CN": "三个独立目标用同心连续圆环绘制，切换目标组时各圈按自己的百分比过渡，不转动分段环。",
      "zh-TW": "三個獨立目標以同心連續圓環繪製，切換目標組時各圈依自己的百分比過渡，不轉動分段環。",
      "en": "Three independent goals draw continuous concentric rings; switching the data set transitions each ring to its own percentage without rotating segments."
    },
    "use": {
      "zh-CN": "用于多个目标完成度并排比较；不同于单一双缺口百分比表或支出类别转盘。",
      "zh-TW": "用於多個目標完成度比較；不同於單一雙缺口百分比表或支出類別轉盤。",
      "en": "Use for comparing simultaneous goal progress, distinct from one dual-gap gauge or a spending-category wheel."
    },
    "parameters": {
      "size": 30,
      "gap": 2,
      "width": 6,
      "rings": [
        {
          "progress": 25,
          "trackClassName": "text-rose-600/10",
          "progressClassName": "text-rose-600"
        },
        {
          "progress": 60,
          "trackClassName": "text-lime-500/20",
          "progressClassName": "text-lime-500"
        },
        {
          "progress": 40,
          "trackClassName": "text-teal-400/30",
          "progressClassName": "text-teal-400"
        }
      ],
      "alternateProgress": [
        80,
        35,
        95
      ]
    }
  },
  {
    "pack": "animata",
    "slug": "boids-ecosystem",
    "id": "N010",
    "export": "BoidsEcosystemDemo",
    "component": "BoidsEcosystem",
    "path": "animata/background/boids-ecosystem.tsx",
    "taxonomy": [
      "graphics",
      "shapes"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "邻居协同与排斥群游",
      "zh-TW": "鄰居協同與排斥群游",
      "en": "Neighbor-aligned Repelling Flock"
    },
    "meaning": {
      "zh-CN": "三角个体根据邻居对齐、聚合与分离形成群游；指针排斥附近个体，可切换中心吸引点与群体数量。",
      "zh-TW": "三角個體依鄰居對齊、聚合與分離形成群游；指標排斥附近個體，可切換中心吸引點與群體數量。",
      "en": "Triangles flock by neighbor alignment, cohesion and separation; the pointer repels nearby agents while controls change the center attractor and flock count."
    },
    "use": {
      "zh-CN": "用于交互群体背景；减少动态或无Canvas时显示同群体静态示意和可用参数，不冒充运动。",
      "zh-TW": "用於互動群體背景；減少動態或無Canvas時顯示同群體靜態示意和可用參數，不冒充運動。",
      "en": "Use for interactive flock backgrounds. Reduced-motion or no-Canvas mode shows a truthful static flock diagram and usable controls."
    },
    "parameters": {
      "count": 54,
      "alternateCount": 90,
      "background": "#11121b",
      "palette": [
        "#e0e7ff",
        "#fde68a",
        "#93c5fd"
      ],
      "cursorRadius": 70,
      "agentShape": "triangle",
      "attractor": {
        "x": 0.5,
        "y": 0.5,
        "strength": 0.12,
        "radius": 220
      }
    }
  }
]
animataSamples.push({
  "pack": "animata",
  "slug": "vpn-widget",
  "id": "N011",
  "component": "VpnConnection",
  "path": "animata/widget/vpn-widget.tsx",
  "taxonomy": [
    "overlays",
    "feedback"
  ],
  "triggers": [
    "click"
  ],
  "name": {
    "zh-CN": "本地连接滑块与安全状态反馈",
    "zh-TW": "本機連線滑塊與安全狀態回饋",
    "en": "Local connection slider feedback"
  },
  "meaning": {
    "zh-CN": "滑动标签与红绿状态灯同步切换连接状态；键盘可反复开关，无真实VPN连接。",
    "zh-TW": "滑動標籤與紅綠狀態燈同步切換連線狀態；鍵盤可反覆開關，無真實VPN連線。",
    "en": "Slide the connection label while swapping red and green status lights, using a keyboard switch with no real VPN connection."
  },
  "use": {
    "zh-CN": "用于连接状态和安全反馈演示；速度、延迟为固定样本，不代表真实网络。",
    "zh-TW": "用於連線狀態與安全回饋示範；速度、延遲為固定樣本，不代表真實網路。",
    "en": "Use for connection feedback with fixed sample speed and latency values; no network configuration occurs."
  },
  "parameters": {
    "serverName": "Local demo",
    "latency": "53 ms",
    "downloadMbps": "57.4",
    "defaultConnected": false
  },
  "export": "VpnDailyDemo"
})
animataSamples.push(...fiftyAnimataSamples)
animataSamples.push(...[
  {
    "pack": "animata",
    "slug": "direction-card",
    "id": "N023",
    "export": "Daily10DirectionCardDemo",
    "component": "DirectionCard",
    "path": "animata/widget/direction-card.tsx",
    "taxonomy": [
      "navigation",
      "menus"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "逐段路线转向提示",
      "zh-TW": "逐段路線轉向提示",
      "en": "Turn-by-turn route cue"
    },
    "meaning": {
      "zh-CN": "切换本地路线时更新当前转向、距离和相邻箭头。",
      "zh-TW": "切換本機路線時更新目前轉向、距離和相鄰箭頭。",
      "en": "Step through a local route and compare the current turn, distance and neighboring arrows."
    },
    "use": {
      "zh-CN": "适合步行导航提示，不请求定位。",
      "zh-TW": "適合步行導航提示，不要求定位。",
      "en": "Use for pedestrian navigation cues with supplied route data."
    },
    "parameters": {
      "duration": 6000,
      "stops": [
        {
          "to": "Market",
          "distance": 350,
          "direction": "right"
        },
        {
          "to": "Canal",
          "distance": 220,
          "direction": "left"
        },
        {
          "to": "Bridge",
          "distance": 500,
          "direction": "straight"
        }
      ]
    }
  },
  {
    "pack": "animata",
    "slug": "expense-tracker",
    "id": "N024",
    "export": "Daily10ExpenseTrackerDemo",
    "component": "ExpenseTracker",
    "path": "animata/widget/expense-tracker.tsx",
    "taxonomy": [
      "data",
      "charts"
    ],
    "triggers": [
      "click",
      "hover"
    ],
    "name": {
      "zh-CN": "周支出占比柱",
      "zh-TW": "週支出占比柱",
      "en": "Weekly spending share bars"
    },
    "meaning": {
      "zh-CN": "每根柱按周总支出归一化，切换样本后同时更新占比与总额。",
      "zh-TW": "每根柱按週總支出正規化，切換樣本後同時更新占比與總額。",
      "en": "Normalize each bar to the weekly total, then switch datasets to compare proportions and totals."
    },
    "use": {
      "zh-CN": "用于按日对账及异常支出定位。",
      "zh-TW": "用於按日對帳及異常支出定位。",
      "en": "Use to audit daily shares and spot spending outliers."
    },
    "parameters": {
      "days": [
        "M",
        "T",
        "W",
        "T",
        "F",
        "Sa",
        "Su"
      ],
      "weeks": [
        [
          40,
          20,
          30,
          10,
          80,
          25,
          35
        ],
        [
          20,
          60,
          25,
          15,
          30,
          10,
          40
        ]
      ]
    }
  },
  {
    "pack": "animata",
    "slug": "sleep-tracker",
    "id": "N025",
    "export": "Daily10SleepTrackerDemo",
    "component": "SleepTracker",
    "path": "animata/widget/sleep-tracker.tsx",
    "taxonomy": [
      "data",
      "charts"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "夜间活动分段图",
      "zh-TW": "夜間活動分段圖",
      "en": "Night activity interval chart"
    },
    "meaning": {
      "zh-CN": "本地夜景下方的细条按连续时段显示夜间活动，切换夜晚会调整整组高度。",
      "zh-TW": "本機夜景下方的細條按連續時段顯示夜間活動，切換夜晚會調整整組高度。",
      "en": "Switch nights to compare consecutive activity intervals beneath a local illustration."
    },
    "use": {
      "zh-CN": "用于一夜的连续活动记录。",
      "zh-TW": "用於一夜的連續活動記錄。",
      "en": "Use for within-night activity summaries."
    },
    "parameters": {
      "nights": [
        [
          20,
          60,
          88,
          38,
          72,
          42,
          17
        ],
        [
          42,
          30,
          55,
          84,
          46,
          92,
          63
        ]
      ]
    }
  },
  {
    "pack": "animata",
    "slug": "led-board",
    "id": "N026",
    "export": "Daily10LEDBoardDemo",
    "component": "LEDBoard",
    "path": "animata/card/led-board.tsx",
    "taxonomy": [
      "text",
      "headlines"
    ],
    "triggers": [
      "click",
      "hover"
    ],
    "name": {
      "zh-CN": "可点亮的 LED 字阵",
      "zh-TW": "可點亮的 LED 字陣",
      "en": "Interactive LED letter matrix"
    },
    "meaning": {
      "zh-CN": "由发光点组成字形，悬停或聚焦集中点亮，切换字样重排矩阵。",
      "zh-TW": "由發光點組成字形，懸停或聚焦集中點亮，切換字樣重排矩陣。",
      "en": "Reveal letter shapes in an LED matrix and change the characters that determine its dots."
    },
    "use": {
      "zh-CN": "用于物理灯牌风格标题。",
      "zh-TW": "用於實體燈牌風格標題。",
      "en": "Use for LED signage with discrete illuminated pixels."
    },
    "parameters": {
      "words": [
        "COPY",
        "POP"
      ]
    }
  },
  {
    "pack": "animata",
    "slug": "collab-card",
    "id": "N027",
    "export": "Daily10CollabCardDemo",
    "component": "CollabCard",
    "path": "animata/card/collab-card.tsx",
    "taxonomy": [
      "layout",
      "cards"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "协作光标与成员换班",
      "zh-TW": "協作游標與成員換班",
      "en": "Collaborator cursor handoff"
    },
    "meaning": {
      "zh-CN": "两个带姓名的光标围绕问候语移动，切换本地成员更新角色标签。",
      "zh-TW": "兩個帶姓名的游標圍繞問候語移動，切換本機成員更新角色標籤。",
      "en": "Two named cursors move around a greeting. A local roster control changes both participants."
    },
    "use": {
      "zh-CN": "用于协同编辑的在线成员介绍。",
      "zh-TW": "用於協同編輯的線上成員介紹。",
      "en": "Use for presenting presence in a collaborative workspace."
    },
    "parameters": {
      "rosters": [
        [
          "Ari",
          "Sol"
        ],
        [
          "Mina",
          "Noa"
        ]
      ]
    }
  },
  {
    "pack": "animata",
    "slug": "webhooks-card",
    "id": "N028",
    "export": "Daily10WebHooksDemo",
    "component": "WebHooks",
    "path": "animata/card/WebHooks-card.tsx",
    "taxonomy": [
      "data",
      "charts"
    ],
    "triggers": [
      "click",
      "hover"
    ],
    "name": {
      "zh-CN": "双节点信号传输",
      "zh-TW": "雙節點訊號傳輸",
      "en": "Two-node signal delivery"
    },
    "meaning": {
      "zh-CN": "从发出节点触发信号，圆点沿连线到达接收节点并改变两端边框。",
      "zh-TW": "從發出節點觸發訊號，圓點沿連線到達接收節點並改變兩端邊框。",
      "en": "Trigger the sender to move a packet along a connector and highlight both endpoints."
    },
    "use": {
      "zh-CN": "用于解释事件传输，无网络请求。",
      "zh-TW": "用於解釋事件傳輸，無網路請求。",
      "en": "Use to illustrate event delivery with local state."
    },
    "parameters": {
      "leftBoxElem": "Sender",
      "rightBoxElem": "Receiver"
    }
  },
  {
    "pack": "animata",
    "slug": "interactive-grid",
    "id": "N029",
    "export": "Daily10InteractiveGridDemo",
    "component": "InteractiveGrid",
    "path": "animata/background/interactive-grid.tsx",
    "taxonomy": [
      "graphics",
      "atmosphere"
    ],
    "triggers": [
      "click",
      "hover"
    ],
    "name": {
      "zh-CN": "交错格点光路",
      "zh-TW": "交錯格點光路",
      "en": "Sparse lattice light paths"
    },
    "meaning": {
      "zh-CN": "悬停、聚焦或点击格点会点亮按几何关系分布的格子，正常模式短暂切换光路。",
      "zh-TW": "懸停、聚焦或點擊格點會點亮按幾何關係分布的格子，正常模式短暫切換光路。",
      "en": "Interact with a cell to illuminate related sparse tiles, with a short path cycle in normal motion."
    },
    "use": {
      "zh-CN": "用于带可操作背景的介绍区。",
      "zh-TW": "用於帶可操作背景的介紹區。",
      "en": "Use as a sparse, responsive introduction backdrop."
    },
    "parameters": {
      "label": "Trace the grid"
    }
  },
  {
    "pack": "animata",
    "slug": "ripple-button",
    "id": "N030",
    "export": "Daily10RippleButtonDemo",
    "component": "RippleButton",
    "path": "animata/button/ripple-button.tsx",
    "taxonomy": [
      "actions",
      "buttons"
    ],
    "triggers": [
      "click",
      "hover"
    ],
    "name": {
      "zh-CN": "随指针入口扩散的按钮",
      "zh-TW": "隨指標入口擴散的按鈕",
      "en": "Pointer-entry ripple button"
    },
    "meaning": {
      "zh-CN": "圆形填色从指针进入点展开，随指针移动，离开时从出口收回。",
      "zh-TW": "圓形填色從指標進入點展開，隨指標移動，離開時從出口收回。",
      "en": "A circular fill grows from the entry point, follows the pointer and recedes at the exit."
    },
    "use": {
      "zh-CN": "用于带空间反馈的行动按钮。",
      "zh-TW": "用於帶空間回饋的行動按鈕。",
      "en": "Use for a call to action with spatial pointer feedback."
    },
    "parameters": {
      "label": "Activate ripple"
    }
  },
  {
    "pack": "animata",
    "slug": "animatedtimeline",
    "id": "N031",
    "export": "Daily10AnimatedTimelineDemo",
    "component": "AnimatedTimeline",
    "path": "animata/progress/animatedtimeline.tsx",
    "taxonomy": [
      "data",
      "charts"
    ],
    "triggers": [
      "click",
      "hover"
    ],
    "name": {
      "zh-CN": "时间线逐段接力",
      "zh-TW": "時間線逐段接力",
      "en": "Chained timeline segments"
    },
    "meaning": {
      "zh-CN": "指向或聚焦节点后，之前的圆点与连线按顺序点亮，可选择实际事件。",
      "zh-TW": "指向或聚焦節點後，之前的圓點與連線按順序點亮，可選擇實際事件。",
      "en": "Focus a milestone to light each preceding dot and connector in order, then select the event."
    },
    "use": {
      "zh-CN": "用于工序或里程碑回顾。",
      "zh-TW": "用於工序或里程碑回顧。",
      "en": "Use for reviewing process milestones."
    },
    "parameters": {
      "events": [
        {
          "id": "plan",
          "title": "Plan"
        },
        {
          "id": "build",
          "title": "Build"
        },
        {
          "id": "review",
          "title": "Review"
        }
      ]
    }
  },
  {
    "pack": "animata",
    "slug": "double-underline",
    "id": "N032",
    "export": "Daily10DoubleUnderlineDemo",
    "component": "DoubleUnderline",
    "path": "animata/text/double-underline.tsx",
    "taxonomy": [
      "text",
      "reading"
    ],
    "triggers": [
      "click",
      "hover"
    ],
    "name": {
      "zh-CN": "双线跃迁链接",
      "zh-TW": "雙線躍遷連結",
      "en": "Two-stroke link emphasis"
    },
    "meaning": {
      "zh-CN": "下方柔和描线保留，另一道细线越过文字并停在顶端。",
      "zh-TW": "下方柔和描線保留，另一道細線越過文字並停在頂端。",
      "en": "Keep a soft baseline as a second stroke travels across the text and settles above it."
    },
    "use": {
      "zh-CN": "用于短文字链接的焦点提示。",
      "zh-TW": "用於短文字連結的焦點提示。",
      "en": "Use to emphasize short text links."
    },
    "parameters": {
      "label": "Read field notes"
    }
  },
  {
    "pack": "animata",
    "slug": "speed-dial",
    "id": "N033",
    "export": "Daily10SpeedDialDemo",
    "component": "SpeedDial",
    "path": "animata/fabs/speed-dial.tsx",
    "taxonomy": [
      "navigation",
      "menus"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "线性快捷动作拨盘",
      "zh-TW": "線性快捷動作撥盤",
      "en": "Linear quick-action dial"
    },
    "meaning": {
      "zh-CN": "加号旋开后沿一条轴展开操作，方向键在图标动作间移动焦点。",
      "zh-TW": "加號旋開後沿一條軸展開操作，方向鍵在圖示動作間移動焦點。",
      "en": "Open an axial row of quick actions and move focus with directional keys."
    },
    "use": {
      "zh-CN": "用于靠边的局部工具入口。",
      "zh-TW": "用於靠邊的局部工具入口。",
      "en": "Use for quick actions along an edge of a tool."
    },
    "parameters": {
      "direction": "right",
      "labels": [
        "New note",
        "Find note",
        "Export note"
      ]
    }
  },
  {
    "pack": "animata",
    "slug": "disclose-image",
    "id": "N034",
    "export": "Daily10DiscloseImageDemo",
    "component": "DiscloseImage",
    "path": "animata/image/disclose-image.tsx",
    "taxonomy": [
      "media",
      "transitions"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "单图双门揭示",
      "zh-TW": "單圖雙門揭示",
      "en": "Two-door image disclosure"
    },
    "meaning": {
      "zh-CN": "每张图加载后两道门向相反方向分开，可切换横向和纵向重放。",
      "zh-TW": "每張圖載入後兩道門向相反方向分開，可切換橫向和縱向重播。",
      "en": "Reveal a single loaded image through two opposing doors and replay with the other axis."
    },
    "use": {
      "zh-CN": "用于单个媒体的加载揭示。",
      "zh-TW": "用於單個媒體的載入揭示。",
      "en": "Use as a loading reveal for a single media asset."
    },
    "parameters": {
      "initialVertical": false
    }
  },
  {
    "pack": "animata",
    "slug": "expandable",
    "id": "N035",
    "export": "Daily10ExpandableDemo",
    "component": "Expandable",
    "path": "animata/carousel/expandable.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "click",
      "hover"
    ],
    "name": {
      "zh-CN": "并列扩宽图廊",
      "zh-TW": "並列擴寬圖廊",
      "en": "Expanding image rail"
    },
    "meaning": {
      "zh-CN": "选择图片时该条带扩宽并清晰显示，邻图压窄变虚，标题逐字升起。",
      "zh-TW": "選擇圖片時該條帶擴寬並清晰顯示，鄰圖壓窄變虛，標題逐字升起。",
      "en": "Expand the selected image without hiding its compressed neighbors. The active title rises into view."
    },
    "use": {
      "zh-CN": "用于在同一行比较并列图片。",
      "zh-TW": "用於在同一列比較並列圖片。",
      "en": "Use to compare images sharing a single horizontal rail."
    },
    "parameters": {
      "titles": [
        "Dune",
        "Harbor",
        "Pine"
      ],
      "autoPlay": false
    }
  },
  {
    "pack": "animata",
    "slug": "transition-list",
    "id": "N036",
    "export": "Daily10TransitionListDemo",
    "component": "TransitionList",
    "path": "animata/list/transition-list.tsx",
    "taxonomy": [
      "layout",
      "arrangement"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "队首收拢与逐项出队",
      "zh-TW": "隊首收攏與逐項出隊",
      "en": "Collapsing queue head"
    },
    "meaning": {
      "zh-CN": "完成队首任务后，该行缩小并收拢高度，后续任务向上补位。",
      "zh-TW": "完成隊首任務後，該列縮小並收攏高度，後續任務向上補位。",
      "en": "Finish the leading task to collapse its height and scale, then let the remaining queue move up."
    },
    "use": {
      "zh-CN": "用于顺序处理本地任务。",
      "zh-TW": "用於順序處理本機任務。",
      "en": "Use to show progress through an ordered local queue."
    },
    "parameters": {
      "tasks": [
        "Review draft",
        "Check files",
        "Send notes"
      ],
      "autoDrain": false
    }
  }
])

export const animataSettings = Object.fromEntries(animataSamples.map(entry => [entry.slug, entry.parameters]))
