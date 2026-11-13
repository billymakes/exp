---
name: exp
description: Human-directed engineering for long-running AI coding projects. Run one selected stage, or explicitly use nh for autonomous execution after human clarification.
argument-hint: <init|migrate|clarify|design|plan|review|dev|fix|uat|save|deploy> [plan|code|fix] [nh [uat] [deploy]]
disable-model-invocation: true
---

# exp

Eleven stages. The user chooses the entry point and execution scope. An ordinary command runs one stage. Explicit `nh` continues through save; `nh deploy` then deploys and verifies availability to users. Human participation follows the execution rules below.

## Entry

`/exp <stage> [review target] [nh [uat] [deploy]]` accepts three forms:

- **Stage name**: without `nh`, run only that stage; with `nh`, follow the stage map.
- **No arguments**: briefly describe the current project state (whether `doc/` exists, uncommitted changes, and the last known work), then offer stage choices.
- **Natural language**: explain which stage fits, offer it for confirmation, and run only that stage after selection.

Before running a stage, read `preferences.local.md` beside this installed `SKILL.md`, not in the managed project's working directory.

- If no output language is saved, ask the user to choose one. Ask in the current conversation's language, recommend that language, and allow English or another language. An explicit instruction selecting a default language already answers this question. Do not choose on the user's behalf or begin the stage while a required choice is unanswered.
- Save the confirmed choice in that file as `- Output language: <chosen language>`. This preference applies across projects using this installation. Do not ship or commit the local file. If the installation is read-only, report that persistence failed, use the choice for this conversation, and do not claim it will survive a new session.
- Use it by default for user-facing questions, plans, reports and summaries, and for the headings and prose of `PRODUCT_SPEC.md`, `ARCHITECTURE.md` and `PROJECT_SOUL.md`. Explicit task or project language requirements take precedence. Keep filenames, commands, identifiers, markers, code and verbatim source quotations unchanged. It does not change the language of this Skill or prescribe a private reasoning language.
- Read the saved choice on later invocations without asking again. Update it when the user explicitly changes the default; a temporary language request does not change the saved default. Changing the default does not automatically translate existing project documents.
- This installation-level preference setup precedes stage execution. It does not grant a stage permission to write project files outside its boundaries.

- `nh` is supported only with `clarify`, `plan`, `dev`, `fix`, `uat` and `review`. For any other entry stage, offer valid choices and wait; do not start subsequent stages.
- The `uat` modifier must follow `nh` and authorizes simulated UAT for this run. Entering at `uat` is equivalent to including that modifier. Without authorization, nh skips UAT. An explicit ordinary `/exp uat` authorizes that stage.
- `deploy` can be an independent stage or a modifier after `nh`, authorizing deployment after save. The `uat` and `deploy` modifiers can appear together in either order and authorize their respective actions.
- The review target is `plan|code|fix`. Infer a missing target from context and state it before dispatch.

## Execution rules

- **An ordinary command stops after its stage.** Use a pre-action card and a closing card:
    - **Pre-action card**: combine this stage's file changes, disclosures not yet authorized, content removals, and known ambiguities or boundary decisions in one card. Do not ask again for actions already authorized.
    - **Closing card**: summarize outputs and offer the applicable, unfinished next steps from the closing table.
    - Consolidate routine authorization in the pre-action card. Clarification follows [clarify.md](references/clarify.md); design direction, feedback and finalization follow [design.md](references/design.md). Do not collapse creative decisions into one initial approval.
