# Three-document loop: init and save

Init/save share the definitions below. Init reads only the sections it needs. Daily save reads Document definitions, Field conventions, Daily save (default), Persistence authorization, Persistence and closure, and Boundaries; `/exp save prune` reads Dedicated prune (`/exp save prune`) instead of Daily save. UI design finalization inside `clarify` reads definitions, conventions and the SOUL template; read retirement rules as well when retiring old rationale, without starting a full save.

## Document definitions

Responsibilities are defined in [SKILL.md](../SKILL.md#three-documents). This reference supplies admission criteria, reality-versus-intent placement, entry shape and field conventions. Generate document prose/headings using the output-language policy in [Entry](../SKILL.md#entry); the filenames remain unchanged.

- **Admission criteria apply to all three documents and justify removal.** Default to **no write**: imagine a capable agent with only code, tests and git, unable to read this entry—would a foreseeable future action go wrong, be worse, or require asking the user again?
    - Write only if yes, and only the minimum information needed to act correctly. If no, do not write it; remove an existing unnecessary entry.
    - For every retained/written entry, identify the action and likely error, and explain why current code, tests and git cannot supply that judgment cheaply. If either cannot be stated, it fails admission. Do not keep a historical pitfall already prevented by code, tests or tooling merely because it might recur.
    - Reject low- or negative-ROI drag: symbol, parameter, field or constant inventories, single-bugfix micro-details, pixel-level UI prose, completed one-off migrations, and retired features fail admission. A code map retains location and responsibility, not interface inventories. Do not erase uniquely human decisions because their implementation exists.
    - Store current reality and human intent, not the agent's thought process. Troubleshooting narratives, trial history, dates/change batches, test counts, request IDs, build hashes, process snapshots, backlogs and unresolved task items fail admission.
- **Separate two layers and enforce single-source.** Code-provable reality belongs in `PRODUCT_SPEC.md` and `ARCHITECTURE.md`, without preferences or motives. Human-only intent belongs in `PROJECT_SOUL.md`, outside the factual areas of SPEC/ARCHITECTURE. Each fact or decision lives in at most one hot document—never mirror the same change across SPEC, ARCHITECTURE and SOUL.
    - Ask whether someone outside this conversation could establish it from the code. If yes, it is reality; otherwise it is intent.
- **Entry shape and anti-pseudo-compression**: one currently effective rule/fact and its necessary boundaries, concise enough to scan cleanly (keep prose entries concise, typically ≤220 chars, excluding commands/URLs). Keep only rationale that changes a future judgment.
    - Never chain semicolons or parentheticals to pack new implementation details into an existing bullet to hide line growth; extract the core invariant or split distinct rules.
    - If an entry mixes implementation, human decisions, rejected alternatives and history, evaluate them separately. Remove recoverable facts/process without losing effective intent; protecting intent is not a reason to retain the entire implementation mirror.
    - Merge repeated cases into their common rule. If a case establishes a distinct boundary, express that boundary as a condition rather than preserving its story.
    - Preserve a short verbatim user quotation only when it is the most precise statement of the rule.
- **Generic engineering lessons do not belong in project documents**: general testing, diagnosis or review methods that apply beyond this project.
    - A still-effective, project-specific environment/verification constraint may enter ARCHITECTURE's verification section if it passes admission.

## Field conventions

- **Cause, goal or prohibition fields in SPEC/ARCHITECTURE require evidence in code, configuration or tooling.** Otherwise omit them or mark unconfirmed. Motives belong in SOUL. Do not invent a selection rationale or coverage goal merely to fill a template.
- **PRODUCT_SPEC** uses functional domains or user entry points as second-level headings (pages for UI, commands for CLI, public API surfaces for libraries). Retain only implemented, stable, cross-module or non-obvious behavior, boundaries and key invariants vulnerable to future changes. Do not repeat ordinary UI details, implementation steps or behavior already clear in tests.
- **ARCHITECTURE** is a compressed code map: directory/module responsibilities, core data, important dependency directions and verification entry points, including simulated-UAT startup, interaction capabilities and project environment constraints. Add technology choices only if they affect future choices.
    - Register decisions only in SOUL. If code has `[DECISION:<id>]` but SOUL lacks its rationale, list a one-line decision here marked rationale unconfirmed.
    - Dependency directions and verification entries must be checked against real imports and the real test stack, not hand-copied assumptions.
    - State a dependency prohibition as enforced only when an actual checking entry enforces it. Otherwise mark it a convention without automatic enforcement.
- **PROJECT_SOUL** holds direction (core value, intended users, experience), non-goals, preferences, design agreements, UAT criteria, and decision rationale/rejected alternatives. A decision records the choice, obvious rejected approach, consequence and code-marker ID—no implementation walkthroughs; register it only here.
    - Keep design agreements together: applicable surfaces, system name/identity, project-relative resources, confirmed visual/interaction preferences, consequential tradeoffs/rejections and final prototype entry. Do not freeze machine-specific absolute paths as cross-machine constraints or duplicate agreements in preferences/general decisions.
    - Exact colors, spacing, fonts and components belong in the prototype/tokens/source, not a copied SOUL inventory. Confirmed but unimplemented design is intent, not an implemented SPEC feature.
    - After explicit design finalization, read all of SOUL and merge confirmed design agreements in place. Retire overturned rationale as below, then reread and report. Do not modify unrelated intent or SPEC/ARCHITECTURE. Daily save syncs task changes; run `/exp save prune` for full-document purification.
    - If SOUL is absent, UI design finalization inside `clarify` may create only a project title and confirmed design agreements. Do not create SPEC/ARCHITECTURE to fill the system. Respect a task-specific writing prohibition and report memory unsaved.
    - UAT criteria express what to check and what passes. Put user requirements that can be checked this way here rather than duplicating them in preferences.
    - Mark direct preferences `[CONFIRMED]` and inferred ones `[INFERRED]`. Inferences cannot justify irreversible decisions. An agent's lesson from its own error is not a user preference.
    - Rejected alternatives carry intent: explain the obvious rejected approach and what it would cause so the next agent does not suggest it again. Merge repeated cases using the entry-shape rules.

## Entry routing: init, migrate or neither

When asked to establish or migrate documentation, check the three hot documents and the [migration residue matcher](migrate.md#residue-matcher). The mere presence of `doc/` does not establish an old exp system: migrate would archive documents outside the three-document set. Put the routing judgment and evidence in the pre-action card so the user can correct it.

| Current project | Evidence | Route |
| --- | --- | --- |
| Blank or lacking the three documents | No `doc/PRODUCT_SPEC.md`; matcher empty | init |
| Previously controlled by old exp | Matcher hit, `doc/.exp/` or old harness files | migrate |
| Ordinary `doc/` without exp features | Existing ordinary docs, no three-document set, matcher empty | init; existing docs are clues, not files to archive/rewrite |
| Current standard | All three documents exist; matcher empty | Neither; enter the relevant task stage or save |

The private `exp_pvt` edition and earlier versions named `exp` use the same three-document contract. Adopt their existing `doc/` directly: read sections by meaning regardless of heading language, and preserve confirmed preferences, non-goals, decision rationale/rejections, `[DECISION:<id>]`, design agreements and UAT criteria. Do not reinitialize, require migration, add an ownership/version marker, or translate existing documents merely to switch editions. A private-edition name, review-channel reference or different heading language alone is not evidence of an old system; migration still requires actual legacy features under the routing rules above. Continue from current code reality and the existing human intent within the selected stage's write boundaries.

## `/exp init`

1. Establish project root, stack, directory responsibilities, test entries and implemented behavior from code/git. Adopt provable facts without asking. Treat existing ordinary docs only as clues; code reality wins.
2. Write the three documents using the templates and admission criteria below. Do not pad templates with low-value fields or placeholders.
3. SOUL direction and non-goals cannot be inferred from code alone. Ask once with choices only if their absence affects upcoming work; otherwise leave them unfilled and mark them for later save to establish.
4. Close with each file's path and contents summary, then offer the [next steps](../SKILL.md#closing-options).

## `/exp save`

Two modes share persistence rules below: **Daily save** (default `/exp save`, lightweight task-scoped sync plus doc-health check) and **Dedicated prune** (`/exp save prune` or an explicit full-cleanup request under `/exp save`, dedicated subtraction across all three documents). **Finish all read-only examination before applying persistence authorization and writing; aside from approving longitudinal history sources at the start of `prune`, do not interrupt the user before both layers' proposed changes are known.**

Write in this order: **reality first (SPEC and ARCHITECTURE), then intent (SOUL and retired rationale)**. Otherwise SOUL motives can point to behavior not yet recorded.

- **Retirement has two destinations, determined by content.**
    - Overturned/dead decision rationale—and, during `prune`, settled tactical/implementation-level SOUL decisions that have become codebase baseline with no realistic regression risk: cut from SOUL into `doc/arxive/PROJECT_SOUL.md`, preserving original words with a brief overturning or settled-baseline basis. Append in the same archive file, not a new task snapshot.
    - Other retired material (invalid SPEC contracts, outdated architecture, deleted implementation descriptions or entries failing admission): remove from the live location and let git retain it. Do not create another copy or require extra evidence merely for removal.

### Daily save (default)

Daily save calibrates only this task's changes without a full-document scan.

1. **Read relevant sections**: inspect the task diff/commits and conversation, then read the corresponding sections of the three documents.
2. **Default to no write**: add or update an entry only if this task introduced or changed a non-obvious cross-module invariant, architectural boundary/verification entry, or human intent/decision rationale that code, tests and git cannot cheaply supply.
3. **Sync in place concisely**: absorb reality changes into SPEC/ARCHITECTURE and stable intent/decisions into SOUL in one authoritative location only—never copy the same change across multiple docs or chain clauses into existing bullets. Retire directly overturned rationale to `doc/arxive/PROJECT_SOUL.md`, remove directly invalidated contracts, and fix obvious drift encountered in passing.

### Dedicated prune (`/exp save prune`)

Dedicated prune exists solely for subtraction, single-source consolidation and raising high-ROI signal density. Run in a clean context or per-document pass; never mix in new feature documentation.

1. **Approve and ground longitudinal history before cutting**: identify available longitudinal sources (an installed user-history/knowledge MCP such as Askive, plus targeted `git log` and `doc/arxive/PROJECT_SOUL.md`), present the proposed source(s) via the host's native choice control ([choice rules](../SKILL.md#execution-rules)) so the user can approve, switch sources or skip, and proceed only after selection. Use the approved source(s) to understand the project's evolution, major pivots and recurring human motivations so pruning preserves load-bearing historical guardrails rather than judging only from a horizontal code snapshot.
2. **Read all three hot documents in full** (reading large files in parts to recover truncated ranges). Evaluate every section, table and bullet across both layers.
3. **Invert the burden of proof**: treat every existing entry as a retirement candidate by default; retain it only if it re-passes admission—you can name the concrete future action that would go wrong or require re-asking the user without it.
4. **Purge low/negative-ROI drag and cross-doc duplicates**:
    - Remove retired features, code/field/symbol mirrors, pixel-level UI prose (point to prototype/source), completed one-off migrations, and generic engineering lessons.
    - Deduplicate across SPEC, ARCHITECTURE and SOUL by concept so each rule/fact has one authoritative home.
    - De-compress oversized prose entries (>220 chars or chained clauses, excluding commands/URLs): strip implementation details back to the core invariant or split distinct rules, leaving comfortable headroom below the warning threshold rather than stopping just under it.
5. **Retire settled or overturned SOUL decisions**: archive overturned rationale and settled tactical/implementation-level decisions (now codebase baseline with no realistic regression risk) into `doc/arxive/PROJECT_SOUL.md`; delete other admission-failing material.
6. **Check concrete doubts without freezing bloat**: inspect code/tests only for genuine doubts (such as whether a feature is retired or already enforced by code/tests). Keep genuinely uncertain confirmed user preferences/intent until the user decides, rather than letting caution retain low-ROI mirrors.

### Persistence authorization

- **Ordinary mode**: combine all unsettled items across the three documents into one pre-action card, then write after one decision. Do not reconfirm existing authorization. Include:
    - Factual edits: sections to rewrite, merge, add or remove.
    - Intent edits: direction/non-goals, overturning confirmed preferences, new/reversed rationale and content removals not already decided.
    - Retirement: removals plus archived rationale (overturned or settled tactical SOUL candidates) and their basis. Summarize admission-failing removals by category/count; individually identify confirmed preferences, rejection reasons and tactical archival candidates.
    - Whether to persist intent, as part of that same decision rather than another round.
    - `/exp save prune` in ordinary mode always presents this single pre-action card before writing.
- **nh** automatically synchronizes reality and persists stable intent/decisions explicitly expressed by the user in this task. Routine rewriting, merging, removal of admission-failing material, and evidence-backed, authorized retirement proceed without another save/SOUL approval.
    - Confirmed preferences and rejection reasons may be merged/rewritten, but deletion/archival still needs retirement authorization. Apply the [execution rules](../SKILL.md#execution-rules).
    - New inferred preferences/motives are closure candidates only. Do not write them automatically or block already-authorized work for them.
- **Retirement authorization**: keep unapproved retirement candidates in place. Do not force deletion/movement merely to claim autonomous completion.

### Persistence and closure

1. Write in the fixed layer order, reread and compare with the prior content.
    - **Daily save closure & doc-health check (soft warning, never a blocking gate)**: even when no write is needed, state the calibration result, then measure the three hot documents (`wc -m` per file + total, and count prose entries >220 chars excluding commands, URLs and path-only tables). If `PROJECT_SOUL.md` explicitly records project-level thresholds, use those instead of the defaults; otherwise trigger when **any single hot doc > 12,000 chars**, **three-doc total > 25,000 chars**, or **≥3 prose entries > 220 chars**. When triggered, report the exact metrics and place `/exp save prune` **first as the `(Recommended)` native closing option** (via the host's native choice control). In `nh` without `deploy`, deliver that native closing option at completion; with `nh deploy`, carry the warning into completion without blocking deployment.
    - **Prune completion & evidence**: confirm every section was re-evaluated under the inverted burden of proof, duplicates/oversized entries were resolved and approved retirements completed; report the longitudinal history source(s) used (or skipped), before/after `wc -m` and max entry length per doc, plus counts of removals/merges/rewrites/archived SOUL decisions with counting basis. Report any unevaluated scope instead of claiming completed prune.
2. **Write the documents yourself.** The author of the changes understands their semantics. Do not delegate document rewriting to a subagent or external CLI cold-reading only a diff; it is costly and encourages empty generalizations.
3. **Finish this task's reviewers after persistence evidence exists.** Use only task-owned reviewer identifiers actually returned for this task and retained in the conversation. Do not infer ownership from names, time or unrelated agent lists.
    - Retrieve complete results from any still-running review before cleanup; follow [review.md](review.md) for unresolved status. Do not dispose of an active review to conceal missing results.
    - If the host provides a native close/dispose capability, apply it only to the identified completed native review subagents; for any task-owned external review CLI task, confirm it has exited. Do not delete user conversations, unrelated agents or retained review evidence. Keep any durable report file.
    - Report each cleanup result or unavailable capability. Uncertain ownership means do not clean it up. Cleanup failure does not invalidate an otherwise completed save.
4. **Close and hand off**: report edited sections, save/prune evidence, retirement outcomes, SOUL updates and reviewer cleanup. With `nh deploy`, hand off to deploy before [final task completion](../SKILL.md#stage-map). Otherwise offer closing choices (putting `/exp save prune` first when daily save triggered a doc-health threshold; ordinary save with a releasable version offers deploy). Required unanswered choices follow the [execution rules](../SKILL.md#execution-rules).

### Boundaries

- Save does not change product code. Report obsolete code and return it to dev/fix under verification.
- Report no write when daily save or prune finds nothing needing change. Do not invent updates for ceremony.
- Save maintains documents and finishes task-owned reviewers; it does not include git commit, push or deployment. Independent review reads its source under [review.md](review.md#source-view-and-dispatch), without an automatic publication prerequisite.

## Templates

Use the chosen output language for human-readable headings and prose. Section labels below describe responsibilities, not mandatory English literals; locate corresponding sections in an existing document by meaning. Keep the three filenames and structural markers unchanged. Omit empty or low-value sections as specified above; existing documents are not automatically retranslated when the preference changes.

`PRODUCT_SPEC.md`

```markdown
# Product specification

One sentence: stable product contracts and non-obvious boundaries.

## [Functional domain / user entry]
- [Stable behavior] An observable user contract.
- [Non-obvious boundary] A boundary vulnerable to future changes.
- [Key invariant] Only if local code/tests cannot cheaply establish it.
```

`ARCHITECTURE.md`

```markdown
# Architecture and data

One sentence: module responsibilities, core data, dependencies and verification.

## Key technology choices (only if they affect future choices)
| Area | Choice | Evidence |
| --- | --- | --- |
| [Area] | [Choice] | [Code/configuration evidence; omit without useful information] |

## Directory and module responsibilities
- [Layer]: [Path] [Responsibility]

## Core data (only cross-module or future-change-sensitive information)
| Field | Type | Meaning |
| --- | --- | --- |

## Important dependency directions (only non-obvious, vulnerable boundaries)
- Dependency check: [Real repository command, or no automatic check]
- [A] -> [B]; claim enforced prohibition only with a real check; otherwise label a convention.

## Verification entry points
- Tests / build / run: [Real reusable commands]
- Simulated UAT: [Startup, interaction capabilities, verified combinations, environment constraints]
- Human-only verification: [Only where it exists]

## Decisions with unconfirmed rationale (only where they exist)
- [DECISION:<decision-id>]: [One-line decision; rationale unconfirmed]
```

`PROJECT_SOUL.md`

```markdown
# Project soul

One sentence: direction, boundaries and decisions that code cannot reveal.

## Direction
- Core value / intended users / experience.

## Non-goals
- [Explicitly excluded work; question a plan that touches it.]

## Preferences
- [CONFIRMED] [Directly expressed stable user preference]
- [INFERRED] [Inference; cannot justify irreversible decisions]

## Design agreements
- [CONFIRMED] [Surface]: [System identity, project-relative resources, final prototype entry,
  and non-recoverable preferences, important tradeoffs and rejection reasons.]

## UAT criteria
- [CONFIRMED] [What to check] -> [What passes]

## Decision rationale and rejected alternatives
- <decision-id>: chose [x]; rejected [y]; because [consequence]; marker [DECISION:<decision-id>].
```
