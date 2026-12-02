const l = (cn, tw, en) => ({ 'zh-CN': cn, 'zh-TW': tw, en })

export const htmlDemo = {
  pack: 'mengto', slug: 'scrubbable-product-demo', id: 'MT001',
  path: 'agent-skills/web-design/html-demo/demo/index.html',
  collectionUrl: 'https://prompt-motion.com/mengto-a7f4679',
  component: 'HTMLDemo.mount', taxonomy: ['media', 'playback'], triggers: ['auto', 'click', 'drag'],
  name: l('可拖动时间轴的产品演示', '可拖曳時間軸的產品示範', 'Scrubbable Product Demo'),
  meaning: l(
    '同一条时间轴驱动光标输入、扫线显影和图片展开。可暂停、拖动进度或跳到任一步。',
    '同一條時間軸驅動游標輸入、掃線顯影和圖片展開。可暫停、拖曳進度或跳到任一步。',
    'A single clock drives cursor typing, a scan-line reveal and an expanding image. Pause, scrub or jump to any step.'
  ),
  use: l(
    '用于官网或文档中的产品功能演示，访客可以逐步查看界面状态。示例中的图片和操作均为本地素材。',
    '用於官網或文件中的產品功能示範，訪客可以逐步查看介面狀態。範例中的圖片和操作均為本機素材。',
    'Use in landing pages or docs so visitors can inspect each UI state in a walkthrough. The artwork and simulated actions are local.'
  ),
  ask: l('用 HTMLDemo.mount 为我的产品实现可拖动时间轴的交互演示。', '用 HTMLDemo.mount 為我的產品實作可拖曳時間軸的互動示範。', 'Build a scrubbable walkthrough of my product using HTMLDemo.mount.'),
  parameters: { stage: [1200, 750], steps: [6, 6.5, 5.6], duration: 18.1, tickMs: 40 },
  spec: l(
    ['按时间绘制三个 DOM 场景：输入 6 秒、扫线显影 6.5 秒、展开 5.6 秒；按比例缩放 1200 × 750 舞台。', '使用原生按钮和滑杆控制播放、跳步和进度。减少动态时显示各步的静态末帧。', '保留指针缓动、显影遮罩和展开动线。用自有素材替换演示内容，资源应随工程本地提供。'],
    ['按時間繪製三個 DOM 場景：輸入 6 秒、掃線顯影 6.5 秒、展開 5.6 秒；按比例縮放 1200 × 750 舞台。', '使用原生按鈕和滑桿控制播放、跳步和進度。減少動態時顯示各步的靜態末幀。', '保留指標緩動、顯影遮罩和展開動線。用自有素材替換示範內容，資源應隨專案在本機提供。'],
    ['Draw three DOM scenes from elapsed time: typing for 6 s, scan reveal for 6.5 s and expand for 5.6 s. Scale the 1200 × 750 stage as a unit.', 'Use native buttons and a range input for playback, step selection and scrubbing. Show each selected step’s end frame with reduced motion.', 'Keep the pointer easing, reveal mask and expand path. Replace the sample artwork with assets you own and ship them with the reference.']
  ),
}
