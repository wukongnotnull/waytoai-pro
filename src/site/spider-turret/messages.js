import { common as commonCN } from '../../i18n/zh-CN/common.js'
import { common as commonTW } from '../../i18n/zh-TW/common.js'
import { common as commonEN } from '../../i18n/en/common.js'

// Original artwork labels are keys shared by server HTML and live telemetry.
const rows = `Interactive 3D artwork|交互式 3D 创意作品|互動式 3D 創意作品
State:|状态：|狀態：
Idle|待机|待機
Fired:|已发射：|已發射：
rds|发|發
19 active joints|19 个活动关节|19 個活動關節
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
Dimensions and quick views|设定尺寸与快捷视角|設定尺寸與快捷視角
Fictional design · all specifications are illustrative|虚构设计 · 所有参数均为作品设定|虛構設計 · 所有參數均為作品設定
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
The 3D context was lost. Reload the page to try again.|三维渲染已中断，请重新加载页面|三維渲染已中斷，請重新載入頁面
Low frame rate detected. Render quality was reduced; all controls remain available.|检测到帧率较低，已降低画质，所有操作仍可使用|偵測到幀率較低，已降低畫質，所有操作仍可使用
The interactive scene could not load. Reload the page to try again.|交互场景加载失败，请重新加载页面|互動場景載入失敗，請重新載入頁面
Loading the 3D scene…|正在加载三维场景…|正在載入三維場景…
Enable JavaScript to use the interactive scene.|请启用 JavaScript 以体验交互场景|請啟用 JavaScript 以體驗互動場景
Drag to rotate · scroll or pinch to zoom · choose a motion below|拖动旋转 · 滚轮或双指缩放 · 在下方选择动作|拖曳旋轉 · 滾輪或雙指縮放 · 在下方選擇動作
Back to WayToAI|返回 AI 之道|返回 AI 之道
Explore a fictional quadruped robot in your browser: motion, aiming, wireframe and exploded views.|在浏览器中探索虚构四足机器人，体验动作、瞄准、线框与爆炸图|在瀏覽器中探索虛構四足機器人，體驗動作、瞄準、線框與爆炸圖`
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
