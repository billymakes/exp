---
name: exp
description: Human-directed engineering for long-lived AI coding projects. Describe a task and choose execution scope, or directly select an existing stage.
argument-hint: <task description | stage> [plan|code|fix] [nh [uat] [deploy]]
disable-model-invocation: true
---

# exp

Ten existing stages. The user controls the task and execution scope. Task descriptions use the guided entry below; an ordinary explicit stage command runs one stage. Explicit `nh` continues through save; `nh deploy` then deploys and verifies availability to users. Human participation follows the execution rules below.

## Entry

Use `/exp <task description>` or the existing `/exp <stage> [review target] [nh [uat] [deploy]]` syntax.

- **Task description**: keep the user's actual request, read the relevant existing material and infer the suitable existing entry and path. Do not ask the user to classify the task as a feature, bug or design, select dev/fix, or repeat the request in a popup. Do not replace the existing stage map with a new router.
- **No arguments**: briefly describe the available project state (whether `doc/` exists, uncommitted changes and the last known work), then invite a task description in the main chat input. Do not open a task-category menu or a requirement-entry popup.
- **Explicit stage command**: keep its existing meaning. Without `nh`, run only that stage; with `nh`, follow the stage map. Reuse supplied modifiers and settled configuration rather than opening a replacement setup form.

