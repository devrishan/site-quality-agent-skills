# Web performance evidence checklist

## Measurement record

Record URL/template, environment, date/time, data source/version, device/form factor, viewport, network/CPU conditions, cache state, sample size or run count, and whether values are field or lab data.

| Area | Inspect | Evidence caveat |
| --- | --- | --- |
| Field Core Web Vitals | LCP, INP, CLS at p75; mobile and desktop; URL or origin scope; 28-day CrUX window when available | Field data reflects users and can be unavailable for low-traffic pages. Do not equate missing data with a pass or use origin data as if it were one URL. |
| Lab load | Navigation trace, LCP element, TTFB, render-blocking work, images, fonts, third-party scripts | A controlled run explains a possible cause; it does not represent every user's device or network. |
| Interaction | Main-thread blocking, long tasks, event handlers, hydration, expensive rendering | An INP-like lab proxy is not field INP. Reproduce the interaction and identify what delayed the next paint. |
| Visual stability | Shift sources, reserved media dimensions, font swaps, late banners, injected content | CLS uses the maximum session window: shifts less than 1 second apart, capped at 5 seconds total. It is not the sum over the entire page lifetime. Shifts within 500 ms of discrete input (tap, click, or keypress) get `hadRecentInput` and can be excluded; scroll, drag, and pinch gestures do not set this flag. Inspect the trace and interaction context. |
| Build and bundle | JavaScript and CSS payloads, route chunks, unused code, compression, caching | Payload size alone does not prove a user-visible bottleneck. Tie it to a trace or route cost. |
| Images and fonts | Responsive variants, intrinsic sizing, format, priority, loading behavior, font subsets and fallback | Do not lazy-load the actual LCP image. Preserve alt text, responsive quality, and readable fallback fonts. |
| Long routes and templates | Distinct page types, heavy interactive modules, repeated shared assets | One home-page score cannot represent all templates. State the sample and shared versus route-specific causes. |

## Primary references

- [Web Vitals](https://web.dev/articles/vitals) — definitions and current recommended thresholds.
- [Chrome UX Report (CrUX)](https://developer.chrome.com/docs/crux) — field data source and caveats.
- [PageSpeed Insights](https://pagespeed.web.dev/) — combines field data where available with Lighthouse lab diagnostics.
- [Lighthouse overview](https://developer.chrome.com/docs/lighthouse/overview) — available run modes and audit scope.
- [Optimize LCP](https://web.dev/articles/optimize-lcp), [optimize INP](https://web.dev/articles/optimize-inp), and [optimize CLS](https://web.dev/articles/optimize-cls) — metric-specific diagnosis.
- [Cumulative Layout Shift](https://web.dev/articles/cls) — session-window scoring and input exclusions.
