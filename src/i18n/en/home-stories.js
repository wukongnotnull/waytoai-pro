import { creationStories } from './home-stories-creation.js'
import { toolsStories } from './home-stories-tools.js'
import { platformsStories } from './home-stories-platforms.js'

export const homeStories = {
  ...creationStories,
  ...toolsStories,
  ...platformsStories,
  "notch-hover": {
    "label": "Qnoto: capture an idea from the notch, save it locally as Markdown when you stop typing, then return to your work.",
    "sample": "Illustrated demo",
    "steps": [
      "An idea, mid-flow.",
      "At the notch. Ready to write.",
      "Stop typing. Saved locally.",
      "Close the note. Keep your flow."
    ],
    "workspace": "Today’s work",
    "workspaceLine": "Bring the idea to life",
    "noteTitle": "Quick idea",
    "noteText": "Build a small prototype",
    "saved": "Saved on this Mac",
    "file": "ideas.md",
    "local": "Local Markdown",
    "idea": "An idea"
  },
  "blockhoops": {
    "label": "Block Hoops: an AI-run 4v4 possession gets stuck. Raise the passing preference, watch teammates move and pass, and create a shot opportunity.",
    "sample": "Illustrated demo",
    "steps": [
      "The ball is stuck.",
      "Change the passing preference.",
      "Move. Connect. Pass again.",
      "Teamwork opens up the shot."
    ],
    "passing": "Passing",
    "before": "Fewer passes",
    "after": "More passes",
    "play": "4v4 · Strategy demo",
    "leftTeam": "SPARKS",
    "rightTeam": "TIDES",
    "score": "03 : 02",
    "ai": "AI-run game"
  },
  "distill-layers": {
    "label": "Pangu Distill: extract a bounded heuristic from source material, then apply it to a new obstacle by updating the route while keeping the goal.",
    "sample": "Illustrated demo",
    "steps": [
      "Find the threads in the material.",
      "Extract a rule. Keep its limits.",
      "A new problem blocks the route.",
      "Update the route. Keep the goal."
    ],
    "materialTitle": "Long-term thinking",
    "materialWords": [
      "Keep direction",
      "Notice change",
      "Update the route"
    ],
    "rule": "Stay the course. Update the map.",
    "boundary": "Heuristic · use with context",
    "skill": "SKILL.md",
    "question": "What if this route is blocked?",
    "goal": "Goal",
    "blocked": "Blocked",
    "reroute": "New route. Same goal.",
    "framework": "A framework you can activate"
  }
}
