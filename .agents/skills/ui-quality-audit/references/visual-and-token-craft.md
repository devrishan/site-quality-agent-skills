# Visual, Typography, Color, and Token Craft

Use this guide alongside the [design direction guide](design-direction.md) and [audit matrix](audit-matrix.md) to diagnose common AI-generated ("slop") UI defaults, evaluate font sizing and color pairing rigorously, catch design-system drift, and repair defects without stripping purposeful product design or breaking accessibility.

Treat numeric bands and practitioner recipes here as diagnostic defaults subordinate to the repository's declared design source of truth, the explicit user brief, and applicable accessibility standards. Follow the decision-authority order in [design direction](design-direction.md).

## 1. Critique sequence and "unslop" diagnosis

Visual polish frequently hides structural, state, or contrast defects—a failure mode called "Design Theater" when clean layouts ship without matching functional logic. Rather than applying blanket style bans (which simply push models from one default cluster—such as indigo gradients—to another, such as muted cream with terracotta accents), walk the interface in this order:

1. **Task frequency and squint check:** Rank the surface's top one to three user actions. Blur or squint at the screenshot to confirm the primary action and heading stand out before sidebars, decorative badges, notification banners, or eyebrow tags.
2. **Grayscale and role inventory:** Inspect structure and contrast with color removed. List distinct type sizes, weights, and alignments on screen; consolidate stray ad-hoc styles into intentional roles.
3. **Painted-surface color and theme check:** Measure foreground contrast against the actual rendered parent surface (cards, translucent headers, gradients, or photo overlays), then review accent restraint and dark-mode re-mapping separately.
4. **Locality, rhythm, and container geometry:** Place item actions on items and batch actions directly above lists; verify `outer padding >= inner item gap`, consistent icon sizing, concentric nested corners, and layout stability on hover or scroll.
5. **Functional truth and the Real-State Test:** Before flagging or removing a pill, dot, border stripe, caption, or arrow as decorative AI noise, check whether it communicates live state (connection/beta status, active tab), input validation, error recovery, or required labeling (`<label for>`, `aria-label`, external-link indicator). For dynamic errors or status changes, choose live-region semantics such as `role="alert"` only when their urgency and announcement behavior call for it; do not use ARIA roles as visual style labels. Never strip accessibility or state feedback to chase minimalism.
6. **Token and component drift check:** Compare computed styles and markup props against the declared design system rather than guessing drift from taste.

### Guardrails for automated and multi-pass UI reviews

- **Verify geometry on rendered pixels:** DOM or JSON bounding boxes can misreport transparent padding overlays as overlapping collisions and miss optical centering across unequal elements. Confirm suspected overlaps, truncations, and alignment bugs in the rendered view before reporting them.
- **Distinguish active signifiers from inconsistency:** Intentional emphasis on a selected tab (such as thicker stroke or filled background) or recognizable standard icons (`×`, search, cart) are deliberate conventions, not visual drift.
- **Inspect worst-case breakpoint edges:** Check the narrowest width inside a breakpoint range where text wrapping, protrusion, and overflow peak, and recheck adjacent breakpoints after every CSS repair so fixing a collision does not trigger a fresh line break or contrast failure.
- **Pin targets and bound iterations:** Name the exact selector, defect category (occlusion, crowding, overlap, alignment, contrast, overflow, protrusion), and observed trigger before patching. Avoid indefinite "find more polish issues" passes on already clean screens, where critiques tend to invent low-value or contradictory nitpicks.

### Common layout and unslop repairs

