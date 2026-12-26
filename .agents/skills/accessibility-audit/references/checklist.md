# Accessibility evidence checklist

Use the checks that fit the page and record the tested route, browser, state, and result. This is a triage aid, not a complete WCAG conformance test plan.

| Area | What to inspect | Evidence and common trap |
| --- | --- | --- |
| Structure and semantics | Landmarks, heading order, lists, tables, labels, names/roles/states, repeated regions | Inspect the rendered accessibility tree and source where needed. A heading's visual styling does not make it a semantic heading. |
| Keyboard and focus | Reachability, order, visible focus, traps, skip links, escape behavior, focus restoration, obscured focused controls | Operate with keyboard alone. A focus ring that exists but is covered by a sticky bar is still unusable. |
| Pointer and touch | Target size and spacing, alternatives to dragging, hover-only content, pointer cancellation | Test narrow mobile and keyboard alternatives; do not infer usability from desktop screenshots. |
| Text and non-text content | Text alternatives, captions/transcripts where applicable, instructions, error descriptions, language metadata | Check whether alternatives convey purpose in context; blank or repetitive alt text may be incorrect even when present. |
| Visual presentation | Text/non-text contrast, resize and reflow, text spacing, color-only meaning, visible focus, focus not obscured, theme states | For an AA review, check visible focus (2.4.7), non-text contrast (1.4.11), and focus not obscured (minimum) (2.4.11). Treat focus appearance (2.4.13) as AAA only when that level is requested. Test actual rendered combinations and relevant zoom/reflow; scanners may miss background images, overlays, and contextual contrast. |
| Forms and authentication | Programmatic labels, required state, error prevention and recovery, timeouts, accessible authentication | Complete the flow using keyboard. A label in nearby prose does not necessarily label the control. |
| Motion and dynamic updates | Reduced-motion behavior, announcements, status messages, auto-updating content, timing | Observe updates with assistive technology when available; a visually updated region may not be announced. |
| Automated scan | Existing project checks, axe/Playwright or another installed tool, violations and impact | Record tool and version, route/state, and exact elements. A clean scan does not establish conformance or catch every barrier. |

## WCAG 2.2 focus areas

When applicable, pay particular attention to the WCAG 2.2 additions: Focus Not Obscured (Minimum) (2.4.11 AA), Dragging Movements (2.5.7 AA), [Target Size (Minimum) (2.5.8 AA)](https://www.w3.org/TR/WCAG22/#target-size-minimum), Consistent Help (3.2.6 A), Redundant Entry (3.3.7 A), and Accessible Authentication (Minimum) (3.3.8 AA). Target Size (Minimum) requires at least 24 × 24 CSS pixels unless one of its five exceptions applies; inspect the exact criterion before reporting a failure. [Focus Appearance (2.4.13)](https://www.w3.org/TR/WCAG22/#focus-appearance) and the enhanced focus/authentication criteria are AAA. WCAG 2.2 removed 4.1.1 Parsing; do not report a legacy 4.1.1 rule as a WCAG 2.2 failure. See [W3C's note on Parsing](https://www.w3.org/WAI/WCAG22/Understanding/parsing.html). Map any underlying observed barrier to a current criterion when applicable.

## References

- [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/)
- [WAI guidance for understanding WCAG](https://www.w3.org/WAI/WCAG22/Understanding/)
- [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing) — automated testing detects common issues, but manual assessment is still needed.
- [axe-core project and documentation](https://github.com/dequelabs/axe-core) — check that rule guidance matches the installed engine version.
