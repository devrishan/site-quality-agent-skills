# Accessibility evidence checklist

Use the checks that fit the page and record the tested route, browser, state, and result. This is a triage aid, not a complete WCAG conformance test plan.

| Area | What to inspect | Evidence and common trap |
| --- | --- | --- |
| Structure and semantics | Landmarks, heading order, lists, tables, labels, names/roles/states, repeated regions | Inspect the rendered accessibility tree and source where needed. A heading's visual styling does not make it a semantic heading. |
| Keyboard and focus | Reachability, order, visible focus, traps, skip links, escape behavior, focus restoration, obscured focused controls | Operate with keyboard alone. A focus ring that exists but is covered by a sticky bar is still unusable. |
| Pointer and touch | Target size and spacing, alternatives to dragging, hover-only content, pointer cancellation | Test narrow mobile and keyboard alternatives; do not infer usability from desktop screenshots. |
| Text and non-text content | Text alternatives, captions/transcripts where applicable, instructions, error descriptions, language metadata | Check whether alternatives convey purpose in context; blank or repetitive alt text may be incorrect even when present. |
| Visual presentation | Text/non-text contrast, resize and reflow, text spacing, color-only meaning, focus appearance, theme states | Test actual rendered combinations and relevant zoom/reflow. A scanner may miss background images, overlays, and contextual contrast. |
| Forms and authentication | Programmatic labels, required state, error prevention and recovery, timeouts, accessible authentication | Complete the flow using keyboard. A label in nearby prose does not necessarily label the control. |
| Motion and dynamic updates | Reduced-motion behavior, announcements, status messages, auto-updating content, timing | Observe updates with assistive technology when available; a visually updated region may not be announced. |
| Automated scan | Existing project checks, axe/Playwright or another installed tool, violations and impact | Record tool and version, route/state, and exact elements. A clean scan does not establish conformance or catch every barrier. |

## WCAG 2.2 focus areas

When applicable, pay particular attention to the WCAG 2.2 additions for focus not obscured (2.4.11 AA), dragging movements (2.5.7 AA), target size minimum (2.5.8 AA), consistent help (3.2.6 A), redundant entry (3.3.7 A), and accessible authentication (3.3.8 AA). Read the normative criterion and its exceptions before mapping a finding. Do not treat the suggested 24 CSS pixel target threshold as an unconditional rule without checking its spacing and exception clauses.

## References

- [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/)
- [WAI guidance for understanding WCAG](https://www.w3.org/WAI/WCAG22/Understanding/)
- [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing) — automated testing detects common issues, but manual assessment is still needed.
- [axe-core project and documentation](https://github.com/dequelabs/axe-core) — check that rule guidance matches the installed engine version.