| Symptom | What to verify | Smallest coherent repair |
| --- | --- | --- |
| Text shifts or layout jitters on hover | Hover rules altering `font-size`, `font-weight`, `letter-spacing`, or `text-transform`. | Restrict hover transitions to `color`, `background-color`, `box-shadow`, `border-color`, `opacity`, or non-layout transforms on an inner child layer; keep outer hit bounds fixed. |
| Long title or URL pushes flex/grid siblings offscreen | Flex or grid item holding text/truncation lacks a minimum-size release. | Add `min-width: 0` (`min-w-0`) on the flex/grid child wrapper and apply `overflow-wrap: anywhere` or intentional truncation with full accessible text. |
| Heavy chrome from nested cards and stacked borders | Cards placed inside cards, or background tint + outer border + inner divider stacked around the same group. | Flatten inner groupings using spacing and typography; keep at most one separation mechanism (subtle surface shift, 1px hairline border, or generous whitespace). |
| Left accent stripe (`border-l-4`) overused on static cards | Decorative vertical bar applied to neutral testimonials, stats, or feature boxes. | Remove decorative stripes on neutral containers when they add no meaning; use a restrained accent for a purposeful callout or status. Keep ARIA live-region semantics independent of the visual treatment. |
| Text over photography or gradients becomes unreadable | Unprotected headline/caption over varying image highlights or dark shadows. | Add a localized bottom floor fade (`linear-gradient(to top, rgb(0 0 0 / 0.65), transparent)`), a subtle radial scrim behind text, or a solid surface container; verify contrast over the lightest/darkest pixel region under the text. |
| Touch tap leaves "sticky hover" highlight | `:hover` rules firing unconditionally on coarse-pointer screens, or interactive overlays triggering page scroll. | Gate purely visual hover rules inside `@media (hover: hover)`, wrap scrollable panels with `overscroll-behavior: contain`, and match `scroll-padding-block-start` to sticky-header height so anchor links clear the header. |
| Inner card corner pinches outer card corner | Nested rounded containers reuse identical `border-radius` values. | Use concentric math: `inner_radius = max(0px, outer_radius - padding_gap)` (for example, `20px` outer card minus `12px` padding gives `8px` inner radius). |
| Static decorative status dots or fake proof | Hardcoded pulsing dot without live data, or ungrounded badges/stats (`[X]%`, `$123k`) with no comparison baseline. | Bind status indicators to real application state (`isConnected`, loading/error state); replace fabricated numbers or unanchored deltas (`+12%`) with verified copy and explicit comparison periods (`+12% vs. prior 30 days`). |

## 2. Typography and text-sizing dependencies

Do not enforce a single hardcoded pixel size across all interfaces. Evaluate computed typography jointly across five dependencies:

| Dependency | **Operate** (dashboards, tools, forms, tables) | **Read / Persuade** (articles, docs, landing pages) | Audit check and rationale |
| --- | --- | --- | --- |
| Viewing distance & platform | Desktop `14–20px` body; mobile UI `16–18px` (`17pt` iOS / `13pt` macOS conventions). | Desktop `18–24px` body (`~33%` larger for relaxed viewing distance); mobile `16–20px`. | Screens viewed farther away (desktop, TV) require larger CSS/pt targets to keep angular glyph height legible. |
| Modular scale & responsiveness | Tight `1.125–1.2` step ratio using fixed `rem` tokens; keep sidebar/toolbar headings compact. | Wider `1.2–1.333` scale (`~1.618` golden ratio breaks mobile headings). | Avoid fluid `vw` scaling on compact UI headings or narrow sidebars; small mobile screens still need restrained H1 height. |
| Input focus floor | `<input>`, `<select>`, `<textarea>` computed `font-size >= 16px` (`1rem`) on mobile. | Same rule on newsletter, search, and lead forms. | Prevents iOS Safari automatic focus zoom without adding `maximum-scale=1`, which blocks pinch-zoom. |
| Optical x-height & family choice | Prioritize high x-height and open counters (`a`, `c`, `e` distinct from `o`). | Legible serifs and sans-serifs perform comparably on web tasks; reject ornamental/calligraphic body faces. | Compare apparent size visually across font families; small-x-height or low-contrast faces need larger CSS sizes to match high-x-height sans. |
| Polarity & weight | Avoid `Ultralight`/`Thin`/`Light` (`< 400`) below `18px`; avoid `<= 12–14px` text on pure `#000`. | In dark mode, bump small body size or leading/tracking slightly when the rendered text looks crowded or faint. | One proofreading study found a positive-polarity advantage that increased as character size decreased. Treat polarity as task- and context-dependent; do not infer that every interface should use a light theme. Avoid `-webkit-font-smoothing: antialiased` on thin UI text. |

### Type rhythm, hierarchy, and polish rules

