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
  },
  {
    "pack": "kokonut",
    "slug": "activity-terrain",
    "id": "K031",
    "component": "ActivityTerrain",
    "path": "components/kokonutui/activity-terrain.tsx",
    "taxonomy": [
      "data",
      "charts"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "活动地形与平面热图切换",
      "zh-TW": "活動地形與平面熱圖切換",
      "en": "Activity Terrain and Flat Heatmap"
    },
    "meaning": {
      "zh-CN": "拖转立体日历柱阵，切换平面热图并查看每日计数。",
      "zh-TW": "拖轉立體日曆柱陣，切換平面熱圖並查看每日計數。",
      "en": "Rotate a calendar terrain, switch to a flat heatmap and inspect daily counts."
    },
    "use": {
      "zh-CN": "用于活动地形与平面热图切换的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於活動地形與平面熱圖切換的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for activity terrain and flat heatmap. Data and actions remain local without service calls."
    },
    "parameters": {
      "data": [
        0,
        7,
        1,
        8,
        2,
        9,
        3,
        11,
        5,
        12,
        6,
        0,
        7,
        1,
        9,
        3,
        10,
        4,
        11,
        5,
        12,
        7,
        1,
        8,
        2,
        9,
        3,
        10,
        5,
        12,
        6,
        0,
        7,
        1,
        8,
        3,
        10,
        4,
        11,
        5,
        12,
        6,
        1,
        8,
        2,
        9,
        3,
        10,
        4,
        12,
        6,
        0,
        7,
        1,
        8,
        2,
        10,
        4,
        11,
        5,
        12,
        6,
        0,
        8,
        2,
        9,
        3,
        10,
        4,
        11,
        6,
        0,
        7,
        1,
        8,
        2,
        9,
        4,
        11,
        5,
        12,
        6,
        0,
        7
      ],
      "endDate": "2026-11-06",
      "title": "Local activity"
    },
    "export": "Daily06ActivityTerrainDemo"
  },
  {
    "pack": "kokonut",
    "slug": "apple-activity-card",
    "id": "K032",
    "component": "AppleActivityCard",
    "path": "components/kokonutui/apple-activity-card.tsx",
    "taxonomy": [
      "data",
      "metrics"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "叠圈目标超额与环形明细",
      "zh-TW": "疊圈目標超額與環形明細",
      "en": "Over-goal Activity Rings"
    },
    "meaning": {
      "zh-CN": "分层圆环显示不同目标完成度与超额圈数，选择环查看对应明细。",
      "zh-TW": "分層圓環顯示不同目標完成度與超額圈數，選擇環查看對應明細。",
      "en": "Layered rings expose individual goals and extra laps, with ring-specific detail."
    },
    "use": {
      "zh-CN": "用于叠圈目标超额与环形明细的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於疊圈目標超額與環形明細的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for over-goal activity rings. Data and actions remain local without service calls."
    },
    "parameters": {
      "title": "Local goals",
      "activities": [
        {
          "label": "MOVE",
          "color": "#f43f5e",
          "colorEnd": "#fb7185",
          "size": 200,
          "current": 90,
          "target": 120,
          "unit": "MIN"
        },
        {
          "label": "READ",
          "color": "#22c55e",
          "colorEnd": "#86efac",
          "size": 155,
          "current": 40,
          "target": 30,
          "unit": "MIN"
        }
      ]
    },
    "export": "Daily06AppleActivityCardDemo"
  },
  {
    "pack": "kokonut",
    "slug": "metric-card",
    "id": "K033",
    "component": "MetricCard",
    "path": "components/kokonutui/metric-card.tsx",
    "taxonomy": [
      "data",
      "charts"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "周期对比曲线与拖选区间",
      "zh-TW": "週期對比曲線與拖選區間",
      "en": "Period Comparison and Brush Range"
    },
    "meaning": {
      "zh-CN": "切换统计周期与分项，曲线重采样变形，拖选日期区间比较总量。",
      "zh-TW": "切換統計週期與分項，曲線重採樣變形，拖選日期區間比較總量。",
      "en": "Resampled lines morph between periods and segments; brush a date range to compare totals."
    },
    "use": {
      "zh-CN": "用于周期对比曲线与拖选区间的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於週期對比曲線與拖選區間的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for period comparison and brush range. Data and actions remain local without service calls."
    },
    "parameters": {
      "label": "Local volume",
      "segments": [
        "Plans",
        "Usage"
      ],
      "periods": [
        7,
        14,
        30
      ],
      "defaultPeriod": 14,
      "format": "number",
      "data": [
        {
          "date": "2026-09-01",
          "parts": [
            20,
            12
          ]
        },
        {
          "date": "2026-09-02",
          "parts": [
            27,
            15
          ]
        },
        {
          "date": "2026-09-03",
          "parts": [
            34,
            18
          ]
        },
        {
          "date": "2026-09-04",
          "parts": [
            41,
            21
          ]
        },
        {
          "date": "2026-09-05",
          "parts": [
            48,
            24
          ]
        },
        {
          "date": "2026-09-06",
          "parts": [
            55,
            27
          ]
        },
        {
          "date": "2026-09-07",
          "parts": [
            62,
            30
          ]
        },
        {
          "date": "2026-09-08",
          "parts": [
            69,
            33
          ]
        },
        {
          "date": "2026-09-09",
          "parts": [
            26,
            36
          ]
        },
        {
          "date": "2026-09-10",
          "parts": [
            33,
            14
          ]
        },
        {
          "date": "2026-09-11",
          "parts": [
            40,
            17
          ]
        },
        {
          "date": "2026-09-12",
          "parts": [
            47,
            20
          ]
        },
        {
          "date": "2026-09-13",
          "parts": [
            54,
            23
          ]
        },
        {
          "date": "2026-09-14",
          "parts": [
            61,
            26
          ]
        },
        {
          "date": "2026-09-15",
          "parts": [
            68,
            29
          ]
        },
        {
          "date": "2026-09-16",
          "parts": [
            25,
            32
          ]
        },
        {
          "date": "2026-09-17",
          "parts": [
            32,
            35
          ]
        },
        {
          "date": "2026-09-18",
          "parts": [
            39,
            13
          ]
        },
        {
          "date": "2026-09-19",
          "parts": [
            46,
            16
          ]
        },
        {
          "date": "2026-09-20",
          "parts": [
            53,
            19
          ]
        },
        {
          "date": "2026-09-21",
          "parts": [
            60,
            22
          ]
        },
        {
          "date": "2026-09-22",
          "parts": [
            67,
            25
          ]
        },
        {
          "date": "2026-09-23",
          "parts": [
            24,
            28
          ]
        },
        {
          "date": "2026-09-24",
          "parts": [
            31,
            31
          ]
        },
        {
          "date": "2026-09-25",
          "parts": [
            38,
            34
          ]
        },
        {
          "date": "2026-09-26",
          "parts": [
            45,
            12
          ]
        },
        {
          "date": "2026-09-27",
          "parts": [
            52,
            15
          ]
        },
        {
          "date": "2026-09-28",
          "parts": [
            59,
            18
          ]
        },
        {
          "date": "2026-09-29",
          "parts": [
            66,
            21
          ]
        },
        {
          "date": "2026-09-30",
          "parts": [
            23,
            24
          ]
        },
        {
          "date": "2026-10-01",
          "parts": [
            30,
            27
          ]
        },
        {
          "date": "2026-10-02",
          "parts": [
            37,
            30
          ]
        },
        {
          "date": "2026-10-03",
          "parts": [
            44,
            33
          ]
        },
        {
          "date": "2026-10-04",
          "parts": [
            51,
            36
          ]
        },
        {
          "date": "2026-10-05",
          "parts": [
            58,
            14
          ]
        },
        {
          "date": "2026-10-06",
          "parts": [
            65,
            17
          ]
        },
        {
          "date": "2026-10-07",
          "parts": [
            22,
            20
          ]
        },
        {
          "date": "2026-10-08",
          "parts": [
            29,
            23
          ]
        },
        {
          "date": "2026-10-09",
          "parts": [
            36,
            26
          ]
        },
        {
          "date": "2026-10-10",
          "parts": [
            43,
            29
          ]
        },
        {
          "date": "2026-10-11",
          "parts": [
            50,
            32
          ]
        },
        {
          "date": "2026-10-12",
          "parts": [
            57,
            35
          ]
        },
        {
          "date": "2026-10-13",
          "parts": [
            64,
            13
          ]
        },
        {
          "date": "2026-10-14",
          "parts": [
            21,
            16
          ]
        },
        {
          "date": "2026-10-15",
          "parts": [
            28,
            19
          ]
        },
        {
          "date": "2026-10-16",
          "parts": [
            35,
            22
          ]
        },
        {
          "date": "2026-10-17",
          "parts": [
            42,
            25
          ]
        },
        {
          "date": "2026-10-18",
          "parts": [
            49,
            28
          ]
        },
        {
          "date": "2026-10-19",
          "parts": [
            56,
            31
          ]
        },
        {
          "date": "2026-10-20",
          "parts": [
            63,
            34
          ]
        },
        {
          "date": "2026-10-21",
          "parts": [
            20,
            12
          ]
        },
        {
          "date": "2026-10-22",
          "parts": [
            27,
            15
          ]
        },
        {
          "date": "2026-10-23",
          "parts": [
            34,
            18
          ]
        },
        {
          "date": "2026-10-24",
          "parts": [
            41,
            21
          ]
        },
        {
          "date": "2026-10-25",
          "parts": [
            48,
            24
          ]
        },
        {
          "date": "2026-10-26",
          "parts": [
            55,
            27
          ]
        },
        {
          "date": "2026-10-27",
          "parts": [
            62,
            30
          ]
        },
        {
          "date": "2026-10-28",
          "parts": [
            69,
            33
          ]
        },
        {
          "date": "2026-10-29",
          "parts": [
            26,
            36
          ]
        },
        {
          "date": "2026-10-30",
          "parts": [
            33,
            14
          ]
        }
      ],
      "events": [
        {
          "date": "2026-10-15",
          "label": "Local launch"
        }
      ]
    },
    "export": "Daily06MetricCardDemo"
  },
  {
    "pack": "kokonut",
    "slug": "uptime-card",
    "id": "K034",
    "component": "UptimeCard",
    "path": "components/kokonutui/uptime-card.tsx",
    "taxonomy": [
      "data",
      "charts"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "服务日历与故障时间线",
      "zh-TW": "服務日曆與故障時間線",
      "en": "Service Uptime Incident Timeline"
    },
    "meaning": {
      "zh-CN": "选择服务故障日期，展开故障分钟数和按时间排列的处理记录。",
      "zh-TW": "選擇服務故障日期，展開故障分鐘數和按時間排列的處理紀錄。",
      "en": "Select an incident day to expand its downtime and chronological update trail."
    },
    "use": {
      "zh-CN": "用于服务日历与故障时间线的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於服務日曆與故障時間線的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for service uptime incident timeline. Data and actions remain local without service calls."
    },
    "parameters": {
      "title": "Local service uptime",
      "days": 30,
      "endDate": "2026-11-06",
      "services": [
        {
          "name": "Local API",
          "incidents": {
            "22": {
              "title": "Local latency incident",
              "status": "degraded",
              "minutes": 18,
              "updates": [
                {
                  "time": "10:00",
                  "label": "Investigating"
                },
                {
                  "time": "10:18",
                  "label": "Resolved"
                }
              ]
            }
          }
        },
        {
          "name": "Local storage",
          "incidents": {
            "25": {
              "title": "Local maintenance",
              "status": "down",
              "minutes": 7,
              "updates": [
                {
                  "time": "14:00",
                  "label": "Maintenance"
                },
                {
                  "time": "14:07",
                  "label": "Restored"
                }
              ]
            }
          }
        }
      ]
    },
    "export": "Daily06UptimeCardDemo"
  },
  {
    "pack": "kokonut",
    "slug": "liquid-gauge",
    "id": "K035",
    "component": "LiquidGauge",
    "path": "components/kokonutui/liquid-gauge.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "可拖液位与危险水位反馈",
      "zh-TW": "可拖液位與危險水位回饋",
      "en": "Draggable Liquid Capacity Gauge"
    },
    "meaning": {
      "zh-CN": "拖动液面或使用键盘改变容量，液体波纹与阈值警色同步变化。",
      "zh-TW": "拖動液面或使用鍵盤改變容量，液體波紋與閾值警色同步變化。",
      "en": "Drag or key-adjust capacity while the liquid surface and threshold warning respond."
    },
    "use": {
      "zh-CN": "用于可拖液位与危险水位反馈的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於可拖液位與危險水位回饋的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for draggable liquid capacity gauge. Data and actions remain local without service calls."
    },
    "parameters": {
      "defaultValue": 35,
      "label": "Local tank",
      "total": 100,
      "unit": "L",
      "warnAt": 80
    },
    "export": "Daily06LiquidGaugeDemo"
  },
  {
    "pack": "kokonut",
    "slug": "status-island",
    "id": "K036",
    "component": "StatusIsland",
    "path": "components/kokonutui/status-island.tsx",
    "taxonomy": [
      "overlays",
      "feedback"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "任务岛展开与完成回执",
      "zh-TW": "任務島展開與完成回執",
      "en": "Expandable Task Island"
    },
    "meaning": {
      "zh-CN": "任务摘要胶囊展开为任务列表，进度与完成回执在同一几何容器内交接。",
      "zh-TW": "任務摘要膠囊展開為任務清單，進度與完成回執在同一幾何容器內交接。",
      "en": "A task-summary pill expands into a list, handing progress and completion between shared surfaces."
    },
    "use": {
      "zh-CN": "用于任务岛展开与完成回执的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於任務島展開與完成回執的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for expandable task island. Data and actions remain local without service calls."
    },
    "parameters": {
      "dismissAfter": 0
    },
    "export": "Daily06StatusIslandDemo"
  },
  {
    "pack": "kokonut",
    "slug": "scroll-index",
    "id": "K037",
    "component": "ScrollIndex",
    "path": "components/kokonutui/scroll-index.tsx",
    "taxonomy": [
      "navigation",
      "menus"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "段落索引刻度与滚动定位",
      "zh-TW": "段落索引刻度與捲動定位",
      "en": "Article Tick Index and Scroll Position"
    },
    "meaning": {
      "zh-CN": "段落标题映射到侧边刻度，点击刻度定位内容，滚动时跟踪当前段落。",
      "zh-TW": "段落標題映射到側邊刻度，點擊刻度定位內容，捲動時追蹤目前段落。",
      "en": "Heading ticks navigate a scrollable article and track the current section."
    },
    "use": {
      "zh-CN": "用于段落索引刻度与滚动定位的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於段落索引刻度與捲動定位的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for article tick index and scroll position. Data and actions remain local without service calls."
    },
    "parameters": {
      "scroller": "self",
      "selector": "h2"
    },
    "export": "Daily06ScrollIndexDemo"
  },
  {
    "pack": "kokonut",
    "slug": "contact-sheet",
    "id": "K038",
    "component": "ContactSheet",
    "path": "components/kokonutui/contact-sheet.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "胶片接触印样标记与放大镜",
      "zh-TW": "膠片接觸印樣標記與放大鏡",
      "en": "Contact Sheet Picks and Loupe"
    },
    "meaning": {
      "zh-CN": "胶片条支持选片、排除与放大镜检查，导出选择的帧编号而非下载素材。",
      "zh-TW": "膠片條支援選片、排除與放大鏡檢查，匯出選取的影格編號而非下載素材。",
      "en": "Mark film frames, reject takes and inspect with a loupe; export selected frame numbers locally."
    },
    "use": {
      "zh-CN": "用于胶片接触印样标记与放大镜的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於膠片接觸印樣標記與放大鏡的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for contact sheet picks and loupe. Data and actions remain local without service calls."
    },
    "parameters": {
      "title": "Local contact sheet",
      "perStrip": 3,
      "firstFrame": 1,
      "frames": [
        {
          "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22400%22%20viewBox%3D%220%200%20600%20400%22%3E%3Crect%20width%3D%22600%22%20height%3D%22400%22%20fill%3D%22%23fda4af%22%2F%3E%3Ccircle%20cx%3D%22110%22%20cy%3D%22140%22%20r%3D%2285%22%20fill%3D%22%23fff%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M0%20400L190%20160L390%20300L600%20100V400Z%22%20fill%3D%22%23172554%22%20opacity%3D%22.65%22%2F%3E%3Ctext%20x%3D%2224%22%20y%3D%22370%22%20fill%3D%22white%22%20font-size%3D%2230%22%3ELOCAL%20FRAME%201%3C%2Ftext%3E%3C%2Fsvg%3E",
          "alt": "Local frame 1"
        },
        {
          "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22400%22%20viewBox%3D%220%200%20600%20400%22%3E%3Crect%20width%3D%22600%22%20height%3D%22400%22%20fill%3D%22%23a5b4fc%22%2F%3E%3Ccircle%20cx%3D%22160%22%20cy%3D%22140%22%20r%3D%2285%22%20fill%3D%22%23fff%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M0%20400L190%20176L390%20300L600%20100V400Z%22%20fill%3D%22%23172554%22%20opacity%3D%22.65%22%2F%3E%3Ctext%20x%3D%2224%22%20y%3D%22370%22%20fill%3D%22white%22%20font-size%3D%2230%22%3ELOCAL%20FRAME%202%3C%2Ftext%3E%3C%2Fsvg%3E",
          "alt": "Local frame 2"
        },
        {
          "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22400%22%20viewBox%3D%220%200%20600%20400%22%3E%3Crect%20width%3D%22600%22%20height%3D%22400%22%20fill%3D%22%2367e8f9%22%2F%3E%3Ccircle%20cx%3D%22210%22%20cy%3D%22140%22%20r%3D%2285%22%20fill%3D%22%23fff%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M0%20400L190%20192L390%20300L600%20100V400Z%22%20fill%3D%22%23172554%22%20opacity%3D%22.65%22%2F%3E%3Ctext%20x%3D%2224%22%20y%3D%22370%22%20fill%3D%22white%22%20font-size%3D%2230%22%3ELOCAL%20FRAME%203%3C%2Ftext%3E%3C%2Fsvg%3E",
          "alt": "Local frame 3"
        },
        {
          "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22400%22%20viewBox%3D%220%200%20600%20400%22%3E%3Crect%20width%3D%22600%22%20height%3D%22400%22%20fill%3D%22%23fde68a%22%2F%3E%3Ccircle%20cx%3D%22260%22%20cy%3D%22140%22%20r%3D%2285%22%20fill%3D%22%23fff%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M0%20400L190%20208L390%20300L600%20100V400Z%22%20fill%3D%22%23172554%22%20opacity%3D%22.65%22%2F%3E%3Ctext%20x%3D%2224%22%20y%3D%22370%22%20fill%3D%22white%22%20font-size%3D%2230%22%3ELOCAL%20FRAME%204%3C%2Ftext%3E%3C%2Fsvg%3E",
          "alt": "Local frame 4"
        },
        {
          "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22400%22%20viewBox%3D%220%200%20600%20400%22%3E%3Crect%20width%3D%22600%22%20height%3D%22400%22%20fill%3D%22%2386efac%22%2F%3E%3Ccircle%20cx%3D%22310%22%20cy%3D%22140%22%20r%3D%2285%22%20fill%3D%22%23fff%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M0%20400L190%20224L390%20300L600%20100V400Z%22%20fill%3D%22%23172554%22%20opacity%3D%22.65%22%2F%3E%3Ctext%20x%3D%2224%22%20y%3D%22370%22%20fill%3D%22white%22%20font-size%3D%2230%22%3ELOCAL%20FRAME%205%3C%2Ftext%3E%3C%2Fsvg%3E",
          "alt": "Local frame 5"
        },
        {
          "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22400%22%20viewBox%3D%220%200%20600%20400%22%3E%3Crect%20width%3D%22600%22%20height%3D%22400%22%20fill%3D%22%23c4b5fd%22%2F%3E%3Ccircle%20cx%3D%22360%22%20cy%3D%22140%22%20r%3D%2285%22%20fill%3D%22%23fff%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M0%20400L190%20240L390%20300L600%20100V400Z%22%20fill%3D%22%23172554%22%20opacity%3D%22.65%22%2F%3E%3Ctext%20x%3D%2224%22%20y%3D%22370%22%20fill%3D%22white%22%20font-size%3D%2230%22%3ELOCAL%20FRAME%206%3C%2Ftext%3E%3C%2Fsvg%3E",
          "alt": "Local frame 6"
        }
      ],
      "defaultMarks": {}
    },
    "export": "Daily06ContactSheetDemo"
  },
  {
    "pack": "kokonut",
    "slug": "lightbox-grid",
    "id": "K039",
    "component": "LightboxGrid",
    "path": "components/kokonutui/lightbox-grid.tsx",
    "taxonomy": [
      "media",
      "images"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "图片网格共享几何与拖拽退场",
      "zh-TW": "圖片網格共享幾何與拖曳退場",
      "en": "Shared-geometry Drag-dismiss Lightbox"
    },
    "meaning": {
      "zh-CN": "缩略图沿原位置展开为灯箱，支持相邻图片导航与拖动关闭后回归原格。",
      "zh-TW": "縮圖沿原位置展開為燈箱，支援相鄰圖片導覽與拖動關閉後回歸原格。",
      "en": "Thumbnails expand from their exact grid geometry; navigate images and drag-dismiss back to the originating tile."
    },
    "use": {
      "zh-CN": "用于图片网格共享几何与拖拽退场的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於圖片網格共享幾何與拖曳退場的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for shared-geometry drag-dismiss lightbox. Data and actions remain local without service calls."
    },
    "parameters": {
      "images": [
        {
          "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22400%22%20viewBox%3D%220%200%20600%20400%22%3E%3Crect%20width%3D%22600%22%20height%3D%22400%22%20fill%3D%22%23fda4af%22%2F%3E%3Ccircle%20cx%3D%22110%22%20cy%3D%22140%22%20r%3D%2285%22%20fill%3D%22%23fff%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M0%20400L190%20160L390%20300L600%20100V400Z%22%20fill%3D%22%23172554%22%20opacity%3D%22.65%22%2F%3E%3Ctext%20x%3D%2224%22%20y%3D%22370%22%20fill%3D%22white%22%20font-size%3D%2230%22%3ELOCAL%20FRAME%201%3C%2Ftext%3E%3C%2Fsvg%3E",
          "alt": "Local image 1",
          "width": 600,
          "height": 400,
          "caption": "Local geometry study 1"
        },
        {
          "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22400%22%20viewBox%3D%220%200%20600%20400%22%3E%3Crect%20width%3D%22600%22%20height%3D%22400%22%20fill%3D%22%23a5b4fc%22%2F%3E%3Ccircle%20cx%3D%22160%22%20cy%3D%22140%22%20r%3D%2285%22%20fill%3D%22%23fff%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M0%20400L190%20176L390%20300L600%20100V400Z%22%20fill%3D%22%23172554%22%20opacity%3D%22.65%22%2F%3E%3Ctext%20x%3D%2224%22%20y%3D%22370%22%20fill%3D%22white%22%20font-size%3D%2230%22%3ELOCAL%20FRAME%202%3C%2Ftext%3E%3C%2Fsvg%3E",
          "alt": "Local image 2",
          "width": 600,
          "height": 400,
          "caption": "Local geometry study 2"
        },
        {
          "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22400%22%20viewBox%3D%220%200%20600%20400%22%3E%3Crect%20width%3D%22600%22%20height%3D%22400%22%20fill%3D%22%2367e8f9%22%2F%3E%3Ccircle%20cx%3D%22210%22%20cy%3D%22140%22%20r%3D%2285%22%20fill%3D%22%23fff%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M0%20400L190%20192L390%20300L600%20100V400Z%22%20fill%3D%22%23172554%22%20opacity%3D%22.65%22%2F%3E%3Ctext%20x%3D%2224%22%20y%3D%22370%22%20fill%3D%22white%22%20font-size%3D%2230%22%3ELOCAL%20FRAME%203%3C%2Ftext%3E%3C%2Fsvg%3E",
          "alt": "Local image 3",
          "width": 600,
          "height": 400,
          "caption": "Local geometry study 3"
        },
        {
          "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22400%22%20viewBox%3D%220%200%20600%20400%22%3E%3Crect%20width%3D%22600%22%20height%3D%22400%22%20fill%3D%22%23fde68a%22%2F%3E%3Ccircle%20cx%3D%22260%22%20cy%3D%22140%22%20r%3D%2285%22%20fill%3D%22%23fff%22%20opacity%3D%22.6%22%2F%3E%3Cpath%20d%3D%22M0%20400L190%20208L390%20300L600%20100V400Z%22%20fill%3D%22%23172554%22%20opacity%3D%22.65%22%2F%3E%3Ctext%20x%3D%2224%22%20y%3D%22370%22%20fill%3D%22white%22%20font-size%3D%2230%22%3ELOCAL%20FRAME%204%3C%2Ftext%3E%3C%2Fsvg%3E",
          "alt": "Local image 4",
          "width": 600,
          "height": 400,
          "caption": "Local geometry study 4"
        }
      ]
    },
    "export": "Daily06LightboxGridDemo"
  },
  {
    "pack": "kokonut",
    "slug": "page-flip",
    "id": "K040",
    "component": "PageFlip",
    "path": "components/kokonutui/page-flip.tsx",
    "taxonomy": [
      "media",
      "transitions"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "可抓纸角的卷页翻书",
      "zh-TW": "可抓紙角的捲頁翻書",
      "en": "Corner-grab Curling Page Book"
    },
    "meaning": {
      "zh-CN": "抓住书页边角卷曲翻页，纸张正反与阴影联动，保留前后页键盘操作。",
      "zh-TW": "抓住書頁邊角捲曲翻頁，紙張正反與陰影連動，保留前後頁鍵盤操作。",
      "en": "Grab page corners to curl a two-sided sheet with coordinated shading and keyboard page navigation."
    },
    "use": {
      "zh-CN": "用于可抓纸角的卷页翻书的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於可抓紙角的捲頁翻書的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for corner-grab curling page book. Data and actions remain local without service calls."
    },
    "parameters": {},
    "export": "Daily06PageFlipDemo"
  },
  {
    "pack": "kokonut",
    "slug": "tear-button",
    "id": "K041",
    "component": "TearButton",
    "path": "components/kokonutui/tear-button.tsx",
    "taxonomy": [
      "actions",
      "buttons"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "沿齿孔撕下的确认票据",
      "zh-TW": "沿齒孔撕下的確認票據",
      "en": "Perforated Tear-off Confirmation"
    },
    "meaning": {
      "zh-CN": "拖曳纸质票根沿齿孔撕开才确认操作，短拖松手会弹回，结果仅保存在本地。",
      "zh-TW": "拖曳紙質票根沿齒孔撕開才確認操作，短拖放手會彈回，結果僅儲存在本機。",
      "en": "Drag a perforated stub until it tears to confirm; an early release springs back and the result remains local."
    },
    "use": {
      "zh-CN": "用于沿齿孔撕下的确认票据的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於沿齒孔撕下的確認票據的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for perforated tear-off confirmation. Data and actions remain local without service calls."
    },
    "parameters": {
      "label": "Archive local draft",
      "confirmedLabel": "Local draft archived",
      "resetAfter": 0
    },
    "export": "Daily06TearButtonDemo"
  },
  {
    "pack": "kokonut",
    "slug": "hold-button",
    "id": "K042",
    "component": "HoldButton",
    "path": "components/kokonutui/hold-button.tsx",
    "taxonomy": [
      "actions",
      "buttons"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "可取消长按确认进度",
      "zh-TW": "可取消長按確認進度",
      "en": "Cancellable Hold-to-confirm Progress"
    },
    "meaning": {
      "zh-CN": "持续按住按钮填满进度才确认，提前松开取消，支持键盘持续按压。",
      "zh-TW": "持續按住按鈕填滿進度才確認，提前放開取消，支援鍵盤持續按壓。",
      "en": "Hold to fill a confirmation track; early release cancels, with real held-key support."
    },
    "use": {
      "zh-CN": "用于可取消长按确认进度的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於可取消長按確認進度的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for cancellable hold-to-confirm progress. Data and actions remain local without service calls."
    },
    "parameters": {
      "holdDuration": 900,
      "resetAfter": 0,
      "completeLabel": "Confirmed locally"
    },
    "export": "Daily06HoldButtonDemo"
  },
  {
    "pack": "kokonut",
    "slug": "undo-button",
    "id": "K043",
    "component": "UndoButton",
    "path": "components/kokonutui/undo-button.tsx",
    "taxonomy": [
      "actions",
      "buttons"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "可撤销时限与最终提交",
      "zh-TW": "可復原時限與最終提交",
      "en": "Undo Window and Deferred Commit"
    },
    "meaning": {
      "zh-CN": "操作后显示倒计时撤销窗口，撤销恢复原状态，超时才提交本地操作。",
      "zh-TW": "操作後顯示倒數復原視窗，復原恢復原狀態，逾時才提交本機操作。",
      "en": "An action opens a timed undo window; undo restores the original state and expiry commits locally."
    },
    "use": {
      "zh-CN": "用于可撤销时限与最终提交的产品交互参考；数据与操作仅在本地，不连接真实服务。 减少动态时不显示冻结倒计时，改为明确选择撤销或立即提交。",
      "zh-TW": "用於可復原時限與最終提交的產品互動參考；資料與操作僅在本機，不連接真實服務。 減少動態時不顯示凍結倒數，改為明確選擇復原或立即提交。",
      "en": "Use for undo window and deferred commit. Data and actions remain local without service calls. Reduced motion replaces the frozen countdown with explicit Undo and Commit now choices."
    },
    "parameters": {
      "label": "Archive draft",
      "doneLabel": "Draft archived",
      "duration": 2500,
      "resetAfter": null
    },
    "export": "Daily06UndoButtonDemo"
  },
  {
    "pack": "kokonut",
    "slug": "cart-button",
    "id": "K044",
    "component": "AddToCartButton",
    "path": "components/kokonutui/cart-button.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "原位展开购物数量步进器",
      "zh-TW": "原位展開購物數量步進器",
      "en": "In-place Cart Quantity Stepper"
    },
    "meaning": {
      "zh-CN": "加入按钮原位扩展为数量加减，长按连续步进，到达上限提示并保持加号位置稳定。",
      "zh-TW": "加入按鈕原位擴展為數量加減，長按連續步進，到達上限提示並保持加號位置穩定。",
      "en": "Add expands into a quantity stepper with held-repeat, upper-limit feedback and a stable plus-button position."
    },
    "use": {
      "zh-CN": "用于原位展开购物数量步进器的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於原位展開購物數量步進器的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for in-place cart quantity stepper. Data and actions remain local without service calls."
    },
    "parameters": {
      "name": "Local notebook",
      "max": 4
    },
    "export": "Daily06AddToCartButtonDemo"
  },
  {
    "pack": "kokonut",
    "slug": "command-button",
    "id": "K045",
    "component": "CommandButton",
    "path": "components/kokonutui/command-button.tsx",
    "taxonomy": [
      "actions",
      "buttons"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "真实快捷键与实体键帽联动",
      "zh-TW": "真實快速鍵與實體鍵帽連動",
      "en": "Live Shortcut and Physical Keycaps"
    },
    "meaning": {
      "zh-CN": "显示实体键帽的按钮响应实际快捷组合，逐键按下状态与点击操作同步。",
      "zh-TW": "顯示實體鍵帽的按鈕回應實際快速鍵組合，逐鍵按下狀態與點擊操作同步。",
      "en": "Physical keycaps sink as the real shortcut keys go down and invoke the same local action as clicking."
    },
    "use": {
      "zh-CN": "用于真实快捷键与实体键帽联动的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於真實快速鍵與實體鍵帽連動的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for live shortcut and physical keycaps. Data and actions remain local without service calls."
    },
    "parameters": {
      "shortcut": "alt+k",
      "global": true
    },
    "export": "Daily06CommandButtonDemo"
  },
  {
    "pack": "kokonut",
    "slug": "profile-dropdown",
    "id": "K046",
    "component": "ProfileDropdown",
    "path": "components/kokonutui/profile-dropdown.tsx",
    "taxonomy": [
      "navigation",
      "menus"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "多账户菜单与长按退出",
      "zh-TW": "多帳戶選單與長按登出",
      "en": "Account Switcher and Held Sign-out"
    },
    "meaning": {
      "zh-CN": "菜单内切换账户、状态和主题，子面板沿共享容器滑入，退出需持续按压确认。",
      "zh-TW": "選單內切換帳戶、狀態和佈景，子面板沿共用容器滑入，登出需持續按壓確認。",
      "en": "Switch accounts, status and theme in sliding subpanels; a held confirmation guards local sign-out."
    },
    "use": {
      "zh-CN": "用于多账户菜单与长按退出的产品交互参考；数据与操作仅在本地，不连接真实服务。 减少动态时使用等价原生账户、状态和主题控件；退出仍需真实长按。",
      "zh-TW": "用於多帳戶選單與長按登出的產品互動參考；資料與操作僅在本機，不連接真實服務。 減少動態時使用等價原生帳戶、狀態和佈景控制項；登出仍需真實長按。",
      "en": "Use for account switcher and held sign-out. Data and actions remain local without service calls. Reduced motion uses equivalent native account, status and theme controls; sign-out still needs a real full-duration hold."
    },
    "parameters": {
      "accounts": [
        {
          "id": "personal",
          "name": "Local Guest",
          "email": "guest@example.test",
          "plan": "Demo"
        },
        {
          "id": "team",
          "name": "Local Team",
          "email": "team@example.test",
          "plan": "Demo"
        }
      ],
      "holdDuration": 900
    },
    "export": "Daily06ProfileDropdownDemo"
  },
  {
    "pack": "kokonut",
    "slug": "ai-inline-edit",
    "id": "K047",
    "component": "AIInlineEdit",
    "path": "components/kokonutui/ai-inline-edit.tsx",
    "taxonomy": [
      "text",
      "reading"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "选中文字的行内改写与接受",
      "zh-TW": "選取文字的行內改寫與接受",
      "en": "Selection-bound Inline Rewrite"
    },
    "meaning": {
      "zh-CN": "选择段落文字后输入修改指令，展示逐段差异并接受或拒绝本地固定改写。",
      "zh-TW": "選取段落文字後輸入修改指令，展示逐段差異並接受或拒絕本機固定改寫。",
      "en": "Select paragraph text, supply an instruction, then accept or reject a local deterministic rewrite in place."
    },
    "use": {
      "zh-CN": "用于选中文字的行内改写与接受的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於選取文字的行內改寫與接受的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for selection-bound inline rewrite. Data and actions remain local without service calls."
    },
    "parameters": {
      "title": "Local editing note",
      "paragraphs": [
        "Clear writing begins with a useful sentence. Select a phrase and revise it locally.",
        "This demo never calls a model or sends your text anywhere."
      ]
    },
    "export": "Daily06AIInlineEditDemo"
  },
  {
    "pack": "kokonut",
    "slug": "ai-model-selector",
    "id": "K048",
    "component": "AIModelSelector",
    "path": "components/kokonutui/ai-model-selector.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "按能力联动的模型与推理档位",
      "zh-TW": "按能力連動的模型與推理檔位",
      "en": "Model-dependent Reasoning Effort Selector"
    },
    "meaning": {
      "zh-CN": "选择本地演示模型后，推理档位按可用能力重排，键盘或拖动改变档位。",
      "zh-TW": "選擇本機示範模型後，推理檔位按可用能力重排，鍵盤或拖曳改變檔位。",
      "en": "A local model choice changes the available reasoning steps; choose effort by keyboard or dragging."
    },
    "use": {
      "zh-CN": "用于按能力联动的模型与推理档位的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於按能力連動的模型與推理檔位的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for model-dependent reasoning effort selector. Data and actions remain local without service calls."
    },
    "parameters": {
      "models": [
        {
          "id": "fast",
          "name": "Local Fast",
          "description": "Local selection only",
          "efforts": [
            {
              "id": "low",
              "label": "Low"
            },
            {
              "id": "medium",
              "label": "Medium"
            }
          ],
          "defaultEffort": "low"
        },
        {
          "id": "deep",
          "name": "Local Deep",
          "description": "No model request",
          "efforts": [
            {
              "id": "medium",
              "label": "Medium"
            },
            {
              "id": "high",
              "label": "High"
            },
            {
              "id": "max",
              "label": "Max"
            }
          ],
          "defaultEffort": "high"
        }
      ]
    },
    "export": "Daily06AIModelSelectorDemo"
  },
  {
    "pack": "kokonut",
    "slug": "ai-tool-approval",
    "id": "K049",
    "component": "AIToolApproval",
    "path": "components/kokonutui/ai-tool-approval.tsx",
    "taxonomy": [
      "forms",
      "submission"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "工具调用审批与拒绝状态",
      "zh-TW": "工具呼叫審批與拒絕狀態",
      "en": "Tool-call Approval and Denial"
    },
    "meaning": {
      "zh-CN": "查看本地工具参数并批准或拒绝调用，状态从待批准转为可见结果，不执行真实命令。",
      "zh-TW": "查看本機工具參數並批准或拒絕呼叫，狀態從待批准轉為可見結果，不執行真實命令。",
      "en": "Inspect local tool arguments, allow or deny, and reveal the result state without executing commands."
    },
    "use": {
      "zh-CN": "用于工具调用审批与拒绝状态的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於工具呼叫審批與拒絕狀態的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for tool-call approval and denial. Data and actions remain local without service calls."
    },
    "parameters": {},
    "export": "Daily06AIToolApprovalDemo"
  },
  {
    "pack": "kokonut",
    "slug": "ai-autocomplete",
    "id": "K050",
    "component": "AIAutocomplete",
    "path": "components/kokonutui/ai-autocomplete.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "光标尾部幽灵续写与逐词接受",
      "zh-TW": "游標尾端幽靈續寫與逐詞接受",
      "en": "Caret-tail Ghost Completion"
    },
    "meaning": {
      "zh-CN": "停止输入后在光标尾部显示本地续写，Tab接受整段，右箭头接受一词，Escape拒绝。",
      "zh-TW": "停止輸入後在游標尾端顯示本機續寫，Tab接受整段，右箭頭接受一詞，Escape拒絕。",
      "en": "After typing pauses, a local ghost completion follows the caret; Tab accepts all, Right one word and Escape rejects."
    },
    "use": {
      "zh-CN": "用于光标尾部幽灵续写与逐词接受的产品交互参考；数据与操作仅在本地，不连接真实服务。",
      "zh-TW": "用於游標尾端幽靈續寫與逐詞接受的產品互動參考；資料與操作僅在本機，不連接真實服務。",
      "en": "Use for caret-tail ghost completion. Data and actions remain local without service calls."
    },
    "parameters": {
      "label": "Local writing",
      "delay": 250,
      "placeholder": "Type a local sentence…"
    },
    "export": "Daily06AIAutocompleteDemo"
  },
{
  "pack": "kokonut",
  "slug": "action-search-bar",
  "id": "K051",
  "component": "ActionSearchBar",
  "path": "components/kokonutui/action-search-bar.tsx",
  "taxonomy": [
    "navigation",
    "menus"
  ],
  "triggers": [
    "click"
  ],
  "name": {
    "zh-CN": "嵌套命令页与模糊搜索",
    "zh-TW": "巢狀命令頁與模糊搜尋",
    "en": "Nested Fuzzy Command Pages"
  },
  "meaning": {
    "zh-CN": "模糊匹配命令的隐藏关键词，进入嵌套页面再返回，并记录本地最近操作。",
    "zh-TW": "模糊比對命令的隱藏關鍵字，進入巢狀頁面再返回，並記錄本機最近操作。",
    "en": "Fuzzy-match hidden keywords, enter nested command pages, go back and retain recent local actions."
  },
  "use": {
    "zh-CN": "用于多级命令入口，不同于普通网址或图标搜索。",
    "zh-TW": "用於多層命令入口，不同於一般網址或圖示搜尋。",
    "en": "Use for nested command navigation, distinct from ordinary URL or favicon search."
  },
  "parameters": {
    "items": [
      {
        "id": "files",
        "label": "Local files",
        "children": [
          {
            "id": "draft",
            "label": "Open local draft",
            "keywords": [
              "document",
              "note"
            ]
          },
          {
            "id": "archive",
            "label": "Archive local draft"
          }
        ]
      },
      {
        "id": "theme",
        "label": "Local appearance",
        "keywords": [
          "theme"
        ]
      }
    ],
    "label": "Local command palette",
    "placeholder": "Find local commands",
    "shortcut": false
  },
  "export": "Daily07ActionSearchBarDemo"
},
{
  "pack": "kokonut",
  "slug": "bell-button",
  "id": "K052",
  "component": "BellButton",
  "path": "components/kokonutui/bell-button.tsx",
  "taxonomy": [
    "actions",
    "buttons"
  ],
  "triggers": [
    "click"
  ],
  "name": {
    "zh-CN": "铃锤回弹与订阅人数重排",
    "zh-TW": "鈴錘回彈與訂閱人數重排",
    "en": "Clapper Subscription Counter"
  },
  "meaning": {
    "zh-CN": "切换订阅时铃身和铃锤独立摆动，人数位数在固定位置滚动变化。",
    "zh-TW": "切換訂閱時鈴身和鈴錘獨立擺動，人數位數在固定位置滾動變化。",
    "en": "Toggle a subscription with separate bell/clapper motion and rolling subscriber digits."
  },
  "use": {
    "zh-CN": "用于本地关注状态演示，不请求系统通知权限。",
    "zh-TW": "用於本機關注狀態示範，不要求系統通知權限。",
    "en": "Use for a local follow state without requesting notification permission."
  },
  "parameters": {
    "count": 128,
    "label": "Follow locally",
    "subscribedLabel": "Following locally"
  },
  "export": "Daily07BellButtonDemo"
},
{
  "pack": "kokonut",
  "slug": "card-flip",
  "id": "K053",
  "component": "CardFlip",
  "path": "components/kokonutui/card-flip.tsx",
  "taxonomy": [
    "layout",
    "cards"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "速度驱动的双面惯性翻卡",
    "zh-TW": "速度驅動的雙面慣性翻卡",
    "en": "Velocity-driven Two-sided Ticket"
  },
  "meaning": {
    "zh-CN": "按下位置与拖拽释放速度决定旋转方向和圈数，键盘也可切换正反面。",
    "zh-TW": "按下位置與拖曳釋放速度決定旋轉方向和圈數，鍵盤也可切換正反面。",
    "en": "Press position and release velocity determine axis turns; keyboard controls reveal either face."
  },
  "use": {
    "zh-CN": "用于双面信息卡，不是自动循环的翻转特效。",
    "zh-TW": "用於雙面資訊卡，不是自動循環的翻轉特效。",
    "en": "Use for two-sided information rather than an automatically looping flip."
  },
  "parameters": {
    "axis": "y",
    "label": "Local two-sided ticket"
  },
  "export": "Daily07CardFlipDemo"
},
{
  "pack": "kokonut",
  "slug": "card-stack",
  "id": "K054",
  "component": "CardStack",
  "path": "components/kokonutui/card-stack.tsx",
  "taxonomy": [
    "media",
    "products"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "抛回牌组与规格详情选择",
    "zh-TW": "拋回牌組與規格詳情選擇",
    "en": "Throw-return Product Deck and Details"
  },
  "meaning": {
    "zh-CN": "将卡片抛出后沿弧线返回牌组底层；点击顶卡打开带规格与选择按钮的详情。",
    "zh-TW": "將卡片拋出後沿弧線返回牌組底層；點擊頂卡開啟含規格與選擇按鈕的詳情。",
    "en": "Throw cards along a return arc into the deck, then open the top card’s specifications and local selection action."
  },
  "use": {
    "zh-CN": "用于小型产品牌组，比纯照片堆增加独立详情工作流。",
    "zh-TW": "用於小型產品牌組，比純照片堆增加獨立詳情流程。",
    "en": "Use for a product deck with an actual detail workflow, beyond a photo pile."
  },
  "parameters": {
    "actionLabel": "Choose locally"
  },
  "export": "Daily07CardStackDemo"
},
{
  "pack": "kokonut",
  "slug": "carousel-cards",
  "id": "K055",
  "component": "CarouselCards",
  "path": "components/kokonutui/carousel-cards.tsx",
  "taxonomy": [
    "navigation",
    "switching"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "分层场景惯性轨道与收藏",
    "zh-TW": "分層場景慣性軌道與收藏",
    "en": "Parallax Scene Rail with Favorites"
  },
  "meaning": {
    "zh-CN": "横向轨道保留拖动惯性，卡内景物分层视差，收藏按钮独立于卡片选择。",
    "zh-TW": "橫向軌道保留拖曳慣性，卡內景物分層視差，收藏按鈕獨立於卡片選擇。",
    "en": "An inertial horizontal rail contains layered drawn scenery and independent favorite actions."
  },
  "use": {
    "zh-CN": "用于可收藏内容轨道，不同于旋转侧翼封面轮播。",
    "zh-TW": "用於可收藏內容軌道，不同於旋轉側翼封面輪播。",
    "en": "Use for a favoritable content rail rather than rotating coverflow wings."
  },
  "parameters": {
    "title": "Local scene rail",
    "eyebrow": "Drawn offline",
    "items": [
      {
        "id": "a",
        "title": "Local coast",
        "location": "Drawn scene A",
        "scene": "coast",
        "price": 120
      },
      {
        "id": "b",
        "title": "Local ridge",
        "location": "Drawn scene B",
        "scene": "mountains",
        "price": 140
      },
      {
        "id": "c",
        "title": "Local cabin",
        "location": "Drawn scene C",
        "scene": "lake",
        "price": 160
      }
    ]
  },
  "export": "Daily07CarouselCardsDemo"
},
{
  "pack": "kokonut",
  "slug": "liquid-glass-card",
  "id": "K056",
  "component": "NowPlaying",
  "path": "components/kokonutui/liquid-glass-card.tsx",
  "taxonomy": [
    "media",
    "playback"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "折射玻璃唱片与擦盘进度",
    "zh-TW": "折射玻璃唱片與擦盤進度",
    "en": "Refractive Glass Scrubbable Record"
  },
  "meaning": {
    "zh-CN": "玻璃卡内的唱片可旋转擦盘，进度支持拖动和键盘跳转，切歌会更换盘面。",
    "zh-TW": "玻璃卡內的唱片可旋轉擦盤，進度支援拖曳和鍵盤跳轉，切歌會更換盤面。",
    "en": "A refractive glass player supports disc scrubbing, draggable/keyed seeking and track-specific label art."
  },
  "use": {
    "zh-CN": "用于模拟播放器，不下载或播放任何音频。",
    "zh-TW": "用於模擬播放器，不下載或播放任何音訊。",
    "en": "Use for a simulated player; no audio is fetched or played."
  },
  "parameters": {
    "tracks": [
      {
        "title": "Local study A",
        "artist": "Simulated record",
        "duration": 120,
        "artwork": 0
      },
      {
        "title": "Local study B",
        "artist": "No audio service",
        "duration": 180,
        "artwork": 1
      }
    ],
    "autoPlay": false,
    "glassEffect": true
  },
  "export": "Daily07LiquidGlassCardDemo"
},
{
  "pack": "kokonut",
  "slug": "liquid-slider",
  "id": "K057",
  "component": "LiquidSlider",
  "path": "components/kokonutui/liquid-slider.tsx",
  "taxonomy": [
    "forms",
    "selection"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "圆柱液面搅动数值滑杆",
    "zh-TW": "圓柱液面攪動數值滑桿",
    "en": "Cylindrical Liquid Value Slider"
  },
  "meaning": {
    "zh-CN": "数值控制器以圆柱液面呈现，拖动会产生波浪与气泡，键盘按步长取整。",
    "zh-TW": "數值控制器以圓柱液面呈現，拖曳會產生波浪與氣泡，鍵盤依步長取整。",
    "en": "A cylindrical liquid value control stirs waves and bubbles and snaps keyboard changes to its numeric step."
  },
  "use": {
    "zh-CN": "用于数值选择，不同于库存容量警戒仪表。",
    "zh-TW": "用於數值選擇，不同於庫存容量警戒儀表。",
    "en": "Use for numeric selection rather than a capacity warning gauge."
  },
  "parameters": {
    "defaultValue": 35,
    "min": 0,
    "max": 100,
    "step": 5,
    "unit": "%",
    "label": "Local blend"
  },
  "export": "Daily07LiquidSliderDemo"
},
{
  "pack": "kokonut",
  "slug": "morphic-navbar",
  "id": "K058",
  "component": "MorphicNavbar",
  "path": "components/kokonutui/morphic-navbar.tsx",
  "taxonomy": [
    "navigation",
    "menus"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "分裂胶囊拖选与折叠导航",
    "zh-TW": "分裂膠囊拖選與摺疊導覽",
    "en": "Split-capsule Scrubbing Navigation"
  },
  "meaning": {
    "zh-CN": "选中链接将胶囊导航分开，指针可擦选目标，紧凑状态只保留当前入口。",
    "zh-TW": "選中連結將膠囊導覽分開，指標可擦選目標，緊湊狀態只保留目前入口。",
    "en": "The active link splits the capsule bar; scrub to select links and fold it into a compact current destination."
  },
  "use": {
    "zh-CN": "用于预览内锚点导航，移除Next路由依赖，不离开本站。",
    "zh-TW": "用於預覽內錨點導覽，移除Next路由依賴，不離開本站。",
    "en": "Use local anchors inside the isolated preview without Next routing or leaving the site."
  },
  "parameters": {
    "items": {
      "#local-home": {
        "name": "Home"
      },
      "#local-notes": {
        "name": "Notes"
      },
      "#local-work": {
        "name": "Work"
      }
    },
    "defaultPath": "#local-home"
  },
  "export": "Daily07MorphicNavbarDemo"
},
{
  "pack": "kokonut",
  "slug": "particle-button",
  "id": "K059",
  "component": "ParticleButton",
  "path": "components/kokonutui/particle-button.tsx",
  "taxonomy": [
    "forms",
    "submission"
  ],
  "triggers": [
    "click"
  ],
  "name": {
    "zh-CN": "异步成功粒子与失败恢复按钮",
    "zh-TW": "非同步成功粒子與失敗復原按鈕",
    "en": "Promise-state Particle Action"
  },
  "meaning": {
    "zh-CN": "操作完成才触发粒子，过程中显示等待，拒绝时显示可重试错误状态。",
    "zh-TW": "操作完成才觸發粒子，過程中顯示等待，拒絕時顯示可重試錯誤狀態。",
    "en": "Particles follow actual local promise completion, with pending and retryable rejection states."
  },
  "use": {
    "zh-CN": "用于异步操作反馈，不是独立庆祝烟花；演示结果完全本地。",
    "zh-TW": "用於非同步操作回饋，不是獨立慶祝煙火；示範結果完全本機。",
    "en": "Use for asynchronous action feedback, with deterministic local outcomes."
  },
  "parameters": {
    "pendingLabel": "Working locally",
    "successLabel": "Saved locally",
    "errorLabel": "Retry local save",
    "successDuration": 5000,
    "errorDuration": 5000
  },
  "export": "Daily07ParticleButtonDemo"
},
{
  "pack": "kokonut",
  "slug": "cradle-text",
  "id": "K060",
  "component": "CradleText",
  "path": "components/kokonutui/cradle-text.tsx",
  "taxonomy": [
    "text",
    "headlines"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "可抓放碰撞的文字牛顿摆",
    "zh-TW": "可抓放碰撞的文字牛頓擺",
    "en": "Colliding Pendulum Letter Cradle"
  },
  "meaning": {
    "zh-CN": "每个字母由独立细线悬挂，拖起释放后通过相邻碰撞传递动量。",
    "zh-TW": "每個字母由獨立細線懸掛，拖起釋放後透過相鄰碰撞傳遞動量。",
    "en": "Individually suspended letters transfer momentum through collisions after a real grab and release."
  },
  "use": {
    "zh-CN": "用于可操作的物理标题；减少动态时保留静态字形。",
    "zh-TW": "用於可操作的物理標題；減少動態時保留靜態字形。",
    "en": "Use for a physical heading with an understandable static reduced-motion state."
  },
  "parameters": {
    "text": "SWING",
    "intro": false,
    "bounce": 0.94
  },
  "export": "Daily07CradleTextDemo"
},
{
  "pack": "kokonut",
  "slug": "plucked-text",
  "id": "K061",
  "component": "PluckedText",
  "path": "components/kokonutui/plucked-text.tsx",
  "taxonomy": [
    "text",
    "headlines"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "可拨弦的多模态文字振波",
    "zh-TW": "可撥弦的多模態文字振波",
    "en": "Plucked-string Modal Letter Waves"
  },
  "meaning": {
    "zh-CN": "文字坐在弦线上，抓拉和扫过会激发不同模态的振动并逐渐衰减。",
    "zh-TW": "文字坐在弦線上，抓拉和掃過會激發不同模態的振動並逐漸衰減。",
    "en": "Letters ride a string with damped modal vibration driven by plucking and pointer strumming."
  },
  "use": {
    "zh-CN": "用于弦振文字展示，不同于逐字透明度波浪。",
    "zh-TW": "用於弦振文字展示，不同於逐字透明度波浪。",
    "en": "Use for actual string vibration instead of an opacity-wave headline."
  },
  "parameters": {
    "text": "PLUCK",
    "tension": 1,
    "strum": true
  },
  "export": "Daily07PluckedTextDemo"
},
{
  "pack": "kokonut",
  "slug": "swoosh-text",
  "id": "K062",
  "component": "SwooshText",
  "path": "components/kokonutui/swoosh-text.tsx",
  "taxonomy": [
    "text",
    "headlines"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "指针光源驱动的挤出字层",
    "zh-TW": "指標光源驅動的擠出字層",
    "en": "Pointer-lit Extruded Letter Layers"
  },
  "meaning": {
    "zh-CN": "每个字后方堆叠深度层，指针移动改变挤出方向，释放后回到固定光照。",
    "zh-TW": "每個字後方堆疊深度層，指標移動改變擠出方向，釋放後回到固定光照。",
    "en": "Stacked extrusion layers behind each letter turn away from a pointer light and settle back."
  },
  "use": {
    "zh-CN": "用于层叠立体字，不同于平面长阴影。",
    "zh-TW": "用於層疊立體字，不同於平面長陰影。",
    "en": "Use for layered three-dimensional lettering, distinct from a flat cast shadow."
  },
  "parameters": {
    "text": "LIGHT",
    "depth": 10,
    "length": 0.24
  },
  "export": "Daily07SwooshTextDemo"
},
{
  "pack": "kokonut",
  "slug": "drape-background",
  "id": "K063",
  "component": "DrapeBackground",
  "path": "components/kokonutui/drape-background.tsx",
  "taxonomy": [
    "graphics",
    "atmosphere"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "可抓拽的褶皱布料表面",
    "zh-TW": "可抓曳的褶皺布料表面",
    "en": "Grabbable Pleated Cloth Surface"
  },
  "meaning": {
    "zh-CN": "布料网格受微风、重力和手部抓拽共同作用，局部褶皱会传播并回落。",
    "zh-TW": "布料網格受微風、重力和手部抓曳共同作用，局部褶皺會傳播並回落。",
    "en": "A cloth mesh combines breeze, gravity and direct grabbing with propagated pleats and recovery."
  },
  "use": {
    "zh-CN": "用于可触摸的织物背景，不是页面切换幕布。",
    "zh-TW": "用於可觸摸的織物背景，不是頁面切換幕布。",
    "en": "Use for a tangible cloth background rather than a page-transition curtain."
  },
  "parameters": {
    "wind": 0.5,
    "pleat": 30,
    "interactive": true
  },
  "export": "Daily07DrapeBackgroundDemo"
},
{
  "pack": "kokonut",
  "slug": "halftone-background",
  "id": "K064",
  "component": "HalftoneBackground",
  "path": "components/kokonutui/halftone-background.tsx",
  "taxonomy": [
    "graphics",
    "atmosphere"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "网点印刷与双精度放大镜",
    "zh-TW": "網點印刷與雙精度放大鏡",
    "en": "Interactive Halftone Print Loupe"
  },
  "meaning": {
    "zh-CN": "将明暗球体采样成旋转网点，指针处的放大镜以更高精度重新印刷。",
    "zh-TW": "將明暗球體取樣成旋轉網點，指標處的放大鏡以更高精度重新印刷。",
    "en": "A lit sphere is sampled into angled print dots; the pointer loupe resamples at higher resolution."
  },
  "use": {
    "zh-CN": "用于印刷网屏研究，不同于图表的抖动填充。",
    "zh-TW": "用於印刷網屏研究，不同於圖表的抖動填充。",
    "en": "Use for print-screen studies rather than dither-filled charts."
  },
  "parameters": {
    "cell": 9,
    "angle": 45,
    "loupe": true
  },
  "export": "Daily07HalftoneBackgroundDemo"
},
{
  "pack": "kokonut",
  "slug": "rain-glass-background",
  "id": "K065",
  "component": "RainGlassBackground",
  "path": "components/kokonutui/rain-glass-background.tsx",
  "taxonomy": [
    "graphics",
    "atmosphere"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "可擦雾的雨滴玻璃折射",
    "zh-TW": "可擦霧的雨滴玻璃折射",
    "en": "Wipeable Rain and Fog Refraction"
  },
  "meaning": {
    "zh-CN": "雨滴会合并下滑并折射窗后图像，拖擦留下清晰区，之后逐渐起雾。",
    "zh-TW": "雨滴會合併下滑並折射窗後圖像，拖擦留下清晰區，之後逐漸起霧。",
    "en": "Rain drops merge, run and refract the view; wiping clears fog before it returns."
  },
  "use": {
    "zh-CN": "用于雨窗氛围，图像由本站SVG提供，无第三方照片。",
    "zh-TW": "用於雨窗氛圍，影像由本站SVG提供，無第三方照片。",
    "en": "Use a self-made embedded scene for rainy-window atmosphere without third-party photos."
  },
  "parameters": {
    "title": "LOCAL RAIN",
    "rain": 0.5,
    "interactive": true,
    "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%22500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22sky%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23fef3c7%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2338bdf8%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%22500%22%20fill%3D%22url%28%23sky%29%22%2F%3E%3Ccircle%20cx%3D%22630%22%20cy%3D%22100%22%20r%3D%2255%22%20fill%3D%22%23fff7ed%22%2F%3E%3Cpath%20d%3D%22M0%20380L230%20170L430%20360L600%20210L800%20380V500H0Z%22%20fill%3D%22%23334155%22%2F%3E%3Cpath%20d%3D%22M0%20420L310%20300L620%20430L800%20350V500H0Z%22%20fill%3D%22%230f766e%22%2F%3E%3C%2Fsvg%3E"
  },
  "export": "Daily07RainGlassBackgroundDemo"
},
{
  "pack": "kokonut",
  "slug": "caustics-background",
  "id": "K066",
  "component": "CausticsBackground",
  "path": "components/kokonutui/caustics-background.tsx",
  "taxonomy": [
    "graphics",
    "atmosphere"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "触摸涟漪焦散与对象投影",
    "zh-TW": "觸摸漣漪焦散與物件投影",
    "en": "Touch-ripple Caustics and Object Shadows"
  },
  "meaning": {
    "zh-CN": "水下光网随波流动，触碰扩散涟漪，文字与标记对象在池底投下阴影。",
    "zh-TW": "水下光網隨波流動，觸碰擴散漣漪，文字與標記物件在池底投下陰影。",
    "en": "A pool-floor caustic network responds to ripples and includes shadows cast by foreground objects."
  },
  "use": {
    "zh-CN": "用于交互水光背景，不同于普通蓝色波纹渐变。",
    "zh-TW": "用於互動水光背景，不同於一般藍色波紋漸層。",
    "en": "Use for interactive pool light, beyond a blue gradient ripple."
  },
  "parameters": {
    "title": "LOCAL POOL",
    "interactive": true
  },
  "export": "Daily07CausticsBackgroundDemo"
},
{
  "pack": "kokonut",
  "slug": "ink-background",
  "id": "K067",
  "component": "InkBackground",
  "path": "components/kokonutui/ink-background.tsx",
  "taxonomy": [
    "text",
    "headlines"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "可搅散并重新聚字的流体墨迹",
    "zh-TW": "可攪散並重新聚字的流體墨跡",
    "en": "Stirred Ink Letter Reassembly"
  },
  "meaning": {
    "zh-CN": "墨字被指针搅动成为流体，点击滴墨，停止后颜色逐渐回聚成原来的标题。",
    "zh-TW": "墨字被指標攪動成為流體，點擊滴墨，停止後顏色逐漸回聚成原本標題。",
    "en": "Stir a fluid headline, drop ink with a press and let its dye gather into the original letters."
  },
  "use": {
    "zh-CN": "用于流体字形，不同于离散粒子拼字；不使用视频或模型。",
    "zh-TW": "用於流體字形，不同於離散粒子拼字；不使用影片或模型。",
    "en": "Use for fluid lettering instead of discrete word particles, without video or model content."
  },
  "parameters": {
    "text": "INK",
    "accent": "#2563eb",
    "interactive": true
  },
  "export": "Daily07InkBackgroundDemo"
},
{
  "pack": "kokonut",
  "slug": "shadow-text",
  "id": "K068",
  "component": "ShadowText",
  "path": "components/kokonutui/shadow-text.tsx",
  "taxonomy": [
    "text",
    "headlines"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "日照与指针投射的文字长阴影",
    "zh-TW": "日照與指標投射的文字長陰影",
    "en": "Sundial and Pointer-cast Type Shadows"
  },
  "meaning": {
    "zh-CN": "根据光源高度生成逐层软阴影，临近指针可接管光源，离开后恢复日照。",
    "zh-TW": "依光源高度生成逐層軟陰影，接近指標可接管光源，離開後恢復日照。",
    "en": "Layered soft shadows follow sun height or a nearby pointer light before returning to daylight."
  },
  "use": {
    "zh-CN": "用于投影字形研究，与实体挤出字层分别收录。",
    "zh-TW": "用於投影字形研究，與實體擠出字層分別收錄。",
    "en": "Use for cast-shadow lettering, separately from solid extrusion layers."
  },
  "parameters": {
    "clock": false,
    "interactive": true,
    "reach": 1.2
  },
  "export": "Daily07ShadowTextDemo"
},
{
  "pack": "kokonut",
  "slug": "attract-button",
  "id": "K069",
  "component": "AttractButton",
  "path": "components/kokonutui/attract-button.tsx",
  "taxonomy": [
    "actions",
    "buttons"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "独立铁屑旋转的按钮磁场",
    "zh-TW": "獨立鐵屑旋轉的按鈕磁場",
    "en": "Iron-filing Magnetic Button Field"
  },
  "meaning": {
    "zh-CN": "按钮周围每根铁屑独立旋转并受指针影响，焦点与触摸也能激活磁场。",
    "zh-TW": "按鈕周圍每根鐵屑獨立旋轉並受指標影響，焦點與觸摸也能啟動磁場。",
    "en": "Individual iron filings rotate around the button and respond to pointer, focus and touch."
  },
  "use": {
    "zh-CN": "用于磁场质感按钮，不是按钮整体跟随光标位移。",
    "zh-TW": "用於磁場質感按鈕，不是按鈕整體跟隨游標位移。",
    "en": "Use for a magnetic material field rather than moving the whole button toward the cursor."
  },
  "parameters": {
    "density": 1,
    "radius": 32
  },
  "export": "Daily07AttractButtonDemo"
},
{
  "pack": "kokonut",
  "slug": "shape-hero",
  "id": "K070",
  "component": "ShapeHero",
  "path": "components/kokonutui/shape-hero.tsx",
  "taxonomy": [
    "layout",
    "arrangement"
  ],
  "triggers": [
    "drag"
  ],
  "name": {
    "zh-CN": "可投掷碰撞的胶囊刚体首屏",
    "zh-TW": "可投擲碰撞的膠囊剛體首屏",
    "en": "Throwable Capsule Rigid-body Hero"
  },
  "meaning": {
    "zh-CN": "胶囊形状受重力、摩擦与碰撞约束，用户可以抓起并投掷，静止后休眠。",
    "zh-TW": "膠囊形狀受重力、摩擦與碰撞約束，使用者可以抓起並投擲，靜止後休眠。",
    "en": "Capsules fall, collide and respond to real grabbing and throwing, sleeping once settled."
  },
  "use": {
    "zh-CN": "用于可操作的形状堆首屏，不同于预编排的漂浮UI。",
    "zh-TW": "用於可操作的形狀堆首屏，不同於預先編排的漂浮UI。",
    "en": "Use for a manipulable rigid-body hero rather than scripted floating UI."
  },
  "parameters": {
    "title": "Local gravity",
    "description": "Grab and throw the capsules",
    "fill": 0.25
  },
  "export": "Daily07ShapeHeroDemo"
}
]

