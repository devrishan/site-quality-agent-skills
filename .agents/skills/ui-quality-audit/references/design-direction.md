# Product-specific design direction

Use this guide when a review asks for a design to feel more human, original, polished, or less like a generated template. “Human-crafted” is an outcome of understanding the product and making purposeful decisions. It is not a filter, a visual trend, or a request to sprinkle in imperfections.

## 1. Build a short evidence ledger

Before proposing a redesign, record:

- **Product facts:** what the product does, its real capabilities, content, existing visual system, and the task the page supports. Confirm these in the repository or the live interface.
- **User evidence:** research, feedback, support issues, analytics, or observations that are actually available. Name the source and date when relevant.
- **Assumptions and gaps:** audience needs or preferences that have not been verified. Do not turn a plausible guess into a persona, user quote, requirement, or validation claim.

Prefer first-hand product evidence. If no user research is available, walk through the most important task and label conclusions as hypotheses. Synthetic personas and model-generated opinions can help generate questions, but they are not evidence that real users agree.

## 2. Write a compact design brief

State the following in plain language before changing visual direction:

1. The primary audience and the job they are trying to complete, based on evidence or clearly marked assumptions.
2. The page’s main promise and the next useful action.
3. The information hierarchy: what must be understood first, what supports it, and what can wait.
4. The product’s real voice, content, and current brand cues worth keeping.
5. One or two product-relevant ways the layout, imagery, or interaction can express the product’s character.
6. Constraints such as accessibility, responsive behavior, light and dark themes, performance, and the existing component system.
7. Any concrete reference supplied by the user or declared by the product, plus explicit avoid-rules from the brief. Do not invent a reference to fill a gap; state when the direction must be grounded in product evidence instead.

The brief should explain design decisions. “Modern,” “premium,” “playful,” and “clean” are not enough on their own; describe what those words mean for this product and task. Name the visitor's primary purpose on this surface: **Persuade** (decide whether to act and take the action), **Operate** (complete a task), **Read** (understand and navigate information), or **Experience** (explore the work or subject). Choose per surface, not for the whole product. If a surface has more than one purpose, name the dominant task and the secondary one. These labels are a way to ask better audit questions, not a visual theme or a required product vocabulary.

### Resolve design decisions by authority

Use this order when evidence or guidance points in different directions:

1. Follow applicable safety, legal, accessibility, platform, and repository constraints.
2. Honor the user's explicit goal, acceptance criteria, and preserve/do-not-change instructions within those constraints.
3. Use verified product facts, the declared design-system source of truth, and the current rendered product to resolve unspecified details.
4. Apply this guide's heuristics and examples only where the higher-priority evidence leaves room for judgment.

Do not let an inferred persona, a fashionable anti-pattern list, or a general design heuristic override the explicit brief. If two binding requirements conflict, state the conflict and ask only if it blocks the requested work. If the user explicitly requests a redesign, the incumbent visual system is evidence to consider, not a veto; preserve the specific brand and behavior constraints the user asked to keep. When a design-system file names token values as normative, do not silently replace them with prose interpretations or average conflicting values.

Use requirement labels consistently when a checklist needs them: `MUST` / `MUST NOT` for binding constraints, `SHOULD` / `SHOULD NOT` for evidence-guided defaults, and `MAY` for optional checks. Keep labels from an external standard intact when quoting or summarizing it. A heuristic does not become a blocker just because it is written in capital letters.

Before a structural change, name the user's primary task and verify that the selected page pattern serves it; a familiar phrase such as “profile” or “dashboard” can describe different jobs. Keep controls that belong to one task together. If the product spans multiple views, check that entities, relationships, counts, and shared states remain consistent across them. For a substantial redesign, compare at least two genuinely different structures; for a small fix, write down the reason to keep the existing structure. Do not assume that more whitespace or lower information density is always better: use evidence about the product, task, and audience, and label cultural or audience assumptions clearly.

### Check pattern fit, mental models, and choice load

- Check whether the page pattern matches the actual job, whether related controls are grouped around that job, and whether labels and feedback match the user's mental model.
- Review how many choices compete for attention at once, whether options can be grouped by a user-recognizable distinction, and whether progressive disclosure would reduce load without hiding an important path. Four visible options can be a useful inspection prompt; it is not a universal maximum or an automatic defect.
- Check conceptual consistency across views: the same entity, status, count, and action should not silently change meaning between routes or states.

### Anchor direction and challenge generic substitutions

Use a specific reference only when one is supplied or grounded in the product. Record the parts that matter (for example, hierarchy, composition, interaction, or image treatment) and the brief's explicit avoid-rules. Respect the decision-authority order above when a reference conflicts with the user's stated goal or binding constraints.

Run a two-pass specificity challenge on a proposed direction:

