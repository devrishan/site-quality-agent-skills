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
- Content and data volume: empty, one-item, dense, and long or unbroken text where those states can occur; check wrapping, truncation, and control visibility.
- Flow and browser behavior where relevant: semantic navigation links, URL state, Back/Forward, paste, unsaved changes, and confirmation or undo for destructive actions.
- Feedback continuity: action label through loading, success, and error; recovery copy tells the user a concrete next step.

## Evidence notes

- Record the exact route, dimensions, theme, and interaction state.
- When a browser tool exposes DOM measurements, use them to distinguish layout overflow from an intentional horizontal carousel.
- An intentional carousel should remain visually contained and offer clear swipe/keyboard affordances.
- A missing image request may be an optional external resource; confirm whether it is meant to be part of the page before calling it a defect.
- Check the page at its actual breakpoint boundaries when the layout changes between the suggested sizes.
