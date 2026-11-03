import { common as commonCN } from '../../i18n/zh-CN/common.js'
import { common as commonTW } from '../../i18n/zh-TW/common.js'
import { common as commonEN } from '../../i18n/en/common.js'

// Original artwork labels are keys shared by server HTML and live telemetry.
const rows = `Interactive 3D artwork|交互式 3D 创意作品|互動式 3D 創意作品
State|状态|狀態
Idle|待机|待機
Fired|已发射|已發射
rds|发|發
Active joints|活动关节|活動關節
Camera|镜头|鏡頭
3/4 Studio|斜侧视角|斜側視角
Front|正面|正面
Side|侧面|側面
Rear|背面|背面
Low|低视角|低視角
360° Orbit|360° 环绕|360° 環繞
Aim the head with the pointer, click the stage to fire|移动指针瞄准，点击场景开火|移動指標瞄準，點擊場景開火
Live control|实时瞄准|即時瞄準
3D model of the spider turret. Drag to orbit, scroll to zoom.|Spider Turret 三维模型，拖动旋转，滚轮或双指缩放|Spider Turret 三維模型，拖曳旋轉，滾輪或雙指縮放
000° N · Turret bore axis|000° N · 炮口朝向|000° N · 炮口朝向
Turret bore axis|炮口朝向|炮口朝向
Kinematics & rotor|运动与转子|運動與轉子
Standing|站立|站立
4-limb gait & yaw|四足步态与转向|四足步態與轉向
6×28mm bore rotor|六管转子 · 28mm|六管轉子 · 28mm
Rotary cadence|转子转速|轉子轉速
28°C Cold|28°C 冷却|28°C 冷卻
Barrel core|炮管温度|炮管溫度
Gimbal aim|云台角度|雲台角度
Clearance|离地高度|離地高度
Dimensions|设定尺寸|設定尺寸
Height|高度|高度
Length|长度|長度
148 parts|148 个部件|148 個部件
Top|俯视|俯視
Sub-assembly CAD blueprints|组件设计图|組件設計圖
3 modules|3 个模块|3 個模組
6-barrel gatling cannon|六管旋转炮|六管旋轉炮
Side elevation of the gatling cannon|旋转炮侧视图|旋轉炮側視圖
Caliber|口径|口徑
Breech|炮尾|炮尾
Rotary drum|旋转弹鼓|旋轉彈鼓
Max feed|最大射速|最大射速
Spherical head & exhausts|球形头部与排气管|球形頭部與排氣管
Elevation of the spherical head|球形头部视图|球形頭部視圖
Optics|视觉|視覺
T-visor + cam|T 形目镜与相机|T 形目鏡與相機
Manifold|排气|排氣
6× exhausts|6 根排气管|6 根排氣管
Gimbal|云台|雲台
Articulated spider limb|关节机械足|關節機械足
Elevation of one spider limb|单足结构视图|單足結構視圖
Femur L1|上肢 L1|上肢 L1
310mm I-beam|310mm 工字梁|310mm 工字樑
Tibia L2|下肢 L2|下肢 L2
355mm shin|355mm 小腿|355mm 小腿
Anchor|足端|足端
2-pad pincer|双垫夹爪|雙墊夾爪
Turret controls|机器人控制|機器人控制
Gait|步态|步態
Stand|站立|站立
Walk|行走|行走
Sprint|奔跑|奔跑
Turn|转向|轉向
Sit|坐下|坐下
Head yaw|头部转向，左右方向键调整转向，上下方向键调整俯仰|頭部轉向，左右方向鍵調整轉向，上下方向鍵調整俯仰
Head 360°|头部 360°|頭部 360°
Fire gatling|开火|開火
Audio|声音|聲音
Sound effects|音效|音效
Music|背景音乐|背景音樂
Display|显示|顯示
Wireframe|线框|線框
Explode|爆炸图|爆炸圖
Reset turret|重置机器人|重設機器人
Firing|发射中|發射中
Firing…|发射中…|發射中…
Walking|行走中|行走中
Sprinting|奔跑中|奔跑中
Pivot turn|原地转向|原地轉向
Pivoting|转向中|轉向中
Sitting crouch|下蹲|下蹲
Crouched|已蹲下|已蹲下
Cold|冷却|冷卻
Warm|温热|溫熱
Hot|高温|高溫
Audio is not supported in this browser|此浏览器不支持音频|此瀏覽器不支援音訊
WebGL is unavailable. Try a browser with hardware acceleration.|无法启动 WebGL，请使用支持硬件加速的浏览器|無法啟動 WebGL，請使用支援硬體加速的瀏覽器
The 3D context was lost. Retry the scene.|三维渲染已中断，请重试场景。|三維渲染已中斷，請重試場景。
The 3D context was lost. Reload the page to try again.|三维渲染已中断，请重新加载页面|三維渲染已中斷，請重新載入頁面
Low frame rate detected. Render quality was reduced; all controls remain available.|检测到帧率较低，已降低画质，所有操作仍可使用|偵測到幀率較低，已降低畫質，所有操作仍可使用
The interactive scene could not load. Reload the page to try again.|交互场景加载失败，请重新加载页面|互動場景載入失敗，請重新載入頁面
Loading the 3D scene…|正在加载三维场景…|正在載入三維場景…
Enable JavaScript to use the interactive scene.|请启用 JavaScript 以体验交互场景|請啟用 JavaScript 以體驗互動場景
Drag to rotate · scroll or pinch to zoom · choose a motion below|拖动旋转 · 滚轮或双指缩放 · 在下方选择动作|拖曳旋轉 · 滾輪或雙指縮放 · 在下方選擇動作
Explore a fictional quadruped robot in your browser: motion, aiming, wireframe and exploded views.|在浏览器中探索虚构四足机器人，体验动作、瞄准、线框与爆炸图|在瀏覽器中探索虛構四足機器人，體驗動作、瞄準、線框與爆炸圖
User manual|操作手册|操作手冊
Close|关闭|關閉
Start exploring|开始探索|開始探索
Explore the model, combine motions and views, and watch the live instruments respond.|切换镜头与动作，组合瞄准、线框和爆炸图，观察实时参数的变化。|切換鏡頭與動作，組合瞄準、線框和爆炸圖，觀察即時參數的變化。
Views and zoom|视角与缩放|視角與縮放
Drag the scene to rotate the camera; scroll or pinch to zoom. Choose a fixed view at the top. Turn off 360° Orbit to hold the camera still.|拖动场景旋转镜头，用滚轮或双指缩放。顶部可选择固定视角；想让镜头停住，请关闭“360°环绕”。|拖曳場景旋轉鏡頭，用滾輪或雙指縮放。頂部可選擇固定視角；想讓鏡頭停住，請關閉「360°環繞」。
Motions|动作与步态|動作與步態
Use Stand, Walk, Sprint, Turn or Sit in the bottom bar. Watch the gait diagram and clearance change. Motions can be combined with camera and display modes.|在底部选择站立、行走、奔跑、转向或坐下，观察步态图示和离地高度。动作可以与镜头和显示模式组合使用。|在底部選擇站立、行走、奔跑、轉向或坐下，觀察步態圖示和離地高度。動作可以與鏡頭和顯示模式組合使用。
Aim and fire|瞄准与开火|瞄準與開火
Enable Live control, move the pointer over the scene to aim, and click the scene to fire. This mode turns off orbit and camera dragging; switch it off to rotate the camera again. Hold Fire gatling for continuous fire, or focus the button and press Enter or Space for a burst.|开启“实时瞄准”，在场景中移动指针瞄准，点击场景开火。此模式会关闭自动环绕和拖动镜头，关闭后可再次拖动旋转。按住底部“开火”持续射击，或聚焦按钮后按 Enter、空格发射一轮。|開啟「即時瞄準」，在場景中移動指標瞄準，點擊場景開火。此模式會關閉自動環繞和拖曳鏡頭，關閉後可再次拖曳旋轉。按住底部「開火」持續射擊，或聚焦按鈕後按 Enter、空白鍵發射一輪。
Precise aiming|精细调整云台|精細調整雲台
Drag the round Head dial to change yaw. Focus the dial with Tab: Left and Right adjust yaw, Up and Down adjust pitch. Hold Shift with Left or Right for larger turns.|拖动底部圆形转盘调整头部方向。用 Tab 聚焦转盘后，左右方向键调整水平转向，上下方向键调整俯仰；按住 Shift 再按左右键可加大转向幅度。|拖曳底部圓形轉盤調整頭部方向。用 Tab 聚焦轉盤後，左右方向鍵調整水平轉向，上下方向鍵調整俯仰；按住 Shift 再按左右鍵可加大轉向幅度。
Wireframe and exploded view|线框与爆炸图|線框與爆炸圖
Wireframe reveals the mesh. Explode separates the components. Both can be enabled together, including while the robot moves. Click either button again to turn that mode off.|“线框”显示模型网格，“爆炸图”展开组件结构。两者可以同时开启，也可配合动作观察机械联动；再次点击对应按钮即可关闭。|「線框」顯示模型網格，「爆炸圖」展開組件結構。兩者可以同時開啟，也可配合動作觀察機械連動；再次點擊對應按鈕即可關閉。
Sound and reset|声音与重置|聲音與重設
Sound effects and Music start off on every visit and can be switched independently. Reset returns to Stand and the studio view, clears the shot count, and turns off Live control, Wireframe and Explode. Reset keeps your audio choices for this visit only.|音效与背景音乐每次访问时默认关闭，可分别开启。“重置”恢复站立和斜侧视角，清空发射计数，并关闭实时瞄准、线框和爆炸图；仅保留本次访问的声音选择。|音效與背景音樂每次造訪時預設關閉，可分別開啟。「重設」恢復站立和斜側視角，清空發射計數，並關閉即時瞄準、線框和爆炸圖；僅保留本次造訪的聲音選擇。
Try these combinations|试试这些玩法|試試這些玩法
Sprint + Low view + 360° Orbit: watch the gait from every angle.|奔跑＋低视角＋360°环绕：从不同角度观察四足步态。|奔跑＋低視角＋360°環繞：從不同角度觀察四足步態。
Stand + Live control + Fire: practice aiming with the pointer.|站立＋实时瞄准＋开火：体验指针瞄准与连续射击。|站立＋即時瞄準＋開火：體驗指標瞄準與連續射擊。
Side view + Wireframe + Explode: inspect the joints and rotor.|侧面＋线框＋爆炸图：观察关节、转子和组件结构。|側面＋線框＋爆炸圖：觀察關節、轉子和組件結構。`
const dictionaries = { 'zh-CN': {}, 'zh-TW': {} }
for (const row of rows.split('\n')) {
  const [key, cn, tw] = row.split('|')
  dictionaries['zh-CN'][key] = cn
  dictionaries['zh-TW'][key] = tw
}
export function translateSpiderText(locale, text) {
  return locale === 'en' ? text : (dictionaries[locale] ?? dictionaries['zh-CN'])[text] ?? text
}
export function getSpiderMessages(locale = 'zh-CN') {
  const lang = ['zh-CN', 'zh-TW', 'en'].includes(locale) ? locale : 'zh-CN'
  return { locale: lang, common: { 'zh-CN': commonCN, 'zh-TW': commonTW, en: commonEN }[lang], t: text => translateSpiderText(lang, text) }
}
