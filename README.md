# exp

**Keep AI Coding Projects Healthy.**

A human-directed engineering skill for solo developers building and maintaining long-lived projects with AI coding agents.

A feature can work today while the project becomes harder to change tomorrow. Repeated agent edits can leave overlapping helpers, fragile tests, stale documents and forgotten design decisions. exp gives your existing coding agent a way to keep those costs in view as the project evolves.

## Quick start

[Install exp](#install), then describe your task directly:

```text
/exp Add user activity statistics to the admin page.
```

Use your own words for what you want to build, fix or improve. exp identifies the appropriate existing stages; you do not have to classify the task or memorize commands. With only `/exp`, it invites you to describe the task in the main chat input.

Once exp can determine which settings apply, it offers the unresolved ones together in one form.

- **How to work**: continue automatically after human clarification, or confirm each stage. Continuous progression is recommended when applicable and starts only after your selection.
- **Independent review**: none, plan only, implementation only, or both. exp recommends; you decide. Review adds model work and token use. Small changes can proceed without it while retaining normal verification.
- **Additional operations**: real-environment testing, deployment, both or neither. Their actual environments and external effects must be within the agreed scope.

Exp asks a scope question first only if it changes the setup choices. Independent product questions can share the setup round. Exp uses clickable choices where supported and carries forward your answers. You still confirm requirements, make important product decisions and choose and finalize design direction.

For ordinary development, continuous progression verifies the change and reconciles project documents. Deployment is included only when authorized and finishes with user-availability evidence. Real-environment testing is a verification activity within that work. Requests only for design, inspection, acceptance or an existing release retain their own scope rather than being forced through feature development.

The compact flows beside the setup options explain the current task's path. They do not impose a fixed sequence or add gates. `clarify(learn)` signals on-demand project understanding throughout execution; it is not a new command or mandatory preliminary phase. `dev(TDD)` describes the existing development method. Only selected reviews and additional operations appear in the combined preview.

On first use, you also choose the language for conversations and project documents. exp remembers it for later use with the same installation.

Individual stage commands remain available as shortcuts. See [Advanced usage](#advanced-usage) when you need them.

## What exp focuses on

- **Consolidate code, tests and documents.** After behavior is verified, absorb changes into existing structure instead of accumulating parallel mechanisms. Save also removes duplication and outdated material from the project's durable documents.
- **Preserve the reasons behind decisions.** Keep important intent and rejected alternatives that code, tests and git cannot cheaply recover. Do not hoard information that is already clear in those sources.
- **Find meaningful blind spots when review is selected.** Use an independent review (via a native subagent or an optional local CLI) with at most one round per target and three consequential findings. Local verification closes repairs; review is not an endless cleanup loop.
- **Keep the human in control.** Run one selected stage by default, or explicitly authorize continuation. Important requirements and product tradeoffs remain human decisions.
- **Require observable evidence.** Develop changed behavior red-to-green, start behavior-preserving work from a green baseline, and repair bugs from real fault evidence.

These are design choices, not measured claims that exp is faster, cheaper or more effective than another workflow. exp does not add a separate task-state engine or promise unattended recovery after the host process exits.

## Install

Install this directory as a skill named `exp` using your coding agent's supported skill-installation method. Keep `SKILL.md`, `references/` and `scripts/` together. Do not rename the skill or its commands to match a local authoring-folder name.

For hosts that load skills from a user-managed directory, clone or copy the repository into an `exp` folder there. Choose the directory documented by your host; do not overwrite an existing installation unintentionally. If slash-command discovery is unavailable, explicitly load `SKILL.md` and request the corresponding stage without changing its scope rules.

The package consists of plain instructions, references and one optional macOS Chrome helper. It has no required private bridge, custom MCP server, hook installation or always-running daemon.

### Optional design companions

UI/UX prototyping inside `/exp clarify` works out of the box with zero external dependencies. If you want live browser element iteration, multi-model canvases or real-app UI references, install optional third-party skills or MCP plugins in your coding agent's standard skills/plugins directory **beside `exp`** (never inside `exp/`), so each host discovers them natively and updates stay independent:

```bash
# Cross-platform one-line installs (Agent Skills CLI; or use your host's plugin/skill manager)
npx skills add pbakaus/impeccable                    # Live browser element variants & UI craft checks
npx skills add superdesigndev/superdesign-skill      # Multi-model infinite canvas exploration

# Update installed external skills anytime
npx skills update
```

- For real-app screen references or existing design files, connect a UI reference or design MCP supported by your host (for example Mobbin or Figma).
- On your first UI prototyping run inside `/exp clarify` with no optional companion installed, `exp` offers one non-blocking choice (continue with built-in or install) and saves it in `preferences.local.md` so it does not prompt again.

## First run: local preferences

On first use, exp asks which output language and execution backends to use and saves them in `preferences.local.md` beside the installed `SKILL.md`:

```markdown
# Local preferences
- Output language: English (en)
- Execution backends: worker=native, reviewer=native
```

- **Output language**: the default covers conversation output and headings/prose in the three managed project documents. Skill source remains English, while filenames, commands, code identifiers, markers and verbatim quotations are preserved. You can explicitly change the default later; a temporary language request does not change it, and changing it does not automatically translate existing documents.
- **Execution backends**: on first use, exp asks once whether to keep execution and review `native` (recommended) or route `worker`, `review`, or both to an installed local agent CLI (such as `codex`, `opencode` or `claude`). When an external CLI is chosen, exp probes `--version` and `--help` once to cache the local command template (plus optional pinned model/effort) without adding questions to daily `/exp <task>` runs, while supporting per-run overrides in conversation or step-by-step handoffs.
- **Scope and persistence**: these settings are shared across projects using that installation and reused without asking again. The local file is git-ignored and excluded from the release archive; preserve it when updating your installation. A read-only installation cannot persist it, and exp reports that limitation rather than claiming the choice was saved.

## Advanced usage

These commands are direct shortcuts to the same stages offered through the guided entry. Use whichever fits your task; you do not have to enter every command yourself.

```text
/exp clarify                 Establish and confirm what should change
/exp plan                    Produce an implementation plan
/exp dev                     Implement the plan with behavioral verification
/exp fix                     Diagnose and repair an evidenced bug
/exp review code             Ask the configured review backend (native subagent or local CLI) for an independent review
/exp uat                     Exercise the real environment as a user
/exp save                    Reconcile and purify durable project documents
```

An ordinary command runs only its named stage and then offers next steps. For a continuing run:

```text
/exp clarify nh              Clarify with you, then continue through save
/exp plan nh                 Continue from already-confirmed requirements
/exp plan nh uat             Include explicitly authorized simulated UAT
/exp plan nh uat deploy      Also deploy and verify user availability
```

`nh` supports clarify, plan, dev, fix, uat and review as entry stages. Clarification (including visible samples and on-demand UI/UX prototyping) always includes human confirmation before `nh` continues autonomously; design-only requests stop after finalization. It does not bypass requirement confirmation or real permission boundaries.

| Stage | Purpose |
| --- | --- |
| init | Establish the three-document system |
| migrate | Move an old exp system to the current standard without deleting retired files |
| clarify | Confirm requirements, visible output samples or UI/UX prototypes, and review configuration |
| plan | Resolve implementation uncertainty |
| review | Review plan, code or fix using the configured review backend (native subagent or local CLI) |
| dev | Implement behavior with TDD |
| fix | Repair a root cause from real failure evidence |
| uat | Real-environment acceptance or bug reproduction |
| save | Reconcile reality, preserve intent and remove document accumulation |
| deploy | Publish a confirmed version and verify intended users can use it |

## Three durable project documents

| File | What belongs there |
| --- | --- |
| `doc/PRODUCT_SPEC.md` | Important implemented product contracts and non-obvious boundaries |
| `doc/ARCHITECTURE.md` | Module/data/dependency map and real verification entry points |
| `doc/PROJECT_SOUL.md` | Human direction, confirmed preferences, design/UAT agreements and decision rationale |

Admit material only when its absence would make a foreseeable future action wrong, worse or require another user question, and code/tests/git cannot supply it cheaply. Save examines all three in full. Overturned decision rationale moves into `doc/arxive/PROJECT_SOUL.md`; other obsolete content is removed from live documents and retained by git. The spelling `arxive` is kept for compatibility with existing exp projects.

Existing projects governed by the private `exp_pvt` edition (previously also named `exp`) can use these documents directly. No reinitialization, edition marker, forced translation or migration is needed merely to switch editions. Existing human intent and decision markers remain effective; only genuinely legacy document systems use migrate.

## Capabilities and boundaries

- Core stages need a host that can read project files, edit where authorized, run verification commands and ask the user questions.
- Optional external CLI backends use a user-installed local CLI via `stdin` without bundled wrapper scripts or workspace task ledgers. Planning, `git diff`/test verification and `save` remain in the main host agent.
- Independent review defaults to native subagents or the user-selected read-only local CLI with separate context and access to the relevant workspace. It is read-only and does not require committing or pushing code. If unavailable, a requested/configured review is reported incomplete; main-agent self-review is not a substitute. Review targets configured by the user for zero rounds do not require a reviewer.
- Simulated UAT additionally needs authorized interaction tools for the actual product surface. A mock or a unit test does not count as real-environment acceptance.
- `scripts/chrome_ext.js` is optional and limited to macOS Google Chrome with the stated prerequisites. Use it only when the host permits that channel. It does not grant permissions or bypass sandboxing.
- Deployment requires an explicitly authorized target and scope, and finishes only when intended users can access the confirmed version.

No blanket all-host compatibility or benchmark result is claimed. Use the host's real capabilities and permissions; missing required capabilities are reported rather than silently replaced.

## Package map

- [SKILL.md](SKILL.md): executable entry and stage boundaries.
- [references/](references/): stage-specific rules, loaded when needed.
- [scripts/chrome_ext.js](scripts/chrome_ext.js): optional extension-debugging helper.

## License

[MIT](LICENSE) — Copyright (c) 2026 Billy (billymakes).
