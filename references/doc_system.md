# Three-document loop: init and save

Init/save share the definitions below. Init reads only the sections it needs. Save must read Document definitions, Field conventions and every save section; reading only persistence or the changed section is insufficient. UI design finalization inside `clarify` reads definitions, conventions and the SOUL template; read retirement rules as well when retiring old rationale, without starting a full save.

## Document definitions

Responsibilities are defined in [SKILL.md](../SKILL.md#three-documents). This reference supplies admission criteria, reality-versus-intent placement, entry shape and field conventions. Generate document prose/headings using the output-language policy in [Entry](../SKILL.md#entry); the filenames remain unchanged.

- **Admission criteria apply to all three documents and justify removal.** Imagine a capable agent with only code, tests and git, unable to read this entry: would a foreseeable future action go wrong, be worse, or require asking the user again?
    - Write only if yes, and only the minimum information needed to act correctly. If no, do not write it; remove an existing unnecessary entry.
    - For every retained/written entry, identify the action and likely error, and explain why current code, tests and git cannot supply that judgment cheaply. If either cannot be stated, it fails admission. Do not keep a historical pitfall already prevented by code, tests or tooling merely because it might recur.
    - Do not mirror parameters, fields or behavior already explicit in one definition/assertion. A non-obvious cross-module boundary may merit a short rule. A code map retains location and responsibility, not interface inventories. Do not erase uniquely human decisions because their implementation exists.
    - Store current reality and human intent, not the agent's thought process. Troubleshooting narratives, trial history, dates/change batches, test counts, request IDs, build hashes, process snapshots, backlogs and unresolved task items fail admission.
- **Separate two layers.** Code-provable reality belongs in `PRODUCT_SPEC.md` and `ARCHITECTURE.md`, without preferences or motives. Human-only intent belongs in `PROJECT_SOUL.md`, outside the factual areas of SPEC/ARCHITECTURE.
    - Ask whether someone outside this conversation could establish it from the code. If yes, it is reality; otherwise it is intent.
- **Entry shape**: one currently effective rule/fact and its necessary boundaries. Keep only rationale that changes a future judgment.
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
- **PROJECT_SOUL** holds direction (core value, intended users, experience), non-goals, preferences, design agreements, UAT criteria, and decision rationale/rejected alternatives. A decision records the choice, obvious rejected approach, reason and code-marker ID; register it only here.
    - Keep design agreements together: applicable surfaces, system name/identity, project-relative resources, confirmed visual/interaction preferences, consequential tradeoffs/rejections and final prototype entry. Do not freeze machine-specific absolute paths as cross-machine constraints or duplicate agreements in preferences/general decisions.
    - Exact colors, spacing, fonts and components belong in the prototype/tokens/source, not a copied SOUL inventory. Confirmed but unimplemented design is intent, not an implemented SPEC feature.
    - After explicit design finalization, read all of SOUL and merge confirmed design agreements in place. Retire overturned rationale as below, then reread and report. Do not modify unrelated intent or SPEC/ARCHITECTURE. Save still purifies all three documents.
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

**First read all three documents in full. Evaluate every section under full-document purification and calibrate the two layers against this task's diff/conversation. Finish all findings before applying persistence authorization and writing.** Examination is read-only; do not interrupt the user before both layers' proposed changes are known.

Write in this order: **reality first (SPEC and ARCHITECTURE), then intent (SOUL and retired rationale)**. Otherwise SOUL motives can point to behavior not yet recorded.

- **Retirement has two destinations, determined by content.**
    - Overturned/dead decision rationale: cut it from SOUL into `doc/arxive/PROJECT_SOUL.md`, preserve its original words and add a brief overturning basis. Append in the same archive file, not a new task snapshot.
    - Other retired material (invalid SPEC contracts, outdated architecture, deleted implementation descriptions or entries failing admission): remove from the live location and let git retain it. Do not create another copy or require extra evidence merely for removal.
    - Before removal/movement, establish a destination for every still-effective rule, condition and rejection reason. Identify the concrete hot-document entry, source symbol or test assertion, and actually read it. A filename, broad domain or generic destination shared by unrelated entries is insufficient. Keep any item whose destination is missing or unchecked.

### Examine: full-document purification

Every save starts here, in ordinary mode and nh. No code change, no new intent, a small diff or an expectation of no document edits does not waive full examination. Diffs locate changes but do not bound purification. Inspect code for concrete doubts and retirement destinations, not an exhaustive reread of all code.

1. **Evaluate every section**, including paragraphs, lists, tables and indented details. Read large files in parts and recover truncated ranges. Classify effective meaning as retain, rewrite, merge or retire under admission/entry-shape rules. Having read everything is not having evaluated everything.
2. **Deduplicate across documents** by concept: find duplicates, rewrite in place, merge, add only when necessary, then retire.
    - Correct distortion in place against real sources, without an appended supplementary explanation. Check environment, entry and conditions before combining apparently conflicting branches into one unconditional assertion.
    - Put a common rule in its proper authoritative location and combine applicable conditions. Keep only distinct factual contracts and human intent. Concatenating sentences in one bullet is not semantic deduplication; fewer lines alone prove nothing.
    - Retire only for failed admission, not a feeling that content is useless. Verify destinations/authorization under retirement rules. Preserve uncertain entries, report the unfinished judgment, and do not call conservative retention a passed admission check.

### Examine: reality changes

1. **Reconcile**: use the task diff/conversation to locate likely changes and retired material, then check other existing declarations for obvious distortion. Investigate code only for concrete doubts.
    - There is no recorded or guessed last-sync point. The diff is a primary clue, not a scope ceiling; correct older drift once discovered.
    - Finish when task-related content is calibrated and no discovered document/code contradiction remains. Do not reread all code on every save to prove absolute repository-wide consistency.
2. **Product alignment**: absorb valuable stable contracts into SPEC's existing sections, preferring rewrite/merge over additions. Add entries only for independent meaning, and adjust obsolete contracts under admission/SPEC conventions.
3. **Architecture alignment**: verify whether responsibilities, core data, dependency boundaries or verification entries actually changed, using real imports and test infrastructure.

### Examine: intent changes

1. Extract stable cross-task preferences, confirmed design agreements, user-provided/revised UAT criteria, tradeoff decisions, rejected approaches/reasons, direction and non-goal changes. One-off typos, incorrectly written task requirements, task-only details, agent trial history and generic lessons do not belong in SOUL.
2. Compare concepts with existing entries, not just keywords. If wording describes the same pitfall, merge/correct that existing entry rather than adding another.
3. Preserve the order: deduplicate -> merge -> add -> handle obsolete content.
4. Correct overturned or incomplete entries in place. Distinguish an originally wrong conclusion from a formerly correct one whose environment changed. For the latter, incorporate the new boundary into the current complete rule; this is not an overturning or archive event, and does not need a supplement paragraph.

### Persistence authorization

- **Ordinary mode**: combine all unsettled items across the three documents into one pre-action card, then write after one decision. Do not reconfirm existing authorization. Include:
    - Factual edits: sections to rewrite, merge, add or remove.
    - Intent edits: direction/non-goals, overturning confirmed preferences, new/reversed rationale and content removals not already decided.
    - Retirement: removals plus archived rationale and its overturning basis. Summarize admission-failing removals by category/count; individually identify confirmed preferences, rejection reasons and still-effective constraints moving to code/tests.
    - Whether to persist intent, as part of that same decision rather than another round.
- **nh** automatically synchronizes reality and persists stable intent/decisions explicitly expressed by the user in this task. Routine rewriting, merging, removal of admission-failing material, and evidence-backed, authorized retirement proceed without another save/SOUL approval.
    - Confirmed preferences and rejection reasons may be merged/rewritten, but deletion still needs retirement authorization. Apply the [execution rules](../SKILL.md#execution-rules).
    - New inferred preferences/motives are closure candidates only. Do not write them automatically or block already-authorized work for them.
- **Retirement authorization**: keep unapproved retirement candidates in place. Do not force deletion/movement merely to claim autonomous completion.

### Persistence and closure

1. Write in the fixed layer order, reread and compare with the prior content. Even when no write is needed, provide full-examination conclusions; an intended write is not persistence.
    - **Completion criteria**: effective meaning across the full documents was evaluated, discovered distortion repaired, and merges preserve conditions/authorization/rejections while removing duplication. Approved retirement is complete; effective meaning has destinations and original overturned/dead rationale is archived. Report any unevaluated/unchecked scope instead of claiming completed purification.
    - **Purification evidence**: report before/after `wc -m` per document and counts of removals/merges/rewrites with the counting basis. For unchanged documents give section-by-section findings. These are supporting evidence, not substitutes for the criteria or a shrinkage target. Report them in conversation; do not create a persistent ledger.
2. **Write the documents yourself.** The author of the changes understands their semantics. Do not delegate document rewriting to a subagent or external CLI cold-reading only a diff; it is costly and encourages empty generalizations.
3. **Finish this task's reviewers after persistence evidence exists.** Use only task-owned reviewer identifiers actually returned for this task and retained in the conversation. Do not infer ownership from names, time or unrelated agent lists.
    - Retrieve complete results from any still-running review before cleanup; follow [review.md](review.md) for unresolved status. Do not dispose of an active review to conceal missing results.
    - If the host provides a native close/dispose capability, apply it only to the identified completed native review subagents; for any task-owned external review CLI task, confirm it has exited. Do not delete user conversations, unrelated agents or retained review evidence. Keep any durable report file.
    - Report each cleanup result or unavailable capability. Uncertain ownership means do not clean it up. Cleanup failure does not invalidate an otherwise completed save.
4. **Close and hand off**: report edited sections, completion/purification evidence, retirement outcomes (category counts for failed admission; concrete destinations for effective constraints now in code/tests), SOUL additions/merges/corrections and reviewer cleanup. With `nh deploy`, hand off to deploy before [final task completion](../SKILL.md#stage-map). Otherwise offer closing choices; ordinary save with a releasable version must offer deploy. Required unanswered choices follow the [execution rules](../SKILL.md#execution-rules).

### Boundaries

- Save does not change product code. Report obsolete code and return it to dev/fix under verification.
- State that a layer needs no write only after full purification establishes that. Do not invent updates for ceremony.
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
