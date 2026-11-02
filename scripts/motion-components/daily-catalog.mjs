// Reviewed daily candidates; see 2026-11-03-motion-daily design and plan.
export const dailySamples = [
  {
    "pack": "movin",
    "slug": "histogram",
    "id": "D001",
    "export": "HistogramInputDemo",
    "component": "HistogramInput",
    "path": "components/inputs/histogram/input-histogram.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "双端价格分布过滤",
      "zh-TW": "雙端價格分布過濾",
      "en": "Price Distribution Range"
    },
    "meaning": {
      "zh-CN": "选择上下限时，区间柱变亮，产品总数缓动到新值。",
      "zh-TW": "選擇上下限時，區間柱變亮，產品總數緩動到新值。",
      "en": "Two range handles highlight histogram bins and ease the selected product total."
    },
    "use": {
      "zh-CN": "用于商品价格分布过滤。",
      "zh-TW": "用於商品價格分布過濾。",
      "en": "Use for distribution-aware product filtering."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "convert",
    "id": "D002",
    "export": "ConvertInputDemo",
    "component": "ConvertInput",
    "path": "components/inputs/convert/input-convert.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "单位族换算缓动",
      "zh-TW": "單位族換算緩動",
      "en": "Animated Unit Conversion"
    },
    "meaning": {
      "zh-CN": "输入数值和单位，同族换算行错时入场，数值缓动。",
      "zh-TW": "輸入數值和單位，同族換算列錯時進場，數值緩動。",
      "en": "Type a value with km, mi, m, ft, kg, g, lb, C or F; related conversions stagger in and count to new values."
    },
    "use": {
      "zh-CN": "用于长度、重量和温度换算。",
      "zh-TW": "用於長度、重量和溫度換算。",
      "en": "Use for length, mass and temperature conversion."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "natural-date",
    "id": "D003",
    "export": "NaturalDateInputDemo",
    "component": "NaturalDateInput",
    "path": "components/inputs/natural-date/input-natural-date.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "英语日期翻入卡片",
      "zh-TW": "英語日期翻入卡片",
      "en": "English Date Chip Flip"
    },
    "meaning": {
      "zh-CN": "英语相对日期解析为具体日期，日历卡片翻入；不支持任意语言解析。",
      "zh-TW": "英語相對日期解析為具體日期，日曆卡片翻入；不支援任意語言解析。",
      "en": "English phrases such as tomorrow 9am resolve to a dated calendar chip that flips in."
    },
    "use": {
      "zh-CN": "用于英语提醒输入，日期按首次打开时刻计算。",
      "zh-TW": "用於英語提醒輸入，日期按首次開啟時刻計算。",
      "en": "Use for English reminder entry, relative to the time the preview opens."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "domain",
    "id": "D004",
    "export": "DomainInputDemo",
    "component": "DomainInput",
    "path": "components/inputs/domain/input-domain.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "键盘幽灵域名补全",
      "zh-TW": "鍵盤幽靈網域補全",
      "en": "Keyboard Ghost Domain Completion"
    },
    "meaning": {
      "zh-CN": "邮箱后缀幽灵文字滑入，方向键循环，Tab采纳并扫过确认线。",
      "zh-TW": "信箱後綴幽靈文字滑入，方向鍵循環，Tab採納並掃過確認線。",
      "en": "Ghost email domains slide in; arrow keys cycle and Tab accepts with a confirmation sweep."
    },
    "use": {
      "zh-CN": "用于邮箱输入补全；不发送邮件。",
      "zh-TW": "用於信箱輸入補全；不傳送郵件。",
      "en": "Use for email entry assistance; no email is sent."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "strength",
    "id": "D005",
    "export": "StrengthInputDemo",
    "component": "StrengthInput",
    "path": "components/inputs/strength/input-strength.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "字符分析分段强度条",
      "zh-TW": "字元分析分段強度條",
      "en": "Segmented Password Strength"
    },
    "meaning": {
      "zh-CN": "按密码字符构成点亮四段强度条，并平滑改变标签和亮度。",
      "zh-TW": "按密碼字元構成點亮四段強度條，並平滑改變標籤和亮度。",
      "en": "Character analysis lights four strength segments with transitioning brightness and a label."
    },
    "use": {
      "zh-CN": "用于本地密码反馈；演示评分不替代产品密码策略。",
      "zh-TW": "用於本機密碼回饋；示範評分不取代產品密碼策略。",
      "en": "Use for local password feedback; the demo heuristic is not a password policy."
    },
    "parameters": {
      "placeholder": "Password…"
    }
  },
  {
    "pack": "movin",
    "slug": "code-slots",
    "id": "D006",
    "export": "CodeSlotsInputDemo",
    "component": "CodeSlotsInput",
    "path": "components/inputs/code-slots/input-code-slots.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "验证码滚入合拢",
      "zh-TW": "驗證碼滾入合攏",
      "en": "Rolling Code Cells Merge"
    },
    "meaning": {
      "zh-CN": "一个真实输入驱动六个数字格，数字滚入，完整时合拢成胶囊并绘制勾号。",
      "zh-TW": "一個真實輸入驅動六個數字格，數字滾入，完整時合攏成膠囊並繪製勾號。",
      "en": "One real input drives six rolling digit cells; completion merges them into a pill and draws a tick."
    },
    "use": {
      "zh-CN": "用于验证码输入外观；不验证或发送验证码。",
      "zh-TW": "用於驗證碼輸入外觀；不驗證或傳送驗證碼。",
      "en": "Use for verification-code entry visuals, without sending or verifying codes."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "date-range",
    "id": "D007",
    "export": "DateRangeInputDemo",
    "component": "DateRangeInput",
    "path": "components/inputs/date-range/input-date-range.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "跨周日期区间带",
      "zh-TW": "跨週日期區間帶",
      "en": "Cross-week Date Range Bands"
    },
    "meaning": {
      "zh-CN": "两次选择确定起止日期，悬停预览区间，跨周选区带滑动连接。",
      "zh-TW": "兩次選擇確定起訖日期，懸停預覽區間，跨週選區帶滑動連接。",
      "en": "Pick two dates; hover previews the interval and week-spanning bands glide to join them."
    },
    "use": {
      "zh-CN": "用于区间预订演示；固定展示2026年11月。",
      "zh-TW": "用於區間預訂示範；固定展示2026年11月。",
      "en": "Use for interval booking demos; this sample is fixed to November 2026."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "dial-time",
    "id": "D008",
    "export": "DialTimeInputDemo",
    "component": "DialTimeInput",
    "path": "components/inputs/dial-time/input-dial-time.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "输入驱动模拟钟",
      "zh-TW": "輸入驅動類比鐘",
      "en": "Input-driven Clock Hands"
    },
    "meaning": {
      "zh-CN": "24小时输入驱动时针和分针带过冲旋转，同时更新时段标签。",
      "zh-TW": "24小時輸入驅動時針和分針帶過衝旋轉，同時更新時段標籤。",
      "en": "A 24-hour input rotates analogue clock hands with overshoot and updates the day-part label."
    },
    "use": {
      "zh-CN": "用于提货或约定时间输入。",
      "zh-TW": "用於取貨或約定時間輸入。",
      "en": "Use for pickup or appointment time entry."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "xy-pad",
    "id": "D009",
    "export": "XyPadInputDemo",
    "component": "XyPadInput",
    "path": "components/inputs/xy-pad/input-xy-pad.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "双轴拖曳尾迹面板",
      "zh-TW": "雙軸拖曳尾跡面板",
      "en": "Two-axis Trail Pad"
    },
    "meaning": {
      "zh-CN": "拖动圆点同时调整两轴，十字准线和衰减尾迹跟随；方向键也可操作。",
      "zh-TW": "拖曳圓點同時調整兩軸，十字準線和衰減尾跡跟隨；方向鍵也可操作。",
      "en": "Drag a puck to change two axes with crosshairs and a fading trail; arrow keys also operate it."
    },
    "use": {
      "zh-CN": "用于双参数控制；仅显示模拟滤波数值，不播放声音。",
      "zh-TW": "用於雙參數控制；僅顯示模擬濾波數值，不播放聲音。",
      "en": "Use for paired parameters; displays simulated filter values without playing audio."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "calc",
    "id": "D010",
    "export": "CalcInputDemo",
    "component": "CalcInput",
    "path": "components/inputs/calc/input-calc.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "算式总额逐字采纳",
      "zh-TW": "算式總額逐字採納",
      "en": "Rolling Arithmetic Result"
    },
    "meaning": {
      "zh-CN": "输入四则算式，总额逐字滚入；Enter采纳结果并保留原算式注记。",
      "zh-TW": "輸入四則算式，總額逐字滾入；Enter採納結果並保留原算式註記。",
      "en": "Arithmetic expressions produce rolling result digits; Enter adopts the result and keeps the original expression as a note."
    },
    "use": {
      "zh-CN": "用于预算输入；本地解析，不执行任意代码。",
      "zh-TW": "用於預算輸入；本機解析，不執行任意程式碼。",
      "en": "Use for budget entry; parses locally without executing arbitrary code."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "scrub",
    "id": "D011",
    "export": "ScrubInputDemo",
    "component": "ScrubInput",
    "path": "components/inputs/scrub/input-scrub.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "标签拖曳数值标尺",
      "zh-TW": "標籤拖曳數值標尺",
      "en": "Drag-label Number Ruler"
    },
    "meaning": {
      "zh-CN": "水平拖动标签改变数值并滑动标尺，Shift以十倍步长调整，保留输入和方向键。",
      "zh-TW": "水平拖曳標籤改變數值並滑動標尺，Shift以十倍步長調整，保留輸入和方向鍵。",
      "en": "Drag the label horizontally to scrub a ruler-backed value; Shift multiplies steps by ten, with typing and arrows retained."
    },
    "use": {
      "zh-CN": "用于编辑器尺寸和精细数值。",
      "zh-TW": "用於編輯器尺寸和精細數值。",
      "en": "Use for editor dimensions and precise numeric entry."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "angle",
    "id": "D012",
    "export": "AngleInputDemo",
    "component": "AngleInput",
    "path": "components/inputs/angle/input-angle.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "角度吸附渐变旋钮",
      "zh-TW": "角度吸附漸層旋鈕",
      "en": "Snapping Gradient Angle Dial"
    },
    "meaning": {
      "zh-CN": "环形拖曳使指针吸附45度刻度，Shift吸附15度，数值与渐变同步。",
      "zh-TW": "環形拖曳使指標吸附45度刻度，Shift吸附15度，數值與漸層同步。",
      "en": "Drag around a dial with 45-degree attraction or Shift 15-degree snapping; the value and gradient follow."
    },
    "use": {
      "zh-CN": "用于渐变方向与旋转角度编辑。",
      "zh-TW": "用於漸層方向與旋轉角度編輯。",
      "en": "Use for gradient direction and rotation editing."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "redact",
    "id": "D013",
    "export": "RedactInputDemo",
    "component": "RedactInput",
    "path": "components/inputs/redact/input-redact.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "实时隐私片段擦除",
      "zh-TW": "即時隱私片段擦除",
      "en": "Live Redaction Wipes"
    },
    "meaning": {
      "zh-CN": "输入中识别电话与邮箱，各片段遮盖条擦入；Reveal擦除遮盖并留下划线。",
      "zh-TW": "輸入中識別電話與信箱，各片段遮蓋條擦入；Reveal擦除遮蓋並留下劃線。",
      "en": "Phone and email spans receive wiping redaction bars; Reveal wipes them away to an underline."
    },
    "use": {
      "zh-CN": "用于视觉遮盖演示；原值仍在DOM，不提供安全脱敏。",
      "zh-TW": "用於視覺遮蓋示範；原值仍在DOM，不提供安全去識別化。",
      "en": "Use for visual concealment demos; original text remains in the DOM, so this is not secure redaction."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "chips",
    "id": "D014",
    "export": "TagChipsInputDemo",
    "component": "TagChipsInput",
    "path": "components/inputs/chips/input-chips.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "可逆编辑标签重排",
      "zh-TW": "可逆編輯標籤重排",
      "en": "Editable Chip Reflow"
    },
    "meaning": {
      "zh-CN": "Enter或逗号将文字变成chip并重排，重复项轻推，空输入Backspace将末项还原为文字。",
      "zh-TW": "Enter或逗號將文字變成chip並重排，重複項輕推，空輸入Backspace將末項還原為文字。",
      "en": "Enter or comma creates reflowing chips, duplicates nudge, and Backspace restores the last chip as editable text."
    },
    "use": {
      "zh-CN": "用于多标签编辑，不是筛选栏。",
      "zh-TW": "用於多標籤編輯，不是篩選列。",
      "en": "Use for editable multi-tag entry."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "match",
    "id": "D015",
    "export": "MatchInputDemo",
    "component": "MatchInput",
    "path": "components/inputs/match/input-match.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "密码逐字匹配珠链",
      "zh-TW": "密碼逐字匹配珠鏈",
      "en": "Character-match Bead Chain"
    },
    "meaning": {
      "zh-CN": "确认输入逐字点亮连接珠链，首个错误节点摇动，完全一致时闭合。",
      "zh-TW": "確認輸入逐字點亮連接珠鏈，首個錯誤節點搖動，完全一致時閉合。",
      "en": "Matching confirmation characters light and connect beads; the first wrong bead shakes and full equality closes the chain."
    },
    "use": {
      "zh-CN": "用于本地确认输入，不保存密码。",
      "zh-TW": "用於本機確認輸入，不儲存密碼。",
      "en": "Use for local confirmation feedback without storing passwords."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "query",
    "id": "D016",
    "export": "QueryInputDemo",
    "component": "QueryInput",
    "path": "components/inputs/query/input-query.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "结构化搜索词法动画",
      "zh-TW": "結構化搜尋詞法動畫",
      "en": "Structured Query Tokens"
    },
    "meaning": {
      "zh-CN": "key:value词法转为高亮胶囊，否定词划除，键名与值提供键盘补全。",
      "zh-TW": "key:value詞法轉為高亮膠囊，否定詞劃除，鍵名與值提供鍵盤補全。",
      "en": "Key:value syntax becomes highlighted pills, negated words are struck through, and keys and values offer keyboard completion."
    },
    "use": {
      "zh-CN": "用于高级检索输入外观；不连接搜索服务。",
      "zh-TW": "用於進階檢索輸入外觀；不連接搜尋服務。",
      "en": "Use for advanced query-entry visuals without a search service."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "combination",
    "id": "D017",
    "export": "CombinationInputDemo",
    "component": "CombinationInput",
    "path": "components/inputs/combination/input-combination.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click",
      "drag"
    ],
    "name": {
      "zh-CN": "三段组合锁转盘",
      "zh-TW": "三段組合鎖轉盤",
      "en": "Three-step Combination Dial"
    },
    "meaning": {
      "zh-CN": "拖动或方向键旋转数字盘，依次采纳三段数字，锁栓滑开；可复位。",
      "zh-TW": "拖曳或方向鍵旋轉數字盤，依次採納三段數字，鎖栓滑開；可復位。",
      "en": "Drag or use arrows to turn a numbered dial; enter three values to slide the bolt open, then reset."
    },
    "use": {
      "zh-CN": "用于趣味输入演示；任意三段均可打开，不是认证组件。",
      "zh-TW": "用於趣味輸入示範；任意三段均可開啟，不是驗證元件。",
      "en": "Use for playful input demos; any three entries open it, so it is not authentication."
    },
    "parameters": {}
  },
  {
    "pack": "movin",
    "slug": "haiku",
    "id": "D018",
    "export": "HaikuInputDemo",
    "component": "HaikuInput",
    "path": "components/inputs/haiku/input-haiku.tsx",
    "taxonomy": [
      "forms",
      "fields"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "英语音节亮珠印章",
      "zh-TW": "英語音節亮珠印章",
      "en": "English Haiku Beads and Seal"
    },
    "meaning": {
      "zh-CN": "三行英语按5/7/5音节估算点亮珠子，超额标注，全部达标时印章落下。",
      "zh-TW": "三行英語按5/7/5音節估算點亮珠子，超額標註，全部達標時印章落下。",
      "en": "Three English lines light 5/7/5 estimated syllable beads; excess is marked and completing all lines stamps a seal."
    },
    "use": {
      "zh-CN": "用于英语俳句草稿；音节估算并非语言学验证。",
      "zh-TW": "用於英語俳句草稿；音節估算並非語言學驗證。",
      "en": "Use for English haiku drafting with a heuristic syllable estimate."
    },
    "parameters": {}
  },
  {
    "pack": "fancy",
    "slug": "elastic-line",
    "id": "Y001",
    "export": "ElasticDemo",
    "component": "ElasticLine",
    "path": "src/fancy/components/physics/elastic-line.tsx",
    "taxonomy": [
      "graphics",
      "shapes"
    ],
    "triggers": [
      "pointer",
      "click"
    ],
    "name": {
      "zh-CN": "指针抓取弹性分隔线",
      "zh-TW": "指標抓取彈性分隔線",
      "en": "Pointer-grab Elastic Divider"
    },
    "meaning": {
      "zh-CN": "指针接近时抓住分隔线，拉远脱钩，曲线以弹簧回弹；可切换线宽。",
      "zh-TW": "指標接近時抓住分隔線，拉遠脫鉤，曲線以彈簧回彈；可切換線寬。",
      "en": "A nearby pointer grabs the divider; pulling away releases it to spring back. Switch stroke width."
    },
    "use": {
      "zh-CN": "用于网页分隔和轻量品牌互动；减少动态保留静态形态和参数操作。",
      "zh-TW": "用於網頁分隔和輕量品牌互動；減少動態保留靜態形態和參數操作。",
      "en": "Use for web dividers and playful branding; reduced motion retains a static shape and working controls."
    },
    "parameters": {
      "grabThreshold": 8,
      "releaseThreshold": 44,
      "strokeWidth": 2
    }
  },
  {
    "pack": "fancy",
    "slug": "screensaver",
    "id": "Y002",
    "export": "ScreensaverDemo",
    "component": "Screensaver",
    "path": "src/fancy/components/blocks/screensaver.tsx",
    "taxonomy": [
      "graphics",
      "basics"
    ],
    "triggers": [
      "auto",
      "click"
    ],
    "name": {
      "zh-CN": "四壁反射子元素",
      "zh-TW": "四壁反射子元素",
      "en": "Boundary-reflecting DOM Element"
    },
    "meaning": {
      "zh-CN": "任意子元素沿直线运动并在四壁反射，可切换速度；区别于往返浮动。",
      "zh-TW": "任意子元素沿直線運動並在四壁反射，可切換速度；區別於往返浮動。",
      "en": "An arbitrary child travels linearly and reflects at all four walls; change speed, rather than looping a fixed float."
    },
    "use": {
      "zh-CN": "用于网页分隔和轻量品牌互动；减少动态保留静态形态和参数操作。",
      "zh-TW": "用於網頁分隔和輕量品牌互動；減少動態保留靜態形態和參數操作。",
      "en": "Use for web dividers and playful branding; reduced motion retains a static shape and working controls."
    },
    "parameters": {
      "speed": 1.5,
      "startAngle": 35,
      "startPosition": {
        "x": 20,
        "y": 20
      }
    }
  }
]
export const dailySettings=Object.fromEntries(dailySamples.map(e=>[e.slug,e.parameters]))
