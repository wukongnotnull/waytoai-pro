# Vole Landing Copy (English)

> Purpose: source copy for the product landing page. Sections map to Hero / Feature / Trust / CTA components.  
> Audience: advanced macOS users, developers, and anyone who wants scriptable cleanup with disk insight.  
> Tone: restrained, safety-first, trustworthy; never promise “one-click wipe / never wrong.”  
> Brand: Vole · WuKongNotNull · GPL-3.0 · macOS 12+

---

## 0. Meta (SEO / share)

| Field | Copy |
|------|------|
| **Page title** | Vole — a Rust macOS cleanup & monitoring CLI |
| **Short title** | Vole · macOS cleanup: preview, then act |
| **Description** | One Rust binary. Clean, uninstall, optimize, disk insight, and live monitoring. Two-phase plan → apply; Trash by default. 531 declarative rules; protocol-ready. |
| **OG line** | See what would be removed before you act. macOS cleanup, recoverable by default. |
| **Keywords** | macOS cleanup, Rust CLI, disk cleanup, app uninstall, Trash, plan apply, system optimize |

---

## 1. Hero

**Brand**  
Vole

**H1 options (pick one)**

1. (Recommended) Preview first, then clean. Hand Mac space back, carefully.
2. macOS cleanup for people who care about control.
3. One binary for caches, leftovers, and disk truth.

**Lead**  
A Rust macOS cleanup & monitoring CLI. One binary · type-safe · recoverable by default · protocol-ready.

**Optional note**  
Moves to Trash by default — never silently permanent. The same frozen protocol can feed scripts and desktop apps when you automate.

**Primary CTA**  
Get started

**Secondary CTA**  
Read the docs / Star on GitHub

**Trust bar**  
macOS 12+ · GPL-3.0 · Developer ID signed & notarized · Homebrew install

---

## 2. Pain points

**Title**  
Disk grows. Blind deletes scare you.

**Lede**  
Caches, logs, leftover app data, and toolchain junk scatter across `$HOME` and system corners. One-click cleanup feels good until preferences, keys, or a work directory get hurt.

**Three pains**

| Pain | Copy |
|------|------|
| Hard to see | “Who ate those dozens of GB?” Nested directories; gut feel often lies. |
| Afraid to act | Black-box cleanup: what was removed, and can you roll it back? |
| Hard to automate | Scripts / CI / your own tools hit a wall against interactive kitchen-sink suites. |

**Close**  
Vole’s answer is simple: candidates and sizes first; you confirm; then apply. Trash by default — metrics stay honest and auditable.

---

## 3. One-liner & positioning

**One-liner**  
Vole is a local macOS cleanup and health toolkit: safe preview, recoverable by default, scriptable.

**Good for**