- **Role consolidation:** Most functional screens need about **four** intentional text roles: display/header, default UI/body (shared across copy, buttons, inputs, and menu items), secondary (`~2px` smaller in muted foreground), and tertiary/uppercase category labels. When stacking small UI roles (such as `16px` input, `14px` helper text, `12px` label), skip clear size steps rather than drifting between `13px`, `14px`, and `15px`.
- **Measure and alignment:** Keep long-form prose between **45–75ch** (`<= 80ch` maximum) and left-aligned (avoid `text-align: justify` in web prose, which creates uneven word rivers and can harm reading comprehension and fixation efficiency). Hang bullets or opening punctuation outside the left text stem when alignment requires precision.
- **Unitless `line-height` and vertical spacing:** Use `1.1–1.2` for large display headings, `1.2–1.35` for section headings, and `1.4–1.6` for body copy and multi-line card descriptions (`>= 3` lines). Adjust leading before shrinking font size to fit a tight container. Never combine paragraph bottom margins with first-line text indentation.
- **Tracking and numeric alignment:** Never add positive letter-spacing to normal lowercase prose. Add `+0.05em` to `+0.12em` tracking on short uppercase labels (`< 1` line). Apply `font-variant-numeric: tabular-nums` and consistent decimal precision (`$48,210.00` vs `$124,860.40`) on tables, prices, KPIs, and timers so numerals align vertically and stop jittering on updates.
- **Modern CSS typography hygiene:** Keep `:root { font-size: 100%; }` so user browser preferences stay intact. Use `text-wrap: balance` on headings and `text-wrap: pretty` on prose where helpful. If applying `text-box: trim-both cap alphabetic`, place it on an inner text `<span>` inside an `inline-flex` button rather than on the flex wrapper itself. Match fallback system fonts with `@font-face` `size-adjust` to minimize layout shift.

### Worked typography examples

**Example A — Checking fluid type at zoom:**
Browser zoom narrows the CSS viewport while increasing the rendered size of CSS units. A viewport-based middle term can therefore offset some of the intended text growth, even when `rem` bounds remain in the expression:

```css
/* Before: root overrides the user preference and the viewport term dominates */
html { font-size: 10px; }
h1 { font-size: clamp(24px, 5vw, 48px); }

/* After: user root preserved; vw stays gentle on wide display jumps only */
html { font-size: 100%; }
body { font-size: 1rem; line-height: 1.5; } /* static/breakpoint rem for body & Operate UI */
h1 { font-size: clamp(2rem, 1.45rem + 1.8vw, 3.25rem); line-height: 1.15; }
```

Test fluid expressions at **200% browser zoom** across narrow and desktop viewports. Check that text remains legible, controls and content remain usable, and no text is clipped, overlapped, or lost. Do not require `getComputedStyle()` font-size in CSS pixels to double: browser zoom changes the CSS-to-device-pixel mapping, and viewport-based terms can offset rendered growth. Where available, also test text resizing to 200% and confirm content and functionality remain available.

**Example B — Rescuing cramped prose and iOS auto-zoom inputs:**

```css
/* Before: 130+ char justified block + focus zoom on mobile Safari */
.article-body { max-width: 1100px; font-size: 14px; line-height: 1.2; text-align: justify; }
.search-input { font-size: 13px; }

/* After: readable measure, left-aligned rhythm, zoom-safe control */
.article-body { max-width: 65ch; font-size: 1.125rem; line-height: 1.55; text-align: left; }
.search-input { font-size: max(1rem, 16px); }
```

### Non-Latin scripts (RTL and CJK)

When the audited product supports right-to-left or CJK locales, run script-specific checks rather than treating Latin rules as universal:

