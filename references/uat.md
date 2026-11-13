# `/exp uat`: real-environment simulated UAT

Operate the real environment as a user would and collect verifiable evidence. Only validate or reproduce; do not modify product code, tests or project documents.

## Two purposes

- **Acceptance** after dev/fix: verify the change against UAT criteria. Send failures to fix; UAT evidence is red evidence.
- **Reproduction** when a bug report lacks evidence: reproduce it in the real environment and give fix repeatable steps and observations. If it cannot be reproduced, report attempted conditions/environment; do not guess the cause.
- Infer and state the purpose before acting.

## Authorization

- Simulated UAT takes screen, browser and focus control and requires explicit authorization: an explicit invocation/selection of `/exp uat`, or nh with `uat`, under the [execution rules](../SKILL.md#execution-rules).
- Standalone UAT validates the specified environment's version. Deployment and post-release availability checks belong to [deploy](deploy.md). During `nh deploy`, leave UAT that requires the new live version until after deployment.
- In ordinary mode, the pre-action card identifies the application/browser (including Apple Events JavaScript in everyday Chrome), approximate duration, actions with external effects such as sending content from a real account, and any conflict with project SOUL prohibitions. Confirming that card authorizes this UAT.
- Stop and report a real platform denial or a required login. Do not enter credentials on the user's behalf.

## Inputs

- Relevant SOUL UAT criteria, requirement-card acceptance and ARCHITECTURE verification/UAT procedures. For reproduction, also read the user's bug report.

## Execution

- **Real environment, real interaction**: use current platform capabilities to operate as a user. Unit tests, mocks and reading code do not replace this. Select capabilities by surface; one UAT may combine them:
    - Web content and extension-injected UI: the host's browser-control capability.
    - Privileged browser surfaces (`chrome://extensions`, extension service workers, DevTools consoles, popups/sidebars, permission and system dialogs): use an authorized channel that can reach them, such as computer use, project debugging tools, or the optional Apple Events helper below. Some hosts permit only read-only browser computer use; then use it only to observe.
    - Optional Apple Events helper: for an already-loaded unpacked extension in everyday Google Chrome on macOS, [chrome_ext.js](../scripts/chrome_ext.js) supports `list`, `info`, `reload` and `reload-tab`. Use `osascript -l JavaScript <absolute-installed-skill-path>/scripts/chrome_ext.js reload <extension-directory>`. Check the script's prerequisites and host authorization; no installation path guarantees approval or sandbox access. Initial extension loading, popups/sidebars, service-worker consoles and independent project browsers still need an appropriate other channel. Do not ask for a manual reload when an authorized automated channel is available.
    - Desktop applications: computer use. Mobile applications: simulators. CLIs and libraries: real commands/calls.
    - Connect surfaces in user order, for example reload through an authorized debugging channel, exercise the user path in the browser, then inspect extension backend logs. Reuse verified project combinations and entry points recorded in ARCHITECTURE.
    - If a required surface is unavailable or the environment cannot start, report that part as UAT not executed, with its cause. Treat it as blocked, not passed.
- **Coverage**: cover user paths and relevant exceptional paths affected by this change. Skip only when the change cannot enter the product's runtime path (such as pure documentation/tests) and acceptance contains no real-interaction criterion; explain that basis. Product code, configuration, permissions, packaging or external-chain changes cannot skip UAT merely because behavior is expected to be unchanged.
- **Judgment**: give each acceptance criterion a conclusion and verifiable evidence (screenshots, page text, logs or command output). Evaluate visual/experiential criteria against their standards too and state the basis. For reproduction, give minimal steps, environment and observed behavior.

## Closure

- Report each conclusion, evidence location, unexecuted/uncovered work and reasons, then offer closing options.
- Failures or reproduced bugs go to fix. If the same UAT failure remains after two repairs, apply [the consecutive-repair-failure rule](tdd.md#exp-fix-repair-a-bug).
- Persist UAT criteria the user provided/revised and project-specific startup/capability/environment procedures through save under [doc_system.md](doc_system.md).
