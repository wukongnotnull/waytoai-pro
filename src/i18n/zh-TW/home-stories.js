import { creationStories } from './home-stories-creation.js'
import { toolsStories } from './home-stories-tools.js'
import { platformsStories } from './home-stories-platforms.js'

export const homeStories = {
  ...creationStories,
  ...toolsStories,
  ...platformsStories,
  "notch-hover": {
    "label": "Qnoto：工作中隨手記下靈感，停筆自動儲存為本機Markdown，收回筆記後繼續工作",
    "sample": "劇情示意",
    "steps": [
      "想法來了，工作先別停",
      "移到瀏海，隨手寫下來",
      "停筆即存，本機Markdown",
      "收回筆記，繼續手頭的事"
    ],
    "workspace": "今日工作",
    "workspaceLine": "把想法做出來",
    "noteTitle": "靈感",
    "noteText": "先做一個小原型",
    "saved": "已留在本機",
    "file": "ideas.md",
    "local": "本機Markdown",
    "idea": "有個想法"
  },
  "blockhoops": {
    "label": "Block Hoops：4v4比賽中持球受阻，調整傳球偏好後隊友接應、連續傳導，創造出手機會",
    "sample": "劇情示意",
    "steps": [
      "持球受阻，接應還沒出現",
      "調整偏好，讓球流動起來",
      "隊友接應，連續傳導",
      "配合，為出手創造空間"
    ],
    "passing": "傳球偏好",
    "before": "少傳球",
    "after": "多傳球",
    "play": "4v4 · 策略示意",
    "leftTeam": "SPARKS",
    "rightTeam": "TIDES",
    "score": "03 : 02",
    "ai": "AI自動運行"
  },
  "distill-layers": {
    "label": "盤古蒸餾：從長期主義材料提煉「堅持不等於不改地圖」的啟發式模型，在新問題中調整路徑、保留目標",
    "sample": "劇情示意",
    "steps": [
      "把零散材料讀成線索",
      "提煉規則，也保留邊界",
      "新問題來了，原路受阻",
      "換一條路，目標仍在"
    ],
    "materialTitle": "長期主義",
    "materialWords": [
      "堅持方向",
      "觀察變化",
      "調整路徑"
    ],
    "rule": "堅持 ≠ 不改地圖",
    "boundary": "啟發式 · 有邊界",
    "skill": "SKILL.md",
    "question": "這條路走不通了？",
    "goal": "目標",
    "blocked": "受阻",
    "reroute": "調整路徑，保留目標",
    "framework": "可啟動的思維框架"
  }
}