- **RTL (`ar`, `he`, `fa`, `ur`):** Verify `dir="rtl"` and `lang` on the document/subtree root. Prefer logical CSS utilities (`margin-inline`, `padding-inline`, `inset-inline`, `text-align: start`)—with the important exception of transform-centered elements (`left: 50%; transform: translateX(-50%)`), which break if naively converted to `inset-inline-start: 50%`. Wrap signed deltas, phone numbers, SKUs, and URLs in `<bdi dir="ltr">` (`+12%` stays `+12%`). Mirror directional icons (next/back chevrons, progress fill) while keeping clocks, media play icons, and checkmarks unmirrored. Keep **zero letter-spacing (`0`)** on Arabic scripts (tracking breaks cursive letter joining) and give Arabic taller line-height (`1.6–1.8` body, `1.3–1.4` headings) so diacritics and final descenders do not clip. Allow `~30–40%` expansion room when testing translated controls.
- **CJK (`ja`, `ko`, `zh-Hans`, `zh-Hant`):** Verify `lang` attributes and dedicated CJK font stacks so individual characters do not fall back unevenly to mismatched system weights. Allow slightly heavier heading weights (`600–700`) where dense strokes need hierarchy. Apply `word-break: keep-all` with `overflow-wrap: anywhere` for Korean and `line-break: strict` for Japanese/Chinese; increase body line-height (`~1.6–1.7`), use consistent full-width punctuation, and avoid synthetic italicizing on CJK text.

## 3. Color roles, contrast, and light/dark pairing

### Contrast measurement and perceptual awareness

- **Measure rendered background pairs, not CSS variables in isolation:** Inspect the computed foreground color against its nearest painted ancestor—including tinted cards, translucent `backdrop-filter` navbars, gradients, or images. Check both themes explicitly.
- **Binding floor vs. perceptual check:** Route formal WCAG conformance audits to the `accessibility-audit` skill; within UI craft reviews, treat **4.5:1** (normal text) and **3:1** (large text, active control boundaries, icons, and visible focus rings) as non-negotiable baseline expectations. When auditing thin strokes (`100–300` weight), light-on-dark copy, or small subtle labels where WCAG 2.x ratios can pass while text still looks faint or halated, inspect **weight-and-size perceptual contrast** conceptually (such as APCA `Lc` ranges: ~`Lc 75–90` fluent body, ~`Lc 60` subheads/non-body copy, ~`Lc 45` large headlines and outline icons, ~`Lc 30` minimum spot/placeholder legibility, ~`Lc 15` structural divider floor, keeping huge bold headlines around `<= Lc 90` to curb glare).
- **Use perceptual color spaces (`OKLCH` / `CIELAB`) when building or tuning ramps:** In HSL, yellow and cyan appear much brighter than blue at identical `L`, causing uneven badge hierarchy and muddy darkened colors. Keep perceived lightness uniform across hues at each scale step; wrap wide-gamut P3 colors cleanly or verify sRGB fallback clipping.

### 60-30-10 hierarchy and goal-anchored fixes

Limit active interface color weight roughly to **60% neutral canvas**, **30% structural surface/supporting chrome**, and **<= 10% accent reserved for primary CTAs and active/semantic states**. Never reuse the primary CTA hue or semantic status colors (`red` error/delete) decoratively on section headings, passive card icons, or marketing highlights, and avoid flat gray active primary buttons that read as disabled.

**Worked critique reformulation (turning taste into a visual fix):**
- *Weak note:* "The settings header looks busy and the colors feel off."
- *Grounded finding + fix:* "In Settings (`Operate`), primary section titles and 6 metadata badges reuse the same high-chroma `--color-accent-solid` fill as the `Save changes` button, competing with the primary task. Shift section headings to `--fg-default`, metadata badges to muted neutral `--surface-subtle` with `--fg-muted` (`>= 4.5:1`), and reserve solid accent fill for `Save changes`."

### Neutrals, borders, tonal dark mode, and shadows

