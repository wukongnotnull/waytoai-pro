export const panguDistillLanding = {
  meta: {
    title: 'Pangu Distill — Extract runnable thinking frameworks from anything',
    description:
      'A distillation skill for coding agents. Pull a runnable thinking framework from an idea, yourself, or a conversation. Install from the repository.',
  },
  brandHomeLabel: 'WayToAI',
  productLabel: 'Pangu Distill',
  actions: {
    install: 'Install',
    github: 'View GitHub',
    installFull: 'Install Pangu Distill',
    openRepo: 'Open repository',
    installRepo: 'Install from the repo',
  },
  links: {
    install: 'https://github.com/wukongnotnull/pangu-distill/blob/main/README_EN.md#quick-install',
    github: 'https://github.com/wukongnotnull/pangu-distill',
  },
  hero: {
    eyebrow: 'Pangu Distill',
    title: 'Extract runnable thinking frameworks from anything',
    lead: 'Install it on a coding agent. Distillation yields an activatable Skill, not a summary.',
    detail: 'An idea, yourself, or a conversation can all be distilled.',
    trust: 'Claude Code · Cursor · Codex · OpenClaw · Gemini CLI · Apache-2.0',
  },
  pain: {
    kicker: 'Pain',
    title: 'Quotes and summaries are not runnable',
    lede: 'An agent can recite “persist” and still fail to judge by a framework when it matters.',
    items: [
      { title: 'It recites, it does not judge', body: 'Ask for a trade-off and the answer slides back into slogans.' },
      { title: 'Quotes without triggers', body: 'You never know when to pick up which line.' },
      { title: 'Conclusions without bounds', body: 'If failure conditions are unwritten, people pretend it always works.' },
    ],
    close: 'Not a prettier summary. A Skill the agent can think with.',
  },
  demo: {
    kicker: 'Demo',
    title: 'Distill “long-termism” and you do not get the word “persist”',
    lede: 'One full distillation. Delivery: mental models with triggers, plus honest boundaries.',
    after: 'Afterward the agent judges by these models, not by “stay the course.”',
    transcript: `User      ❯ Distill "long-termism"

Pangu     ❯ Distilling
            ✓ Seven-question intake (idea / decision use / no primary files)
            ✓ Scripted six-stream collection
            ✓ Seven-level extract: origin stories, decisions, failures, tensions
            ✓ 4.5-layer model passed triple verification
            ✓ Independent scoring passed (no self-grading)

            Output: an activatable long-termism Skill
            Models (each with origin story / trigger):
            ① Compound interest only pays those who stay
            ② The quote is not the information
            ③ Persistence ≠ refusing to update the map (heuristic)

            Honest boundary: talking about ten years with no buffer is self-deception; distilling an idea is not becoming a practitioner`,
  },
  capabilities: {
    kicker: 'Capabilities',
    title: 'This is what a runnable framework looks like',
    lede: 'Every Skill needs these five layers. Missing the honest boundary means it is unfinished.',
    close: 'A summary stacks conclusions. A framework says when to pick it up and when to put it down.',
    items: [
      { title: 'Identity card', body: 'First person: who I am, where I started, how others use me.' },
      { title: 'Mental models', body: '3–7 models. Each has an origin story, a trigger, reasoning steps, and limits.' },
      { title: 'Expression DNA', body: 'Syntax, tics, forbidden words. It speaks like the framework.' },
      { title: 'Decision frame', body: 'Default path, judgment lines, checkable anti-patterns.' },
      { title: 'Honest boundary', body: 'What it cannot do, information gaps, when not to use it.' },
    ],
  },
  install: {
    kicker: 'Install',
    title: 'Install from the repository, then say one line',
    lede: 'Follow the GitHub repository. After install, restart or rescan, then say any line below.',
    note: 'The same Skill runs on Claude Code, Cursor, Codex, OpenClaw, and Gemini CLI.',
    phrases: ['Distill "long-termism"', 'Distill myself', 'Distill this conversation'],
  },
  trust: {
    kicker: 'Trust',
    title: 'The method can be checked. No scores.',
    lede: 'Collection runs scripts. Scoring cannot grade itself.',
    close: 'This page publishes no scores, no product list, and no prices.',
    items: [
      { title: 'Primary files first', body: 'Books, transcripts, and chats you provide go first. The web only fills gaps.' },
      { title: 'Scripted collection', body: 'Default streams: writings, interviews, expression, criticism, decisions, timeline. Failures are recorded.' },
      { title: 'Honest boundary', body: 'Write what it cannot do and what is missing. Without this layer, it is unfinished.' },
      { title: 'No self-grading', body: 'Answering and scoring stay apart. You do not write it and then certify it yourself.' },
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: 'Common questions',
    items: [
      { q: 'Who is this for?', a: 'People already using a coding agent that can load Skills.' },
      { q: 'What do I get after install?', a: 'An activatable thinking-framework Skill, not a summary or a pile of quotes.' },
      { q: 'How do I install it?', a: 'Open the GitHub repository and follow Quick Install. Commands stay in the repository.' },
      { q: 'What do I say first?', a: 'Distill "long-termism". You can also distill yourself, or this conversation.' },
      {
        q: 'How is this different from “summarize this”?',
        a: 'A summary gives excerpts. Distillation gives triggers, reasoning steps, and failure bounds.',
      },
      {
        q: 'If I distill myself or this conversation, will it invent a public persona?',
        a: 'No. It uses the material you provide and this conversation.',
      },
      { q: 'Do I have to bring my own sources?', a: 'Primary files are better. If the record is thin, that goes into the honest boundary.' },
      { q: 'Does it cost money?', a: 'The repository is Apache-2.0. This page does not promise commercial service.' },
      { q: 'Which hosts are supported?', a: 'Claude Code, Cursor, Codex, OpenClaw, and Gemini CLI. The repository is the source of truth.' },
    ],
  },
  close: {
    kicker: 'Next',
    title: 'A thinking framework should run.',
    lead: 'Install from the repository. Then distill “long-termism.”',
  },
  footer: {
    backHome: 'Back to home',
    tagline: 'Pangu Distill · WuKongNotNull',
    legal: 'Apache-2.0 · © WuKongNotNull · Install and host notes live in the GitHub repository',
  },
}
