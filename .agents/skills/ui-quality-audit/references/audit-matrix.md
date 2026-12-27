# Audit matrix

Use this as a minimum coverage guide, then add viewports and states that match the product's real breakpoints and audience.

| Device class | Suggested viewport | Themes | Main checks |
| --- | ---: | --- | --- |
| Narrow mobile | 360 × 800 | Light and dark | Overflow, wrapping, menus, touch targets, sticky/floating controls |
| Mobile | 390 × 844 | Light and dark | Content hierarchy, cards, forms, image crops, dialogs |
| Tablet | 768 × 1024 | Light and dark | Breakpoint transitions, columns, sidebars, card minimum widths |
| Wide tablet / split view | 900 × 900 | Light and dark | Grid compression, overlays, navigation collision |
| Desktop | 1280 × 800 | Light and dark | Main content width, nav, side panels, footer |
| Wide desktop | 1440 × 900 | Light and dark | Excess whitespace, text measure, image scale, alignment |

## Interaction states

Check the relevant states that exist on the page:

- Navigation: closed/open, keyboard focus, active route.
- Forms: idle, focused, validation error, success, disabled/loading.
- Menus and dialogs: open/closed, escape key, focus order, click-away behavior.
- Cards and links: hover, focus, active, long titles, missing descriptions/images.
- Scroll UI: sticky header, table of contents, back-to-top, chat launcher, footer boundary.
- Theme and motion: initial load, theme change, reduced-motion preference.
- Content and data volume: no data yet, filtered results with no matches, one-item, dense, and long or unbroken text where those states can occur; check wrapping, truncation, and control visibility. Inspect loading, request failure, and permission-denied states separately when the product has them.
- Copy and direction stress: try materially longer labels or descriptions (about 30%–40% expansion is a useful stress input, not a conformance threshold). When the product supports RTL (`dir="rtl"`) or CJK locales, run the script checks in the [visual and token craft guide](visual-and-token-craft.md) (logical offsets except transform-centered overlays, `<bdi dir="ltr">` numeric spans, zero Arabic tracking, and CJK wrapping/font loading).
- Zoom and breakpoint boundaries: inspect `200%` browser zoom on fluid `clamp()` or custom root sizing, `320px` narrow edges, and the narrowest width inside each responsive breakpoint range alongside its nearest transition.
- Interaction interruption: cancel or interrupt touch/drag gestures and verify the interface returns to a usable state; inspect overlays near viewport and scroll-container edges.
- Flow and browser behavior where relevant: semantic navigation links, URL state, Back/Forward, paste, unsaved changes, and confirmation or undo for destructive actions.
- Feedback continuity: action label through loading, success, and error; the toast or other confirmation names the actual outcome and recovery copy gives a concrete next step.

## Evidence notes

- Record the exact route, dimensions, theme, and interaction state.
- When a browser tool exposes DOM measurements, use them alongside screenshots to distinguish layout overflow from an intentional horizontal carousel, ignore hidden or `opacity: 0` non-observable nodes in overflow sweeps, and measure text/UI contrast against the nearest painted background or scrim rather than just `body`.
- Confirm DOM-flagged collisions visually before reporting them, and apply the real-state test before flagging live badges or status indicators as decoration.
- When computed DOM/style values are available, compare them with a named token, component contract, forbidden-variant rule, or shared component from the repository's declared source of truth. Record both sides of the comparison and report missing or conflicting source-of-truth docs as a finding without inventing token rules.
- Distinguish observable defects from exploratory heuristics (such as choice-count or ~30% text-expansion probes); do not turn an unconfirmed heuristic into a blocker.
- An intentional carousel should remain visually contained and offer clear swipe/keyboard affordances.
- A missing image request may be an optional external resource; confirm whether it is meant to be part of the page before calling it a defect.
- Check the page at its actual breakpoint boundaries when the layout changes between the suggested sizes.