| Area | Rule to check | Concrete target and worked repair |
| --- | --- | --- |
| Neutral temperature & extremes | Avoid raw `#000000` ink on `#FFFFFF` canvas; match neutral temperature consistently (all slightly warm or all slightly cool). | Keep neutrals gently tinted with low chroma (`~0.005–0.02` OKLCH or `< 5%` HSB rising gently into dark surfaces). Do not pair a warm cream page background with cool blue-gray cards or muted text. |
| Surface separation delta | Keep card-to-canvas brightness modest and crisp rather than stacking lines on lines. | Keep containers close to page canvas brightness (often within `~7%` HSB in light mode and `~12%` in dark mode). Never combine a background step, an outer border, and an inner horizontal rule together on one boundary. |
| 1px border brightness rule | Never trap a 1px hairline brightness value *between* card and background (creates muddy double-edges). | In **light mode**, make borders slightly **darker than both** card and canvas (for example `#FFFFFF` surface, `#F6F8FA` inset, `#D0D7DE` border). In **dark mode**, make borders slightly **lighter than both** card and background. |
| Dark-mode tonal elevation | Design dark mode independently—do not mathematically invert light values or drop dark black shadows onto dark cards. | Step nested dark containers progressively **lighter** (`canvas -> card -> popover/drawer`). Replace light-mode drop shadows with tonal background steps plus subtle `1px` top or full inset hairlines (`rgb(255 255 255 / 0.08)`). |
| Dark-mode accents & halation | Compress bright glare and dark-hue invisibility when adapting brand accents onto dark surfaces. | In dark mode, pull very bright brand fills down moderately in perceptual lightness (`L*`) and high chroma (`C*`), lift deep brand blues/purples up in `L*` so they keep contrast, and watch low-chroma **red** (shifts slightly toward purple) and **blue** (shifts slightly toward cyan) so hue identity stays true. Avoid high-saturation red text on near-black canvases (`#000`/`#09090B`), soften stark white imagery, and set `color-scheme: light dark`. |
| Muted text on tinted fills | Never place plain neutral gray text directly over a colored banner or tinted badge (looks washed out and fails contrast). | Derive secondary text on colored surfaces from the surface's hue/foreground pair (such as deep navy muted copy on pale ice-blue cards, or crisp light tint on rich emphasis fills). |
| Shadows & forced colors | Light-mode elevation shadows should come from one light angle and match the underlying hue; focus rings must survive Windows High Contrast. | Pair hue-tinted layered shadows (e.g., constant `1:2` x:y ratio) rather than muddy black blur on colored cards. Include `border: 1px solid transparent` on shadowed/pill controls and keep box-shadow focus rings backed by `outline` offsets so focus survives `forced-colors: active`. |
| Hue-locked contrast repair | Adjust foreground Lightness (`L`) and Chroma (`C`) in OKLCH with Hue (`H`) locked before changing brand hue—and recognize impossible pairs early. | If subtle foreground adjustments (`L`/`C`) cannot reach `4.5:1` without ruining the color—such as bright yellow text on white, red text on green, or mid-gray on mid-gray—change the **surface background** (e.g., convert yellow text-on-white into `#18181B` ink on `#FACC15` pill fill) instead of muddying the foreground. |

**Worked light/dark OKLCH semantic token pair:**

```css
/* Unified slate-blue neutral family + dark-mode tonal elevation & chroma modulation */
:root {
  color-scheme: light dark;
  --surface-canvas: oklch(0.985 0.004 255);
  --surface-card:   oklch(1.000 0.002 255);
  --border-subtle:  oklch(0.890 0.010 255); /* darker than BOTH canvas and card */
  --fg-default:     oklch(0.210 0.016 255); /* crisp dark ink, not harsh #000 */
  --fg-muted:       oklch(0.470 0.015 255);
  --accent-solid:   oklch(0.510 0.195 262);
  --accent-ink:     oklch(0.985 0.004 255);
  --shadow-card:    0 1px 2px oklch(0.25 0.03 255 / 0.06),
                    0 8px 20px oklch(0.25 0.03 255 / 0.06);
}

@media (prefers-color-scheme: dark) {
  :root {
    --surface-canvas: oklch(0.165 0.010 255); /* lifted off pure #000 */
    --surface-card:   oklch(0.215 0.012 255); /* stepped LIGHTER than canvas */
    --border-subtle:  oklch(0.310 0.014 255); /* lighter than BOTH canvas and card */
    --fg-default:     oklch(0.935 0.008 255); /* avoids #FFF glare on #000 */
    --fg-muted:       oklch(0.745 0.012 255);
    --accent-solid:   oklch(0.640 0.165 252); /* lifted lightness, moderated chroma, slight cyan-blue balance */
    --accent-ink:     oklch(0.160 0.010 255);
    --shadow-card:    inset 0 1px 0 oklch(1 0 0 / 0.06); /* hairline replaces dark drop shadow */
  }
}
```

## 4. Design-system and token drift checks