- Everyday cleanup with a modern, scriptable “preview then act” model
- Developers and power users who want JSON / NDJSON, history, and declarative rules
- Anyone wiring a desktop client ([vole-macos](https://github.com/wukongnotnull/vole-macos)) or custom orchestration

**Not for (honest bounds)**

- Mature kitchen-sink needs (`purge` / installers / long-tail interactive privilege work) — keep using [Mole](https://github.com/tw93/Mole)
- Non-macOS platforms (darwin only today)

**Attribution (small print)**  
Cleanup rule knowledge, path protection, and safety-check semantics derive from [tw93/Mole](https://github.com/tw93/Mole). Vole is an independent project, not part of Mole.

---

## 4. Value props (3–4)

**Title**  
Designed for control — not clickbait.

| # | Title | Body |
|---|------|------|
| 1 | Plan, then apply | Clean / uninstall / optimize default to candidates only. Apply treats the plan as untrusted input; TTL + path re-check before any action. |
| 2 | Recoverable by default | Trash by default, not permanent delete. Reports separate `trashed_bytes` / `deleted_bytes` — no padding. |
| 3 | One Rust binary | No bash runtime; no forcing users to install `fd` / `jq` / `sqlite3`. Install and run. |
| 4 | Protocol-ready | Frozen NDJSON / Plan / Report: CLI, scripts, and future desktop share one orchestration layer. |

---

## 5. Feature matrix

**Title**  
Day-to-day maintenance on one command chain.

**Lede**  
From seeing usage, to cleaning what should go, to leftovers and bounded optimize — interactive menu or subcommands.

### 5.1 Deep clean `clean`

**Title**  
Deep clean: find it, and say what goes.

**Body**  
Scan caches, logs, leftovers, and orphaned user-domain app data. 531 high-value rules declared in TOML — diffable, disableable, regression-friendly. `--plan` first, then `--apply`.

**Tip**  
Rules as data; behavior stays predictable.

### 5.2 Smart uninstall `uninstall`

**Title**  
Remove the app — and the user-domain tail.

**Body**  
Removes the app and cleans Application Support, Caches, Preferences, LaunchAgents, and similar leftovers. Same plan → apply; filter by name or bundle id with flags.

**Tip**  
Uninstall should not leave an empty shell icon.

### 5.3 Bounded optimize `optimize`

**Title**  
Bounded maintenance — no mystery black magic.

**Body**  
Cache rebuilds, preference fixes, LaunchServices, sqlite vacuum, Dock, and other no-sudo primary-path tasks. Privileged system paths use an honest elevation strategy; long-tails that cannot run skip with reasons instead of pretending “everything is clean.”

**Tip**  
Optimize has bounds; skips have reasons.

### 5.4 Disk insight `analyze`

**Title**  
Drill into directory size; find the real space owners.

**Body**  
Start from `$HOME` or a path you pass; hard-link dedupe, fold directories, parallel walk. Answers the classic: “Who ate the disk?”

**Tip**  
Insight before cleanup.

### 5.5 Live monitor `status`

**Title**  
Health panel — human-readable and machine-readable.

**Body**  
Live CPU / memory / disk overview. Add `--json` or `--json-stream` to pipe monitoring into your own pipelines.

**Tip**  
One tool for eyes and automation.

### 5.6 History & completions `history` / `completions`

**Title**  
Leave a trail; completions keep up.

**Body**  
`vole history` audits actions; shell completions cut command memory tax. Allowlists persist so later scans skip noise you already carved out.

---

## 6. Safety & trust

**Title**  
Destructive work fears “too easy.” Vole is deliberately awkward.

**Lede**  
Local system maintenance touches real files. Vole puts “safety first” in defaults — not in a disclaimer footer.

| Mechanism | User-facing line |
|------|----------------|
| Path checks | Re-run protection lists and allowlists before delete |
| plan → apply | Apply does not trust stale plans; expired or changed paths revalidate |
| Recoverable by default | Trash; permanent delete needs explicit `--permanent` |
| Honest metrics | Reports do not market “trashed” as “disk freed” |
| Action log | Review with `vole history` |

**Close**  
On high risk or uncertainty, Vole skips, refuses, or asks for stronger confirmation — better fewer deletes than a wider scope.

---

## 7. How it works (3 steps)

**Title**  
Three steps: see → confirm → act.

| Step | Title | Copy |
|------|------|------|
| 1 | Preview | `vole clean --plan` (or uninstall / optimize `--plan`) lists candidates and sizes; no file changes. |
| 2 | Confirm | Read the plan, tick allowlists, exclude paths that should stay. |
| 3 | Apply | `vole clean --apply <plan.json>`. Trash by default; add `--permanent` only when you mean it. |

**Note**  
Daily entry can also be the interactive menu: just run `vole`.

---

## 8. Install (CTA repeat)

**Title**  
Install, then run one preview.

**Recommended path**  
Homebrew (recommended)

**Commands**

```bash
brew tap wukongnotnull/vole https://github.com/wukongnotnull/vole
brew install vole
```

**Alternatives**  
Prebuilt packages (Developer ID signed + notarized) · build from source (Rust 1.97+)

**First command after install**

```bash
vole clean --plan
```

**Buttons**  
Copy install command · Open Releases · Read the protocol docs

---

## 9. Compare (optional fold)

**Title**  
Same safety DNA as Mole, different product focus.

**Lede**  
Shared protected paths, allowlists, action logs; different implementation and delivery.

| Dimension | Vole | Mole |
|------|------|------|
| Impl | Pure Rust single binary | Bash + Go mix |
| Clean model | `--plan` / `--apply` + Trash default | `--dry-run` + deep cleanup pipeline |
| Deps | No third-party CLI deps | Extra tools in some flows |
| Orchestration | Frozen NDJSON / Plan; desktop sidecar isomorphic | Mature kitchen-sink suite |
| Desktop | [vole-macos](https://github.com/wukongnotnull/vole-macos) Clean MVP | Separate commercial Mole for Mac |

**Close**  
Want control, scripting, a modern single binary → Vole. Want the fullest mature pipeline → Mole. Both can coexist.

---

## 10. Desktop preview (vole-macos)

**Title**  
Same protocol — native UI growing on top.

**Body**  
[vole-macos](https://github.com/wukongnotnull/vole-macos) is the companion SwiftUI client: embeds a `vole` sidecar; Clean MVP supports plan → select → apply, Trash by default. Local-only; Full Disk Access (FDA) required.

**Honest status**  
The GUI focuses on cleanup today; uninstall / optimize / status desktop flows are later milestones.

**CTA**  
About vole-macos

---

## 11. FAQ

**Q: Will it delete important files by mistake?**  
A: Protection lists and allowlists before delete; apply re-checks. Trash by default. Still unsure? Run `--plan` only — skip `--apply`.

**Q: Is permanent delete the default?**  
A: No. Trash by default; permanent delete requires explicit `--permanent`, and only with `--apply`.

**Q: How is this different from CleanMyMac-style commercial cleaners?**  
A: Vole is an open-source GPL-3.0 local CLI (plus a native desktop direction) focused on auditable plans, declarative rules, and machine-readable protocol — not closed one-click marketing copy.

**Q: Do I need network or an account?**  
A: Cleanup and monitoring run locally. Install via Homebrew or GitHub Releases; no cloud account at use time.

**Q: Where do rules come from? Can I change them?**  
A: High-value rules ship as TOML (531 today). Disable them or manage your own directory (`VOLE_RULES_DIR`); behavior can regress with fixtures.

**Q: What if permissions are missing?**  
A: High-risk or unauthorized paths skip with a clear message — never silently widen delete scope. Some system paths may need elevation (`sudo -n` / TTY credential cache).

**Q: Can I script against it?**  
A: Yes. `--json` / `--json-stream` align with the frozen protocol docs for scripts and desktop sidecars.

**Q: What is the license?**  
A: GPL-3.0. Forks shipping their own product should rename to avoid confusion and credit Mole / Vole origins.

---

## 12. Social / author (footer brand)

**Author**  
WuKongNotNull — founder of WayToAI, indie developer, content creator.

**Link labels**  
Site · Twitter · Bilibili · YouTube · Xiaohongshu · WeChat Official Account “悟空非空也”

**Repo CTAs**  
Star on GitHub · File an Issue · Read `docs/protocol.md`

---

## 13. Final CTA

**Title**  
Less impulse. More control.

**Body**  
Install Vole, then run `vole clean --plan` once. See the candidates before you decide whether to apply.

**Primary**  
Install Vole  
**Secondary**  
Browse the source

**Legal line**  
GPL-3.0 · © WuKongNotNull · macOS 12+ · Independent cleanup knowledge base derived from Mole; not affiliated with Mole

---

## 14. Microcopy reserves

| Scene | Copy |
|------|------|
| Badge · safety | Recoverable by default |
| Badge · tech | Pure Rust |
| Badge · scale | 531 rules |
| Badge · protocol | Frozen NDJSON |
| Button · copied | Install command copied |
| Empty · no candidates | Nice — no cleanup candidates this time. |
| Warn · permanent | This permanently deletes and cannot be restored from Trash. |
| Loading · scanning | Scanning candidate paths… |
| Toast · apply done | Done. Review this run in history. |

---

## 15. Tone & banned list

**Preferred tone**  
Calm, concrete, verifiable. Prefer “preview / candidates / Trash / skip with reasons” over hype.

**Avoid**  
- “Total shredding,” “permanently frees XX GB,” “100% safe one-click cleanup”  
- Bashing Mole or other tools  
- Implying cloud sync, accounts, or subscriptions (not promised today)  
- Calling “moved to Trash” “freed equal disk space”

**Brand keywords**  
Control · recoverable · orchestratable · honest metrics · local-first
