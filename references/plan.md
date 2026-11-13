# `/exp plan`: implementation plan

Plan only to remove real uncertainty before implementation. Stop planning when there is enough information to act. Do not write project files.

## Sole output

```text
Goal / non-goals   Inherit confirmed requirements or design agreements; do not invent new ones.
Key decisions     Only costly, non-obvious, genuinely contested choices or protected decisions.
                  State the choice, rejected approach and reason.
Change list       Located files/modules -> concrete actions; identify [DECISION:<id>] touchpoints.
Acceptance map    Each confirmed criterion -> a test or command that can prove it.
                  Mark criteria requiring real interaction for /exp uat.
Stop conditions   Observable situations that require returning to the user rather than guessing.
```

## Discipline

- **Verify facts before planning.** Locate the real files, interfaces, call paths and verification commands. Use narrow read-only probes for uncertain runtime or external facts; do not fill gaps from naming, experience or memory.
    - With confirmed design, read the SOUL design agreements and prototype, compare them with current implementation and map the design goals to changes and acceptance. A prototype is not evidence of a live implementation.
- **Do not generate alternatives for ceremony.** Offer two approaches only for a real structural disagreement. If constraints determine the answer, converge directly.
- **Do not create a second source of truth.** Reference SPEC/ARCHITECTURE rather than repeating their contents.
- **Do not conduct a long interview here.** Unclear requirements return to clarify; do not mix requirement discovery with writing a plan.
- **Do not write project files.** The plan lives in the conversation. After it becomes reality, save records the relevant durable material.
- For `[DECISION:<id>]`, apply the [protected-decision rule](../SKILL.md#execution-rules). Put the basis in the plan's key decisions.

## Decisions requiring the user

Apply the [execution rules](../SKILL.md#execution-rules). Combine unresolved authorization and human decisions in one choices card.

## Stage handoff

- **Completion criteria**: explicitly show an implementation plan containing the five items above. The change list names located files/modules, each acceptance criterion maps to a verification entry, and stop conditions are decidable. Say “none” when there is no important tradeoff; do not invent one to fill a field. An intention summary, internal thinking or tool log does not replace the plan.
- In ordinary mode, show the plan and return closing choices. During nh, show it and follow the [review configuration](review.md#review-configuration); with zero plan-review rounds, proceed to dev/fix. Do not ask again whether to implement when no human decision remains. Do not dispatch plan review or enter dev before showing the complete plan. If review requires a revised plan, show the revision, then close findings with local evidence under [finding handling](review.md#finding-handling).
