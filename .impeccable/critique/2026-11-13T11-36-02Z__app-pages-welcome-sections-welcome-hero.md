---
target: hero de la home (welcome-hero)
total_score: 20
max_score: 28
na_heuristics: 5,7,10
p0_count: 0
p1_count: 3
target_identity: "file:app/pages/welcome/sections/welcome-hero"
timestamp: 2026-11-13T11-36-02Z
slug: app-pages-welcome-sections-welcome-hero
---
⚠️ DEGRADED: single-context (sub-agents are only spawned on the user's explicit request in this session). Assessment A (design review: source + live page, Chrome via the in-app browser at 1440×900 and Playwright/Chrome at 390, 768, 1024, 1280, 1440, 1920, 2560; hover, popover, focus, scroll morph, reduced motion) was finished before Assessment B (detector CLI + browser overlay) was read. Not covered: Safari/WebKit, Firefox, a physical touch device, Lighthouse.

## Design Health Score (hero only)

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Renderer + fps readout, gold rings, `aria-expanded`; lit spec groups are hover-only and uncued |
| 2 | Match System / Real World | 3 | Native to peers; decoration is aria-hidden |
| 3 | User Control and Freedom | 3 | Escape closes the popover, tabs toggle off, reduced motion is truly still |
| 4 | Consistency and Standards | 3 | Two arrows from two fonts (`⤘` system fallback, `→` Doto); CTA hover turns cold gray; glow on a paper label |
| 5 | Error Prevention | n/a | No input in the hero |
| 6 | Recognition Rather Than Recall | 2 | The three file tabs read as labels, not controls |
| 7 | Flexibility and Efficiency | n/a | Experience surface |
| 8 | Aesthetic and Minimalist Design | 3 | Main content clear; glow softens every text; the laptop is the dimmest element |
| 9 | Error Recovery | 3 | WebGPU → WebGL → CSS, no-JS anchor for the CTA; `⤘` has no fallback plan |
| 10 | Help and Documentation | n/a | Experience surface |
| **Total** | | **20/28** | **Good (71%)** |

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | One h1, named controls, gold rings; spec tabs are 39px tall and shown on touch devices ≥1280px |
| 2 | Performance | 3 | Not re-measured; 4–5 layer text shadows (up to 82px) on h1, lead, link, CTA |
| 3 | Responsive | 3 | Headline wraps to 4 lines at ≥1920px (12px short) and at 1024–1279px; mobile shows swatches before the laptop |
| 4 | Theming | 3 | Tokens throughout; two 2px radii and one 0.5rem size off the scale |
| 5 | Implementation Integrity | 4 | Detector CLI: 0 anti-patterns, 4 advisories |
| **Total** | | **16/20** | **Good** |

## Design Specificity Verdict

Authored for this product: the spec layer prints values measured from the live elements, the entry file names are the real ones, the palette swatches are the real tokens. No other portfolio could reuse it unchanged. What keeps it short of premium is finish, not concept.

Deterministic scan: CLI 0 anti-patterns, 4 advisories (2px radius in `contact-hover-card.css.ts:164` and `spec-swatches.css.ts:78`, 0.5rem in `spec-header.css.ts:167`, a 16px test fixture = false positive). Browser overlay in the hero: glowing-shadow ×10 (h1, lead, link, CTA: agrees with issue 1), oversized-headline ×1 and blinking-cursor ×1 (documented), ai-color-palette ×37 (mint cells of the aria-hidden laptop screen: documented palette, false positive), cream-palette ×1 (documented).

## What's Working

- The spec layer is proof, not decoration: values follow the tokens.
- Robustness: entrance starts from a visible state, no-JS anchor, reduced motion shows everything still, three renderer fallbacks.
- One alignment system: text and laptop sit on the page column, the scroll morph lands flush.

## Priority Issues

1. **[P1] Glow on every text reads as blur.** h1, lead, link and CTA label carry 4–5 shadow layers; the 7px and 10px layers soften letter edges at 1×, the lead (24px) is fuzzy, and the CTA's ink label has a yellow halo on its paper fill. Fix: h1 keeps only the 42px/82px ambient layers; lead and link none (link: 1px underline, 0.18em offset); CTA label no text-shadow, box glow kept. `welcome-hero-section-content.css.ts:111, 237, 300`, `welcome-hero.css.ts:103`. Command: /impeccable quieter.
2. **[P1] The laptop is the dimmest element.** Lid faces at 0.5 opacity, screen content at 36–50 %, deck near-black, behind it a 76 % mint halo: the object is darker than its own halo. The resting marching-ants box sits on the lid's edge and reads as a serrated edge. Fix: emissive screen (~0.8), 1px rim highlights on lid top and deck front, light spill from the hinge on the deck, contact shadow under the base, halo down to ~35 %, ants box hidden at rest. Command: /impeccable polish.
3. **[P1] The 3-line headline breaks at ≥1920px and 1024–1279px.** At 1920/2560: 120px, line 3 needs 1196px, column is 1184px → 4 lines (687, 929, 700, 477). At 1024: 96px in 800px → 4 lines. Fix: 5rem at lg, 6rem from xl, 7.375rem at 2k (line 3 = 9.97em). Command: /impeccable typeset.
4. **[P2] The panel's bottom edge is unresolved.** Swatches end 8px from the frame, the laptop 24px; 210px of empty panel above them at 1440. Fix: same bottom inset as the laptop (`spec-swatches.css.ts:47`). Command: /impeccable layout.
5. **[P2] CTA details.** `⤘` is not in Doto (same 21.9px advance in the Doto, system-ui and monospace stacks): system fallback, platform-dependent → draw it in SVG. Hover fill goes from warm paper to neutral gray → use lit paper stock. Open popover: the CTA spec note shows through the 3px blur → hide the note while open. Command: /impeccable polish.
6. **[P2] Mobile order.** At 390px the swatches take 115px of 9px text between the Labs link and the laptop; the hero is 915px tall, the laptop mostly below the fold. The lead's bracket sits 1px from the frame edge. Fix: names only in one row (or under the laptop), bracket hidden below md. Command: /impeccable adapt.

## Persona Red Flags

- Peer on a ≥1920px monitor: 4-line headline; at 1× the glow softness and 10px notes at 35 %.
- Recruiter on a phone: first screen is text, CTA and oklch values; the laptop arrives after a scroll.
- Keyboard user: nothing blocking; order nav → Lonestone → CTA → Labs → tabs.

## Minor Observations

- `I'm` uses a straight apostrophe.
- Leading 0.8: the `g` of "engineer" touches "creative" → 0.84.
- A real italic exists at `"ital" 900` with `font-style: normal` in Chromium (advance 365.3 → 366.2px); WebKit and Firefox unverified.
- Spec tabs: gate on `(pointer: fine)` or make the strip 44px.

## Questions to Consider

- The hero's primary action is contact, while success is "peers explore the Labs": should the Labs route weigh more than a text link?
- The fps readout prints whatever the device manages: is a low number on a weak machine acceptable?
