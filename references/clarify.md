# `/exp clarify`: co-create and refine the requirement

Co-create with the user: improve their idea where it falls short of its goal, then turn the agreed direction—including what the end-user should see and feel—into an implementable requirement card (or a finalized UI prototype for design-only requests). Clarify is not a recorder that implements whatever was first said. Human participation and nh continuation follow the [execution rules](../SKILL.md#execution-rules).

## Co-create the direction

Before detail questions:

- **Restore the goal**: state the user outcome behind the proposed solution, and judge the idea against that goal rather than its wording.
- **Improve before collecting details**: the main case is an idea that works but leaves major room for improvement—in product value, technical approach or UI/UX—measured against the restored goal; an infeasible idea is one such case.
    - Raise it only when the gain or failure condition is substantive and grounded in code, SOUL or cited precedent.
    - If the direction already holds, state the restored goal and why it holds after walking the real user path under real conditions, then move on; technical feasibility alone does not establish that it holds. Do not manufacture alternatives or nitpick details.
- **Respect recorded intent**: check SOUL direction and rejected alternatives first; do not re-propose a rejected approach without new evidence.
- **Precedent research**: when the judgment depends on external product, technical or UI/UX precedent, offer research as a choice and research only after the user agrees.
- **The user decides**: offer the improvement as the recommended choice beside keeping the original idea. If the user keeps it, record the objection in the card's `Direction` and proceed without blocking or rearguing.
- Detail questions below start from the agreed direction.

## What to ask

**Do not ask** when you can decide and briefly state the conclusion:

- The answer is already in code, git or `PROJECT_SOUL.md`.
- There is an obvious industry default and a wrong choice is reversible.
- It is a technical implementation detail; that belongs to plan.

**Ask an unresolved product question only when all three apply.** Human confirmation follows the [execution rules](../SKILL.md#execution-rules).

1. Different answers would materially change the product outcome.
2. The available material cannot establish the answer.
3. Guessing incorrectly would be irreversible or expensive to rework.

## Question format

- Follow the [choice rules](../SKILL.md#execution-rules) and state what each choice changes.
- **Clarify progressively by dependency.** Read the material and reuse known answers first. Combine independent questions in one round; ask dependent questions after their prerequisites are answered. Generate downstream choices from confirmed answers, not an upfront questionnaire.
- Every answer must change a later output or judgment. Use this round's answers to narrow the next round; do not manufacture a fixed question or round count. If the user skips a reversible detail, label an assumption and continue. Leave goals, scope or costly tradeoffs pending rather than choosing for the user.
- Recommend a choice for every question so the user can accept a grounded suggestion.
- Reuse confirmed answers. Stop asking product questions once there is enough information for the requirement card.

## Visible samples and UI/UX design

- **Subjective non-UI outputs (no objective oracle)**: when the expected presentation or feel lacks an objective machine criterion (such as text display formats, CLI cards, Markdown/table layouts, report structures, or interaction copy), do not rely on abstract text options alone.
    - Present 2–3 concrete visible samples (`A`/`B`/`C`) directly in conversation, iterate `clarify -> sample -> clarify` until the user confirms the expected output, and record the confirmed format/feel in the requirement card's `Acceptance` section (zero project-file writes).
- **UI/UX interfaces**: when the task creates or changes a visual/interactive UI surface where layout, hierarchy, visual craft or interaction feel matters, load [design.md](design.md) on demand inside `clarify` to establish the live baseline, explore direction drafts, iterate the clickable prototype under `design/<topic>/index.html`, and finalize SOUL design agreements.
- **Pure logic / backend tasks**: skip samples and [design.md](design.md) when behavior has objective contracts without subjective presentation tradeoffs.

## Output: requirement card

Show the card in the conversation, not in a file. Use these sections, preferably one to three bullets each:

```text
Direction        Only when co-creation changed the idea or the user overruled an objection:
                 original idea -> adopted change, or the kept choice with the objection and reason.
                 A later save carries lasting rationale into PROJECT_SOUL.md.
Goal             What changes for the user when this is done, not merely what code changes.
Non-goals        What is explicitly outside this task; prevent scope expansion.
Acceptance       Observable done/not-done criteria. Include confirmed visible-sample contracts,
                 finalized UI prototype coordinates, relevant real boundaries, failure behavior
                 and SOUL UAT criteria when they exist.
Constraints      Existing decisions, dependency directions, performance, security and compatibility.
                 Carry forward the chosen work mode and UAT/deployment scope from guided entry.
Open questions   Unresolved matters that do not block starting, and when they need answers.
Review advice    For plan/code/fix: necessity, recommended rounds, and one reason.
                 Confirming the requirement card also confirms this review configuration for nh.
```

- Review configuration and execution are defined in [review.md](review.md#review-configuration).
- Resolve any applicable setup choices missed at [guided entry](../SKILL.md#entry) before handing off.
- If an answer or confirmation is still required, deliver the choices with the card under the [choice rules](../SKILL.md#execution-rules).
- For a design-only task (the user does not want implementation yet), once the prototype is finalized and SOUL design memory is persisted under [design.md](design.md), close cleanly without forcing `plan` or `dev`.
- Once the requirements and applicable settings are settled, offer [closing options](../SKILL.md#closing-options) in ordinary mode or continue in `nh`.

## Boundaries

- Raise technical judgments only when they change the direction, feasibility or cost order of the requirement. Do not design the implementation, schedule steps or estimate effort; those belong to plan.
- Do not modify product code, tests, `PRODUCT_SPEC.md` or `ARCHITECTURE.md`. Pure text/sample clarification writes no project files; only UI/UX prototyping under [design.md](design.md) may write under `design/<topic>/` and persist confirmed SOUL design agreements. Installation-level preference setup is governed separately by [Entry](../SKILL.md#entry).
- Keep stable cross-task preferences discovered here in the conversation. Persist them through a later authorized save.