- **During nh, continue autonomously within the authorized scope.** Make technical decisions, modify, verify, resolve review findings and save; with `deploy`, also deploy and verify availability. Show each stage's required output before handing off to the next. Do not ask for permission stage by stage or use the ordinary mode's two cards. nh removes repeated confirmation, not required outputs; see [plan handoff](references/plan.md#stage-handoff).
    - Review uses the host's native subagent capability and existing permissions, following [review.md](references/review.md). Do not invent standing permission to disclose material to an additional service.
    - With `nh uat`, simulated UAT (screen/browser focus and external effects in real accounts) is authorized for this run and can supersede earlier project SOUL prohibitions on UAT effects. When offering this option, identify the prohibitions it would supersede; when the user enters it directly, echo the same scope before continuing, without another confirmation. This task's explicit limits, real platform denials and credential-entry boundaries remain in force.
    - Agree the [review configuration](references/review.md#review-configuration) with the clarification requirement card. If this conversation has no configuration (entry bypasses clarify), show a review recommendation card before starting nh; combine it with any UAT scope notice. The user decides once; do not pause again for review configuration.
    - Pause for a human only when an important decision cannot be resolved from existing authorization and facts. After the decision, continue in the same mode unless the user chooses to stop or switch to manual execution.
- **Clarify always includes the human.** Obtain the user's clarification answers or confirmation of the requirement card. Do not reconfirm settled answers. If nothing needs clarification, show the card for confirmation. `clarify nh` only preselects subsequent execution; it is not confirmation of the requirements. Returning to clarify during nh follows the same rule.
- **Deployment authorization**: `/exp deploy`, `nh deploy`, or an explicit request to publish authorizes the deployment in scope. Reuse the confirmed environment and scope (for example, production frontend/backend or a browser extension). Ask only for missing information that would change the deployment action; do not ask again for existing authorization.
- **Options are reminders, not authorization.** Put the recommended option first, label it recommended, and always include a stop option. Execute only after the user selects.
    - **Clickable when available**: use the host's native choice controls (for example, `AskUserQuestion` or `request_user_input_async`). Use numbered text only if the host has no clickable control.
    - **Keep required choices pending; no countdown**: do not substitute a preselected recommendation, infer consent from silence, remove the question or end a required interaction because time passed. When an asynchronous control is available only during an active turn, keep the turn active with short, interruptible waits until an explicit answer or cancellation. A wait ending means only that waiting continues.
    - **Options last**: put summaries and card text before the options. Do not add directions such as “choose above.”
    - **Paginate instead of dropping choices**: split oversized candidate sets or questions into successive batches, each with a stop option. Do not omit candidates or fall back to handwritten options. Establish the independent question set when first presenting the round; batching is not a new round. Ask dependent questions after their prerequisites are resolved. For multiple questions, a use-all-recommendations option can reduce effort.
- **Decision boundaries**: ask the user about product tradeoffs, irreversible actions, external publication, overturning confirmed preferences or content deletion only when they are not already authorized and cannot be resolved from existing decisions. Code replacement, merging, and documentation deduplication that preserve effective meaning within the authorized scope do not require repeated deletion approval. Resolve other technical choices yourself.
- **Missing required inputs**: briefly state what is missing, put the stage that supplies it first in the options, and stop. Do not manufacture the prerequisite or force the requested stage to run. For example, save without a three-document system or review code without changes may lack required input.
- **Read for the task**: before `clarify`, `design`, `plan`, `dev`, `fix`, `uat`, `review` or `deploy`, read the relevant parts of the three documents (including SOUL design agreements), then inspect the necessary code. Follow the task's scope; do not read the entire repository indiscriminately.
    - Missing documents do not by themselves block these stages. Use the available material; do not require init first.
    - Code is authoritative when documents disagree with it. Continue from code reality; document corrections belong to save.
- **No separate task state**: do not create machine ledgers, takeover markers or progress snapshots. Project facts come from code, git and the three documents. Keep authorization, stage outputs, review counts and native review-agent identifiers in this conversation. If context is insufficient to recover them, state the gap; do not guess or promise automatic recovery after the process exits. The installation's output-language preference is a user setting, not project/task state.
- **Do not ask what is known**: use the conversation, current documents, code and reversible defaults. Consult targeted git history only for missing background or decision rationale that matters to the current judgment. Do not present unverified motives as facts.
- **Protected decisions**: before touching `[DECISION:<id>]` in plan/dev/fix, locate the marker and check its rationale and rejected alternatives, usually in `PROJECT_SOUL.md`. Explain why the change is allowed.
    - If no known rejection is violated, continue and leave a brief trace. Missing rationale is not itself a blocker; use current code reality and record the basis.
    - If the proposed approach was explicitly rejected and the user has not overturned that decision, stop and offer: work within the existing decision (recommended), overturn and record the decision, or stop. Persist the resulting rationale through save.

## Command table

On entering a stage, **read only its reference below**. During nh, load each reference when that stage is reached; do not preload the others.

| Command | Stage | Reads | Writes | Reference |
| --- | --- | --- | --- | --- |
| `/exp init` | Establish the three documents | Code, git | Three documents | [doc_system.md](references/doc_system.md) |
| `/exp migrate` | Migrate an old exp system | Existing `doc/` | Three documents and `doc/arxive/` | [migrate.md](references/migrate.md) |
| `/exp clarify` | Clarify requirements | Conversation, code, SOUL | None; requirement card in conversation | [clarify.md](references/clarify.md) |
| `/exp design` | Clarify UX, explore directions, iterate a high-fidelity prototype | Task, current UI, SOUL, selected design system | Independent prototype; confirmed SOUL design agreements | [design.md](references/design.md) |
| `/exp plan` | Plan implementation | Confirmed requirements/design, code, ARCHITECTURE | None; plan in conversation | [plan.md](references/plan.md) |
| `/exp review` | Independent subagent review | Plan/diff/failure and repair evidence | No product changes; review report in conversation | [review.md](references/review.md) |
| `/exp dev` | TDD implementation | Plan, contracts | Product code and tests | [tdd.md](references/tdd.md) |
| `/exp fix` | Evidence-based bug repair | Objective red evidence | Product code and automatable regression tests | [tdd.md](references/tdd.md) |
| `/exp uat` | Real-environment simulated UAT or reproduction | UAT criteria, requirements, ARCHITECTURE procedures, bug report | None; evidence in conversation | [uat.md](references/uat.md) |
| `/exp save` | Read and purify all three documents; align reality and preserve intent; finish task-owned review agents | Full documents, diff/commits, conversation | Three documents and `doc/arxive/` | [doc_system.md](references/doc_system.md), all save sections |
| `/exp deploy` | Deploy and verify user availability | Final version, verification, release entry points, live state | Release artifacts and target environment; report in conversation | [deploy.md](references/deploy.md) |

## Stage map

```text
Need the three documents?          Migrating an old exp system?
         init                               migrate
           +-----------------+----------------+
                             v
                          clarify       requirements -> confirmed card
                             +----> design (optional) -> confirmed prototype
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
                            save        purify documents; finish review agents
                             v
                           deploy       ordinary: selected; nh: deploy modifier
```

- In ordinary mode, the closing options determine the next stage. Deploy can run independently using an existing verified version; it does not require completing the preceding stages first. nh runs the remaining path from its chosen entry, through save and, with `deploy`, through verified deployment. If all three documents are absent, skip document synchronization under the completion criteria; do not auto-init.
- Run UAT during nh only with the `uat` modifier. [review.md](references/review.md) is the sole authority for review policy.
    - After completed clarification, `/exp plan nh` continues the work. After fix, `/exp review fix nh` continues without repeating completed stages.
    - Design is explicitly user-selected; do not insert it into nh. It includes human selection and finalization, then returns next-stage choices.
- Route review findings to plan or dev/fix, repair them, then follow the review configuration. Failed UAT or a successful bug reproduction goes to fix. Any subsequent dev/fix change (including review-driven changes) invalidates affected UAT results; with `uat`, rerun those checks before further review or closure. Changes to requirements or acceptance criteria return to human clarification.
- Identify criteria that can be checked only after release. With `deploy`, leave those checks for post-deployment and finish the others beforehand. Deployment and post-deployment repair follow [deploy.md](references/deploy.md).
- **nh completion**: requirements and necessary verification hold. With `uat`, necessary simulated UAT has passed; unexecuted or uncovered required UAT is a blocker. Without it, state UAT was not run. Follow the review configuration and leave no unresolved blocker. If a three-document system exists, satisfy save (including full examination that finds no change necessary); if all three documents are absent, skip synchronization, report it and do not auto-init. With `deploy`, also satisfy [deployment completion](references/deploy.md#completion-criteria).
    - Report actual outputs, verification, review counts per target, skipped or not independently rechecked work, document results and remaining risks. Then stop; do not start another task.
    - Seek missing evidence autonomously first. If necessary verification or a required capability genuinely cannot be completed, report the blocker; do not call it a successful result or a strategic choice. Ordinary waiting is not handed to the user.

**Stage separation follows mutually exclusive outputs.** Producing another stage's output crosses the boundary:

| Output | Permitted stage |
| --- | --- |
| Conversational conclusions without project-file writes | clarify, plan, review, uat |
| Product code and tests | dev, fix |
| User-facing released version | deploy, including `nh deploy` |
| Independent project prototype under `design/<topic>/` | design |
| Files under `doc/` | init, migrate, save; design updates only confirmed SOUL design agreements and their necessary retired rationale |

## Closing options

After every non-nh stage, offer all applicable unfinished next steps below with a recommendation and a stop option. Execute only after selection. Missing prerequisites or a blocked stage use the corresponding exit. Omit save when there is no three-document system. Review candidates include the target's necessity and recommended round count from the [review configuration](references/review.md#review-configuration).

When a releasable version exists, show the nh command and the version with `deploy` separately, explaining the latter deploys and verifies availability after save. UAT authorization remains a separate `uat` modifier. In ordinary dev/fix, place deployment selection after save. At the end of nh, offer applicable follow-ups. With `nh deploy`, do not interrupt the save-to-deploy handoff with an options card.

| Completed stage | Candidate next commands |
| --- | --- |
| init | `/exp clarify` |
| migrate | `/exp clarify`; `/exp save` to recalibrate against code |
| clarify | `/exp design`; `/exp plan`; `/exp plan nh` or `/exp plan nh deploy`, optionally with `uat` |
| design | Confirmed: `/exp plan`; `/exp plan nh` or `/exp plan nh deploy`, optionally with `uat`. Iterate: `/exp design`. Scope changed: `/exp clarify` |
| plan | `/exp review plan`; `/exp dev`; `/exp clarify` for requirement disagreement |
| review plan | PASS: `/exp dev`. Plan blocker: `/exp plan`. Problem-definition blocker: `/exp clarify` |
| dev | Completed: `/exp uat`; `/exp review code`; `/exp save`. Requirement/design blocker: `/exp clarify` or `/exp plan` |
| fix | Repaired: `/exp uat`; `/exp review fix`; `/exp review fix nh` or `/exp review fix nh deploy`; `/exp save`. Missing evidence: `/exp uat` reproduction or `/exp clarify` |
| uat | Passed: `/exp review code` or `/exp review fix`; `/exp save`. Failure/reproduced bug: `/exp fix` with red evidence. Not reproduced: `/exp clarify` |
| review code / review fix | Repair findings: `/exp dev` or `/exp fix`. PASS: `/exp save` |
| save | Releasable version without evidence of availability for that version: `/exp deploy`. Otherwise, as applicable: `/exp dev` or `/exp clarify` |
| deploy | Recoverable release failure: `/exp deploy`. Implementation defect: `/exp fix`. Scope changed: `/exp clarify`. New durable environment facts: `/exp save` |

## Three documents

Only three hot documents live under the managed project's `doc/`: no CHANGELOG, `decisions/` or HANDOFF.

- `PRODUCT_SPEC.md`: implemented, stable product behavior that future changes could easily break. Do not duplicate behavior already cheaply explained by code or tests.
- `ARCHITECTURE.md`: a compressed code map: module responsibilities, core data, important dependency boundaries and verification entry points.
- `PROJECT_SOUL.md`: direction, non-goals, preferences, design agreements, UAT criteria, decision rationale and rejected alternatives.

Save maintains all three in full. Design may persist confirmed design agreements using [doc_system.md](references/doc_system.md). Retire overturned/dead decision rationale into `doc/arxive/`; remove other retired material and let git retain history. Migration of an old exp system follows [migrate.md](references/migrate.md).

## Hard constraints

- Independent review uses a native subagent in a separate context. If that capability is unavailable, stop the requested review and report it. Do not replace it with the main agent's self-review or silently skip it.
- Project documents hold existing reality and confirmed human intent, not a task backlog. Tasks come from the conversation.
