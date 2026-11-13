# exp

**Keep AI Coding Projects Healthy.**

A human-directed engineering skill for long-running AI coding projects.

A feature can work today while the project becomes harder to change tomorrow. Repeated agent edits can leave overlapping helpers, fragile tests, stale documents and forgotten design decisions. exp gives your existing coding agent a way to keep those costs in view as the project evolves.

## What exp focuses on

- **Consolidate code, tests and documents.** After behavior is verified, absorb changes into existing structure instead of accumulating parallel mechanisms. Save also removes duplication and outdated material from the project's durable documents.
- **Preserve the reasons behind decisions.** Keep important intent and rejected alternatives that code, tests and git cannot cheaply recover. Do not hoard information that is already clear in those sources.
- **Find meaningful blind spots.** Use an independent subagent review with at most one round per target and three consequential findings. Local verification closes repairs; review is not an endless cleanup loop.
- **Keep the human in control.** Run one selected stage by default. Explicit `nh` authorizes continuation; important requirements and product tradeoffs remain human decisions.
- **Require observable evidence.** Develop changed behavior red-to-green, start behavior-preserving work from a green baseline, and repair bugs from real fault evidence.

These are design choices, not measured claims that exp is faster, cheaper or more effective than another workflow. exp does not add a separate task-state engine or promise unattended recovery after the host process exits.

## Install

Install this directory as a skill named `exp` using your coding agent's supported skill-installation method. Keep `SKILL.md`, `references/` and `scripts/` together. Do not rename the skill or its commands to match a local authoring-folder name.

For hosts that load skills from a user-managed directory, clone or copy the repository into an `exp` folder there. Choose the directory documented by your host; do not overwrite an existing installation unintentionally. If slash-command discovery is unavailable, explicitly load `SKILL.md` and request the corresponding stage without changing its scope rules.

The package consists of plain instructions, references and one optional macOS Chrome helper. It has no required private bridge, custom MCP server, hook installation or always-running daemon.

## First run: choose your language

On first use, exp asks which language to use and saves it in `preferences.local.md` beside the installed `SKILL.md`:

```markdown
# Local preferences
- Output language: English (en)
```

- The default covers conversation output and headings/prose in the three managed project documents.
- Skill source remains English. Filenames, commands, code identifiers, markers and verbatim quotations are preserved.
- The setting is shared across projects using that installation. Later invocations read it without asking again.
- You can explicitly change the default later. A temporary language request does not change it, and changing it does not automatically translate existing documents.
- The local file is git-ignored and excluded from the release archive. Preserve it when updating your installation. A read-only installation cannot persist it; exp reports that limitation rather than claiming the choice was saved.

## Use

```text
/exp clarify                 Establish and confirm what should change
/exp plan                    Produce an implementation plan
/exp dev                     Implement the plan with behavioral verification
/exp fix                     Diagnose and repair an evidenced bug
/exp review code             Ask a native subagent for an independent review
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

`nh` supports clarify, plan, dev, fix, uat and review as entry stages. It does not bypass requirement confirmation or real permission boundaries. Design remains an explicitly selected, interactive stage.

| Stage | Purpose |
| --- | --- |
| init | Establish the three-document system |
| migrate | Move an old exp system to the current standard without deleting retired files |
| clarify | Confirm requirements and review configuration |
| design | Explore and finalize an independent UI/UX prototype |
| plan | Resolve implementation uncertainty |
| review | Review plan, code or fix using a native subagent |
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
- Independent review additionally requires native subagents with separate contexts and access to the relevant workspace. It is read-only and does not require committing or pushing code. If unavailable, a requested/configured review is reported incomplete; main-agent self-review is not a substitute. Review targets configured by the user for zero rounds do not require a reviewer.
- Simulated UAT additionally needs authorized interaction tools for the actual product surface. A mock or a unit test does not count as real-environment acceptance.
- `scripts/chrome_ext.js` is optional and limited to macOS Google Chrome with the stated prerequisites. Use it only when the host permits that channel. It does not grant permissions or bypass sandboxing.
- Deployment requires an explicitly authorized target and scope, and finishes only when intended users can access the confirmed version.

No blanket all-host compatibility or benchmark result is claimed. Use the host's real capabilities and permissions; missing required capabilities are reported rather than silently replaced.

## Package map

- [SKILL.md](SKILL.md): executable entry and stage boundaries.
- [references/](references/): stage-specific rules, loaded when needed.
- [scripts/chrome_ext.js](scripts/chrome_ext.js): optional extension-debugging helper.
- [Design rationale](%E5%A4%96%E9%83%A8%E5%8F%82%E8%80%83/%E8%AE%BE%E8%AE%A1%E4%BE%9D%E6%8D%AE.md): why the current engineering choices were retained.

## License

[MIT](LICENSE) — Copyright (c) 2026 Billy (billymakes).
