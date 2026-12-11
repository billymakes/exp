[English](README.md) | [简体中文](README.zh-CN.md)

# exp

[![License: MIT](.github/badges/license.svg)](LICENSE)
[![Agent Skills](.github/badges/agents.svg)](#1-install)
[![Zero Daemon](.github/badges/runtime.svg)](#quick-start)

**Keep AI coding projects healthy on Day 100 — not just Day 1.**

A zero-daemon, human-directed engineering skill for solo builders using AI coding agents (Claude Code, Codex, Antigravity, and other Agent Skills hosts).

- **New to coding?** Just describe what you want in plain words. `exp` gives your project a high engineering quality floor—guided clarification, visible previews before coding, real verification, and clean structure—without forcing you to memorize commands or engineering jargon.
- **Experienced solo developer?** Stop repeated agent runs from turning your codebase into layered patches, fake-green tests, bloated docs, and forgotten decisions—without trapping every small edit inside a rigid state machine.

Every rule in `exp` is what survived after months of real projects and overturning our own designs round after round: *first instinct → broke in practice → torn down and rebuilt until only high-leverage mechanisms remained.*

## Why `exp`?

| Where AI coding breaks | Bare AI coding (no skill) | Heavy workflow / multi-agent skills | `exp` |
| --- | --- | --- | --- |
| **Clarifying what you actually want** | Guesses hidden product tradeoffs, or faithfully builds your first idea as-is | Dumps an upfront questionnaire or text-only specs; records your idea without improving it | **Co-creative, dependency-driven `clarify`**—restores the goal behind your idea and proposes substantive product/technical/UX improvements (you decide); never asks what code already knows; shows **visible A/B/C samples** (and live-baseline clickable UI prototypes on demand) before writing code |
| **Independent review** | Self-reviews inside the author's own framing; blind to its own blind spots | Endless nitpicking on trivia that piles up patches, or rubber-stamps without reading real code | **Hunts real blind spots, not surface nitpicks**—forms an independent view from the real repo (proven by a verbatim source anchor) and your **original words** before seeing the author's output |
| **Code & test longevity** | Stacks parallel helpers and symptom patches; tests copy implementation output ("fake green") | Adds new patch-test files every task until the suite bloats and turns brittle | **Built for your 10th iteration, not just the 1st**—independent test oracles, 2-failure root-cause circuit breaker, and post-green consolidation (delete/merge before adding) |
| **Real-world verification & shipping** | Declares "done" on passing unit tests or mocks; broken in the real app or never verified live | Stops at local diff/PR or trusts stale screenshots after later edits | **Real-environment `uat` + verified `deploy`** (explicitly authorized)—mocks never count, later edits invalidate affected UAT, and `deploy` finishes only when live user availability is proven |
| **Project memory & docs** | None—new sessions keep re-proposing dead ends you already rejected | Append-only specs and ledgers that drift from code and pollute context | **Preserves what code can never show (*why not*)**—3 hot docs under a strict admission bar; daily `/exp save` syncs only task deltas and triggers `/exp save prune` when docs cross health thresholds |
| **Control & cognitive load** | Unpredictable; quality floor depends entirely on how well you prompt | Rigid `state.json` gates, hooks, and command memorization slow down tiny changes | **Zero state machines, high floor out of the box**—start with `/exp <plain task>` and one clickable setup card; step-by-step by default, explicit `nh` autopilot only after you sign off |

## Quick start

Zero daemons, zero hooks, zero custom MCP servers. Plain instructions, on-demand references, and one optional macOS Chrome helper.

### 1. Install

```bash
# Works across Claude Code, Codex, Antigravity, and other Agent Skills hosts
npx skills add billymakes/exp
```

Or clone/copy this repository into your host's skills directory as a folder named `exp` (keeping `SKILL.md`, `references/`, and `scripts/` together).

### 2. Describe your task in plain words

You don't need to memorize commands or classify tasks as feature, bug, or design:

```text
/exp Add user activity statistics to the admin page.
```

*(Type `/exp` alone to see a brief summary of your project state and enter your task in the main chat.)*

### 3. Pick your scope in one clickable card

`exp` infers the right path from your repo and asks only the unresolved settings together in one form—with a live flow preview beside each option:

```text
1. How to work | execution mode
   ● Continuous after clarify (Recommended)   | clarify(learn) → plan → dev(TDD) → save
   ○ Step-by-step confirmation                | pause and choose after each stage

2. Independent review | blind-spot check (adds model/token cost)
   ○ None                                     | rely on local TDD / verification only
   ○ Plan only                                | + review plan
   ● Plan & implementation (Recommended)      | + review plan, review code
   ○ Implementation only                      | + review code

3. Additional operations | real-world verification & release
   ● Neither (Recommended)                    | stop after verification & save
   ○ Real-environment UAT                     | + uat (live browser/app check)
   ○ Deploy                                   | + deploy (publish & verify availability)
   ○ Both                                     | + uat → deploy
```

- **Not sure what to pick?** Accept the `(Recommended)` defaults—`exp` explains what happens next at every turn, and you can stop or switch to step-by-step anytime.
- **You always stay in the driver's seat:** Even in continuous mode (`nh`), `exp` clarifies requirements with you first (showing visible samples or a clickable UI prototype when presentation matters) and waits for your confirmation before writing code.
- **No hidden bureaucracy:** `clarify(learn)` means on-demand, task-scoped project understanding—not a mandatory full-repo read. Small tasks can skip review and still keep full verification.

### 4. First-run preferences (asked once)

On your first run, `exp` asks two quick questions and saves them in a git-ignored `preferences.local.md` beside the installed `SKILL.md` (reused across projects on that machine):

- **Output language:** The language for conversations and your three project docs (filenames, commands, code, and verbatim quotes stay unchanged).
- **Execution backend:** Pick `native (Recommended)` to use your current coding agent directly—done. *(Advanced users who want to route coding or review to another local agent CLI can configure it here or later; see [Advanced usage](#advanced-usage).)*

## Deep dive: what survived after overturning our own designs

Most AI coding workflows stop at 1st-order rules (*"add docs"*, *"add AI review"*, *"add tests"*)—or 2nd-order patches (*"cap review rounds"*, *"drop docs"*). In real long-lived projects, both layers still break. Every mechanism below is what survived after overturning our own designs round after round.

### 1. Clarify & UI Design — Co-create the idea, then align with visible samples

- **First instinct:** Either let the agent start coding immediately, or dump a 10-question upfront spec form and build exactly what you answered.
- **Why 1st & 2nd instincts break:** Guessing builds the wrong thing fast (especially painful if you're new to coding). Upfront forms ask downstream questions whose premises aren't settled yet—and plain text never aligns subjective feel (*"make it clean"* means two different things to you and the model). Worse, both treat your first idea as final: an inspiration often works but leaves large room for improvement in product, technical approach or UX, and a pure requirement collector just implements it faithfully.
- **Where `exp` landed:**
  - **Co-create before collecting details:** `exp` restores the goal behind your proposed solution, then raises an improvement only when it is substantive and grounded (code, `PROJECT_SOUL`, or precedent research you approve). A sound idea gets a one-line confirmation, not manufactured alternatives. You decide; a kept choice and its objection are recorded on the requirement card.
  - **Progressive, dependency-driven questioning:** Never asks what code, git, or `PROJECT_SOUL` already knows, or what's cheaply reversible. Independent questions are grouped into one clickable round; downstream questions appear only after prerequisites settle.
  - **Visible samples before code:** When presentation lacks an objective machine test (CLI cards, copy, layouts), `exp` shows 2–3 concrete `A`/`B`/`C` samples directly in chat.
  - **On-demand UI/UX prototyping inside `clarify`:** For visual surfaces, `exp` captures the live baseline, draws 2–3 genuinely distinct design theses (not color reskins), and iterates a clickable HTML/CSS/SVG prototype. **The agent owns baseline visual craft; you make direction calls.** Nothing is coded until you sign off on the requirement card.

### 2. Independent Review — Solve "missed real bugs + endless nitpicking", not "add more rounds"

- **First instinct:** Wire up an AI reviewer and loop until it says PASS.
- **Why 1st & 2nd instincts break:** Looping until PASS creates 5–9 rounds of cosmetic nitpicking that pile up patches until code is unrecognizable. Simply capping rounds (2nd instinct) doesn't fix it either—a reviewer that inherits the author's framing, or never reads the real repo, still rubber-stamps broken work while wasting your review budget.
- **Where `exp` landed:**
  - **Independent view first:** In a fresh, isolated context, the reviewer inspects the actual workspace (proven by returning a **verbatim source anchor** character-for-character) and checks your **original, unparaphrased words** + non-goals *before* reading the author's plan or diff.
  - **Three strict blind-spot gates:** A finding only counts if it is outside the author's framing, carries a concrete consequence, and isn't cheaply checkable locally. Small bugs, typos, and style belong to TDD/UAT, not review.
  - **Problem-level closure:** At most 1 round per target and 3 findings—and you decide per task whether to turn review on at all. Fixes *delete first, merge second, add last*, and close with objective local evidence instead of buying another review loop.

### 3. Three Hot Docs — Code shows *what* exists; it can never show *why not*

- **First instinct:** Either keep heavy PRDs, changelogs, and decision folders—or drop docs completely because *"the agent can just read the code."*
- **Why 1st & 2nd instincts break:** Append-only docs bloat and drift until they actively mislead the agent. Yet zero docs breaks on Day 30: code and git tell an agent *what* is built today, not **human intent, rejected alternatives, or why an obvious shortcut was ruled out**. Every fresh session happily re-proposes your old dead ends.
- **Where `exp` landed:**
  - **One ruthless admission bar:** Keep only `PRODUCT_SPEC.md`, `ARCHITECTURE.md`, and `PROJECT_SOUL.md`. An entry enters only if a capable agent with code, tests, and git would act wrongly or have to ask you again without it.
  - **Hard split between reality and intent:** `SPEC` and `ARCHITECTURE` hold non-obvious, code-provable reality; `PROJECT_SOUL` guards human direction, non-goals, confirmed preferences, design/UAT agreements, and rejected alternatives.
  - **Decoupled daily sync & dedicated purification:** Daily `/exp save` defaults to no write, syncs only high-ROI task deltas in place without appending changelogs or stuffing clauses into old bullets, and runs a doc-health check—automatically putting `/exp save prune` first in native closing choices when a doc exceeds `12,000` chars, total exceeds `25,000` chars, or `≥3` prose entries exceed `220` chars (or custom project thresholds in `PROJECT_SOUL.md`). `/exp save prune` runs dedicated subtraction across all three files under an inverted burden of proof, retiring overturned rationale and settled tactical SOUL decisions to `doc/arxive/PROJECT_SOUL.md` while deleting other obsolete drag for git.

### 4. TDD, Bug Repair & Real-Environment UAT — Real evidence, not fake green

- **First instinct:** Tell the agent to write tests for every feature and bug fix, and trust a green test run.
- **Why 1st & 2nd instincts break:** Agents routinely run their own implementation and copy its output into assertions (**fake green**—passes even when broken). On bugs, they stack symptom patches in circles. Across ten tasks, each run drops new patch-test files until the suite turns slow and brittle. Worse, unit tests and mocks can all pass while the real button in Chrome is broken—or an old manual check silently goes stale after a later fix.
- **Where `exp` landed:**
  - **Independent oracles:** Expected values come from requirements and contracts, never implementation output. Changed behavior goes real red-to-green; refactors stay green-to-green from a real baseline.
  - **Evidence-first repair & 2-failure circuit breaker:** No code edits without objective fault evidence. Two consecutive failed repairs on the same failure signature halt blind patching and route to independent root-cause diagnosis.
  - **Post-green consolidation:** Once green, code and tests are refactored equally—deleting, merging, and replacing old logic/assertions so the codebase gets cleaner on your 10th iteration instead of layering parallel mechanisms.
  - **Real-environment UAT (explicitly authorized):** Mocks never count as acceptance. When `uat` is enabled, `exp` exercises the real product surface—and **any subsequent code edit automatically invalidates affected UAT results**, forcing a recheck before closure.

### 5. Stateless Control Plane — Don't build a second harness inside a skill

- **First instinct:** Lock the agent down with `state.json` ledgers, lifecycle hooks, and rigid multi-agent orchestrators.
- **Why 1st & 2nd instincts break:** LLMs are reasoners, not reliable state machines. Writing an LLM's soft judgment into `state.json` only **fakes determinism**—turning small changes into tedious gatekeeping while fighting the host agent's native Reason–Act loop. *(We built that exact v1 and tore it down.)*
- **Where `exp` landed:**
  - **Zero ledgers, zero hooks, zero daemons:** Project reality lives strictly in code, git, tests, and the three docs. The host runs Reason–Act; `exp` supplies high-leverage guardrails.
  - **Optional local CLI routing without losing control:** When you want extra throughput or cross-model review, route `worker` or `reviewer` to an installed local CLI (`codex`, `claude`, `opencode`, etc.) over closed `stdin` with zero workspace residue—while planning, human decisions, `git diff`/test acceptance, and `save` stay firmly in your main agent.

## Advanced usage

You never have to memorize stage commands—`/exp <your task>` handles routing. Direct shortcuts are there when you want surgical control:

```text
/exp clarify nh              Clarify with you, then continue autonomously through save
/exp plan nh                 Continue from already-confirmed requirements
/exp plan nh uat             Include explicitly authorized simulated UAT
/exp plan nh uat deploy      Also deploy and verify live user availability
```

<details>
<summary><strong>All 10 stages & direct shortcuts</strong></summary>

| Stage | Command | Purpose |
| --- | --- | --- |
| `init` | `/exp init` | Establish the three-document system from code/git reality |
| `migrate` | `/exp migrate` | Move a legacy exp setup to the current standard without deleting retired knowledge |
| `clarify` | `/exp clarify` | Co-create and refine requirements, progressive clarification, visible samples, on-demand UI prototyping, and review config |
| `plan` | `/exp plan` | Remove real implementation uncertainty and map acceptance to verification |
| `review` | `/exp review plan\|code\|fix` | Independent blind-spot review (native subagent or local CLI) |
| `dev` | `/exp dev` | Vertical-slice TDD implementation and post-green consolidation |
| `fix` | `/exp fix` | Evidence-based root-cause repair with a 2-failure circuit breaker |
| `uat` | `/exp uat` | Real-environment acceptance or bug reproduction |
| `save` | `/exp save [prune]` | Daily task-scoped sync + doc-health check + reviewer cleanup; `prune` runs full-document purification |
| `deploy` | `/exp deploy` | Publish a confirmed scope and prove intended users can access it |

*Ordinary commands stop after their stage and offer clickable next steps. `nh` supports `clarify`, `plan`, `dev`, `fix`, `uat`, and `review`.*

</details>

<details>
<summary><strong>Optional: external local CLI backends (worker / reviewer)</strong></summary>

Instead of running everything in your host agent (`native`), you can route `worker` (`dev`/`fix`), `reviewer` (`review`), or both to an installed local agent CLI (`codex`, `claude`, `opencode`, etc.):

- Probed once (`--version` / `--help`) and cached in `preferences.local.md`—zero extra questions on daily runs.
- Dispatched over closed `stdin` with zero workspace residue; planning, human decisions, `git diff`/test acceptance, and `save` remain in your main host agent.
- Explicit per-run overrides in chat apply to that run only without changing your saved default.

</details>

## Three durable project documents

| File | What belongs there |
| --- | --- |
| `doc/PRODUCT_SPEC.md` | Stable implemented product contracts and non-obvious boundaries |
| `doc/ARCHITECTURE.md` | Compressed code/data/dependency map and real verification entry points |
| `doc/PROJECT_SOUL.md` | Human direction, non-goals, confirmed preferences, design/UAT agreements, and rejected alternatives |

Overturned decision rationale retires to `doc/arxive/PROJECT_SOUL.md` (spelling kept for compatibility with existing exp projects); other obsolete entries are removed and retained by git.

## Optional design companions

UI/UX prototyping inside `/exp clarify` works out of the box with zero external dependencies. If you want live browser element iteration, multi-model canvases, or real-app screen references, install optional third-party skills or MCP plugins **beside `exp`** (never inside `exp/`):

```bash
npx skills add pbakaus/impeccable                    # Live browser element variants & UI craft checks
npx skills add superdesigndev/superdesign-skill      # Multi-model infinite canvas exploration
npx skills update                                    # Update external skills anytime
```

- Connect a UI reference or design MCP supported by your host (for example Mobbin or Figma) when real-app references or existing design files apply.
- When the host has its own design tool (for example, the Design artifact type in Claude), `exp` draws with it by default and still exports the confirmed prototype to `design/<topic>/index.html`; project screenshots and code then go to that design service.
- On your first UI prototyping run, `exp` offers one non-blocking choice—which installed companions to prefer, or whether to install one when there are none and no host design tool—and saves it in `preferences.local.md` as `- Design companions: <names>|none`.
- Each direction draft and high-fidelity handoff names the design tool and companions actually invoked, or states none.

## Capabilities and honest boundaries

- **Design choices, not benchmark claims:** `exp` does not claim measured speed/token benchmarks or blanket all-host compatibility. It uses your host's real capabilities and reports gaps honestly.
- **No fake fallbacks:** If an independent review backend or real-environment UAT tool is unavailable, `exp` reports the gap rather than substituting main-agent self-review or unit-test mocks.
- **No process-exit recovery:** Because `exp` is stateless by design, it does not promise automatic recovery after the host process exits.
- **Optional Chrome helper:** `scripts/chrome_ext.js` is optional and limited to macOS Google Chrome with its stated prerequisites; it never bypasses host sandboxing.

## Package map

- [SKILL.md](SKILL.md) — entry point, guided setup, and stage boundaries.
- [references/](references/) — stage-specific rules loaded on demand.
- [scripts/chrome_ext.js](scripts/chrome_ext.js) — optional macOS Chrome extension helper.

## Author & discussions

Built by **[Billy (`billymakes`)](https://github.com/billymakes)**.

Hit a Day-30 failure mode in your AI coding workflow, want to debate these design tradeoffs, or exploring AI engineering collaborations? Start a thread in [GitHub Discussions](https://github.com/billymakes/exp/discussions) or [reach out by email](mailto:n77730763@gmail.com).

## License

[MIT](LICENSE) — Copyright (c) 2026 Billy (billymakes).
