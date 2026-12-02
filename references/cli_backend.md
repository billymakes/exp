# External CLI backends

Load this reference only when configuring, probing or invoking an external CLI backend for `dev`, `fix`, `review` or on-demand read-only investigation.

## Setup and CLI cache

- **Persistence format**: store backend choices and probed CLI templates in `preferences.local.md` beside the installed `SKILL.md` under [Entry](../SKILL.md#entry)'s persistence and read-only rules:

```markdown
- Execution backends: worker=native|<cli>, reviewer=native|<cli>
- CLI cache [<cli>]: version=<ver> | read-only=<cmd> | write=<cmd> | model-flag=<flag> | effort-flag=<flag> | worker-model=default|<val> | reviewer-model=default|<val>
```

- **First-run role choice**: when `- Execution backends:` is absent, ask once (combining with any first-use language question).
    - Offer: all `native` (recommended), external CLI for `worker` only, external CLI for `review` only, or external CLI for both `worker` and `review`.
    - Selecting all `native` saves `worker=native, reviewer=native` and triggers no CLI scan or probe.
- **CLI and model selection**: when an external role is chosen or requested, scan `PATH` for installed agent CLIs (such as `codex`, `opencode`, `claude`, `gemini`) to offer grounded choices.
    - `worker` and `reviewer` may bind different CLIs through explicit user instruction or local edits.
    - In the same selection round, recommend following `<cli>`'s own default model and effort (`default`, omitting model/effort flags) while allowing an optional pinned model or effort per role. Because `worker` prioritizes bounded-scope throughput while `reviewer` requires independent reasoning depth, avoid pinning a low-reasoning fast model for `reviewer` (bind different CLIs or pinned models per role when needed).
- **One-time probe**: when a chosen `<cli>` lacks `- CLI cache [<cli>]:`, run `<cli> --version` and relevant `--help` once to derive minimal non-interactive `stdin` command templates (`read-only` and `write`, with `<workdir>` placeholder), its model/effort flag syntax, and any native last-message output flag (such as writing the final message to a `$TMPDIR` file removed immediately after reading to avoid noisy stdout truncation), then save the cache line.
    - Reuse the cached template directly on subsequent runs without re-running `--help` or `--version`.
    - If `<cli>` has no native read-only sandbox flag, record `read-only=unsupported (<write-free cmd>)` so [review.md](review.md#capability-and-authorization) enforces pre/post git-status verification.
- **Per-run overrides vs saved defaults**: explicit task instructions (including per-run backend, model or reasoning effort) apply to this run only without modifying `preferences.local.md`; update saved defaults only on an explicit default-change request.
- **Lazy self-heal on flag failure only**: re-run `--help` and update `CLI cache [<cli>]` only when an invocation fails due to an unknown flag or changed CLI command syntax, counting toward the stage's two-retry dispatch limit.
    - For missing CLI binaries, login/auth prompts, quota exhaustion, unavailable pinned models, or host sandbox/network denials, do not re-probe or silently switch models or backends.
    - Report the failure and offer switching to `native` for this run, retrying after environment repair, updating an invalid pinned model, or stopping.

## Dispatch, progress and in-flight lock

- **Closed `stdin`, zero workspace residue**: pass task or review packets via EOF-closed `stdin` (such as a shell heredoc `<<'EOF'` or an OS temporary file under `$TMPDIR`/`$TEMP` removed immediately on exit) so any unexpected interactive prompt receives EOF and exits instead of hanging.
    - Never create `.codex-tasks/` or other scratch files inside the project or modify `.git/info/exclude`.
- **Live streaming progress & log reflow cap**: preserve `<cli>`'s `stderr`/`stdout` stream (do not silence with `2>/dev/null`) and invoke long runs through the host's native background/async command mechanism so the user can inspect live step logs in the host task panel while the main agent stays asynchronously suspended.
    - Instruct `<cli>` to emit concise `[MILESTONE] <one-line progress>` lines at key checkpoints (such as red confirmed, green confirmed, regression pass or blocker hit); state the dispatched `<cli>`, stage and host task identifier in one line when starting, do not spam intermediate logs into chat, and consume only the concise structured receipt on exit (via `<cli>`'s native last-message `$TMPDIR` output file when available, deleted after reading) instead of pulling verbose raw build/test logs into main-conversation context.
- **On-demand read-only research & reproduction**: when a task requires broad codebase exploration or log/fault reproduction and an external CLI is configured, the main agent may dispatch `<cli>` in `read-only` mode to inspect the relevant code or logs and return a compact fact brief (file paths, symbol line numbers, root-cause evidence and open forks—no raw file dumps or long logs) to keep main-session context lean.
- **Scope-aware concurrency lock**: allow parallel `read-only` CLI dispatches (such as independent module probes) and allow parallel `write` dispatches **only** when subtasks operate on strictly disjoint file sets (or isolated `git worktree`s) with zero shared-interface overlap; wait for the whole batch to exit together rather than waking the main agent turn-by-turn.
    - Keep a strict single in-flight process lock for any overlapping files or shared working tree, and retain every active host task identifier in this conversation.
    - A synchronous wait window returning while the task remains `running` is normal execution, not a timeout or failure: continue waiting on that same identifier without an arbitrary time limit as long as the process is alive and not stalled on an explicit auth/permission error.
    - If consecutive checks show no new output and no workspace progress, or logs loop on the same error without advancing, treat the task as stalled and terminate it before reporting blocked; prefer longer async wait and check intervals over frequent short polling that repeatedly reloads main-conversation context.
- **Terminate before retry or fallback**: never start a replacement CLI process for the same or overlapping scope while an earlier dispatch has not exited.
    - Before retrying a failed or stalled run or switching to `native`, confirm the prior task has exited (or kill it and verify termination).

## Worker delegation (dev and fix)

When the active `worker` backend for `dev` or `fix` is an external `<cli>`, keep planning, human decisions and final acceptance in the main agent; [tdd.md](tdd.md) still governs red/green and repair rules. Multi-file or core-logic repairs triggered by `review` `BLOCK` findings follow this same `worker=<cli>` routing (reserve direct main-agent edits for tiny local fixes):

- **Pre-dispatch checks (main agent)**: verify `[DECISION:<id>]` touchpoints and resolve open design forks (decision-zero) so the worker does not guess architectural choices.
    - In `fix`, establish objective red evidence and a grounded root cause before delegating implementation edits (keep unclear root-cause investigation in `native`).
    - When a task introduces high-decision-density interfaces or multi-module patterns, or uses a lighter/faster external worker, the main agent may first write the core interface, key red contract tests or a first vertical exemplar in the workspace and mark them read-only before delegating green and rollout work to `<cli>`.
    - Capture the pre-dispatch working-tree baseline (`git status --porcelain` plus a `git diff HEAD` summary or snapshot for already-dirty target or protected files) so pre-existing uncommitted user work is cleanly separated from worker edits.
- **Worker boundary**: send a high-fidelity handoff packet via closed `stdin` containing the confirmed goal, verbatim user words, `Non-goals`, relevant `[CONFIRMED]` preferences, `[DECISION:<id>]` rationale, confirmed visible-sample or UI prototype coordinates, acceptance criteria, allowed write scope, protected read-only paths (such as pre-authored contract tests, core interfaces or untouched `[DECISION:<id>]` files), sandbox-runnable verification commands vs host-only commands (such as local-port emulators or browser E2E reserved for main-agent acceptance), red-to-green rules and stop conditions.
    - **Hard contracts vs frontline autonomy**: `plan` locks hard contracts (goal, non-goals, external interfaces, user-visible behavior, `[DECISION:<id>]`, allowed scope and acceptance); within those hard boundaries, the worker may adjust internal implementation paths if real code complexity diverges from a coarse plan and must record the adjustment in its assumptions/deviations receipt. If meeting the goal would violate a hard contract, alter external interfaces, touch `[DECISION:<id>]`, exceed allowed scope or require task-exceeding redesign, stop immediately and return a concise blocker report (under 15 lines) instead of guessing.
    - Forbid `git commit`, `git push`, `git reset`, `git checkout`, any edit under `doc/`, deleting or refactoring existing code/tests outside the task boundary (leave cross-file consolidation to main-agent acceptance or `native`), cheating to green (weakening assertions, skipping tests, or adding `any`, `@ts-ignore` or empty `catch`), or guessing past a stop condition (require exiting with a blocker report instead).
    - Require `[MILESTONE] <one-line progress>` stream lines during heavy runs and a concise structured receipt on exit: modified files, assumptions and deviations (any internal path adjustments, contract gaps filled or workarounds taken), verification commands run and results, and the concrete blocker if stopped.
- **Independent acceptance (main agent)**: never treat the worker's summary as verification evidence.
    - Run a mechanical scope check (`git status --porcelain` against the pre-dispatch baseline, allowed paths and protected paths) first: reject immediately on any out-of-scope edit or tampered contract test, and remove any untracked tool residue left by the worker.
    - Review the assumptions/deviations receipt and run the verification and regression commands yourself to confirm green; when an independent `review` is configured for this task, rely on that reviewer for deep line-by-line diff and intent inspection rather than duplicating a full diff read in the main agent, and inspect `git diff` against the pre-dispatch baseline yourself (checking independent test oracles and cleanliness) when no independent `review` is configured.
- **Interrupted or failed runs**: after confirming the worker process has exited, compare the working tree against the pre-dispatch baseline before acting; strip or revert only this worker's changes before retrying or falling back—never run `git reset --hard` over pre-existing user work and never stack patches onto a dirty partial edit.
    - Apply a unified circuit-breaker to both `dev` and `fix`: allow at most 1 clean re-dispatch with explicit missing constraints; if a second attempt still fails acceptance or violates scope, stop external delegation, revert the worker's dirty edits, and either take over in `native` or report the blocker (still counting toward `fix`'s two-consecutive-failure limit).