For task descriptions, infer the goal and scope from the request and relevant material, and close every `/exp <request>` dynamically—from finishing right here (for non-tasks, pure explanations or diagnoses needing no code/environment change) up to `save` plus explicitly authorized `uat` and `deploy`. Never force engineering stages onto non-coding requests, and never end an analysis, diagnosis or inferred-path reply with bare prose alone: when a turn awaits user direction or offers follow-ups (such as fixing a diagnosed issue, continuing explanation or stopping—recommending stop when no action is needed), always deliver those choices in the same turn under the [choice rules](#execution-rules). Ask a scope question first only if its answer changes the setup choices.

In the first setup round, include **every applicable, unresolved setting** below. Account for later stages within the requested scope, even when work starts with `clarify` or proceeds step by step. Reuse settled choices and explicit authorizations.

Use one native multi-question form for independent questions, including any outstanding first-use language or execution-backend choice. When the task enters `clarify`, show its [direction co-creation](references/clarify.md#co-create-the-direction) conclusion before this form and include any direction choice in it; product detail questions follow in later rounds from the agreed direction. Follow the [choice rules](#execution-rules) for batching or a single fallback message.

- **How to work**: recommend continuous progression where the entry supports `nh`; the user must explicitly select it. Map it to the existing `<entry> nh` behavior. Step-by-step participation retains ordinary stage boundaries and closing choices, with AI recommending the appropriate next action. A preselected recommendation or silence is not authorization.
- **Independent review**: when plan and implementation review both apply and are undecided, offer neither / plan only / implementation only / both. If only one target remains open, ask about that target. Recommend where review is useful. A small change may merit no review. The user decides under the existing [per-target configuration](references/review.md#review-configuration).
    - Name the implementation target: `code` for feature implementation, `fix` for a repair. Show the resulting `plan`, `code` and `fix` 0/1 allowances in the requirement/review card. An unchecked target has no newly granted round; one implementation selection does not grant both code and fix reviews. Preserve earlier explicit target decisions, the shared fix diagnosis/repair allowance and all existing round limits.
- **Additional operations**: when both operations apply and are undecided, offer neither / real-environment UAT / deploy / both. If only one operation remains open, ask about that operation. Keep UAT and deployment independently authorized and reuse an explicit publication request. Continuous mode adds the selected modifiers only to a supported `nh` entry. Step-by-step mode retains the authorization for the relevant later stages without automatically advancing or constructing invalid modifiers.
    - Ordinary development normally ends after verification and save; authorized deployment also requires verified user availability. UAT is a verification activity, not a competing default endpoint. A task solely for acceptance/reproduction may end at UAT. Resolve missing environments and external-effect scope when they affect the action; do not reconfirm known authorization or treat a checkbox as unlimited permission.
- **Human clarification**: use the main chat input for the initial request and follow [clarify.md](references/clarify.md) for product decisions and the requirement card. Selecting continuous progression still requires human clarification or requirement confirmation.
- **Continue from reality**: after required human decisions, use the actual next unfinished stage in the selected mode. When a task involves UI/UX design, direction, feedback, prototype finalization and SOUL design memory still follow [design.md](references/design.md) inside `clarify`; only after human confirmation does `nh` continue to `plan` and later stages, while a design-only request stops after finalization. Reuse completed work and verification. The setup form grants no extra writes, stages, review rounds or permission beyond the existing rules.
- **Setup wording**: only the three entry settings use short, localized `Question | purpose` titles and single-line `Label, concise explanation (Recommended)<padding>|stage → stage` options. Keep explanations before the separator and reserve parentheses in the prose for the recommendation marker. Use the usual clarification format for product questions.
    - **Setup alignment**: align `|` within each question with spacing that the host preserves, without shortening meaning or relying on newlines. Align by rendered width, not character count: in CJK, pad with U+3000 full-width spaces and add one U+2002 en space on the recommendation row to offset punctuation width. Do not create a calibration workflow, script or execution prerequisite for alignment, or claim a layout was verified when it was not.
    - **Flow previews**: show only the applicable path and selected reviews, UAT and deployment. Merge the fragments after selection. Execution follows the stage rules for reuse, branching, retries, repair, authorized skips and completion. Label `clarify` and `dev` as `clarify(learn)` and `dev(TDD)` when they are on the path. When an external `<cli>` is active for a stage on that path, include it in the label (`dev(<cli>·TDD)`, `fix(<cli>)`, `review(<cli>)`), keeping `dev(TDD)`, `fix` and `review` when `native`. These labels describe task-scoped understanding throughout the work and the existing development method.

Before running a stage, read `preferences.local.md` beside this installed `SKILL.md`, not in the managed project's working directory.

- If no output language is saved, ask the user to choose one. Ask in the current conversation's language, recommend that language, and allow English or another language. An explicit instruction selecting a default language already answers this question. Do not choose on the user's behalf or begin the stage while a required choice is unanswered.
- Save the confirmed choice in that file as `- Output language: <chosen language>`. This preference applies across projects using this installation. Do not ship or commit the local file. If the installation is read-only, report that persistence failed, use the choice for this conversation, and do not claim it will survive a new session.
- Use it by default for user-facing questions, plans, reports and summaries, and for the headings and prose of `PRODUCT_SPEC.md`, `ARCHITECTURE.md` and `PROJECT_SOUL.md`. Explicit task or project language requirements take precedence. Keep filenames, commands, identifiers, markers, code and verbatim source quotations unchanged. It does not change the language of this Skill or prescribe a private reasoning language.
- Read the saved choice on later invocations without asking again. Update it when the user explicitly changes the default; a temporary language request does not change the saved default. Changing the default does not automatically translate existing project documents.
- This installation-level preference setup precedes stage execution. It does not grant a stage permission to write project files outside its boundaries.
- If no `- Execution backends:` line is saved, ask once (all `native` recommended, external CLI for `worker` only, external CLI for `review` only, or external CLI for both `worker` and `review`) and save `- Execution backends: worker=native|<cli>, reviewer=native|<cli>`. Selecting all `native` requires no CLI scan or probe; when an external CLI is chosen, saved or requested for a stage, load [cli_backend.md](references/cli_backend.md) for CLI/model selection, one-time `CLI cache` probing and dispatch.
- An explicit task request to use a specific CLI, `native`, model or reasoning effort overrides the corresponding stage backend for this run only without altering `preferences.local.md`; update saved defaults only when the user explicitly changes the default.

- `nh` is supported only with `clarify`, `plan`, `dev`, `fix`, `uat` and `review`. For any other entry stage, offer valid choices and wait; do not start subsequent stages.
- The `uat` modifier must follow `nh` and authorizes simulated UAT for this run. Entering at `uat` is equivalent to including that modifier. Without authorization, nh skips UAT. An explicit ordinary `/exp uat` authorizes that stage.
- `deploy` can be an independent stage or a modifier after `nh`, authorizing deployment after save. The `uat` and `deploy` modifiers can appear together in either order and authorize their respective actions.
- The review target is `plan|code|fix`. Infer a missing target from context and state it before dispatch.
- `/exp save` defaults to lightweight task-scoped sync plus a doc-health check; `/exp save prune` (or an explicit full-cleanup request under `/exp save`) runs dedicated full-document purification.

## Execution rules

- **An ordinary command stops after its stage.** Use a pre-action card and a closing card:
    - **Pre-action card**: combine this stage's file changes, disclosures not yet authorized, content removals, and known ambiguities or boundary decisions in one card. Do not ask again for actions already authorized.
    - **Closing card**: summarize outputs and offer the applicable, unfinished next steps from the closing table.
    - Consolidate routine authorization in the pre-action card. Clarification—including visible samples for subjective outputs and on-demand UI/UX prototyping under [design.md](references/design.md)—follows [clarify.md](references/clarify.md). Do not collapse creative decisions into one initial approval.
- **During nh, continue autonomously within the authorized scope.** Make technical decisions, modify, verify, resolve review findings and save; with `deploy`, also deploy and verify availability. Show each stage's required output before handing off to the next. Do not ask for permission stage by stage or use the ordinary mode's two cards. nh removes repeated confirmation, not required outputs; see [plan handoff](references/plan.md#stage-handoff).
    - Review uses the configured review backend (host-native subagent or user-configured external read-only CLI) and existing permissions, following [review.md](references/review.md). Do not invent standing permission to disclose material to an additional service.
    - With `nh uat`, simulated UAT (screen/browser focus and external effects in real accounts) is authorized for this run and can supersede earlier project SOUL prohibitions on UAT effects. When offering this option, identify the prohibitions it would supersede; when the user enters it directly, echo the same scope before continuing, without another confirmation. This task's explicit limits, real platform denials and credential-entry boundaries remain in force.
    - Agree the [review configuration](references/review.md#review-configuration) with the clarification requirement card. If this conversation has no configuration (entry bypasses clarify), show a review recommendation card before starting nh; combine it with any UAT scope notice. The user decides once; do not pause again for review configuration.
    - Pause for a human only when an important decision cannot be resolved from existing authorization and facts. After the decision, continue in the same mode unless the user chooses to stop or switch to manual execution.
- **Clarify always includes the human.** Obtain the user's clarification answers and confirmation of any visible samples, UI/UX prototype and the requirement card needed to settle what the end-user will see and feel. Do not reconfirm settled answers. If nothing needs clarification, show the card for confirmation. `clarify nh` only preselects subsequent execution after human confirmation. Use the [requirement-card handoff](references/clarify.md#output-requirement-card) on initial or resumed clarification.
- **Deployment authorization**: `/exp deploy`, `nh deploy`, or an explicit request to publish authorizes the deployment in scope. Reuse the confirmed environment and scope (for example, production frontend/backend or a browser extension). Ask only for missing information that would change the deployment action; do not ask again for existing authorization.
- **Options are reminders, not authorization.** Put the recommended option first, label it recommended, and always include a stop option. Execute only after the user selects.
    - **A handoff that asks for a choice is complete once the choices are answerable.** Invoke the native choice control in that turn (for example, `ask_question`, `AskUserQuestion` or `request_user_input_async`). If the current context lacks it, use an existing user-facing context that can deliver it in the same handoff.
    - **Fallback**: give the choices as a numbered list in the same turn if no native path is available or native delivery fails.
    - **Keep required choices pending; no countdown**: do not substitute a preselected recommendation, infer consent from silence, remove the question or end a required interaction because time passed. When an asynchronous control is available only during an active turn, keep the turn active with short, interruptible waits until an explicit answer or cancellation. A wait ending means only that waiting continues.
    - **Options last**: show the summary or card while the turn is active, then deliver the choices. Omit directions such as “choose above” or “choose below.”
    - **Paginate instead of dropping choices**: split oversized candidate sets or questions into successive batches, each with a stop option. Do not omit candidates or use numbered text to avoid batching. Establish the independent question set when first presenting the round; batching is not a new round. Ask dependent questions after their prerequisites are resolved. For multiple questions, a use-all-recommendations option can reduce effort.
    - **Choices outside setup**: lead with the user's action, with the actual stage command and scope as supporting information. The two participation modes use the same applicable engineering path; their difference is whether ordinary stage boundaries wait for the user. Name the actual endpoint and keep UAT/deployment authorization explicit.
- **Decision boundaries**: ask the user about product tradeoffs, irreversible actions, external publication, overturning confirmed preferences or content deletion only when they are not already authorized and cannot be resolved from existing decisions. Code replacement, merging, and documentation deduplication that preserve effective meaning within the authorized scope do not require repeated deletion approval. Resolve other technical choices yourself.
- **Missing required inputs**: briefly state what is missing, put the stage that supplies it first in the options, and stop. Do not manufacture the prerequisite or force the requested stage to run. For example, save without a three-document system or review code without changes may lack required input.
- **Read for the task**: before `clarify`, `plan`, `dev`, `fix`, `uat`, `review` or `deploy`, read the relevant parts of the three documents (including SOUL design agreements), then inspect the necessary code. Follow the task's scope; do not read the entire repository indiscriminately.
    - Missing documents do not by themselves block these stages. Use the available material; do not require init first.
    - Code is authoritative when documents disagree with it. Continue from code reality; document corrections belong to save.
    - When an external CLI backend is configured and a task requires broad read-only code or log investigation, you may delegate that read-only exploration under [cli_backend.md](references/cli_backend.md#dispatch-progress-and-in-flight-lock) and work from its compact fact brief to avoid bloating main-session context.
- **No separate task state**: do not create machine ledgers, takeover markers or progress snapshots. Project facts come from code, git and the three documents. Keep authorization, stage outputs, review counts and task-owned worker/reviewer identifiers in this conversation. If context is insufficient to recover them, state the gap; do not guess or promise automatic recovery after the process exits. Installation-level preferences in `preferences.local.md` are user settings, not project/task state.
- **Do not ask what is known**: use the conversation, current documents, code and reversible defaults. Consult targeted git history only for missing background or decision rationale that matters to the current judgment. Do not present unverified motives as facts.
- **Protected decisions**: before touching `[DECISION:<id>]` in plan/dev/fix, locate the marker and check its rationale and rejected alternatives, usually in `PROJECT_SOUL.md`. Explain why the change is allowed.
    - If no known rejection is violated, continue and leave a brief trace. Missing rationale is not itself a blocker; use current code reality and record the basis.
    - If the proposed approach was explicitly rejected and the user has not overturned that decision, stop and offer: work within the existing decision (recommended), overturn and record the decision, or stop. Persist the resulting rationale through save.

## Command table

On entering a stage, **read only its reference below** (plus [design.md](references/design.md) when `clarify` involves UI/UX prototyping, and [cli_backend.md](references/cli_backend.md) when an external CLI backend is active for `dev`, `fix`, `review` or on-demand read-only investigation). During nh, load each reference when that stage is reached; do not preload the others.

**Stage separation follows mutually exclusive outputs.** The Writes column is each stage's only permitted output; producing another stage's output crosses the boundary.

| Command | Stage | Reads | Writes | Reference |
| --- | --- | --- | --- | --- |
| `/exp init` | Establish the three documents | Code, git | Three documents | [doc_system.md](references/doc_system.md) |
| `/exp migrate` | Migrate an old exp system | Existing `doc/` | Three documents and `doc/arxive/` | [migrate.md](references/migrate.md) |
| `/exp clarify` | Co-create and refine requirements and expected user-visible output/UI | Conversation, code, SOUL (plus live UI/design system when UI prototyping applies) | None for text/sample clarification; independent prototype under `design/<topic>/` and confirmed SOUL design agreements (with their necessary retired rationale) when UI prototyping applies; requirement card in conversation | [clarify.md](references/clarify.md) (loads [design.md](references/design.md) on demand for UI/UX) |
| `/exp plan` | Plan implementation | Confirmed requirements/design, code, ARCHITECTURE | None; plan in conversation | [plan.md](references/plan.md) |
| `/exp review` | Independent review | Plan/diff/failure and repair evidence | No product changes; review report in conversation | [review.md](references/review.md) |
| `/exp dev` | TDD implementation | Plan, contracts | Product code and tests | [tdd.md](references/tdd.md) |
| `/exp fix` | Evidence-based bug repair | Objective red evidence | Product code and automatable regression tests | [tdd.md](references/tdd.md) |
| `/exp uat` | Real-environment simulated UAT or reproduction | UAT criteria, requirements, ARCHITECTURE procedures, bug report | None; evidence in conversation | [uat.md](references/uat.md) |
| `/exp save [prune]` | Daily: sync task delta, check doc health, finish task-owned reviewers; `prune`: full-document purification | Daily: relevant doc sections, diff/commits, conversation; `prune`: full three documents | Three documents and `doc/arxive/` | [doc_system.md](references/doc_system.md), relevant save sections |
| `/exp deploy` | Deploy and verify user availability | Final version, verification, release entry points, live state | Release artifacts and target environment; report in conversation | [deploy.md](references/deploy.md) |

## Stage map

```text
Need the three documents?          Migrating an old exp system?
         init                               migrate
           +-----------------+----------------+
                             v
                          clarify       co-create requirements & expected output/UI -> confirmed card (and prototype if UI)
                             v
                            plan        requirement card -> implementation plan
                             v
                         review plan    according to the review configuration
                             v
                         dev or fix     TDD / root-cause repair
                             v
                             uat        only when explicitly authorized
                             v
                      review code|fix   according to the review configuration
                             v
                            save        sync delta & check doc health; finish reviewers (prune on demand)
                             v
                           deploy       ordinary: selected; nh: deploy modifier
```

- In ordinary mode, the closing options determine the next stage. Deploy can run independently using an existing verified version; it does not require completing the preceding stages first. nh runs the remaining path from its chosen entry, through save and, with `deploy`, through verified deployment.
- [review.md](references/review.md) is the sole authority for review policy.
    - After completed clarification, `/exp plan nh` continues the work. After fix, `/exp review fix nh` continues without repeating completed stages.
- Route review findings to plan or dev/fix, repair them, then follow the review configuration. Failed UAT or a successful bug reproduction goes to fix. Any subsequent dev/fix change (including review-driven changes) invalidates affected UAT results; with `uat`, rerun those checks before further review or closure. Changes to requirements or acceptance criteria return to human clarification.
- Identify criteria that can be checked only after release. With `deploy`, leave those checks for post-deployment and finish the others beforehand. Deployment and post-deployment repair follow [deploy.md](references/deploy.md).
- **nh completion**: requirements and necessary verification hold. With `uat`, necessary simulated UAT has passed; unexecuted or uncovered required UAT is a blocker. Without it, state UAT was not run. Follow the review configuration and leave no unresolved blocker. If a three-document system exists, satisfy daily save (including confirming no change is needed and running the doc-health check); if all three documents are absent, skip synchronization, report it and do not auto-init. With `deploy`, also satisfy [deployment completion](references/deploy.md#completion-criteria).
    - Report actual outputs, verification, review counts per target, skipped or not independently rechecked work, document results and remaining risks. Then follow [Closing options](#closing-options).
    - Seek missing evidence autonomously first. If necessary verification or a required capability genuinely cannot be completed, report the blocker; do not call it a successful result or a strategic choice. Ordinary waiting is not handed to the user.
## Closing options

After every ordinary stage, offer all applicable unfinished next steps below. At the end of `nh`, offer those steps if any apply. When `nh` is complete and none apply, finish with the report.

Deliver closing choices under the [choice rules](#execution-rules), including at the applicable exit for missing prerequisites or blocked work. Omit save when there is no three-document system. Include the target's necessity and recommended review rounds from the [review configuration](references/review.md#review-configuration). When the saved default routes an offered dev, fix or review step to an external CLI, offer both that CLI and a sibling native option for this run; keep the external CLI recommended by default, except recommend native (with the external CLI as sibling) for very small local edits, fix with an unestablished root cause, or tasks lacking machine-checkable verification.

When offering `nh` for a releasable version, show the command and its `deploy` variant separately. Explain that `deploy` adds deployment and availability verification after save. UAT authorization remains a separate `uat` modifier. In ordinary dev/fix, place deployment selection after save. With `nh deploy`, continue directly from save to deploy.

| Completed stage | Candidate next commands |
| --- | --- |
| init | `/exp clarify` |
| migrate | `/exp clarify`; `/exp save` to recalibrate against code |
| clarify | Confirmed for implementation: `/exp plan`; `/exp plan nh` or `/exp plan nh deploy`, optionally with `uat`. Continue refining samples/prototype: `/exp clarify`. Design-only finalized: stop (or `/exp plan` if ready to implement) |
| plan | `/exp review plan`; `/exp dev`; `/exp clarify` for requirement disagreement |
| review plan | PASS: `/exp dev`. Plan blocker: `/exp plan`. Problem-definition blocker: `/exp clarify` |
| dev | Completed: `/exp uat`; `/exp review code`; `/exp save`. Requirement/design blocker: `/exp clarify` or `/exp plan` |
| fix | Repaired: `/exp uat`; `/exp review fix`; `/exp review fix nh` or `/exp review fix nh deploy`; `/exp save`. Missing evidence: `/exp uat` reproduction or `/exp clarify` |
| uat | Passed: `/exp review code` or `/exp review fix`; `/exp save`. Failure/reproduced bug: `/exp fix` with red evidence. Not reproduced: `/exp clarify` |
| review code / review fix | Repair findings: `/exp dev` or `/exp fix`. PASS: `/exp save` |
| save | Doc-health threshold exceeded: `/exp save prune` (Recommended, first). Releasable version without evidence of availability for that version: `/exp deploy`. Otherwise, as applicable: `/exp dev` or `/exp clarify` |
| deploy | Recoverable release failure: `/exp deploy`. Implementation defect: `/exp fix`. Scope changed: `/exp clarify`. New durable environment facts: `/exp save` |

## Three documents

Only three hot documents live under the managed project's `doc/`: no CHANGELOG, `decisions/` or HANDOFF.

- `PRODUCT_SPEC.md`: implemented, stable product behavior that future changes could easily break. Do not duplicate behavior already cheaply explained by code or tests.
- `ARCHITECTURE.md`: a compressed code map: module responsibilities, core data, important dependency boundaries and verification entry points.
- `PROJECT_SOUL.md`: direction, non-goals, preferences, design agreements, UAT criteria, decision rationale and rejected alternatives.

Daily save syncs task-scoped changes under strict admission and checks doc health; `/exp save prune` runs dedicated full-document purification. UI/UX prototyping inside `clarify` may persist confirmed design agreements using [doc_system.md](references/doc_system.md). Retire overturned/dead decision rationale—and, during `prune`, settled tactical SOUL decisions—into `doc/arxive/`; remove other retired material and let git retain history. Migration of an old exp system follows [migrate.md](references/migrate.md).

## Hard constraints

- Independent review runs in a separate context using a host-native subagent or a user-configured external read-only CLI ([review.md](references/review.md#capability-and-authorization)). If the configured capability is unavailable, stop the requested review and report it; do not replace it with main-agent self-review or silently skip or switch it.
- Project documents hold existing reality and confirmed human intent, not a task backlog. Tasks come from the conversation.
