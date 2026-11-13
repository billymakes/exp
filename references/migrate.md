# `/exp migrate`: migrate an old exp system

Consolidate an old project's documents into the three-document system. Move retired files into `doc/arxive/`; do not delete them.

Run only when old exp features are present: a residue-matcher hit, `doc/.exp/` or old harness files. Ordinary `doc/` without any old exp feature belongs to init; see [the four-way routing table](doc_system.md#entry-routing-init-migrate-or-neither).

## Current standard

Keep only `PRODUCT_SPEC.md`, `ARCHITECTURE.md` and `PROJECT_SOUL.md` as hot files under `doc/`, with definitions/templates in [doc_system.md](doc_system.md). Other old-system content is an archive candidate.

| Old item | Treatment |
| --- | --- |
| `CHANGELOG.md` | Obsolete. Do not migrate its content; history belongs to git. Archive the entire file. |
| `decisions/`, `ADR-*.md` | Extract still-effective decisions into SOUL decision rationale/rejections, not a new ARCHITECTURE index. Archive the originals. |
| `HANDOFF.md` | Obsolete transient handoff state; archive the entire file. |
| `.exp/` (`state.json`, `adopted`, `collab/`, `evidence/`) | The new system has no task state; archive the entire directory. |
| `plan_task/`, `archive/`, other plan drafts | Archive the entire structures. |
| Other Markdown files | Extract content that belongs in the three documents, then archive the originals. |

**There may also be residue outside `doc/`.** Configuration lines are edited in place, not archived; whole old control packages are archived as indicated below.

| Old item | Treatment |
| --- | --- |
| Ledger-related `.gitignore` rules (`doc/.exp/*`, `!doc/.exp/adopted`, `doc/archive/tasks/`, old harness runtime-artifact rules) | Remove these lines; the new system has no ledger. |
| Code `[DECISION:<id>]` markers | Keep while the decision is effective; remove the marker/comment only if the decision is dead. |
| Code `[LOCKED]` markers | Replace with `[DECISION:<id>]` if a decision exists; otherwise remove. |
| Old harness/hook/stage references in `CLAUDE.md`, `AGENTS.md`, `.claude/settings.local.json` | Remove references to `doc_harness.py`, exp hooks and retired stages such as rebuild/verify/ship/update. |
| Project-configured exp hooks in `hooks.json`, `.husky/` or equivalents | Remove entries invoking retired scripts such as `precommit_gate.sh` or `protect_touchpoint.sh`. |
| Entire old control package: old `SKILL.md`, `hooks/`, `scripts/doc_harness.py`, `references/cmd_*.md`, `experience/`, harness `tests/`, `pytest.ini`, etc. | Use `git mv` into `doc/arxive/legacy-exp/`, preserving relative structure. Do not assume everything outside `doc/` is just configuration lines. |

## Residue matcher

**Define the matcher once; use exactly the same matcher for initial discovery and final acceptance.** A clean scan cannot prove completion if those scans cover different residues.

```bash
EXP_RESIDUE='doc_harness|cross_model_harness|session-experience-manager|\.exp/|adopted|precommit_gate|protect_touchpoint|session_inject|drift_remind|\[LOCKED\]|/exp (rebuild|verify|ship|update|develop|govern)'
grep -rnE "$EXP_RESIDUE" . --exclude-dir=.git --exclude-dir=node_modules 2>/dev/null \
  | grep -v '/doc/arxive/'
```

The matcher must cover every residue category above: old harness/skill names, ledger paths/takeover markers, all four hooks, `[LOCKED]`, and retired stages. When adding a residue category to the table, add its matcher too.

## Procedure

1. **Inventory** every file under `doc/` against the first table. Scan the entire project with the residue matcher and classify second-table hits too.
    - Present one list: extract then archive / archive directly / edit in place / the three hot documents.
    - **List only; change nothing yet.**
2. **Establish live/dead status** of each ADR using `[DECISION:<id>]` code markers.
    - A zero marker search together with dead corresponding behavior means a dead decision: archive it without extracting it.
    - Preserve all four fields of live rationale: decision, obvious rejected approach, rejection reason and code-marker ID.
3. **Extract** effective content into the three documents under save's admission/layer rules. Create missing documents from templates. Consolidate existing documents under current admission criteria too; do not retain entries merely mirroring code/tests.
    - Code reality is authoritative; old documents are clues. Do not put behavior absent from the code into SPEC.
    - Merge entries about the same concept even if they originated in different old files.
4. **Archive** with `git mv` into `doc/arxive/`, preserving relative paths: `doc/decisions/ADR-x.md` becomes `doc/arxive/decisions/ADR-x.md`. Use `git mv` rather than untracked removal/recreation and retain version history.
5. **Clean in place** the outside-`doc/` configuration lines and markers in the second table. These are edits, not archive entries.
6. **Actually run all final checks**, not an impression-based review:
    - Under `doc/`, only the three hot documents and `arxive/` remain.
    - Rerun the residue matcher unchanged, excluding `doc/arxive/`; its output must be empty. A nonempty scan means migration is unfinished; “mostly handled” is not completion.
    - Git status must not show a deleted file without its corresponding archived addition/rename. All retired files were moved, not truly deleted.

## Human decision

After inventory and live/dead analysis, present one pre-action card with all five parts, because they are facets of the same decision:

1. Classified inventory, including outside-`doc/` hits.
2. Live/dead judgment for every ADR.
3. The complete planned `git mv` list.
4. Exact configuration lines to edit in place.
5. Every ambiguity, including content with unclear reality/intent placement or uncertain live/dead status.

All five are known after steps 1–2; do not interrupt the user separately for each.

Migration does not authorize deleting retired knowledge:

- **Move every retired file; do not truly delete it.** Consolidate redundant wording within the three hot documents in place and retain prior wording in git, not another copy. Truly deleting an archived candidate needs a separate user decision.
- **Remove configuration lines pointing to retired mechanisms.** They carry a nonexistent mechanism, not durable knowledge. Include the removal list in the pre-action card and obtain the user's decision before editing.
