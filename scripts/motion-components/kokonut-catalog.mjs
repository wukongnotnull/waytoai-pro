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
  }
]
export const kokonutSettings = Object.fromEntries(kokonutSamples.map(sample=>[sample.slug,sample.parameters]))
