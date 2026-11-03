import { creationStories } from './home-stories-creation.js'
import { toolsStories } from './home-stories-tools.js'
import { platformsStories } from './home-stories-platforms.js'

export const homeStories = {
  ...creationStories,
  ...toolsStories,
  ...platformsStories,
  "notch-hover": {
    "label": "Qnoto：工作中随手记下灵感，停笔自动保存为本机Markdown，收回笔记后继续工作",
    "sample": "剧情示意",
    "steps": [
      "想法来了，工作先别停",
      "移到刘海，随手写下来",
      "停笔即存，本机Markdown",
      "收回笔记，继续手头的事"
    ],
    "workspace": "今日工作",
    "workspaceLine": "把想法做出来",
    "noteTitle": "灵感",
    "noteText": "先做一个小原型",
    "saved": "已留在本机",
    "file": "ideas.md",
    "local": "本机Markdown",
    "idea": "有个想法"
  },
  "blockhoops": {
    "label": "Block Hoops：4v4比赛中持球受阻，调整传球偏好后队友接应、连续传导，创造出手机会",
    "sample": "剧情示意",
    "steps": [
      "持球受阻，接应还没出现",
      "调整偏好，让球流动起来",
      "队友接应，连续传导",
      "配合，为出手创造空间"
    ],
    "passing": "传球偏好",
    "before": "少传球",
    "after": "多传球",
    "play": "4v4 · 策略演示",
    "leftTeam": "SPARKS",
    "rightTeam": "TIDES",
    "score": "03 : 02",
    "ai": "AI自动运行"
  },
  "distill-layers": {
    "label": "盘古蒸馏：从长期主义材料提炼“坚持不等于不改地图”的启发式模型，在新问题中调整路径、保留目标",
    "sample": "剧情示意",
    "steps": [
      "把零散材料读成线索",
      "提炼规则，也保留边界",
      "新问题来了，原路受阻",
      "换一条路，目标仍在"
    ],
    "materialTitle": "长期主义",
    "materialWords": [
      "坚持方向",
      "观察变化",
      "调整路径"
    ],
    "rule": "坚持 ≠ 不改地图",
    "boundary": "启发式 · 有边界",
    "skill": "SKILL.md",
    "question": "这条路走不通了？",
    "goal": "目标",
    "blocked": "受阻",
    "reroute": "调整路径，保留目标",
    "framework": "可激活的思维框架"
  }
}