When a codebase declares a design source of truth (`DESIGN.md`, DTCG tokens JSON, theme CSS custom properties, Tailwind `@theme`, or component prop contracts), verify these five drift classes with exact file paths, declared values, and observed rendered values—without inventing unstated rules:

1. **Raw visual literals:** Hardcoded `#hex`, `rgb()`, `oklch()`, raw `px` radii/spacing, or bespoke `font-family` declarations in feature components where semantic tokens exist.
2. **Contract overrides and arbitrary escapes:** Utility overrides (such as `bg-[#...]`, `p-[13px]`, or internal padding/radius overrides on shared `<Button>` or `<Card>` components) that bypass documented size, tone, or variant props.
3. **Primitive-token leakage:** Page/feature code referencing raw scale primitives (for example `var(--blue-600)` or `gray-300`) instead of theme-aware semantic tokens (`var(--accent-solid)`, `var(--border-subtle)`), breaking dark mode and high-contrast switching.
4. **Role misuse and near-duplicate drift:** Using a background or border token for body copy, or introducing ad-hoc near-identical hex values when an established token sits visually within negligible perceptual distance (`Oklab ΔE <= 0.02`).
5. **Broken or stale aliases:** Missing CSS custom properties, unresolved `{token.path}` references, or deprecated variant names persisting after a shared token update.

## 5. Verified sources and scope caveats

