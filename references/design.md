# `/exp design`: UI and UX design

Start with the real project and user task. Through progressive clarification, direction exploration and feedback, deliver a clickable high-fidelity prototype. The user decides direction and tradeoffs; the agent owns basic aesthetic and rendering quality.

## Inputs and boundaries

- Enter directly or after clarify. Read the task, relevant parts of the three documents and existing prototypes. Reuse confirmed requirements and preferences.
- At each start, establish the latest live UI/UX: locate the real release entry from project material, observe and screenshot it using available browser/application interaction, and inspect relevant code/components. State the observed environment and source. Distinguish local implementation from live UI; do not present a local preview as live.
    - In a working prototype, first align interfaces and flows outside this design's target with the current live baseline, while preserving effective, confirmed but unreleased SOUL design intent. If these conflict and existing decisions cannot resolve it, obtain the user's decision before continuing.
    - With no live interface, establish a baseline from the task and references. If live UI is inaccessible, state the gap and let the user choose to supply access, use a clearly labeled local/screenshot baseline, or stop. Do not claim synchronization with the latest live UI.
- Put artifacts under project `design/<topic>/` by default, with `index.html` as the confirmed final entry point. Keep direction drafts, working drafts and assets under that topic with project-relative references. Preserve an existing final version until the replacement is confirmed. Choose the topic from the task; do not overwrite unrelated files.
- Build prototypes with HTML/CSS/SVG and necessary JavaScript, choosing preview, screenshot and interaction tools from the host's existing capabilities rather than requiring a dedicated canvas or browser framework.
    - When extending an existing product, reuse its real design tokens, light/dark theme variables, typography, components, icons and assets directly instead of hand-coding approximate values. If the repository already contains a `DESIGN.md`, read it as input without creating or maintaining a fourth hot document. Lucide is an option when icons are needed.
