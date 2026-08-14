export const voleLanding = {
  meta: {
    title: 'Vole CLI — a Rust macOS cleanup & monitoring CLI',
    description:
      'One Rust binary · plan → apply · Trash by default · clean, uninstall, optimize, analyze, and monitor',
  },
  brandHomeLabel: 'WayToAI',
  productLabel: 'Vole CLI',
  planPreview: {
    aria: 'Example: frozen cleanup plan preview',
    filename: 'clean.plan.json',
    badge: 'read-only · ttl 15m',
    hint: 'Review candidates, then decide whether to apply',
    code: `{
  "schema": "vole.plan.v1",
  "action": "clean",
  "destination": "trash",
  "candidates": [
    { "path": "~/Library/Caches/…", "bytes": 4.28e9 },
    { "path": "~/Library/Logs/…", "bytes": 812e6 }
  ],
  "totals": { "candidates": 47, "bytes": 5.32e9 }
}`,
  },
  heroH1: 'Preview first, then clean',
  heroBadges: ['Recoverable by default', 'Pure Rust', '531 rules', 'Frozen NDJSON'],
  heroLead:
    'macOS cleanup & monitoring CLI in Rust · one binary · recoverable by default · protocol-ready',
  heroNote: 'Trash by default — no silent permanent deletes',
  trustBar: 'macOS 12+ · GPL-3.0 · Developer ID notarized · Homebrew',
  actions: {
    install: 'Get started',
    github: 'GitHub',
    docs: 'Read the docs',
    star: 'Star on GitHub',
    copyInstall: 'Copy install command',
    copied: 'Install command copied',
    openReleases: 'Open Releases',
    readProtocol: 'Read the protocol docs',
    voleMacos: 'About Vole macOS App',
    installNow: 'Install Vole CLI',
    browseSource: 'Browse the source',
  },
  links: {
    github: 'https://github.com/wukongnotnull/vole',
    releases: 'https://github.com/wukongnotnull/vole/releases',
    protocol: 'https://github.com/wukongnotnull/vole/blob/main/docs/protocol.md',
    voleMacos: '/vole-macos/',
    mole: 'https://github.com/tw93/Mole',
  },
  installCommands: `brew tap wukongnotnull/vole https://github.com/wukongnotnull/vole
brew install vole`,
  firstCommand: 'vole clean --plan',
  pain: {
    kicker: 'Pain points',
    title: 'Disk grows. Blind deletes scare you.',
    lede: 'Caches, logs, and leftovers scatter under $HOME · one-click feels good until something breaks',
    items: [
      { title: 'Hard to see', body: 'Who is really using those dozens of GB?' },
      { title: 'Afraid to act', body: 'What got deleted — and can you roll it back?' },
      { title: 'Hard to automate', body: 'Scripts and CI do not fit interactive kitchen-sink tools' },
    ],
    close: 'Vole CLI: candidates first, you confirm, then apply · Trash by default',
  },
  value: {
    kicker: 'Why Vole CLI',
    title: 'Built for control',
    items: [
      {
        title: 'Plan, then apply',
        body: 'Defaults produce candidates only · apply re-checks paths before acting',
      },
      {
        title: 'Recoverable by default',
        body: 'Trash, not permanent delete · use --permanent only when you mean it',
      },
      {
        title: 'One Rust binary',
        body: 'No bash runtime dependency — install and run',
      },
      {
        title: 'Protocol-ready',
        body: 'Frozen Plan / Report · shared by CLI and desktop',
      },
    ],
  },
  features: {
    kicker: 'Features',
    title: 'Day-to-day maintenance, one chain',
    lede: 'See usage → clean / uninstall → bounded optimize · menu or subcommands',
    items: [
      {
        cmd: 'clean',
        title: 'Deep clean',
        body: '531 TOML rules · --plan first, then --apply',
        tip: 'Predictable behavior',
      },
      {
        cmd: 'uninstall',
        title: 'Smart uninstall',
        body: 'Remove the app and user-domain leftovers · same plan → apply',
        tip: 'No empty shells',
      },
      {
        cmd: 'optimize',
        title: 'Bounded optimize',
        body: 'No-sudo primary path · skips with reasons when it cannot',
        tip: 'Skips explained',
      },
      {
        cmd: 'analyze',
        title: 'Disk insight',
        body: 'Drill into size under $HOME and find what truly owns space',
        tip: 'Insight before clean',
      },
      {
        cmd: 'status',
        title: 'Live monitor',
        body: 'CPU / memory / disk overview · --json when you need it',
        tip: 'Human and machine readable',
      },
      {
        cmd: 'history',
        title: 'History & completions',
        body: 'Review past actions · shell completions and allowlists',
        tip: 'Auditable',
      },
    ],
  },
  safety: {
    kicker: 'Safety',
    title: 'Destructive actions, deliberately awkward',
    lede: '“Safety first” lives in defaults — not in a disclaimer footer',
    items: [
      { strong: 'Path checks', text: 'Re-run protection lists and allowlists before delete' },
      { strong: 'plan → apply', text: 'Expired or changed paths get revalidated' },
      { strong: 'Recoverable by default', text: 'Trash · permanent delete needs --permanent' },
      { strong: 'Honest metrics', text: 'Does not market “trashed” as “disk freed”' },
      { strong: 'Action log', text: 'vole history for review' },
    ],
    close: 'When unsure, skip — never widen the delete scope',
  },
  howto: {
    kicker: 'How to',
    title: 'Three steps: see → confirm → act',
    steps: [
      { strong: 'Preview', text: 'vole clean --plan — no file changes' },
      { strong: 'Confirm', text: 'Read the plan; exclude paths that should stay' },
      { strong: 'Apply', text: 'vole clean --apply <plan.json> (Trash by default)' },
    ],
    note: 'Or just run vole for the interactive menu',
  },
  install: {
    kicker: 'Install',
    title: 'Install, then run one preview',
    pathLabel: 'Homebrew (recommended)',
    alt: 'Prebuilt packages · build from source (Rust 1.97+)',
    afterLabel: 'After install',
  },
  desktop: {
    kicker: 'Desktop',
    title: 'Same protocol, native UI growing on top',
    body: 'vole-macos: SwiftUI + vole sidecar · Clean MVP follows plan → apply',
    note: 'Cleanup flow first · fuller desktop flows still ahead',
    window: {
      aria: 'vole-macos UI sketch',
      title: 'vole-macos',
      badge: 'SwiftUI · sidecar',
      stage: 'Clean',
      metric: '47 candidates · 5.32 GB',
      status: 'plan ready · destination trash',
      action: 'Apply → Trash',
    },
  },
  compare: {
    kicker: 'Compare',
    title: 'Shared safety DNA, different focus',
    summary: 'View comparison',
    lede: 'Shared protected paths and safety semantics · different implementation and delivery',
    headers: { dim: 'Dimension', vole: 'Vole CLI', mole: 'Mole' },
    rows: [
      { dim: 'Impl', vole: 'Pure Rust single binary', mole: 'Bash + Go' },
      { dim: 'Clean model', vole: 'plan / apply + Trash', mole: 'dry-run + deep pipeline' },
      { dim: 'Deps', vole: 'No third-party CLIs', mole: 'Some flows need extra tools' },
      { dim: 'Orchestration', vole: 'Frozen protocol / desktop sidecar', mole: 'Mature kitchen-sink suite' },
    ],
    close: 'Want control + scripts → Vole CLI · Want the fullest pipeline → Mole · Both can coexist',
    attributionBefore: 'Rules and safety semantics derived from ',
    attributionLink: 'tw93/Mole',
    attributionAfter: ' · Vole CLI is an independent fork, not part of Mole',
  },
  faq: {
    kicker: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      {
        q: 'Will it delete important files by mistake?',
        a: 'Protection lists and allowlists; apply re-checks. Trash by default. Unsure? Run --plan only.',
      },
      {
        q: 'Is permanent delete the default?',
        a: 'No. Permanent delete requires explicit --permanent, and only with --apply.',
      },
      {
        q: 'How is this different from CleanMyMac-style tools?',
        a: 'Open-source local CLI focused on auditable plans and declarative rules — not closed one-click marketing.',
      },
      {
        q: 'Do I need network or an account?',
        a: 'Cleanup and monitoring run locally; no cloud account required.',
      },
      {
        q: 'Can I change the rules?',
        a: 'Yes. Disable TOML rules, or manage your own via VOLE_RULES_DIR.',
      },
      {
        q: 'What if permissions are missing?',
        a: 'Skip with a clear message — never silently widen the delete scope.',
      },
      {
        q: 'Can I script against it?',
        a: 'Yes. --json / --json-stream align with the frozen protocol.',
      },
      {
        q: 'What is the license?',
        a: 'GPL-3.0. Forks should rename and credit Mole / Vole origins.',
      },
    ],
  },
  close: {
    title: 'Less impulse. More control.',
    lead: 'Run vole clean --plan first — see candidates, then decide',
  },
  footer: {
    backHome: 'Back to WayToAI',
    tagline: 'VOLE · GPL-3.0 · © WuKongNotNull · macOS 12+',
  },
}