1. Remove the product name and brand-specific copy mentally. Identify which hierarchy, interaction, content, imagery, or composition still expresses a real task or verified product fact. If nearly all choices could be transferred unchanged to an unrelated product, look for unsupported defaults and revise only where evidence supports a change.
2. Restore the product context and challenge each proposed signature choice: name the evidence or task it serves, then check whether the choice respects the reference and avoid-rules. Familiar patterns can still be correct when they reduce learning effort or fit the domain; a generic-swap result is a critique prompt, never proof of a defect by itself.

## 3. Separate strategic difference from surface decoration

A different palette or font can help, but it rarely makes an experience meaningfully distinct by itself. First look at the product story, task flow, content, information architecture, hierarchy, and composition. Then use typography, color, imagery, detail, and motion to reinforce that direction.

- Keep familiar patterns when they reduce learning effort or fit user expectations. Do not ban cards, gradients, pills, or other common patterns without evidence that they hurt this interface.
- Avoid defaulting to generic hero copy, stock-looking dashboards, decorative grids, random blobs, robot imagery, and repeated card layouts when they say nothing specific about the product.
- Treat newer style habits as review prompts, not automatic bans: repeated all-caps eyebrow labels, one highlighted word in every headline, arrow-suffixed actions, identical large corner radii and padding everywhere, or numbering unrelated content as `01 / 02 / 03`. Check whether each choice supports this product before keeping or removing it.
- Do not manufacture “authenticity” with asymmetry, hand-drawn marks, inconsistent spacing, or visual noise. An unusual choice needs a user or product reason.
- Preserve the site’s established identity unless the task includes evidence and authorization for a broader change. Make a coherent direction rather than combining unrelated trends.
- Spend visual emphasis deliberately: choose a clear focal point, keep supporting UI quieter, and remove decorative chrome that competes with the task. Check nested corner radii, aligned numeric values, and readable text measure where those details apply to the interface.

For any proposed signature detail, answer: **What real product idea does this express, and what user task does it help?** If there is no clear answer, remove it.

## 4. Use content and visuals honestly

- Edit generated copy until it is accurate, specific, and natural for the product. Remove filler and repeated claims. Keep technical and business claims verifiable.
- Never invent testimonials, customer logos, metrics, awards, product capabilities, or research findings to make a page persuasive.
- Prefer supplied or existing assets that show the real product, work, or subject. If a custom illustration or diagram is appropriate, make it explain a real concept or interaction. Do not imply that a decorative image is a screenshot or a real result.
- Check crop, focal point, responsive behavior, loading, and meaningful alternative text. Decorative imagery should not create a false promise or compete with the task.

## 5. Keep interaction and motion purposeful

Use motion to clarify a state change, connection, or next action. Keep it short and interruptible, avoid delaying access to content, and honor reduced-motion settings. Do not add animation just to make the page feel “alive.” Check focus, hover, touch, and keyboard behavior alongside the visual result.

## 6. Compare directions against the task

When considering more than one direction, explain the trade-off in user terms. Check each against:

- Task clarity and content hierarchy.
- Product relevance and trustworthiness.
- Accessibility in both themes and at the required viewport sizes.
- Consistency with the existing system and the cost of maintaining it.
- Whether the visual distinction changes how the product is understood, rather than just changing its decoration.

Do not optimize novelty at the cost of readability, recognition, or usability. If the existing design already communicates clearly and supports the task, say so and stop polishing.

## 7. Check everyday state and flow resilience

When these states or flows exist, review more than the ideal example:

- Check empty, one-item, dense, and long or unbroken content. Confirm text can wrap or truncate without pushing sibling controls out of view.
- Where the product has these states, distinguish no data yet, filters with no matches, loading, request failure, and permission denied; make each state truthful and give it an appropriate next step. Do not style an error or pending request as an ordinary empty result.
- Test longer copy (around 30% expansion as a stress case), RTL where the product supports it, and overlays near viewport or scroll-container edges. Treat the expansion amount as a test input, not a standards threshold.
- For touch or drag interactions, test cancellation/interruption and recovery when those interactions are available. Check that the action label, completion toast, and resulting state describe the same outcome; a toast must not claim success while work is pending or failed.
- Keep user-facing labels consistent from an action through its loading, success, and error feedback. Errors and empty states should tell the user what useful step they can take next.
- Preserve browser-native navigation and input behavior: use links for navigation, avoid blocking paste, and check URL/back-forward behavior when filters, tabs, pages, or expanded state should be shareable or restorable.
- For unsaved or destructive actions, check the product's established warning, confirmation, or undo behavior. Mark checks that do not apply to the page as not applicable rather than inventing UI.

Apply the surface-purpose lens to the evidence: for **Persuade**, inspect the offer, proof, action, and the action's working form; for **Operate**, inspect the task, familiar controls, data density, and important states; for **Read**, inspect comprehension, reading order, source clarity, and wayfinding; for **Experience**, inspect how the work leads and how exploration unfolds. A label never excuses a broken interaction or justifies changing the product's visual language on its own.

## Research basis