- External design skills or MCP servers are strictly optional and live in the host's standard skills/plugins directory beside `exp`, never inside it. Reuse compatible installed capabilities (such as live browser variant tools, multi-artboard canvases or real-app UI reference libraries) when they improve the task, while preserving `exp`'s independent-prototype and SOUL-handoff boundaries.
    - When compatible companions are installed, apply them at the matching sub-stages: load a visual-craft floor or reference-style extractor before drawing direction drafts; use a multi-artboard canvas or real-app reference MCP during greenfield direction exploration when helpful (landing the selected prototype back under `design/<topic>/index.html`); and run visual critique or polish alongside rendered inspection before high-fidelity handoff while keeping `PROJECT_SOUL.md` as the sole durable design memory (do not create or maintain a fourth `DESIGN.md` hot document).
    - If no optional design companion is installed and `preferences.local.md` has no saved `- Design companions:` entry, include one non-blocking choice in the first design run: continue with built-in HTML/CSS/SVG (recommended) or run a user-confirmed one-line install from [README.md](../README.md#optional-design-companions). Record the choice in `preferences.local.md` under [Entry](../SKILL.md#entry)'s persistence and read-only rules, and do not prompt again.
- Modify only the independent prototype. Observe the product without changing it. Prototype interactions use sample data/local state, not real send/delete/payment write paths. Prototype verification belongs to design and does not replace real-product UAT. Implementation and release belong to later stages.

## Design clarification

- Reuse [clarify's question criteria and format](clarify.md#what-to-ask): prerequisites first, independent questions together, downstream choices and recommendations from confirmed answers. Do not hand basic layout, known facts or implementation details to the user for item-by-item decisions.
- Establish scope, behavior to preserve, platform and target screens from the user task, then clarify consequential flows, information hierarchy and experience tradeoffs. Questions depend on this project; do not exhaust a fixed questionnaire.
- Offer a design-system choice each time: the existing project system, candidates from an available offline library, or a custom direction.
    - Locate an offline library from user-supplied locations, host configuration, project resource references or targeted searches in known workspaces. Ask for its location only if these fail. Do not require a fixed directory or another machine's absolute path.
    - Show candidate names, appropriate uses and existing previews; give a grounded recommendation. After selection, read that system's guidelines, tokens, components and full-page examples. For custom work, propose comparable references and suggestions.
    - Apply the selected system and this project's confirmed agreements. Resolve conflicts with prior preferences or non-goals first. Do not impose a chosen system's palette, glass effects or fonts on every project.
- Before drawing, show this design's agreements: user task, scope/preserved behavior, system/references, target screens, key flows/relevant states and acceptance effects. Establish them through clarification answers or explicit confirmation; do not reconfirm settled conclusions. Do not start drawing while direction remains unresolved. Label assumptions for reversible details and continue.

## Drawing and iteration

### Direction drafts

- Proactively select mature full-screen examples suited to the project's task/platform. Use the live interface, selected system and actual product content to calibrate proportions, hierarchy, typography, density and interaction structure. References support judgment and transformation; more effects do not prove quality.
- Draw two or three viable directions built on genuinely different design theses for the same task and realistic content scale (for example, distinct layout topology, information-hierarchy lead, interaction flow or structural decomposition — never just recoloring, spacing tweaks or minor reskins). When extending an existing product, keep its visual identity fixed while diverging on structure and workflow. State what each thesis optimizes for and trades off.
- Keep direction drafts scoped to the key screen(s) and core tradeoff — omit secondary pages and edge states until selection — but never deliver rough wireframes or unstyled placeholders. Every shown direction must apply the real project tokens or selected system and meet basic visual craft so the user can choose direction without fixing baseline aesthetics. Present directions so key differences are easy to compare side by side, and verify rendered previews before showing them.
- Show actual rendered previews, screenshots or accessible entry points. Offer clickable choices to select, combine, explore further or stop. Expand to high fidelity only after the user's selection.

### High fidelity and feedback

- Complete the selected scope's key pages, clickable flows, relevant loading/empty/error states and target-size layouts. Use realistic project text and data to check content length, density and operation paths.
- Accept conversational or screenshot-annotation feedback. Locate the element and its surroundings, modify it in place, and preserve effective behavior/design not requested to change. Reopen only affected upstream decisions if scope, flow or direction changes.
- Rerender and check affected interfaces/interactions after each revision, then show the updated prototype. Continue feedback iteration as needed. Only explicit user confirmation makes a draft final and starts handoff. If the user stops, retain its draft status; do not turn it into a durable design agreement automatically.

### Visual verification

- Inspect actual rendered output before showing any direction draft or delivering a high-fidelity prototype; source code, a successful build or the model's own score never proves visual quality. Direction drafts require rendered checks for composition, readability, token fidelity and basic visual craft; high-fidelity handoffs additionally require whole-screen/detail inspection and operating key interactions across agreed flows, states and target viewport sizes against the confirmed baseline, task agreements and mature references.
- Check task, composition and hierarchy before decoration: clear priorities, sensible region proportions, organized density/space, coherent type/icons/components/colors and realistic-scale project content. The structure must still hold when decoration is reduced.
- Check craft details that expose unfinished prototypes: light/dark theme contrast, readable typography and aligned tabular numerals/timestamps, consistent stroke icons instead of raw emoji, non-jarring scrollbars and keyboard focus states, obstruction/truncation, scrolling and key states at target sizes. Repair basic visual issues from rendered evidence rather than leaving them for the user to correct.
- High fidelity is deliverable only after the agreed scope, key flows, relevant states and screen sizes are actually verified and basic visual problems resolved. State any real decision or missing capability that cannot be resolved autonomously; obtain a human decision or report the blocker. Do not self-review indefinitely or label an unverified draft complete.

## Finalization and handoff

- Persist confirmed design memory using [doc_system.md's field conventions](doc_system.md#field-conventions), including SOUL creation, deduplication, retirement of overturned rationale and read-back verification. Design agreements live only in SOUL; do not add a fourth `DESIGN.md` document.
- Deliver the current prototype entry, differences from the live baseline, verified screens/flows and evidence, coverage gaps, prototype-versus-real-integration boundaries and persistence results. Give implementation details to plan rather than copying a backlog or parameter table into project documents.
- Completion requires user-confirmed finalization, saved and previewable prototype/source/assets, actual agreed visual/interaction verification and persisted design memory. If the user explicitly forbids writing, report memory was not saved. Otherwise, failed persistence or missing necessary verification remains incomplete; do not claim a complete design loop.
- Offer [next steps](../SKILL.md#closing-options). Design does not automatically modify product code, publish or start later development.
