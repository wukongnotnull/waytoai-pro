export const toolsStories = {
  'git-graph': {
    label: 'Wukong Git Graph：從提交清單看清分支與合流，選擇一個提交查看檔案變更，全程唯讀',
    sample: '劇情示意', product: 'Wukong Git Graph',
    steps: ['提交很多，關係還不清楚', '順著節點，看清分支', '選取提交，展開檔案變更', '分支與合流，一圖讀懂'],
    history: '提交歷史', changes: '檔案變更', readonly: '唯讀查看', selected: '選取提交',
  },
  tape: {
    label: 'Chrono Bee：零散的一天從目前任務開始計時，時間段進入當天時間軸，再按類別回看時間去向，本機優先',
    sample: '劇情示意', product: 'Chrono Bee',
    steps: ['一天零散，時間去了哪裡', '選定目前任務，開始計時', '記下的時間，歸入今天', '回看類別，看清時間去向'],
    today: '今天', focus: '專注', learn: '學習', rest: '休息', review: '時間去向', local: '本機優先',
  },
  'plan-apply': {
    label: 'Vole：掃描散落檔案，先預覽清理計畫並保留專案檔案，執行已審閱計畫後候選進入可復原的垃圾桶',
    sample: '劇情示意', product: 'Vole',
    steps: ['檔案散落，先掃描候選', '產生plan，逐項看清', '保留專案，再審閱計畫', '執行已審閱計畫，可復原'],
    plan: '預覽計畫', candidates: '候選檔案', keep: '保留專案', reviewed: '已審閱', apply: '執行計畫', recoverable: '可復原',
  },
  'engineering-pipeline': {
    label: 'Wukong Code：同一個匯出任務從模糊需求到明確驗收，先看到測試失敗，再實作並讓同一測試通過，最後審閱驗證',
    sample: '劇情示意', product: 'Wukong Code',
    steps: ['需求模糊，先明確目標', '寫下spec，讓驗收可檢查', '先見失敗，再補上實作', '同一測試通過，再審閱驗證'],
    task: '匯出檔案', acceptance: '檔案可讀 · 測試可驗', fail: '失敗', pass: '通過', reviewed: '審閱與驗證',
  },
}