- Nielsen Norman Group, [The Core Skill of Design in the AI Era: Critique](https://www.nngroup.com/articles/ai-era-critique/): design judgment should evaluate generated work against real user needs and iterate on the result.
- Nielsen Norman Group, [The Custodial Era of UX: Cleaning Up After AI](https://www.nngroup.com/articles/ai-ux-debt/): attractive output can still create confusing experiences; evaluate workflows, mental models, content, accessibility, and trust.
- Nielsen Norman Group, [AI Features Must Solve Real User Problems](https://www.nngroup.com/articles/ai-user-value/): use AI and visual novelty to serve a real user need.
- Morphic, [Why AI-generated websites look the same](https://www.getmorphic.com/resources/ai-creative-intelligence/why-ai-generated-websites-look-the-same): a small company-published comparison of 17 designs argues that surface variation can hide similar underlying structures. Treat it as a useful prompt for critique, not a generalizable user study.
- Damir Sokolovsky, [Unslop](https://github.com/heydamir/unslop): inspect the rendered interface, preserve product identity, and make concrete evidence-led improvements. This guide is an independent synthesis; see the repository README for attribution and license.
- Nielsen Norman Group, [Good from Afar, But Far from Good: AI Prototyping in Real Design Contexts](https://www.nngroup.com/articles/ai-prototyping/): ambiguous product terms and weak grouping can push AI-generated screens toward the wrong pattern or separate related controls.
- Paul Bakaus, [Impeccable's shape and new-work guidance](https://github.com/pbakaus/impeccable/tree/main/skill/reference): distinguishes Persuade, Operate, Read, and Experience by the visitor's success on a particular surface. This guide uses that distinction only to focus an audit; it does not adopt Impeccable's command flow, design prescriptions, or approval mechanics.
- Google Labs, [DESIGN.md format](https://github.com/google-labs-code/design.md): separates exact design tokens from rationale and describes token values as normative; the format is marked `alpha`, so treat it as a useful project convention only when the repository adopts it.
- Design System Documentation Spec, [DSDS 0.25.1](https://designsystemdocspec.org/specification): illustrates explicit MUST/SHOULD/MAY wording for agent-readable documentation. DSDS is a pre-1.0 draft, not a settled standard.
- Mingyue Yuan et al., [DesignRepair](https://arxiv.org/abs/2411.01606), published at ICSE 2025: combines code and rendered-page inspection against a named design-guideline knowledge base. Its authors report lower performance on soft constraints and note limits in manually identifying design issues; do not treat subjective style judgments as automatic violations.
- Janghan Yoon et al., [A11yn](https://arxiv.org/abs/2510.13914) and Oluwatoyosi Oyelayo et al., [LLM Based Web Accessibility Repair](https://arxiv.org/abs/2605.27716): benchmark work shows automated auditing and model-guided repair can help, but A11yn's reported evaluation is based on static UI and automated auditors, while the repair study reports that fewer than 26% of cases were fully resolved. Neither supports claiming real-world accessibility or design quality from a prompt or scan alone.
- Donghoon Shin et al., [Interrogating Design Homogenization in Web Vibe Coding](https://arxiv.org/abs/2603.13036): a preprint reviewing 63 sources and six web-creation tools, with case studies on productive friction and cultural/contextual assumptions. Treat it as research-in-progress, not universal proof.
- Yegor Gilyov, [Intent Prototyping, Part 1](https://www.smashingmagazine.com/2025/09/intent-prototyping-pure-vibe-coding-enterprise-ux/) and [Part 2](https://www.smashingmagazine.com/2025/10/intent-prototyping-practical-guide-building-clarity/): conceptual models and user flows can expose structural defects hidden by polished screens.
- Luke Murphy, [How To Make Your Design System Documentation AI-Ready](https://www.smashingmagazine.com/2026/12/how-make-design-system-documentation-ai-ready/): practitioner evidence on explicit rule strength, invalid component combinations, keyboard contracts, and docs/code drift. The article is supported by zeroheight; consider that context when weighing its findings.
- Zhilin Liu et al., [Coding with Eyes](https://arxiv.org/abs/2604.19750): a preprint whose GUI benchmark found visual feedback improved task and visual scores; it supports rendered verification but does not prove the same effect size for web UI audits.
- Anthropic, [Improving frontend design through Skills](https://claude.com/resources/articles/improving-frontend-design-through-skills) and its [`frontend-design` skill](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md): examples of generated-style convergence and specific visual defaults to treat as review prompts, not prohibitions.
- Addy Osmani, [Agent Skills](https://addyosmani.com/blog/agent-skills/) and [`frontend-ui-engineering`](https://github.com/addyosmani/agent-skills/blob/main/skills/frontend-ui-engineering/SKILL.md): workflow checkpoints, runtime verification, and specific design-system drift examples.
- Vercel Labs, [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines/blob/main/AGENTS.md): practical checks for responsive layouts, empty/dense/long content, native navigation, forms, motion, and design craft. Apply rules according to the product and relevant specialist scope.
