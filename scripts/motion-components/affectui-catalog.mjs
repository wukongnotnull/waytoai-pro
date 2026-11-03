// Reviewed AffectUI samples; final function determines taxonomy, not the card shell.
export const affectuiSamples = [
  {
    "pack": "affectui",
    "slug": "decision-inbox",
    "id": "A001",
    "export": "DecisionInboxDemo",
    "component": "DecisionInbox",
    "path": "components/decision-inbox-clean.tsx",
    "taxonomy": [
      "forms",
      "submission"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "待决事项确认折叠队列",
      "zh-TW": "待決事項確認摺疊佇列",
      "en": "Confirm-and-fold Decision Queue"
    },
    "meaning": {
      "zh-CN": "双答案按钮改为确认行，剩余计数更新；已答行收起并展开下一待决行。",
      "zh-TW": "雙答案按鈕改為確認列，剩餘計數更新；已答列收起並展開下一待決列。",
      "en": "Two answer buttons become a confirmation; the remaining count updates, the answered row folds and the next decision opens."
    },
    "use": {
      "zh-CN": "用于本地演示人工决策队列；不执行真实审批或远程动作。",
      "zh-TW": "用於本機示範人工決策佇列；不執行真實審批或遠端動作。",
      "en": "Use for human decision queues. This demo records local choices only."
    },
    "parameters": {
      "decisions": [
        {
          "id": "layout",
          "title": "Use the compact layout?",
          "detail": "Choose one option for this local preview.",
          "primary": "Use compact",
          "secondary": "Keep spacious"
        },
        {
          "id": "digest",
          "title": "Prepare a weekly digest?",
          "detail": "This choice does not send any message.",
          "primary": "Prepare digest",
          "secondary": "Skip digest",
          "collapsed": true
        },
        {
          "id": "archive",
          "title": "Archive resolved samples?",
          "primary": "Archive samples",
          "secondary": "Keep samples",
          "collapsed": true
        }
      ]
    }
  },
  {
    "pack": "affectui",
    "slug": "email-draft",
    "id": "A002",
    "export": "EmailDraftDemo",
    "component": "EmailDraft",
    "path": "components/email-draft-clean.tsx",
    "taxonomy": [
      "forms",
      "submission"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "邮件草稿编辑与可撤销收据",
      "zh-TW": "郵件草稿編輯與可復原收據",
      "en": "Editable Email Draft and Undo Receipt"
    },
    "meaning": {
      "zh-CN": "切换收件人与语气、编辑正文、移除附件；发送或丢弃时折为收据，可撤销还原。",
      "zh-TW": "切換收件者與語氣、編輯內文、移除附件；傳送或捨棄時摺為收據，可復原。",
      "en": "Switch recipient and tone, edit text and remove attachments; send or discard folds the draft into a reversible receipt."
    },
    "use": {
      "zh-CN": "用于邮件草稿人工审核；发送仅改变本地状态，不传送邮件。",
      "zh-TW": "用於郵件草稿人工審閱；傳送僅改變本機狀態，不傳送郵件。",
      "en": "Use for reviewing drafted email. Send changes local demo state and never sends email."
    },
    "parameters": {
      "reference": "DRAFT-104",
      "account": "Local design review",
      "amount": "Preview",
      "status": "Ready for review",
      "agent": "Local draft assistant",
      "contacts": [
        {
          "name": "Sam Lee",
          "email": "sam@example.com"
        },
        {
          "name": "Ari Chen",
          "email": "ari@example.com"
        }
      ],
      "attachment": "design-notes.pdf",
      "link": {
        "label": "Review notes",
        "href": "#local-notes"
      }
    }
  },
  {
    "pack": "affectui",
    "slug": "smart-recommendation",
    "id": "A003",
    "export": "SmartRecommendationDemo",
    "component": "SmartRecommendation",
    "path": "components/smart-recommendation-clean.tsx",
    "taxonomy": [
      "forms",
      "selection"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "信号分级建议与替代采纳",
      "zh-TW": "訊號分級建議與替代採納",
      "en": "Signal-ranked Recommendation and Undo"
    },
    "meaning": {
      "zh-CN": "展开理由，替代选项更换说明和信号条；采纳改为确认，可撤销。",
      "zh-TW": "展開理由，替代選項更換說明和訊號條；採納改為確認，可復原。",
      "en": "Open the reason; alternatives replace the reason and signal bars; accept shows confirmation with undo."
    },
    "use": {
      "zh-CN": "用于可解释的产品建议；信号级别为预设样例，不是模型置信度。",
      "zh-TW": "用於可解釋的產品建議；訊號等級為預設範例，不是模型信賴度。",
      "en": "Use for explainable recommendations. Signal levels are preset sample data, not model confidence."
    },
    "parameters": {
      "title": "Choose a sync strategy",
      "options": [
        {
          "id": "incremental",
          "label": "Incremental sync",
          "reason": "Only a few sample rows changed.",
          "signal": 3
        },
        {
          "id": "full",
          "label": "Full refresh",
          "reason": "Rebuild every sample row from scratch.",
          "signal": 1
        }
      ]
    }
  },
  {
    "pack": "affectui",
    "slug": "comment-thread",
    "id": "A004",
    "export": "CommentThreadDemo",
    "component": "CommentThread",
    "path": "components/comment-thread-clean.tsx",
    "taxonomy": [
      "pages",
      "apps"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "回复追加与执行详情对话串",
      "zh-TW": "回覆追加與執行詳情討論串",
      "en": "Reply Thread with Expandable Details"
    },
    "meaning": {
      "zh-CN": "提交本地回复会追加消息和示例答复；助手状态可展开执行明细，对话高度随内容调整。",
      "zh-TW": "提交本機回覆會追加訊息和範例答覆；助手狀態可展開執行明細，對話高度隨內容調整。",
      "en": "Submit a local reply to append messages; assistant status expands execution details while the thread height adapts."
    },
    "use": {
      "zh-CN": "用于记录内的讨论与执行报告；答复是本地固定样例，不调用AI服务。",
      "zh-TW": "用於記錄內的討論與執行報告；答覆是本機固定範例，不呼叫AI服務。",
      "en": "Use for record discussions and execution reports. Replies are fixed local samples without an AI service."
    },
    "parameters": {
      "title": "Design review",
      "currentUserName": "Sam",
      "assistantName": "Local assistant"
    }
  },
  {
    "pack": "affectui",
    "slug": "tool-call-card",
    "id": "A005",
    "export": "ToolCallCardDemo",
    "component": "ToolCallCard",
    "path": "components/tool-call-card-clean.tsx",
    "taxonomy": [
      "overlays",
      "feedback"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "工具调用参数结果与重试",
      "zh-TW": "工具呼叫參數結果與重試",
      "en": "Tool Arguments, Results and Retry"
    },
    "meaning": {
      "zh-CN": "展开工具调用的JSON参数、结果和截断内容；错误可重试为成功，状态图标实际绘制。",
      "zh-TW": "展開工具呼叫的JSON參數、結果和截斷內容；錯誤可重試為成功，狀態圖示實際繪製。",
      "en": "Expand JSON arguments and results, reveal capped blocks and retry an error into a drawn success state."
    },
    "use": {
      "zh-CN": "用于开发者工具调用检查；重试仅切换本地样例，内层复制如受限会如实反馈。",
      "zh-TW": "用於開發者工具呼叫檢查；重試僅切換本機範例，內層複製若受限會如實回饋。",
      "en": "Use for developer tool inspection. Retry switches local samples; restricted inner copying never claims success."
    },
    "parameters": {
      "name": "inspect_layout",
      "summary": "Inspect a local layout sample",
      "defaultOpen": true,
      "duration": 320,
      "maxCodeHeight": 96,
      "args": {
        "sample": "motion-preview",
        "width": 390
      },
      "error": "Local sample failed; retry to inspect the result."
    }
  },
  {
    "pack": "affectui",
    "slug": "message-actions",
    "id": "A006",
    "export": "MessageActionsDemo",
    "component": "MessageActions",
    "path": "components/message-actions-clean.tsx",
    "taxonomy": [
      "actions",
      "buttons"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "消息版本切换与分层反馈",
      "zh-TW": "訊息版本切換與分層回饋",
      "en": "Message Versions and Feedback Reasons"
    },
    "meaning": {
      "zh-CN": "再生成增加本地版本，前后按钮交叉淡入正文；负反馈展开原因和自定义字段，播放按钮切换静态等化器。",
      "zh-TW": "重新產生增加本機版本，前後按鈕交叉淡入內文；負回饋展開原因和自訂欄位，播放按鈕切換靜態等化器。",
      "en": "Regenerate adds a local version; previous and next crossfade text; negative feedback expands reasons and a custom field; playback toggles an equalizer."
    },
    "use": {
      "zh-CN": "用于AI消息操作栏示意；文本版本固定本地生成，播放仅状态预览，不发声、不调用模型。",
      "zh-TW": "用於AI訊息操作列示意；文字版本固定本機產生，播放僅狀態預覽，不發聲、不呼叫模型。",
      "en": "Use for AI message action bars. Versions are fixed local samples and playback is silent state preview."
    },
    "parameters": {
      "actions": [
        "regenerate",
        "feedback",
        "speak"
      ],
      "reasons": [
        "Correctness",
        "Too long",
        "Other"
      ],
      "quiet": false
    }
  },
  {
    "pack": "affectui",
    "slug": "filter-menu",
    "id": "A007",
    "export": "FilterMenuDemo",
    "component": "FilterMenu",
    "path": "components/filter-menu-clean.tsx",
    "taxonomy": [
      "forms",
      "filters"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "键盘分组筛选与溢出标签",
      "zh-TW": "鍵盤分組篩選與溢出標籤",
      "en": "Keyboard Filter Groups and Overflow Chips"
    },
    "meaning": {
      "zh-CN": "折叠分组复选框可用方向键移动；选中项生成单行标签，超宽折为+N，可逐项移除或清空。",
      "zh-TW": "摺疊分組核取方塊可用方向鍵移動；選中項目產生單行標籤，超寬摺為+N，可逐項移除或清空。",
      "en": "Arrow keys navigate collapsible checkbox groups; selected filters form measured single-line chips with +N overflow, remove and clear."
    },
    "use": {
      "zh-CN": "用于多条件筛选面板；本例只展示选择值，不过滤远程数据。",
      "zh-TW": "用於多條件篩選面板；本例只展示選擇值，不篩選遠端資料。",
      "en": "Use for compound filter panels. This example exposes chosen values without filtering remote data."
    },
    "parameters": {
      "title": "Sample filters",
      "groups": [
        {
          "id": "priority",
          "label": "Priority",
          "chipPrefix": "Priority: ",
          "options": [
            {
              "id": "high",
              "label": "High"
            },
            {
              "id": "low",
              "label": "Low"
            }
          ]
        },
        {
          "id": "state",
          "label": "State",
          "chipPrefix": "State: ",
          "options": [
            {
              "id": "open",
              "label": "Open"
            },
            {
              "id": "closed",
              "label": "Closed"
            }
          ]
        }
      ],
      "defaultOpen": [
        "priority",
        "state"
      ]
    }
  },
  {
    "pack": "affectui",
    "slug": "notification-stack",
    "id": "A008",
    "export": "NotificationStackDemo",
    "component": "NotificationStack",
    "path": "components/notification-stack-clean.tsx",
    "taxonomy": [
      "overlays",
      "feedback"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "逐张移除的通知景深栈",
      "zh-TW": "逐張移除的通知景深堆疊",
      "en": "Dismissible Depth-stack Notices"
    },
    "meaning": {
      "zh-CN": "后排通知缩小露边且不可操作；关闭前排时滑离，下一张前进并按真实高度调整容器。",
      "zh-TW": "後排通知縮小露邊且不可操作；關閉前排時滑離，下一張前進並按真實高度調整容器。",
      "en": "Rear notices peek at smaller scale and stay inert; dismissing the front advances the next card and adapts the stack height."
    },
    "use": {
      "zh-CN": "用于需要逐张处理的通知队列；不请求通知权限、不发送系统通知。",
      "zh-TW": "用於需要逐張處理的通知佇列；不請求通知權限、不傳送系統通知。",
      "en": "Use for notices handled one by one. No system notification permission or delivery is involved."
    },
    "parameters": {
      "notices": [
        {
          "id": "notice-one",
          "badge": "Local notice",
          "title": "First sample notice",
          "text": "Dismiss this front card to reveal the next one.",
          "pattern": "orbit"
        },
        {
          "id": "notice-two",
          "badge": "Update",
          "title": "Second sample notice",
          "text": "This card has moved forward in the stack.",
          "pattern": "grid"
        },
        {
          "id": "notice-three",
          "badge": "Ready",
          "title": "Last sample notice",
          "text": "The stack becomes empty after this card.",
          "pattern": "rays"
        }
      ]
    }
  },
  {
    "pack": "affectui",
    "slug": "tips-panel",
    "id": "A009",
    "export": "TipsPanelDemo",
    "component": "TipsPanel",
    "path": "components/tips-panel-clean.tsx",
    "taxonomy": [
      "overlays",
      "feedback"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "操作提示网格与完成计数",
      "zh-TW": "操作提示網格與完成計數",
      "en": "Actionable Tip Grid and Completion Count"
    },
    "meaning": {
      "zh-CN": "响应式提示网格错时显现；每项操作变为完成反馈并更新计数，标题和关闭行固定、列表独立滚动。",
      "zh-TW": "響應式提示網格錯時顯現；每項操作變為完成回饋並更新計數，標題和關閉列固定、清單獨立捲動。",
      "en": "A responsive tip grid staggers in; each action becomes a completion state and updates the count while the list scrolls independently."
    },
    "use": {
      "zh-CN": "用于可独立完成的引导建议；动作只改变本地完成状态。",
      "zh-TW": "用於可獨立完成的引導建議；動作只改變本機完成狀態。",
      "en": "Use for independent onboarding tips. Actions change local completion state only."
    },
    "parameters": {
      "title": "Try these local tips",
      "tips": [
        {
          "id": "shortcuts",
          "title": "Keyboard shortcuts",
          "description": "Enable shortcut hints for this sample.",
          "action": "Enable hints",
          "doneLabel": "Hints enabled",
          "primary": true
        },
        {
          "id": "compact",
          "title": "Compact display",
          "description": "Choose a compact view in this sample.",
          "action": "Use compact view",
          "doneLabel": "Compact selected"
        },
        {
          "id": "review",
          "title": "Review notes",
          "description": "Mark the sample notes as reviewed.",
          "action": "Mark reviewed",
          "doneLabel": "Reviewed"
        }
      ]
    }
  },
  {
    "pack": "affectui",
    "slug": "layer-stack",
    "id": "A010",
    "export": "LayerStackDemo",
    "component": "LayerStack",
    "path": "illustrations/layer-stack.tsx",
    "taxonomy": [
      "graphics",
      "shapes"
    ],
    "triggers": [
      "click"
    ],
    "name": {
      "zh-CN": "逐层提起的能力架构图",
      "zh-TW": "逐層提起的能力架構圖",
      "en": "Selectable Exploded Capability Layers"
    },
    "meaning": {
      "zh-CN": "点击或方向键选中能力，对应等距层上提并发光，其他层让位，右侧选中条同步移动。",
      "zh-TW": "點擊或方向鍵選中能力，對應等距圖層上提並發光，其他圖層讓位，右側選中條同步移動。",
      "en": "Click or arrow through capabilities to lift the corresponding isometric layer, open gaps and move the selected-row pill."
    },
    "use": {
      "zh-CN": "用于最多五层的产品架构讲解；是局部交互插图，不是实际页面导航。",
      "zh-TW": "用於最多五層的產品架構講解；是區域互動插圖，不是實際頁面導覽。",
      "en": "Use for explaining up to five product layers. This is an interactive illustration, not page navigation."
    },
    "parameters": {
      "items": [
        {
          "title": "Events",
          "hint": "Input",
          "icon": "bolt"
        },
        {
          "title": "Data",
          "hint": "Context",
          "icon": "database"
        },
        {
          "title": "Connections",
          "hint": "APIs",
          "icon": "plug"
        },
        {
          "title": "Models",
          "hint": "Routing",
          "icon": "spark"
        },
        {
          "title": "Tracing",
          "hint": "Output",
          "icon": "pulse"
        }
      ],
      "defaultIndex": 0,
      "interval": 2600
    }
  }
]
export const affectuiSettings = Object.fromEntries(affectuiSamples.map(sample=>[sample.slug,sample.parameters]))
