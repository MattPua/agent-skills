---
name: animate
description: "Build or review UI motion. Use when adding, changing or reviewing transitions, keyframes, springs or gestures. Covers whether to animate at all, easing, duration, origin, interruption, exit and reduced motion."
metadata:
  author: mattpua
  version: "2.0.0"
---

# animate

Build motion that survives a strict craft review — or review existing motion against the same bar (derived from Emil Kowalski's design engineering standards).

The project's design doc, motion tokens and component library come first. Motion a library ships by default (shadcn, Radix, `cmdk`) is not a finding; motion the diff adds or overrides is.

Full curves, budgets, gesture physics, and edge rules: [references/standards.md](references/standards.md). Ready-to-adapt implementations (button press, popover, tooltip, modal, drawer, toast, accordion, stagger, hold-to-confirm, tab indicator, scroll reveal, drag-to-dismiss): [references/recipes.md](references/recipes.md).

## Build sequence (run in order)

Make the call, state the reasoning in one line, write the code. Never offer motion options as a menu.

1. **Should this animate at all?**
   - **100+/day or keyboard-initiated** (shortcuts, command palette toggle) → **No animation. Ever.** Stop and ship an instant state change.
   - **Tens/day** (hover, list navigation) → near-imperceptible or nothing.
   - **Occasional** (modals, drawers, toasts) → standard animation.
   - **Rare / first-time** (onboarding, celebration) → delight budget lives here.
2. **Name the purpose** in one of six words: *feedback*, *spatial consistency*, *state indication*, *preventing a jarring change*, *explanation* (marketing/onboarding only), or *delight* (rare tier only). Can't name it, or it moves data the user is reading → don't animate.
3. **Pick the cheapest tool** — CSS transition (hover/press/state toggle) → CSS `@starting-style` (mount entry) → CSS animation on `transform`/`opacity` (compositor-smooth under load) → WAAPI (`element.animate()`) → Motion (`motion.dev`, only for springs, layout, exit, gestures). Reuse the project's existing tokens and component primitives.
4. **Pick GPU-safe properties & physicality** — `transform` and `opacity` only (`clip-path` and measured-height accordions are the only exceptions). Never `scale(0)` — start from `scale(0.9–0.97)` + `opacity: 0`. Anchor popovers/menus/tooltips to their trigger (`transform-origin` set to the variable the library exposes: `--transform-origin` in Base UI, `--radix-popover-content-transform-origin` and its siblings in Radix); modals stay `center`. Set `transform` directly on the element, never via a CSS variable on a parent.
5. **Easing & duration (or spring)** — Read [references/standards.md](references/standards.md) (and [references/recipes.md](references/recipes.md) when matching a standard component). Never `ease-in` on UI; use codebase tokens or strong custom curves (`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`). Keep UI motion **under 300ms** (modals/drawers 200–500ms; Sonner-style toasts 400ms `ease`). Use springs (`{ type: "spring", duration: 0.5, bounce: 0.2 }`, bounce 0.1–0.3 only for drag/playful UI) for interruptible gestures.
6. **Interruption & exit** — CSS transitions (not keyframes) for anything triggered rapidly so it retargets mid-flight. Exit along the entry path. Asymmetric timing on deliberate holds (slow press, snappy release).
7. **Accessibility & pointer gating** — Ship `@media (prefers-reduced-motion: reduce)` (keep opacity/color comprehension cues, drop transform movement) and `@media (hover: hover) and (pointer: fine)` on `:hover` motion in the same change, never as a follow-up.

**Build output:** write the code, then state frequency tier + purpose (or why motion was rejected), tool/properties/curve/duration, and any device/slow-mo feel check needed.

## Never ship (automatic Block in review)

| Violation | Instead |
| --- | --- |
| Animation on a keyboard shortcut, command palette, or 100+/day action | Delete the animation |
| `transition: all` | Name exact properties |
| `scale(0)` or pure-fade popover entrance with no transform (outside reduced-motion) | `scale(0.95)` + `opacity: 0` |
| `ease-in` on UI, or weak built-in CSS easing on deliberate motion (toast `ease` excepted) | Strong custom `--ease-out` curve |
| UI duration > 300ms with no stated reason (modals/drawers/sheets/toasts excepted) | 125–250ms per element table |
| `transform-origin: center` on a trigger-anchored popover/dropdown/tooltip | The library's origin variable (step 4) |
| Keyframes on toasts, toggles, or rapidly re-triggered elements | CSS transitions or springs |
| Animating `width`/`height`/`margin`/`padding`/`top`/`left` (measured accordion excepted) | `transform` / `opacity` / `clip-path` |
| Driving child transforms from a parent CSS variable, or pre-14.2 Motion `x`/`y`/`scale` under load | Direct `transform` on the element; Motion 14.2+ or full transform string |
| Missing `prefers-reduced-motion` handling on movement, or ungated `:hover` motion | Gentler reduced-motion variant + `@media (hover: hover) and (pointer: fine)` |
| Symmetric timing on a press-and-release / hold interaction, or everything-at-once group entrance | Asymmetric timing; 30–80ms non-uniform stagger |

## Review mode

Asked to review motion, or run as a `critique-me` specialist: default to flagging — approval is earned.

1. Read [references/standards.md](references/standards.md) first and pull every recommended curve, duration, or spring value from it.
2. Measure every animation in the diff against the Build sequence, the 9 standards in `references/standards.md` (justified frequency, responsive easing, sub-300ms, origin/physicality, interruptibility, GPU-only properties, accessibility, asymmetric enter/exit, cohesion), and the Never-ship table above.
3. Prefer fixes in this order: **1. Delete** → **2. Reduce** → **3. Fix easing** → **4. Fix origin/physicality** → **5. Make interruptible** → **6. Move to GPU** → **7. Asymmetric timing** → **8. Polish (blur crossfade / stagger / `@starting-style`)** → **9. Reduced-motion & hover gating**.
4. Edit nothing. Report:
   - **Findings table:** `| Before | After | Why |` citing `file:line` and exact values from `references/standards.md`.
   - **Verdict:** commentary grouped by impact, ending in **Block** (any feel-breaking regression, high-frequency/keyboard animation, `scale(0)`/`ease-in` on UI, or non-GPU animation with a clear GPU fix) or **Approve**.
