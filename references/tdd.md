# `/exp dev` and `/exp fix`: test-driven development

Behavior changes go red, then green. Behavior-preserving work starts green and stays green. Both require evidence from real execution.

## Shared rules

- **Red before green applies to changes in observable behavior.** In dev, do not implement without a contract test that actually failed. In fix, do not change implementation without objective red evidence.
    - For behavior-preserving refactoring or migration, first run the relevant existing tests green and establish that they exercise what will change. Then change structure while staying green. If that baseline does not exist, add it first; do not fabricate a red result to enter the workflow.
- **Never fill an oracle from implementation output.** Expected values come from the requirement card, contracts, external specifications or independently derivable facts. Running the implementation and copying its output into assertions merely freezes its behavior; it does not detect a bug.
    - An assertion that also passes an obviously wrong implementation proves nothing. The assertion itself must distinguish the failing behavior.
- **Failure semantics must be resolved for fragile touchpoints involved in this change**: network, database, filesystem or subprocess boundaries; shared mutable state; resource lifecycles; untrusted inputs; and user-visible failure or waiting.
    - Failure conditions may be test inputs, but expected behavior must still come from the oracle sources above. Missing contractual behavior is a requirement gap. Apply [clarify.md](clarify.md): return to clarification only if a wrong guess is irreversible or costly; otherwise use a reversible default and explain it briefly.
    - Valid outcomes are: handle the failure; explicitly leave it unhandled and explain why failing is acceptable; or propagate it to a better-informed layer. Do not turn meaningful failures into silent errors or false success. Catching everything indiscriminately is not a solution.
    - For user-visible failure or waiting, state what happened, how long the user will have to wait, and what they can do next.
- **Do not refactor before green; consolidate the affected area after green.** Under behavioral verification, treat this change's code and its tests equally: delete, merge or replace old logic and assertions so they express current rules rather than accumulated change history. Do not add parallel mechanisms where the current structure can carry the behavior. Address only problems exposed by this change, not unrelated technical debt.
    - If this work genuinely adds a parallel mechanism (file, test file, helper, branch or compatibility layer), briefly explain at closure why the existing structure could not carry it. Omit this explanation when none was added.
- **Do not delete tests to obtain green.** Preserve existing tests unless their observable behavior or specification was explicitly changed or removed. If internal refactoring breaks a test, fix the implementation rather than making the test yield.
    - Deleting, merging or moving an assertion to a cheaper, more deterministic layer is valid when behavior is unchanged **only if you identify the concrete assertion that now protects the original failure mode**. If you cannot, or only assume another test probably covers it, retain the test.
    - Repeated maintenance-only edits or recurring flakiness are evidence of test upkeep cost. Prefer a different assertion or test layer over another timing patch.
- **Verification must actually run.** Supply real command output or execution evidence; “should pass” is not evidence.
- Before editing `[DECISION:<id>]`, apply the [protected-decision rule](../SKILL.md#execution-rules) and record the basis in this stage's closure.
- **Do not change requirements or acceptance criteria.** If acceptance itself is wrong, stop and return to clarify.
- At handoff, follow [Closing options](../SKILL.md#closing-options) in ordinary mode. During `nh`, show the verification evidence and continue to the next authorized stage, or use the same closing rules at the end of the run.

## External worker delegation

When the active `worker` backend for `dev` or `fix` is an external `<cli>`, load [cli_backend.md](cli_backend.md) for setup, dispatch and in-flight locking while keeping planning, human decisions and final acceptance in the main agent. Multi-file or core-logic repairs triggered by `review` `BLOCK` findings follow this same `worker=<cli>` routing (reserve direct main-agent edits for tiny local fixes):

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

## `/exp dev`: new behavior

```text
Take one minimal vertical slice from the plan
-> Write and run its test; confirm red because the feature is absent,
   not because of a typo or import failure
-> Implement the minimum change, preferring the existing structure
-> Run and confirm green
-> Run the smallest sufficient verification for the slice and its impact
-> Continue to the next slice
-> Once the plan is complete, run the project's existing overall regression entry, then hand off
```

- Change one independently verifiable vertical slice at a time. Do not change several files first and only then discover whether the slice works. One dev invocation completes all remaining planned slices unless genuinely blocked; do not require a new user trigger per slice.
- For uncertain behavior (real UI selectors, third-party response structures or external timing), establish facts with a **narrow read-only probe before writing the test**. Do not invent assertions.
    - Do not invent doubles to match implementation expectations either: mock, fake, stub and fixture structures, timing and failures are assertions about the outside world.
    - A probe shows the external system's current state. Normally use it as a compatibility input sample. Promote it to a contract assertion only when it represents a stable requirement invariant; otherwise an upstream change creates a false red.

## `/exp fix`: repair a bug

```text
Obtain objective red evidence: preferably a stable failing test/command;
otherwise reproducible logs, traces, request/response or observation
-> Determine whether it indicates an implementation defect, stale fixture,
   missing environment or flakiness
-> Identify the root cause, not only the symptom
-> Make the minimum repair
-> Turn the same evidence green or objectively show the fault has disappeared
-> Run the smallest sufficient regression for the repair and its impact;
   run an applicable project-level regression entry once before closure
-> Retain automatable red evidence as regression coverage of the failure mode,
   not just the single triggering input
```

- **Evidence before modification.** Obtain verifiable fault evidence before diagnosing and editing; do not guess and patch simultaneously.
- **No objective red evidence, or evidence that does not indicate an implementation defect: do not change implementation.** Close with the current evidence, suspect scope and risks. Do not claim the fault cannot be established while modifying implementation, or invent red evidence for ceremony.
    - Recalibrate stale fixtures, supply missing environment or stabilize flaky evidence. These are not repair attempts and do not count toward the two-failure limit below.
    - If only real-environment interaction can reproduce the report, route to UAT reproduction. Recommend it at ordinary closure; during nh with `uat`, enter it directly and return here with the evidence.
- **Root-cause probing follows information gain, not a fixed ladder.**
    - When the cause is unclear, list at most three discriminating hypotheses. Choose the lowest-cost, highest-information evidence action: focused tests, logs/traces, a debugger, real request/response, database queries or source are alternatives. New hypotheses require new evidence.
    - If the cause depends on external API/SDK/framework versions, browsers or operating systems, inspect real runtime behavior and official documentation/changelogs/issues rather than guessing from memory. If uncertainty remains, choose a probe that distinguishes the remaining explanations.
- **Stop trial repairs after two consecutive failures** of the same failure signature, or after two changes that only transform the symptom without eliminating it.
    - In ordinary mode, recommend review fix. During nh, follow the [review policy](review.md#review-configuration) for independent diagnosis.
    - If that review allowance is exhausted or no new evidence can advance the work, report the blocker instead of looping.
- **If a repair is at the failure site rather than the source of the bad value**, first explain why that site is the source. If you cannot, test a falsifiable prediction: another affected location, an input that removes the fault, or a prerequisite log event. Do not add a probe when evidence already directly identifies the source.
    - A falsified prediction invalidates the diagnosis even when tests are green.
    - When the cause has a reusable carrier (the same helper, configuration, schema, copied code or shared dependency), repair other instances caused by that defect on that carrier as part of this root cause. For an isolated error, finish; do not scan an entire category.
- Give temporary instrumentation a common prefix such as `// XDBG:`. Search for that prefix before closing and remove the instrumentation.
