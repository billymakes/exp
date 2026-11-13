# `/exp deploy`: deploy and verify availability

Publish the confirmed version to its target environment and verify that intended users can use it. This stage can run independently; `nh deploy` reaches it automatically after save.

## Inputs and authorization

- Read the task, releasable version, existing verification and review conclusions, and the release entry points in ARCHITECTURE or the repository. Independent entry reuses this evidence; it does not require a preceding save or a three-document system.
- Reuse the environment and scope under [deployment authorization](../SKILL.md#execution-rules). Before publishing, combine unresolved ambiguities that change the action. Do not ask again for known authorization. Platform denials and credential entry retain their existing boundaries.
- If version, verification or release entry points are missing, first perform necessary read-only checks and existing builds/verification. If release conditions still cannot be met, state the gap and offer the prerequisite through the closing table.

## Deployment and verification

- Compare the proposed artifacts with the target environment's actual version and distribution state. Reuse evidence that the same version was published and its critical path passed. Verify unknown state. A push, successful build or deployment-command invocation alone does not establish availability.
- Before release, match final artifacts to their verification evidence, finish necessary pre-release checks, and resolve all blockers from selected reviews. Publish only the confirmed scope using existing entry points and dependency order. Release builds and uploads may create artifacts; do not change product source, tests or project documents in this stage.
- Follow queryable release jobs through completion and resolve recoverable failures within authorization. After partial success across components, check actual versions and state before continuing; do not reuse evidence for an older artifact. If progress is impossible, report each component's state, cause and evidence and leave the task incomplete.
- After release, verify user availability through live versions/distribution state and critical-path evidence. For store-distributed extensions, check that intended users can install/update to the specified version; a local reload proves only that local installation. Perform criteria that require release here; simulated UAT follows existing [UAT authorization](uat.md#authorization).
- If production reveals an implementation defect, give the evidence to fix. Ordinary mode offers next steps; nh returns to fix, reruns affected verification, follows the original review configuration, saves again and redeploys. Keep the task's existing review counts. Requirement or acceptance changes return to human clarification. Obtain any missing required acceptance authorization and report unfinished acceptance honestly.

## Completion criteria

- Every component in scope corresponds to the final version, intended users can use it, and necessary live acceptance has verifiable evidence. Pending approval, partial release or incomplete required acceptance remains unfinished.
- Report environment, scope, live version/distribution state, evidence and remaining issues. Both ordinary closure and final nh closure offer applicable [next steps](../SKILL.md#closing-options).
