// Reviewed Kokonut samples; functional editing controls use the existing form taxonomy.
export const kokonutSamples = [
  {
    "pack": "kokonut",
    "slug": "amount-pad",
    "id": "K001",
    "component": "AmountPad",
    "path": "components/kokonutui/amount-pad.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "金额键盘逐字弹簧重排",
      "zh-TW": "金額鍵盤逐字彈簧重排",
      "en": "Spring-reflow Money Keypad"
    },
    "meaning": {
      "zh-CN": "数字键盘插入小数与分组逗号，数字以共享位置重排；长金额自动缩小，发送后显示本地回执。",
      "zh-TW": "數字鍵盤插入小數與分組逗號，數字以共享位置重排；長金額自動縮小，傳送後顯示本機回執。",
      "en": "A numeric keypad reflows digits and grouping commas with shared positions, scales long amounts to fit and shows a local send receipt."
    },
    "use": {
      "zh-CN": "用于转账金额输入演示；不同于算式输入，不连接账户或实际转账。",
      "zh-TW": "用於轉帳金額輸入示範；不同於算式輸入，不連接帳戶或實際轉帳。",
      "en": "Use for transfer-amount entry rather than arithmetic input. The demo never connects accounts or sends money."
    },
    "parameters": {
      "recipient": {
        "name": "Maya Local",
        "handle": "@local"
      },
      "currency": "$",
      "max": 500,
      "balance": 1000,
      "presets": [
        20,
        50,
        100
      ]
    },
    "export": "AmountPadDemo"
  },
  {
    "pack": "kokonut",
    "slug": "tip-selector",
    "id": "K002",
    "component": "TipSelector",
    "path": "components/kokonutui/tip-selector.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "百分比刻度带小费凑整",
      "zh-TW": "百分比刻度帶小費湊整",
      "en": "Ruler-based Tip and Round-up"
    },
    "meaning": {
      "zh-CN": "拖曳连续百分比刻度带，选择预设或凑整总额；指针、填充与小费金额同步，确认后切换勾选。",
      "zh-TW": "拖曳連續百分比刻度帶，選擇預設或湊整總額；指標、填充與小費金額同步，確認後切換勾選。",
      "en": "Drag a continuous percentage ruler, select a preset or round up the total. Its marker, fill and tip stay synchronized before local confirmation."
    },
    "use": {
      "zh-CN": "用于订单小费调整；演示仅计算本地总额，不执行支付。",
      "zh-TW": "用於訂單小費調整；示範僅計算本機總額，不執行付款。",
      "en": "Use for order gratuity selection, with local arithmetic only and no payment."
    },
    "parameters": {
      "subtotal": 40,
      "recipient": {
        "name": "Sam",
        "note": "Local courier demo"
      },
      "percents": [
        10,
        15,
        20
      ],
      "defaultPercent": 15,
      "max": 30,
      "currency": "$"
    },
    "export": "TipSelectorDemo"
  },
  {
    "pack": "kokonut",
    "slug": "seat-map",
    "id": "K003",
    "component": "SeatMap",
    "path": "components/kokonutui/seat-map.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "行内拖绘多选影院座位",
      "zh-TW": "行內拖繪多選影院座位",
      "en": "Paint-to-select Cinema Seats"
    },
    "meaning": {
      "zh-CN": "按座位图选择或沿一行拖绘座位，禁售座位不可选；孤座提示、选择标签和总价共同更新。",
      "zh-TW": "按座位圖選擇或沿一行拖繪座位，禁售座位不可選；孤座提示、選擇標籤和總價共同更新。",
      "en": "Select actual seat positions or paint along a row. Sold seats remain blocked while orphan warnings, selected chips and the price update."
    },
    "use": {
      "zh-CN": "用于影院与场馆订位，区别于仅加减人数的价格计算器；所有座位均为本地模拟。",
      "zh-TW": "用於影院與場館訂位，區別於僅加減人數的價格計算器；所有座位均為本機模擬。",
      "en": "Use for venue-seat booking rather than a seat-count price calculator. Inventory is fixed local data."
    },
    "parameters": {
      "title": "Local cinema",
      "subtitle": "Demo screening · 19:30",
      "tiers": [
        {
          "name": "Standard",
          "price": 15,
          "rows": [
            "A",
            "B"
          ]
        }
      ],
      "blocks": [
        4
      ],
      "taken": [
        "A3"
      ],
      "accessible": [
        "B1"
      ],
      "maxSeats": 3,
      "currency": "$"
    },
    "export": "SeatMapDemo"
  },
  {
    "pack": "kokonut",
    "slug": "spending-ring",
    "id": "K004",
    "component": "SpendingRing",
    "path": "components/kokonutui/spending-ring.tsx",
    "taxonomy": [
      "data",
      "charts"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "固定读针消费分段旋环",
      "zh-TW": "固定讀針消費分段旋環",
      "en": "Fixed-pointer Spending Ring"
    },
    "meaning": {
      "zh-CN": "拖曳或甩动分段环，分类经过顶部固定读针时更新金额；松开后吸附到分类中心，方向键也可旋转。",
      "zh-TW": "拖曳或甩動分段環，分類經過頂部固定讀針時更新金額；放開後吸附到分類中心，方向鍵也可旋轉。",
      "en": "Turn or flick segmented spending arcs under a fixed top marker. The readout follows each category and the ring snaps to a segment center; arrow keys also work."
    },
    "use": {
      "zh-CN": "用于消费分类探索，区别于预算气泡重组与只读饼图；减少动态时直接到达分类角度。",
      "zh-TW": "用於消費分類探索，區別於預算泡泡重組與唯讀圓餅圖；減少動態時直接到達分類角度。",
      "en": "Use for spending exploration rather than regrouped budget bubbles or a passive pie. Reduced motion selects the final angle immediately."
    },
    "parameters": {
      "title": "Local spending",
      "currency": "USD",
      "categories": [
        {
          "name": "Food",
          "amount": 90,
          "change": 0,
          "stroke": "stroke-blue-500",
          "dot": "bg-blue-500"
        },
        {
          "name": "Travel",
          "amount": 60,
          "change": -5,
          "stroke": "stroke-orange-500",
          "dot": "bg-orange-500"
        },
        {
          "name": "Tools",
          "amount": 30,
          "change": 3,
          "stroke": "stroke-emerald-500",
          "dot": "bg-emerald-500"
        }
      ]
    },
    "export": "SpendingRingDemo"
  },
  {
    "pack": "kokonut",
    "slug": "save-button",
    "id": "K005",
    "component": "SaveButton",
    "path": "components/kokonutui/save-button.tsx",
    "taxonomy": [
      "actions",
      "buttons"
    ],
    "triggers": [
      "click",
      "pointer"
    ],
    "name": {
      "zh-CN": "丝带书签收藏集合切换",
      "zh-TW": "絲帶書籤收藏集合切換",
      "en": "Ribbon Bookmark Collection Picker"
    },
    "meaning": {
      "zh-CN": "点击收藏时丝带形书签从顶部填墨，状态浮层显示当前集合；可以移动到其他集合或新建集合，并可再次取消。",
      "zh-TW": "點擊收藏時絲帶形書籤從頂部填墨，狀態浮層顯示目前集合；可以移至其他集合或新增集合，並可再次取消。",
      "en": "Saving fills a ribbon-shaped bookmark from the top and opens a collection status panel. Move the item to another collection, create one or remove the save."
    },
    "use": {
      "zh-CN": "用于内容收藏与归档，区别于只切换两段文字的订阅按钮；集合仅保存在当前演示。",
      "zh-TW": "用於內容收藏與歸檔，區別於僅切換兩段文字的訂閱按鈕；集合僅保存在目前示範。",
      "en": "Use for content saving and collection organization rather than a two-label subscription button. Collections stay in this demo."
    },
    "parameters": {
      "collections": [
        {
          "id": "ideas",
          "name": "Ideas",
          "count": 3,
          "color": "bg-blue-100"
        },
        {
          "id": "work",
          "name": "Work",
          "count": 2,
          "color": "bg-orange-100"
        }
      ],
      "defaultCollection": "ideas"
    },
    "export": "SaveCollectionDemo"
  },
  {
    "pack": "kokonut",
    "slug": "ai-token-alternatives",
    "id": "K006",
    "component": "AITokenAlternatives",
    "path": "components/kokonutui/ai-token-alternatives.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "逐词概率候选替换与撤销",
      "zh-TW": "逐詞機率候選替換與復原",
      "en": "Token Probability Alternatives"
    },
    "meaning": {
      "zh-CN": "回答中的可替换词带概率热度；点击词语展开候选概率条，选择后重写对应词语，并可逐项撤销。",
      "zh-TW": "回答中的可替換詞帶機率熱度；點擊詞語展開候選機率條，選擇後重寫對應詞語，並可逐項復原。",
      "en": "Replaceable words expose a probability heatmap. Open a word to compare candidate bars, choose a replacement and revert individual edits."
    },
    "use": {
      "zh-CN": "用于解释与编辑本地生成文本样本；区别于搜索词法补全，不连接模型或宣称真实模型概率。",
      "zh-TW": "用於解釋與編輯本機生成文字樣本；區別於搜尋詞法補全，不連接模型或宣稱真實模型機率。",
      "en": "Use to explain and edit a fixed local text sample, rather than query syntax completion. Probabilities are examples and no model is called."
    },
    "parameters": {
      "prompt": "Choose a local launch tone.",
      "slots": [
        {
          "id": "tone",
          "options": [
            {
              "text": "clear",
              "p": 0.65
            },
            {
              "text": "warm",
              "p": 0.25
            },
            {
              "text": "brief",
              "p": 0.1
            }
          ]
        }
      ]
    },
    "export": "TokenAlternativesDemo"
  },
  {
    "pack": "kokonut",
    "slug": "ai-diff-review",
    "id": "K007",
    "component": "AIDiffReview",
    "path": "components/kokonutui/ai-diff-review.tsx",
    "taxonomy": [
      "pages",
      "apps"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "逐文件代码差异接受拒绝",
      "zh-TW": "逐檔案程式差異接受拒絕",
      "en": "Per-file Diff Accept and Reject"
    },
    "meaning": {
      "zh-CN": "展开代码差异区块，接受或拒绝单个文件；动作栏变为可撤销结果，总接受数量与加减行统计同步。",
      "zh-TW": "展開程式差異區塊，接受或拒絕單一檔案；動作列變為可復原結果，總接受數量與增減行統計同步。",
      "en": "Expand real diff hunks and accept or reject individual files. Action rows become undo states while decision counts and added/removed totals remain synchronized."
    },
    "use": {
      "zh-CN": "用于编码审阅界面；演示传固定本地差异，不连接AI、不执行代码或写入文件。",
      "zh-TW": "用於編碼審閱介面；示範傳入固定本機差異，不連接AI、不執行程式或寫入檔案。",
      "en": "Use for code-review interfaces. The demo supplies fixed local diffs and neither calls AI, executes code nor writes files."
    },
    "parameters": {
      "files": [
        {
          "path": "greeting.ts",
          "created": true,
          "hunks": [
            {
              "start": 1,
              "lines": [
                {
                  "type": "remove",
                  "text": "export const greeting = \"Hello\""
                },
                {
                  "type": "add",
                  "text": "export const greeting = \"Welcome\""
                }
              ]
            }
          ]
        },
        {
          "path": "style.css",
          "hunks": [
            {
              "start": 1,
              "lines": [
                {
                  "type": "add",
                  "text": ".greeting { color: #333; }"
                }
              ]
            }
          ]
        }
      ]
    },
    "export": "DiffReviewDemo"
  },
  {
    "pack": "kokonut",
    "slug": "ai-branches",
    "id": "K008",
    "component": "AIBranches",
    "path": "components/kokonutui/ai-branches.tsx",
    "taxonomy": [
      "pages",
      "apps"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "历史消息编辑与会话分叉",
      "zh-TW": "歷史訊息編輯與會話分叉",
      "en": "Editable Conversation Branches"
    },
    "meaning": {
      "zh-CN": "编辑旧消息创建新会话分支，回复沿当前路径显示；兄弟版本按钮与SVG分支轨道切换路径，保留其他版本。",
      "zh-TW": "編輯舊訊息建立新對話分支，回覆沿目前路徑顯示；兄弟版本按鈕與SVG分支軌道切換路徑，保留其他版本。",
      "en": "Editing a previous message creates a new conversation branch. Sibling-version buttons and an SVG branch rail switch the current path while retaining alternatives."
    },
    "use": {
      "zh-CN": "用于会话版本探索，区别于单线客服聊天；回复由本地固定函数生成，不连接模型。",
      "zh-TW": "用於對話版本探索，區別於單線客服聊天；回覆由本機固定函式產生，不連接模型。",
      "en": "Use for conversation-version exploration rather than a linear support chat. Replies come from a local deterministic function, not a model."
    },
    "parameters": {
      "title": "Local planning branches",
      "messages": [
        {
          "id": "u1",
          "role": "user",
          "text": "Plan a local launch."
        },
        {
          "id": "a1",
          "role": "assistant",
          "parent": "u1",
          "text": "Write a clear launch note."
        },
        {
          "id": "u2",
          "role": "user",
          "parent": "a1",
          "text": "Use a warm tone."
        },
        {
          "id": "a2",
          "role": "assistant",
          "parent": "u2",
          "text": "Welcome everyone to the launch."
        },
        {
          "id": "u2b",
          "role": "user",
          "parent": "a1",
          "text": "Use a brief tone."
        },
        {
          "id": "a2b",
          "role": "assistant",
          "parent": "u2b",
          "text": "Launch today. Try it locally."
        }
      ]
    },
    "export": "ConversationBranchesDemo"
  },
  {
    "pack": "kokonut",
    "slug": "slot-picker",
    "id": "K009",
    "component": "SlotPicker",
    "path": "components/kokonutui/slot-picker.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "按空闲区间吸附预约时段",
      "zh-TW": "按空閒區間吸附預約時段",
      "en": "Gap-aware Appointment Slot Picker"
    },
    "meaning": {
      "zh-CN": "在日程时间轨道拖放预约块，已占用区间被排除；更改时长后重新计算可放置起点，并吸附到最近空档。",
      "zh-TW": "在行程時間軌道拖放預約區塊，已佔用區間被排除；更改時長後重新計算可放置起點，並吸附至最近空檔。",
      "en": "Place and drag an appointment on a day rail with blocked intervals. Changing duration recomputes legal starts and snaps the meeting to the nearest gap."
    },
    "use": {
      "zh-CN": "用于按实际空闲区间预约，区别于简单预约格确认；日期固定2026年11月，本地确认不创建真实日程。",
      "zh-TW": "用於按實際空閒區間預約，區別於簡單預約格確認；日期固定2026年11月，本機確認不建立真實行程。",
      "en": "Use for availability-aware booking rather than a single confirm tile. Dates are fixed to November 2026 and confirmation creates no real event."
    },
    "parameters": {
      "host": {
        "name": "Sam Local",
        "title": "Local review",
        "city": "Shanghai",
        "offset": 0
      },
      "days": [
        {
          "date": "2026-11-03",
          "open": [
            540,
            720
          ],
          "busy": [
            [
              600,
              630
            ]
          ]
        },
        {
          "date": "2026-11-04",
          "open": [
            540,
            720
          ],
          "busy": [
            [
              570,
              600
            ]
          ]
        }
      ],
      "durations": [
        30,
        60
      ],
      "timezone": "Local demo"
    },
    "export": "SlotPickerDemo"
  },
  {
    "pack": "kokonut",
    "slug": "location-picker",
    "id": "K010",
    "component": "LocationPicker",
    "path": "components/kokonutui/location-picker.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "固定落针街区上车点吸附",
      "zh-TW": "固定落針街區上車點吸附",
      "en": "Curb-snapping Pickup Point Map"
    },
    "meaning": {
      "zh-CN": "在本地矢量街区拖动地图，固定落针抬起，松开后吸附到临街上车点；地址滚入并可确认或返回原位。",
      "zh-TW": "在本機向量街區拖曳地圖，固定落針抬起，放開後吸附到臨街上車點；地址滾入並可確認或回到原位。",
      "en": "Drag a local vector street map beneath a fixed pin. On release the pin lands at a nearby curb, rolls in its address and allows confirmation or return to the start."
    },
    "use": {
      "zh-CN": "用于上车点选择，区别于门店地图和列表联动；地图与地址均为本地模拟，不申请定位或调用地图服务。",
      "zh-TW": "用於上車點選擇，區別於門市地圖與清單連動；地圖與地址均為本機模擬，不申請定位或呼叫地圖服務。",
      "en": "Use for pickup-point selection rather than a store map/list. Streets and addresses are local examples with no geolocation permission or map service."
    },
    "parameters": {},
    "export": "LocationPickerDemo"
  },
{
  "pack": "kokonut",
  "slug": "avatar-picker",
  "id": "K011",
  "component": "AvatarPicker",
  "path": "components/kokonutui/avatar-picker.tsx",
  "taxonomy": [
    "forms",
    "selection"
  ],
  "triggers": [
    "drag",
    "click"
  ],
  "name": {
    "zh-CN": "姓名种子头像转盘与选择",
    "zh-TW": "姓名種子頭像轉盤與選擇",
    "en": "Name-seeded Avatar Spinner and Choice"
  },
  "meaning": {
    "zh-CN": "由姓名种子生成多张矢量面孔，通过旋转、随机切换和键盘选择确认头像；不是被动像素头像脉冲。",
    "zh-TW": "由姓名種子產生多張向量面孔，透過旋轉、隨機切換和鍵盤選擇確認頭像；不是被動像素頭像脈衝。",
    "en": "Generate vector faces from a name, spin or shuffle variants and confirm a keyboard-operable choice, rather than showing a passive pixel pulse."
  },
  "use": {
    "zh-CN": "用于姓名种子头像转盘与选择的本地交互工程。S054是像素头像脉冲；此项姓名种子多选、旋转、实际确认。",
    "zh-TW": "用於姓名種子頭像轉盤與選擇的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for name-seeded avatar spinner and choice. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "defaultValue": {
      "displayName": "Local Guest",
      "variant": 0
    }
  },
  "export": "Daily05AvatarDemo"
},
{
  "pack": "kokonut",
  "slug": "boarding-pass",
  "id": "K012",
  "component": "BoardingPass",
  "path": "components/kokonutui/boarding-pass.tsx",
  "taxonomy": [
    "pages",
    "commerce"
  ],
  "triggers": [
    "click"
  ],
  "name": {
    "zh-CN": "登机牌逐字符航班变更翻片",
    "zh-TW": "登機證逐字元航班變更翻片",
    "en": "Character-flap Flight Change Boarding Pass"
  },
  "meaning": {
    "zh-CN": "控制航班登机口和时间改变，按字符翻片并保留初始值的变更标记；这是本地航班示例。",
    "zh-TW": "控制航班登機口和時間變更，按字元翻片並保留初始值的變更標記；這是本機航班示例。",
    "en": "Change controlled flight gate and boarding time, flip characters and retain issued-value change markers; all flight data is local."
  },
  "use": {
    "zh-CN": "用于登机牌逐字符航班变更翻片的本地交互工程。无航班变更翻片；N013是交易行变回单。",
    "zh-TW": "用於登機證逐字元航班變更翻片的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for character-flap flight change boarding pass. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "gate": "A10",
    "changedGate": "B12",
    "date": "05 Nov 2026"
  },
  "export": "Daily05BoardingDemo"
},
{
  "pack": "kokonut",
  "slug": "card-field",
  "id": "K013",
  "component": "CardField",
  "path": "components/kokonutui/card-field.tsx",
  "taxonomy": [
    "forms",
    "fields"
  ],
  "triggers": [
    "click"
  ],
  "name": {
    "zh-CN": "分组银行卡校验与支付回执",
    "zh-TW": "分組銀行卡驗證與付款回執",
    "en": "Brand-grouped Card Validation and Payment State"
  },
  "meaning": {
    "zh-CN": "按卡品牌分组并校验测试卡号，收拢编号后填写到期日和安全码，显示本地支付状态。",
    "zh-TW": "按卡片品牌分組並驗證測試卡號，收攏編號後填寫到期日和安全碼，顯示本機付款狀態。",
    "en": "Group and validate a test card by brand, fold its number and enter expiry/security fields, then show local payment state."
  },
  "use": {
    "zh-CN": "用于分组银行卡校验与支付回执的本地交互工程。K001金额键盘，不含卡号品牌分组、校验和到期字段。",
    "zh-TW": "用於分組銀行卡驗證與付款回執的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for brand-grouped card validation and payment state. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "amount": 48,
    "testMode": false
  },
  "export": "Daily05CardDemo"
},
{
  "pack": "kokonut",
  "slug": "clip-trimmer",
  "id": "K014",
  "component": "ClipTrimmer",
  "path": "components/kokonutui/clip-trimmer.tsx",
  "taxonomy": [
    "media",
    "playback"
  ],
  "triggers": [
    "drag",
    "click"
  ],
  "name": {
    "zh-CN": "双端最短长度约束的画面裁剪轨",
    "zh-TW": "雙端最短長度約束的畫面裁剪軌",
    "en": "Two-ended Minimum-length Clip Range"
  },
  "meaning": {
    "zh-CN": "拖动片段两端、平移所保留区间或键盘微调，约束最短长度；使用本地宽图模拟帧条，不含视频。",
    "zh-TW": "拖曳片段兩端、平移保留區間或鍵盤微調，約束最短長度；使用本機寬圖模擬影格列，不含影片。",
    "en": "Drag either trim handle, move the kept range or use keyboard steps with a minimum clip length; a local wide image simulates frames, with no video content."
  },
  "use": {
    "zh-CN": "用于双端最短长度约束的画面裁剪轨的本地交互工程。S009单进度唱片；此项双端区间移动/缩放和最短片段。",
    "zh-TW": "用於雙端最短長度約束的畫面裁剪軌的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for two-ended minimum-length clip range. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "duration": 12,
    "defaultRange": {
      "start": 2,
      "end": 9
    },
    "minLength": 1
  },
  "export": "Daily05ClipDemo"
},
{
  "pack": "kokonut",
  "slug": "currency-transfer",
  "id": "K015",
  "component": "CurrencyTransfer",
  "path": "components/kokonutui/currency-transfer.tsx",
  "taxonomy": [
    "pages",
    "commerce"
  ],
  "triggers": [
    "click"
  ],
  "name": {
    "zh-CN": "汇兑处理步骤与到账回单",
    "zh-TW": "匯兌處理步驟與到帳回單",
    "en": "Currency Transfer Stages and Arrival Receipt"
  },
  "meaning": {
    "zh-CN": "模拟处理、汇兑、到账与失败重试，金额和步骤轨道同步变化；不会连接银行或发送款项。",
    "zh-TW": "模擬處理、匯兌、到帳與失敗重試，金額和步驟軌同步變化；不會連接銀行或傳送款項。",
    "en": "Simulate processing, conversion, arrival and failure/retry with synchronized money and stage rails. No bank is contacted and no money moves."
  },
  "use": {
    "zh-CN": "用于汇兑处理步骤与到账回单的本地交互工程。D002单位换算；此项外汇转账多阶段到账与失败重试。",
    "zh-TW": "用於匯兌處理步驟與到帳回單的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for currency transfer stages and arrival receipt. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "rate": 0.92,
    "txnId": "LOCAL-205"
  },
  "export": "Daily05TransferDemo"
},
{
  "pack": "kokonut",
  "slug": "detent-dial",
  "id": "K016",
  "component": "DetentDial",
  "path": "components/kokonutui/detent-dial.tsx",
  "taxonomy": [
    "forms",
    "fields"
  ],
  "triggers": [
    "drag",
    "click"
  ],
  "name": {
    "zh-CN": "惯性棘轮旋钮与越界回弹",
    "zh-TW": "慣性棘輪旋鈕與越界回彈",
    "en": "Inertial Detent Dial with Boundary Spring"
  },
  "meaning": {
    "zh-CN": "连续拖转后按离散档位减速落位，越界弹回，刻度邻域产生方向波；键盘可直接步进。",
    "zh-TW": "連續拖轉後按離散檔位減速落位，越界回彈，刻度鄰域產生方向波；鍵盤可直接步進。",
    "en": "Drag an inertial knob into discrete detents, spring back from bounds and see directional tick swells, with direct keyboard steps."
  },
  "use": {
    "zh-CN": "用于惯性棘轮旋钮与越界回弹的本地交互工程。D012连续角度渐变；此项离散档位、惯性、刻度波与越界弹回。",
    "zh-TW": "用於慣性棘輪旋鈕與越界回彈的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for inertial detent dial with boundary spring. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "min": 16,
    "max": 30,
    "step": 0.5,
    "size": 210
  },
  "export": "Daily05DetentDemo"
},
{
  "pack": "kokonut",
  "slug": "focal-point-picker",
  "id": "K017",
  "component": "FocalPointPicker",
  "path": "components/kokonutui/focal-point-picker.tsx",
  "taxonomy": [
    "media",
    "images"
  ],
  "triggers": [
    "drag",
    "click"
  ],
  "name": {
    "zh-CN": "图像焦点与多比例裁剪联动",
    "zh-TW": "圖像焦點與多比例裁剪連動",
    "en": "Focal Point and Multi-ratio Crop Previews"
  },
  "meaning": {
    "zh-CN": "点击或拖动照片中的焦点，实时改变正方形和横幅裁剪的物体位置，并用窗口显示裁剪区域。",
    "zh-TW": "點擊或拖曳照片中的焦點，即時改變正方形和橫幅裁剪的物體位置，並用視窗顯示裁剪區域。",
    "en": "Move the source-image focal point and observe live square/banner object-position crops plus an overlaid crop window."
  },
  "use": {
    "zh-CN": "用于图像焦点与多比例裁剪联动的本地交互工程。D009通用XY，L356放大镜；此项多宽高比真实object-position裁剪。",
    "zh-TW": "用於圖像焦點與多比例裁剪連動的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for focal point and multi-ratio crop previews. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "imageRatio": 1.5,
    "defaultValue": {
      "x": 0.5,
      "y": 0.5
    },
    "crops": [
      {
        "label": "Square",
        "ratio": 1
      },
      {
        "label": "Banner",
        "ratio": 2.5
      }
    ]
  },
  "export": "Daily05FocalDemo"
},
{
  "pack": "kokonut",
  "slug": "marking-menu",
  "id": "K018",
  "component": "MarkingMenu",
  "path": "components/kokonutui/marking-menu.tsx",
  "taxonomy": [
    "navigation",
    "menus"
  ],
  "triggers": [
    "drag",
    "click"
  ],
  "name": {
    "zh-CN": "方向标记手势菜单",
    "zh-TW": "方向標記手勢選單",
    "en": "Directional Gesture Marking Menu"
  },
  "meaning": {
    "zh-CN": "通过按压指向后释放、点击或键盘选择径向目的地，显示方向轨迹和选择结果。",
    "zh-TW": "透過按壓指向後放開、點擊或鍵盤選擇徑向目的地，顯示方向軌跡和選擇結果。",
    "en": "Press, point and release or use clicks/keyboard to select a radial destination, with an actual directional trail and result."
  },
  "use": {
    "zh-CN": "用于方向标记手势菜单的本地交互工程。L312页面幕布；此项指向/释放选项和方向手势。",
    "zh-TW": "用於方向標記手勢選單的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for directional gesture marking menu. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {},
  "export": "Daily05MarkingDemo"
},
{
  "pack": "kokonut",
  "slug": "photo-straighten",
  "id": "K019",
  "component": "PhotoStraighten",
  "path": "components/kokonutui/photo-straighten.tsx",
  "taxonomy": [
    "media",
    "images"
  ],
  "triggers": [
    "drag",
    "click"
  ],
  "name": {
    "zh-CN": "照片校正角度与无空角放大",
    "zh-TW": "照片校正角度與無空角放大",
    "en": "Photo Straightening with Gap-free Crop Scale"
  },
  "meaning": {
    "zh-CN": "照片旋转校正同时自动增加覆盖缩放，保持裁剪角落不露空；有刻度、自动校正和复位。",
    "zh-TW": "照片旋轉校正同時自動增加覆蓋縮放，保持裁剪角落不露空；有刻度、自動校正和復位。",
    "en": "Rotate a crooked photo while automatically scaling enough to cover its crop corners; ruler, Auto and Reset are available."
  },
  "use": {
    "zh-CN": "用于照片校正角度与无空角放大的本地交互工程。S036曝光值刻度；此项真实图像旋转加覆盖裁剪的scale。",
    "zh-TW": "用於照片校正角度與無空角放大的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for photo straightening with gap-free crop scale. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "tilt": 4.2,
    "aspectRatio": 1.5
  },
  "export": "Daily05StraightenDemo"
},
{
  "pack": "kokonut",
  "slug": "pull-cord",
  "id": "K020",
  "component": "PullCord",
  "path": "components/kokonutui/pull-cord.tsx",
  "taxonomy": [
    "actions",
    "buttons"
  ],
  "triggers": [
    "drag",
    "click"
  ],
  "name": {
    "zh-CN": "绳索物理拉动灯具开关",
    "zh-TW": "繩索物理拉動燈具開關",
    "en": "Physical Pull-cord Lamp Switch"
  },
  "meaning": {
    "zh-CN": "拖动真实约束绳索超过阈值切换灯具状态，松开回弹；也可键盘切换，不控制设备。",
    "zh-TW": "拖曳真實約束繩索超過閾值切換燈具狀態，放開回彈；也可鍵盤切換，不控制裝置。",
    "en": "Pull the constrained physical cord beyond a threshold to switch a lamp state, then release its spring; keyboard switching is also supported without device control."
  },
  "use": {
    "zh-CN": "用于绳索物理拉动灯具开关的本地交互工程。Y001弹性分隔线；此项绳索约束、拉过阈值切换与回弹。",
    "zh-TW": "用於繩索物理拉動燈具開關的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for physical pull-cord lamp switch. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "defaultChecked": true
  },
  "export": "Daily05CordDemo"
},
{
  "pack": "kokonut",
  "slug": "receipt-printer",
  "id": "K021",
  "component": "ReceiptPrinter",
  "path": "components/kokonutui/receipt-printer.tsx",
  "taxonomy": [
    "pages",
    "commerce"
  ],
  "triggers": [
    "drag",
    "click"
  ],
  "name": {
    "zh-CN": "热敏纸逐行输出与撕取",
    "zh-TW": "熱感紙逐行輸出與撕取",
    "en": "Line-fed Thermal Receipt and Tear"
  },
  "meaning": {
    "zh-CN": "本地订单逐行送出热敏纸，可拖动撕下或键盘撕取后重新打印；不同于交易行展开回单。",
    "zh-TW": "本機訂單逐行送出熱感紙，可拖曳撕下或鍵盤撕取後重新列印；不同於交易列展開回單。",
    "en": "Feed a local order line by line as thermal paper, tear by drag or keyboard and print again; this differs from a transaction-row receipt morph."
  },
  "use": {
    "zh-CN": "用于热敏纸逐行输出与撕取的本地交互工程。N013行变回单；此项纸张逐行打印、可拉扯撕纸和重打。",
    "zh-TW": "用於熱感紙逐行輸出與撕取的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for line-fed thermal receipt and tear. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "merchant": "Local ceramics",
    "autoPrint": false,
    "tax": 0
  },
  "export": "Daily05ReceiptDemo"
},
{
  "pack": "kokonut",
  "slug": "signature-pad",
  "id": "K022",
  "component": "SignaturePad",
  "path": "components/kokonutui/signature-pad.tsx",
  "taxonomy": [
    "forms",
    "submission"
  ],
  "triggers": [
    "drag",
    "click"
  ],
  "name": {
    "zh-CN": "速度压力墨迹签名与SVG结果",
    "zh-TW": "速度壓力墨跡簽名與SVG結果",
    "en": "Pressure/velocity Signature with SVG Output"
  },
  "meaning": {
    "zh-CN": "绘制速度与指针压力影响实际墨迹笔宽，可撤销和清除并获得真实SVG；无Canvas时提供具名签名降级。",
    "zh-TW": "繪製速度與指標壓力影響實際墨跡筆寬，可復原和清除並獲得真實SVG；無Canvas時提供具名簽名降級。",
    "en": "Draw ink whose width follows actual pointer pressure/velocity, undo/clear and obtain a real SVG; a named typed-signature fallback covers unavailable Canvas."
  },
  "use": {
    "zh-CN": "用于速度压力墨迹签名与SVG结果的本地交互工程。S045曲线光标墨迹；此项压力/速度笔宽、撤销/清除并输出签名SVG。",
    "zh-TW": "用於速度壓力墨跡簽名與SVG結果的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for pressure/velocity signature with svg output. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "label": "Local signature"
  },
  "export": "Daily05SignatureDemo"
},
{
  "pack": "kokonut",
  "slug": "stay-picker",
  "id": "K023",
  "component": "StayPicker",
  "path": "components/kokonutui/stay-picker.tsx",
  "taxonomy": [
    "forms",
    "selection"
  ],
  "triggers": [
    "drag",
    "click"
  ],
  "name": {
    "zh-CN": "含房价与售罄限制的连住选择",
    "zh-TW": "含房價與售罄限制的連住選擇",
    "en": "Priced Stay Range with Sold-out Nights"
  },
  "meaning": {
    "zh-CN": "选择入住离店日期，逐夜核对可订状态、房价和最少晚数，再输出本地预约回执。",
    "zh-TW": "選擇入住退房日期，逐夜核對可訂狀態、房價和最少晚數，再輸出本機預約回執。",
    "en": "Choose check-in/out while enforcing per-night availability, prices and minimum nights, then produce a local reservation receipt."
  },
  "use": {
    "zh-CN": "用于含房价与售罄限制的连住选择的本地交互工程。D007日期输入区间；此项按晚房价、不可订夜、最少晚数和下单回执。",
    "zh-TW": "用於含房價與售罄限制的連住選擇的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for priced stay range with sold-out nights. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "month": "2026-11",
    "minNights": 2,
    "nightPrice": 50,
    "blockedDate": "2026-11-07"
  },
  "export": "Daily05StayDemo"
},
{
  "pack": "kokonut",
  "slug": "synced-transcript",
  "id": "K024",
  "component": "SyncedTranscript",
  "path": "components/kokonutui/synced-transcript.tsx",
  "taxonomy": [
    "media",
    "playback"
  ],
  "triggers": [
    "drag",
    "click"
  ],
  "name": {
    "zh-CN": "逐词时间对齐的文字稿定位",
    "zh-TW": "逐詞時間對齊的文字稿定位",
    "en": "Time-aligned Word Transcript Seeking"
  },
  "meaning": {
    "zh-CN": "本地模拟播放进度与文字稿词元时间同步，点词或定位滑块跳转，可改速率和回到正在播放行。",
    "zh-TW": "本機模擬播放進度與文字稿詞元時間同步，點詞或定位滑桿跳轉，可改速率和回到正在播放列。",
    "en": "Follow locally simulated playback by timed words, seek through words or a slider, change speed and return to the currently spoken row."
  },
  "use": {
    "zh-CN": "用于逐词时间对齐的文字稿定位的本地交互工程。L368阅读焦点不随播放定位；此项时间词元、播放速率与seek。",
    "zh-TW": "用於逐詞時間對齊的文字稿定位的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for time-aligned word transcript seeking. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "duration": 8,
    "title": "Local transcript · simulated playback"
  },
  "export": "Daily05TranscriptDemo"
},
{
  "pack": "kokonut",
  "slug": "team-selector",
  "id": "K025",
  "component": "TeamSelector",
  "path": "components/kokonutui/team-selector.tsx",
  "taxonomy": [
    "forms",
    "selection"
  ],
  "triggers": [
    "click"
  ],
  "name": {
    "zh-CN": "团队席位堆排与月费联动",
    "zh-TW": "團隊席位堆排與月費連動",
    "en": "Team Seat Stack and Monthly Price"
  },
  "meaning": {
    "zh-CN": "增减团队席位，让已知成员与开放席位重新排列，单价乘数量得到可核实月费；不发送邀请。",
    "zh-TW": "增減團隊席位，讓已知成員與開放席位重新排列，單價乘數量得到可核實月費；不傳送邀請。",
    "en": "Change seat count to reflow known members and open seats and verify price times count; no invitations are sent."
  },
  "use": {
    "zh-CN": "用于团队席位堆排与月费联动的本地交互工程。L285邮箱邀请；此项席位增减、成员布局和真实单价总额。",
    "zh-TW": "用於團隊席位堆排與月費連動的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for team seat stack and monthly price. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "defaultValue": 3,
    "min": 1,
    "max": 6,
    "pricePerSeat": 8
  },
  "export": "Daily05TeamDemo"
},
{
  "pack": "kokonut",
  "slug": "timezone-planner",
  "id": "K026",
  "component": "TimezonePlanner",
  "path": "components/kokonutui/timezone-planner.tsx",
  "taxonomy": [
    "pages",
    "apps"
  ],
  "triggers": [
    "drag",
    "click"
  ],
  "name": {
    "zh-CN": "跨时区可用时段排期",
    "zh-TW": "跨時區可用時段排期",
    "en": "Cross-timezone Working-window Planner"
  },
  "meaning": {
    "zh-CN": "按真实IANA时区展示共同工作窗口，拖动或键盘移动会议区间，输出每人当地时间与可用性。",
    "zh-TW": "按真實IANA時區顯示共同工作視窗，拖曳或鍵盤移動會議區間，輸出每人當地時間與可用性。",
    "en": "Use real IANA zones to find overlapping working windows, drag or keyboard-adjust a meeting and read each participant’s local availability."
  },
  "use": {
    "zh-CN": "用于跨时区可用时段排期的本地交互工程。N006只是时差表盘；此项共同工作窗口和可拖会议时段。",
    "zh-TW": "用於跨時區可用時段排期的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for cross-timezone working-window planner. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "date": "2026-11-05",
    "defaultStart": 540,
    "defaultDuration": 60
  },
  "export": "Daily05TimezoneDemo"
},
{
  "pack": "kokonut",
  "slug": "ai-agent-lanes",
  "id": "K027",
  "component": "AIAgentLanes",
  "path": "components/kokonutui/ai-agent-lanes.tsx",
  "taxonomy": [
    "pages",
    "apps"
  ],
  "triggers": [
    "click"
  ],
  "name": {
    "zh-CN": "多代理并行泳道与步骤时间轴",
    "zh-TW": "多代理並行泳道與步驟時間軸",
    "en": "Parallel Agent Lanes and Step Timeline"
  },
  "meaning": {
    "zh-CN": "本地固定工具步骤按并行泳道展开，能暂停、选择步骤和定位时间，不调用模型或实际工具。",
    "zh-TW": "本機固定工具步驟按並行泳道展開，能暫停、選擇步驟和定位時間，不呼叫模型或實際工具。",
    "en": "Inspect fixed local tool steps across parallel lanes, pause, select a step and seek time, without models or actual tool calls."
  },
  "use": {
    "zh-CN": "用于多代理并行泳道与步骤时间轴的本地交互工程。S014单任务清单；此项并行泳道、按工具步骤与全局时间定位。",
    "zh-TW": "用於多代理並行泳道與步驟時間軸的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for parallel agent lanes and step timeline. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "task": "Review two local fixtures",
    "durationSeconds": 3
  },
  "export": "Daily05LanesDemo"
},
{
  "pack": "kokonut",
  "slug": "ai-memory",
  "id": "K028",
  "component": "AIMemory",
  "path": "components/kokonutui/ai-memory.tsx",
  "taxonomy": [
    "pages",
    "apps"
  ],
  "triggers": [
    "click"
  ],
  "name": {
    "zh-CN": "显式记忆增改忘记与使用开关",
    "zh-TW": "明確記憶增改忘記與停用開關",
    "en": "Explicit Local Memory Edits and Forgetting"
  },
  "meaning": {
    "zh-CN": "明确演示本地记忆的新增、修改、忘记和关闭使用，展示记忆变化如何出现在回复中，不调用模型。",
    "zh-TW": "明確示範本機記憶的新增、修改、忘記和關閉使用，展示記憶變化如何出現在回覆中，不呼叫模型。",
    "en": "Explicitly add, edit, forget or disable local memories and show their effect on local replies, without any model service."
  },
  "use": {
    "zh-CN": "用于显式记忆增改忘记与使用开关的本地交互工程。S012上下文用量；此项可编辑忘记、禁用使用的真实本地记忆数据。",
    "zh-TW": "用於明確記憶增改忘記與停用開關的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for explicit local memory edits and forgetting. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "initialMemories": [],
    "suggestions": [
      "I prefer morning meetings"
    ]
  },
  "export": "Daily05MemoryDemo"
},
{
  "pack": "kokonut",
  "slug": "ai-message-queue",
  "id": "K029",
  "component": "AIMessageQueue",
  "path": "components/kokonutui/ai-message-queue.tsx",
  "taxonomy": [
    "pages",
    "apps"
  ],
  "triggers": [
    "drag",
    "click"
  ],
  "name": {
    "zh-CN": "可重排编辑和抢先发送的消息队列",
    "zh-TW": "可重排編輯和搶先傳送的訊息佇列",
    "en": "Reorderable Editable Interrupting Message Queue"
  },
  "meaning": {
    "zh-CN": "运行中对后续消息排队、键盘重排、编辑、删除或抢先发送打断；回复为固定本地回调。",
    "zh-TW": "執行中對後續訊息排隊、鍵盤重排、編輯、刪除或搶先傳送中斷；回覆為固定本機回呼。",
    "en": "Queue, keyboard-reorder, edit, remove or interrupt an in-flight local response with send-now; replies come from a fixed local callback."
  },
  "use": {
    "zh-CN": "用于可重排编辑和抢先发送的消息队列的本地交互工程。A001决策收拢；此项运行中排队、重排、编辑和send-now打断。",
    "zh-TW": "用於可重排編輯和搶先傳送的訊息佇列的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for reorderable editable interrupting message queue. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "stepMs": 700,
    "initialQueue": [
      "Add local tests",
      "Keep local labels"
    ]
  },
  "export": "Daily05QueueDemo"
},
{
  "pack": "kokonut",
  "slug": "ai-redact",
  "id": "K030",
  "component": "AIRedact",
  "path": "components/kokonutui/ai-redact.tsx",
  "taxonomy": [
    "forms",
    "fields"
  ],
  "triggers": [
    "click"
  ],
  "name": {
    "zh-CN": "本地敏感信息占位传递与还原",
    "zh-TW": "本機敏感資訊占位傳遞與還原",
    "en": "Local Token Redaction and Reply Restoration"
  },
  "meaning": {
    "zh-CN": "发送前将本地识别的敏感段替换为占位token，展示仅占位内容传入本地回复函数，再按开关还原。",
    "zh-TW": "傳送前將本機辨識的敏感段替換為占位token，展示僅占位內容傳入本機回覆函式，再按開關還原。",
    "en": "Replace locally detected sensitive spans with placeholder tokens before passing only masked text to a local callback, then optionally restore the reply."
  },
  "use": {
    "zh-CN": "用于本地敏感信息占位传递与还原的本地交互工程。D013单字段遮蔽；此项真实token化、逐类敏感信息及本地回复还原。",
    "zh-TW": "用於本機敏感資訊占位傳遞與還原的本機互動工程；保留真實操作與可核實輸出。",
    "en": "Use for local token redaction and reply restoration. The complete local project includes the real controls and data flow described above."
  },
  "parameters": {
    "defaultValue": "Contact Local Guest at local@example.test.",
    "names": [
      "Local Guest"
    ]
  },
  "export": "Daily05RedactDemo"
}
]
export const kokonutSettings = Object.fromEntries(kokonutSamples.map(sample=>[sample.slug,sample.parameters]))