kokonutSamples.push(...[
  {
    "pack": "kokonut",
    "slug": "bento-grid",
    "id": "K071",
    "export": "Daily10WidgetGridDemo",
    "component": "WidgetGrid",
    "path": "components/kokonutui/bento-grid.tsx",
    "taxonomy": [
      "layout",
      "arrangement"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "可重排可伸缩组件网格",
      "zh-TW": "可重排可伸縮元件網格",
      "en": "Reorderable, resizable widget grid"
    },
    "meaning": {
      "zh-CN": "拖动或用键盘调整组件位置与列宽，其他组件实时让位。",
      "zh-TW": "拖動或用鍵盤調整元件位置與欄寬，其他元件即時讓位。",
      "en": "Reorder and resize widgets with drag handles or keys while neighbors make room."
    },
    "use": {
      "zh-CN": "用于仪表盘的布局编辑。",
      "zh-TW": "用於儀表板的版面編輯。",
      "en": "Use in an editable dashboard layout."
    },
    "parameters": {
      "rowHeight": 56,
      "items": [
        "Notes",
        "Stats",
        "Team"
      ]
    }
  },
  {
    "pack": "kokonut",
    "slug": "marker-text",
    "id": "K072",
    "export": "Daily10MarkerTextDemo",
    "component": "MarkerText",
    "path": "components/kokonutui/marker-text.tsx",
    "taxonomy": [
      "text",
      "reading"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "段落手绘批注顺序播放",
      "zh-TW": "段落手繪批註順序播放",
      "en": "Sequenced handwritten annotations"
    },
    "meaning": {
      "zh-CN": "按序绘制高亮、圈注与框选，换行时笔迹跟随实际文本矩形。",
      "zh-TW": "按序繪製高亮、圈註與框選，換行時筆跡跟隨實際文字矩形。",
      "en": "Draw highlights, circles and boxes in sequence using measured text rectangles."
    },
    "use": {
      "zh-CN": "用于讲义和说明文中的分步强调。",
      "zh-TW": "用於講義和說明文中的分步強調。",
      "en": "Use for stepwise emphasis in a passage."
    },
    "parameters": {
      "gap": 90,
      "marks": [
        "highlight",
        "circle",
        "box"
      ]
    }
  },
  {
    "pack": "kokonut",
    "slug": "split-flap-text",
    "id": "K073",
    "export": "Daily10SplitFlapTextDemo",
    "component": "SplitFlapText",
    "path": "components/kokonutui/split-flap-text.tsx",
    "taxonomy": [
      "text",
      "headlines"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "逐字滚动翻牌告示",
      "zh-TW": "逐字滾動翻牌告示",
      "en": "Mechanical split-flap display"
    },
    "meaning": {
      "zh-CN": "字符轮向前翻到目标字形，每格分成上下半片并错时起动。",
      "zh-TW": "字元輪向前翻到目標字形，每格分成上下半片並錯時起動。",
      "en": "Each split tile steps forward through its printed character set and starts slightly after its neighbor."
    },
    "use": {
      "zh-CN": "用于站牌和简短状态看板。",
      "zh-TW": "用於站牌和簡短狀態看板。",
      "en": "Use for short station-board or status messages."
    },
    "parameters": {
      "length": 4,
      "lines": [
        "GATE",
        "OPEN"
      ]
    }
  },
  {
    "pack": "kokonut",
    "slug": "switch-button",
    "id": "K074",
    "export": "Daily10SwitchButtonDemo",
    "component": "SwitchButton",
    "path": "components/kokonutui/switch-button.tsx",
    "taxonomy": [
      "actions",
      "buttons"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "从按钮扩散的明暗主题",
      "zh-TW": "從按鈕擴散的明暗主題",
      "en": "Radial theme change"
    },
    "meaning": {
      "zh-CN": "主题在预览内从按钮位置向外扩散，太阳和月亮同时切换。",
      "zh-TW": "主題在預覽內從按鈕位置向外擴散，太陽和月亮同時切換。",
      "en": "Spread the local theme outward from the switch while changing the sun and moon icon."
    },
    "use": {
      "zh-CN": "用于支持减少动态的主题开关。",
      "zh-TW": "用於支援減少動態的主題開關。",
      "en": "Use for theme controls with a reduced-motion path."
    },
    "parameters": {
      "size": "default",
      "reveal": true,
      "showLabel": true
    }
  },
  {
    "pack": "kokonut",
    "slug": "dot-field",
    "id": "K075",
    "export": "Daily10DotFieldDemo",
    "component": "DotField",
    "path": "components/kokonutui/dot-field.tsx",
    "taxonomy": [
      "graphics",
      "atmosphere"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "点阵弹性冲击波",
      "zh-TW": "點陣彈性衝擊波",
      "en": "Elastic dot shockwave field"
    },
    "meaning": {
      "zh-CN": "点按发出环形冲击，划过点阵形成尾波，相邻圆点以耦合弹簧传播位移。",
      "zh-TW": "點按發出環形衝擊，劃過點陣形成尾波，相鄰圓點以耦合彈簧傳播位移。",
      "en": "Press to launch a circular shock or swipe to leave a wake in a coupled dot lattice."
    },
    "use": {
      "zh-CN": "用于交互式材质背景。",
      "zh-TW": "用於互動式材質背景。",
      "en": "Use as an interactive material backdrop."
    },
    "parameters": {
      "spacing": 14,
      "seed": 7,
      "interactive": true
    }
  },
  {
    "pack": "kokonut",
    "slug": "smooth-tab",
    "id": "K076",
    "export": "Daily10SmoothTabDemo",
    "component": "SmoothTab",
    "path": "components/kokonutui/smooth-tab.tsx",
    "taxonomy": [
      "navigation",
      "switching"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "带相邻预览的惯性滑页签",
      "zh-TW": "帶相鄰預覽的慣性滑頁籤",
      "en": "Inertial tabs with adjacent panels"
    },
    "meaning": {
      "zh-CN": "拖动内容区时相邻面板跟随出现，快速滑动后指示条与面板一起落位。",
      "zh-TW": "拖動內容區時相鄰面板跟隨出現，快速滑動後指示條與面板一起落位。",
      "en": "Drag the content to reveal its neighbor, then release to settle both the panel and tab indicator."
    },
    "use": {
      "zh-CN": "用于可扫动的并列内容面板。",
      "zh-TW": "用於可掃動的並列內容面板。",
      "en": "Use for adjacent, swipeable content panels."
    },
    "parameters": {
      "titles": [
        "Overview",
        "Notes",
        "Files"
      ],
      "defaultTabId": "overview"
    }
  }
])

export const kokonutSettings = Object.fromEntries(kokonutSamples.map(sample=>[sample.slug,sample.parameters]))