- **Empirical papers:**
  - *Design Theater* ([arXiv:2607.22928](https://arxiv.org/abs/2607.22928), accepted AAAI/AIES): 120 vanilla HTML/CSS/JS interfaces across 5 generators showed ~25% unimplemented rationales and `<= 0.06` adherence to functional UX principles in 4/5 tools; artifact-only study without user trials or component-library prompts.
  - *Design2Code* ([arXiv:2403.03163](https://arxiv.org/abs/2403.03163), NAACL 2025): a 484-page real-world screenshot-to-code benchmark with human evaluation. In its analysis, text similarity had a negative, least-significant association with human preference while block, position, color, and overall visual similarity were positive; the authors caution that people may overlook detailed content. The hard subset also showed generation difficulty on long and complex pages. It evaluates static HTML/CSS renderings and does not test `<script>` interactivity.
  - *Generating Automatic Feedback on UI Mockups with LLMs* ([arXiv:2403.13139](https://arxiv.org/abs/2403.13139), CHI 2024): showed JSON/bounding-box false overlaps, over-flagging of active tabs and standard icons, and accuracy dropping (`52% -> 39%`) on iterative passes; evaluated text-only mobile mockups without screenshot pixels.
  - *DesignChecker* ([arXiv:2407.17681](https://arxiv.org/abs/2407.17681), UIST 2024): its tool combines HTML/CSS and OCR inspection with APCA-based text contrast checks and element-level CSS suggestions. In an eight-person study with blind and low-vision developers, participants found more visual issues than with their usual workflow. One example shows a padding suggestion introducing a new line break, so recheck nearby layout effects after repairs.
  - *ReDeFix* ([arXiv:2511.00678](https://arxiv.org/abs/2511.00678), ICSME 2025): on 43 responsive layout failures across 13 pages, the same LLM repaired 26/43 in zero-shot mode and 38/43 with retrieved Stack Overflow discussions. Five engineers judged 85% of 20 before/after screenshot pairs correct and 70% aesthetically pleasing. Results depend on the failure-localization step; some missed or mislocalized failures remained.
  - *DesignBench* ([arXiv:2506.06251](https://arxiv.org/abs/2506.06251), preprint): 900 multi-framework samples showing MLLMs under-localize repair targets without explicit selector/defect grounding; relies primarily on MLLM judging (preprint).
  - *Navas-León & Duñabeitia* ([DOI: 10.3390/bs16061041](https://doi.org/10.3390/bs16061041), *Behavioral Sciences* 2026) & *Vecino et al.* ([PMCID: PMC9680897](https://pmc.ncbi.nlm.nih.gov/articles/PMC9680897/), *PeerJ CS* 2022, abstract verified): in a study of 24 young adults, a combined Easy-to-Read format (font, alignment, spacing, contrast, and pictograms) had higher comprehension than a deliberately hard-to-read format and shorter fixations/larger saccades than the comparison formats. The study cannot isolate which adaptation caused the differences and does not establish a universal typography recipe. Vecino et al. (`N=246`) found no reading-speed or usability difference between serif and sans-serif faces within the tested family.
  - *Piepenbrock et al.* ([PMID: 25141597](https://pubmed.ncbi.nlm.nih.gov/25141597/), *Human Factors* 2014 & companion abstract verified), *Fan et al.* ([DOI: 10.3390/s24113516](https://doi.org/10.3390/s24113516), *Sensors* 2024), *Kim et al.* ([DOI: 10.1371/journal.pone.0339392](https://doi.org/10.1371/journal.pone.0339392), *PLOS ONE* 2026), & *Lalitha A R* ([arXiv:2512.05067](https://arxiv.org/abs/2512.05067), preprint): cover small-character positive-polarity proofreading results; one negative-polarity text-color experiment whose HSB-matched hues still had different measured luminance; dark-mode logo adjustment patterns in lightness/chroma with some red/blue hue shifts; and one hue-preserving OKLCH contrast optimizer that succeeded on 77.22% of its generated pairs and had 0% success in several synthetic edge-case categories. These context-specific results inform checks; they are not universal theme or color prescriptions.
- **Design systems, web standards, and practitioner craft:**
  - Platform and system foundations: [Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography), [IBM Carbon Typography](https://www.carbondesignsystem.com/building-blocks/foundations/typography) & [Color](https://www.carbondesignsystem.com/building-blocks/foundations/color), [Adobe Spectrum Typography](https://spectrum.adobe.com/foundations/typography/typography-system) & [Colors](https://spectrum.adobe.com/foundations/color/colors), [GitHub Primer Typography](https://primer.style/product/getting-started/foundations/typography/) & [Color Usage](https://primer.style/product/getting-started/foundations/color-usage/), [Radix Colors Scale](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale), [Stripe Accessible Color Systems](https://stripe.com/blog/accessible-color-systems), [W3C WCAG 2.2 Contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), and [APCA](https://apcacontrast.com/) (note: APCA is a draft candidate model with its own license terms; reference thresholds conceptually while checking WCAG 2.2 AA for compliance).
  - Practitioner engineering and typography: [Practical Typography](https://practicaltypography.com/summary-of-key-rules.html), [Utopia Clamp](https://utopia.fyi/blog/clamp/), [Modern Fluid Typography Using CSS Clamp](https://www.smashingmagazine.com/2022/01/modern-fluid-typography-css-clamp/), [Responsive Type and Zoom](https://adrianroselli.com/2019/12/responsive-type-and-zoom.html), [16px iOS Form Zoom](https://css-tricks.com/16px-or-larger-text-prevents-ios-form-zoom/), [OKLCH in CSS](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl), [Designing Shadows](https://www.joshwcomeau.com/css/designing-shadows/), [Squint Test](https://www.learnui.design/blog/squint-test-ui-design-case-study.html), [Font Sizes Guide](https://www.learnui.design/blog/ultimate-guide-font-sizes-ui-design.html), [Safe Visual Rules](https://anthonyhobday.com/sideprojects/saferules/), [Never Use Black](https://ianstormtaylor.com/design-tip-never-use-black/), [NN/g 60-30-10 Color](https://www.nngroup.com/articles/color-enhance-design/), [NN/g Design Critiques](https://www.nngroup.com/articles/design-critiques/), [NN/g Dark Mode](https://www.nngroup.com/articles/dark-mode/), [Linear Output vs Design](https://linear.app/now/output-isn-t-design), [Linear UI Redesign](https://linear.app/now/how-we-redesigned-the-linear-ui), and [Interaction Design](https://rauno.me/craft/interaction-design).
  - Open-source audit & linter architecture ideas synthesized in original MIT prose: [Impeccable](https://impeccable.style/slop/), [Hallmark](https://github.com/Nutlope/hallmark), [unslop-ui](https://github.com/felipebasurto/unslop-ui), [jakubkrehel/skills](https://github.com/jakubkrehel/skills), [`@shadcn/lint`](https://github.com/shadcn-ui/lint), [slop-detect](https://github.com/ravidsrk/slop-detect), and [utopia-core](https://github.com/trys/utopia-core).
