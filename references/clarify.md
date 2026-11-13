# `/exp clarify`: clarify requirements

Use human clarification to turn what the user wants into an implementable requirement card. Do not write project files or design a solution. Human participation and nh continuation follow the [execution rules](../SKILL.md#execution-rules).

## What to ask

**Do not ask** when you can decide and briefly state the conclusion:

- The answer is already in code, git or `PROJECT_SOUL.md`.
- There is an obvious industry default and a wrong choice is reversible.
- It is a technical implementation detail; that belongs to plan.

**Ask an unresolved question only when all three apply.** Requirement-card confirmation still follows the entry's human-participation rule.

1. Different answers would materially change the product outcome.
2. The available material cannot establish the answer.
3. Guessing incorrectly would be irreversible or expensive to rework.

## Question format

- **Use clickable choices whenever the host supports them**, as specified in the [execution rules](../SKILL.md#execution-rules). Do not replace supported controls with long descriptions. State what each choice changes.
- **Clarify progressively by dependency.** Read the material and reuse known answers first. Combine independent questions in one round; ask dependent questions after their prerequisites are answered. Generate downstream choices from confirmed answers, not an upfront questionnaire.
- Every answer must change a later output or judgment. Use this round's answers to narrow the next round; do not manufacture a fixed question or round count. If the user skips a reversible detail, label an assumption and continue. Leave goals, scope or costly tradeoffs pending rather than choosing for the user.
- Recommend a choice for every question so the user can accept a grounded suggestion.
- Do not ask again about confirmed answers. Stop questioning once there is enough information for the requirement card, then obtain the required confirmation without reconfirming the same conclusion twice.

## Output: requirement card

Show the card in the conversation, not in a file. Use these six sections, preferably one to three bullets each:

```text
Goal             What changes for the user when this is done, not merely what code changes.
Non-goals        What is explicitly outside this task; prevent scope expansion.
Acceptance       Observable done/not-done criteria. Include relevant real boundaries,
                 failure behavior and SOUL UAT criteria when they exist.
Constraints      Existing decisions, dependency directions, performance, security and compatibility.
Open questions   Unresolved matters that do not block starting, and when they need answers.
Review advice    For plan/code/fix: necessity, recommended rounds, and one reason.
                 Confirming the requirement card also confirms this review configuration for nh.
```

- Review configuration and execution are defined in [review.md](review.md#review-configuration).

## Boundaries

- Do not design the technical solution, schedule implementation steps or estimate effort; those belong to plan.
- Do not modify project files, including the three documents. Installation-level language setup is governed separately by [Entry](../SKILL.md#entry).
- Keep stable cross-task preferences discovered here in the conversation. Persist them through a later authorized save.
