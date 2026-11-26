# `/exp review`: independent review

Prepare a source view matching the current work, dispatch review to the configured review backend (a host-native subagent or a user-configured external read-only CLI), and retrieve a verifiable conclusion. Review only; do not modify the product.

**The reviewer's job is to discover blind spots outside the author's framing and clearly better overall approaches, not to make the implementation more exhaustive.**

Usage: `/exp review plan|code|fix [nh [uat] [deploy]]`. Infer a missing target from context.

## Policy: whether to review and how to use it

The human decides whether and how much to review. Afterward, findings determine what to repair and how to close them. Other stages reference this policy.

### Review configuration

- **At most one round per target**: `plan`, `code` and `fix` have separate allowances; none has a second round. Root-cause diagnosis and review of the subsequent repair share the fix allowance. Narrowed dispatches, dispatch retries, implementation changes, verification reruns, rebuilt packets, pause/resume, mode changes and human decisions do not create extra rounds. Do not rename the same work to another target to obtain another review. Give each finding a stable identifier.
- **Configure three items per target**: necessity (necessary / recommended / optional), rounds (0 or 1), and one reason. The model recommends; the human decides.
    - During nh, confirm this with the clarification requirement card. If this conversation has none, agree it once before nh starts under the [execution rules](../SKILL.md#execution-rules).
    - In ordinary mode, review candidates at plan/dev/fix/uat closure include necessity and recommended rounds for that target. Only the user's command starts review. After review, offer choices instead of automatically repairing.
- **nh follows the confirmed configuration** for targets actually reached from its entry. Do not skip because risk seems low or local tests pass. Report zero-round targets as not reviewed by user decision; continue after a one-round PASS. A later prediction of greater risk does not trigger another pause or review: follow the configuration and disclose the risk and unreviewed scope at closure. Reuse this task's counts; do not backfill stages before the entry. An unavailable tool, long wait, failed dispatch or invalid result follows the capability/failure rules below, not silent skipping. Explicit task limits or a human decision to skip take precedence; report the omission.
- **Do not reduce depth**: configuration never weakens TDD, acceptance, configured review scope or result verification. Token savings, waiting, packet size or tool failure do not justify a shallower review. Optimize for useful, accurate review rather than abbreviated inspection.

### Finding handling

- **When resolving findings, delete first, merge second, add last.** Report net line changes at closure.
    - **Close the defect, not merely the example cited.** Closure evidence must reject an implementation that repairs only the cited instance. If it cannot, the finding remains open; do not label it closed.
- **No second independent closure review after BLOCK.** The round allowance limits independent review, not authorized technical repairs. Route findings to their owning stage: ordinary mode through closing choices; nh automatically. Repair what can be resolved autonomously and provide objective evidence. nh does not ask for another continue click because review allowance is exhausted.
    - Preserve the original BLOCK and findings verbatim. For each, give the repair location and verifiable closure evidence. Report “closed by local verification; not independently rechecked.” Do not relabel it an independent PASS. Passing tests cannot replace a human requirement or strategy decision that is not objectively decidable.
    - After product-code changes during nh with `uat`, rerun affected UAT under the [stage map](../SKILL.md#stage-map) before continuing.
    - Seek missing evidence yourself first. If a finding genuinely cannot be closed, stop; do not enter save or claim completion. If a human decision is required, offer rework the plan for the blocker / close with explicitly recorded remaining risk / stop. Closure with risk is not acceptance passed.
- **Clearly better overall approaches** that leave the requirement card's goal, non-goals and acceptance unchanged are technical choices. Ordinary mode includes them in closing options; nh decides whether to adopt them and gives a brief reason. If those requirements change, return to human clarification.
- **Diagnosis is not repair acceptance.** After review fix following failed repair attempts, new evidence returns to fix. Diagnosis PASS cannot advance to save while the fault is unresolved or not green. Diagnosis has consumed the fix round; use local evidence for subsequent repair closure as above.
- Preserve nonblocking review opinions verbatim as residual risks, then close or continue according to ordinary mode/configuration. Do not expand the task for optional advice.

## Content: review packet

This section defines the material supplied to the reviewer.

### Contents and order

- **Opening**: identify this task, what was reviewed before, and the current target. Review uses an authorized host-native subagent or the user's explicitly configured external read-only CLI; a prior author's personal disclosure permission is not transferable to another user.
- **Reviewer role**: include the bold role statement at the top of this file in every packet. Otherwise a reviewer may optimize for suggestion count, turning optional details into patches.
- **Self-contained task and criteria**: include the task and paths, and the intent-alignment criteria below. Do not rely on the reviewer's conversation history.
    - The **user's actual words**, copied individually rather than paraphrased. A paraphrase can already encode the author's mistaken interpretation.
    - SOUL **non-goals** and **confirmed preferences** (`[CONFIRMED]`): when the reviewer has local read access to the repository, pass `doc/PROJECT_SOUL.md` and its relevant section coordinates rather than pasting the entire file into the packet; inline sourced constraints from the conversation/material only when the file is absent or the reviewer lacks repo read access. Mark gaps unknown; missing constraints do not mean no constraints.
    - Relevant design agreements and final prototype coordinates; distinguish intended design from implemented behavior.
    - What this task actually produced: affected files and capabilities.
- **Source coordinates, not pasted code**: give the actual repository/worktree root, relevant paths, current diff/commit coordinates where applicable, task and review focus. They are starting points, not reading limits. The reviewer reads the actual workspace with its available read tools. Include requirements, plans, verification conclusions and user quotations in the packet; do not paste a large diff into it.
- **Verbatim source anchor is mandatory.** Include an instruction such as:

> Return lines `<N>` through `<M>` of `<file>` exactly, without changing a character. Resolve the file from the specified repository/worktree root.

- **At the end**: place the author's plan, diff coordinates and repair explanation. Instruct the reviewer to form its independent view before reading these, as specified under [response format](#response-format).

### What to review

| Target | Material | Focus |
| --- | --- | --- |
| `plan` | Clarify and plan outputs | Wrong problem definition, missing constraints/perspectives, whether the acceptance oracle can actually decide, unexamined assumptions, clearly better overall approaches |
| `code` | Implemented diff | Whether real cross-module/runtime/concurrency/data/security conditions still satisfy requirements, whether tests merely confirm the author's assumptions, clearly better structure |
| `fix` | Real red evidence and current repair state; include repair diff if available, otherwise failed attempts and evidence | Whether the cause is established rather than symptoms suppressed, other trigger surfaces of that cause, regression coverage of the failure mode |

For code/fix, also check whether new branches, helpers, compatibility layers or parallel mechanisms accumulate change history. Where current structure can carry the behavior, favor deletion, merging or replacement; add only when it genuinely cannot.

**Intent alignment is mandatory for all three targets and precedes other concerns.** Technically correct work can still be the wrong task. If author and reviewer see only a requirement card, both can miss a card that already misrepresents the user. Require these three answers:

1. **Was the requested work done?** Map each original user statement to its implementation/output location, or mark it unimplemented. “Mostly covered” is insufficient.
2. **Was unrequested work avoided?** Identify unsolicited additions; report scope expansion as a blocker.
3. **Were non-goals respected?** Check every sourced non-goal and confirmed preference in the packet against the outputs.

### Response format

Require structured output, not an essay. First use only the original request, non-goals and repository reality (plus red evidence for fix) to form the independent view. Then inspect the author's plan/diff/repair explanation and find meaningful differences.

```text
Conclusion: PASS or BLOCK
Source anchor: <exact requested source text>
Independent view: key risks/approaches formed before reading the author's output; at most 3
Intent alignment:
  Requested work done: each user statement -> location or unimplemented
  Unrequested work avoided: list out-of-scope outputs, or none
  Non-goals respected: check each sourced constraint; state missing information
Findings: at most 3, each passing all three gates below and containing:
  1. Location: file and symbol/line
  2. Problem: overlooked condition or violated requirement/invariant
  3. Impact: concrete consequence for a user, data, runtime or delivery
  4. Ownership: implementation / test / upstream requirement or plan / better overall approach
  5. Minimum repair: what to delete/replace first; justify additive-only repairs.
     For a better approach, state the replacement and migration cost. Explain verification.
Residual risks: pass gates 2 and 3 but are below the blind-spot threshold; omit optional trivia
```

**All three gates are required; report only blind spots.**

1. **Outside the author's framing**: a wrong problem definition, omitted perspective/constraint, unconsidered interaction or real condition, unsupported assumption, or a clearly better overall approach. Explain a condition under which the proposed work fails the user's goal; for an alternative, explain where the current approach materially loses.
    - Do not report execution omissions within the existing approach: small bugs, typos, local edge cases, foreseeable supplements, incomplete checklists or cosmetic structure. TDD and UAT handle those.
2. **A real consequence**: name who, under what condition, suffers what concrete harm. Without a scenario, it is optional speculation.
3. **Not cheaply checkable locally**: formatting, naming, wording, Markdown style, heading hierarchy, lint and test-fixture checks are not review findings. Run local checks for those.

- **At most three findings; fewer is better than padding.** If none qualify, return PASS. If more than three qualify, take the three with greatest consequences. Optional filler creates unnecessary patches. Do not accept conclusions without evidence.
- **BLOCK requires a finding that makes the delivered artifact wrong and requires rework.** Explain that concrete rework. Merely improvable robustness or incomplete verification is PASS with residual risk. A better-approach finding alone does not constitute BLOCK.

## Transport: reviewer dispatch, waiting and verification

### Capability and authorization

- When `reviewer=native` (default), use the host's actual native subagent interface; discover and follow its schema rather than requiring a particular provider, model or tool name. Start the reviewer in a fresh context without inherited author-conversation history; supply the self-contained review packet and access to the relevant workspace. Do not give it the author's implementation reasoning as its starting premise. A separate context can use the host's configured model; it is not a claim of independent model architecture.
- When `reviewer=<cli>`, load [cli_backend.md](cli_backend.md) and dispatch the self-contained review packet via closed `stdin` in a fresh context with workspace read access. Prefer `<cli>`'s native read-only sandbox flag; if `<cli>` has none, state the strict read-only and no-git-write rule in the packet, capture `git status --porcelain`, `git diff HEAD` (covering both staged and unstaged changes), and the untracked file list before dispatch, and verify zero workspace modifications afterward (any file mutation invalidates the review and must be reported as a violation).
- The reviewer is **read-only**: inspect source, tests, documents and evidence; return a report. Do not edit files, commit, push, deploy or expand permissions. Use a native read-only capability when available and state the read-only task explicitly.
- Respect host permissions and task-specific data limits. User selection of `<cli>` authorizes only that CLI for this review packet and workspace; exclude credentials, secrets and unrelated private files. Do not add an external service or invent standing disclosure authorization.
- If the configured review backend, necessary context isolation or source access is unavailable, report review not completed (offering the failure options in [cli_backend.md](cli_backend.md#setup-and-cli-cache) when external). Do not substitute main-agent self-review, silently switch backends or silently skip. A user-confirmed zero-round configuration does not require this capability.

### Source view and dispatch

- Resolve the real repository/worktree root, including independent submodule roots. Inspect relevant local changes and current commit/diff coordinates. The reviewer must read the actual task version, including relevant uncommitted changes. Review itself does not require automatic commits, remote pushes or a GitHub connector.
- Do not mutate reviewed files while review is in flight. If they change, identify the uncovered version/scope rather than claiming that new content was reviewed. Do not create a task-state ledger for the source view.
- Allow only one in-flight review dispatch at a time. Use one reviewer per target. Keep the host-returned agent/task identifier in this conversation and reuse it for waiting or status recovery. Do not spawn another reviewer merely because a wait returns without completion.
- A new target/task starts a fresh review context. Narrowed parts can continue in the same target's context. An invalid source anchor requires a fresh context once; it does not create another review allowance.

### Waiting and failures

- Continue using the host's native wait/status mechanism until the reviewer completes or reports a real failure/limit. Do not ask the user to watch the child or tell you when it finishes. Waiting alone is not a new review round or a reason to dispatch again.
    - External CLI dispatches follow [cli_backend.md](cli_backend.md#dispatch-progress-and-in-flight-lock) for the single in-flight `TaskId` lock, continuing to wait while `running` and confirming process exit before any retry, within the same two-retry limit across this task.
- If the host times out or loses status, attempt supported status recovery for the same identifier. If recovery cannot establish completion, report the unfinished review and the known identifier. Offer continuing that review, explicitly recording a user-decided skip, or stopping. Do not manufacture a PASS from a partial response.
- Retry dispatch only when the host establishes it never started or reports a correctable connection/authorization failure. Preserve the original packet and target; at most two dispatch retries across this task, including narrowed parts. Explain the correctable cause before retrying. Do not use a new identifier to conceal an already-running dispatch.
- If material is too large, narrow scope into parts without reducing depth. Wait for the in-flight part to finish before sending another. Dispatch retries do not reset review counts. Exhausted retries or capability denials are reported, not bypassed.

### Result verification

- Retrieve the complete final report, not progress or a summary. Keep the original conclusion and findings in this conversation. If the host also provides a report file, verify it agrees with the returned report; disagreement is a delivery error. A failed optional file copy must be reported without losing the complete conversational report.
- **Compare the returned anchor character for character with the specified source.** A mismatch makes the review invalid. Retry once in a fresh reviewer context; if it still mismatches, report the capability/source error and accept no conclusion. This source-verification retry is not a second closure review.
- Claim completion only when the final report is complete, the source anchor matches, the independent view and three intent-alignment checks are present, and findings/conclusion follow the contract. Confirm the report covers the task's source version, not unrelated or subsequently changed files.
- At closure, report the actual task-owned reviewer identifiers for task-owned cleanup during save. Do not invent a Web conversation URL or request identifier.
- If any completion requirement fails, report review not completed and its known identifier. Do not hide the gap with another uncounted review.
