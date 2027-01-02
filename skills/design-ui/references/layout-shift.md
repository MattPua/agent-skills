# Layout Stability (CLS & Post-Interaction Shift) Reference

Content must not move unless the user just asked it to move. Every fix makes the final size known before the content arrives — never hide, fade, or delay a page to mask a jump (a fade on moving content is just a slower jump).

## Load-time shifts

| What moves | Cause | Fix |
| --- | --- | --- |
| Content below an image, video, avatar, or inline SVG jumps on load | Missing intrinsic size | `width` and `height` attributes (or `aspect-ratio`) on `<img>`, `<video>`, `<iframe>`, and `<svg>`; size avatar wrappers so initials/fallback match the loaded box |
| Whole page text reflows slightly after first paint | Web font swaps over mismatched fallback | Metric-matched fallback `@font-face` (`size-adjust`, `ascent-override`, `descent-override`; `next/font` / `fontaine` / Capsize) + preload above-the-fold font |
| List collapses to a tiny spinner, then pops open (on load or filter/sort/page) | Fallback smaller than content, or data cleared on refetch | Skeleton matching full `line-height` and row padding (`<Row loading />`), and `keepPreviousData` (`placeholderData: keepPreviousData`) while refetching |
| Conditional banner/count ("3 pending invites", upsell, header count) pushes content down | Block inserted into flow after fetch | Render on the server, reserve its slot, or place where growth pushes nothing (end of row/page or fixed overlay) |
| Table columns reflow when rows load or sort changes | Auto table layout | `table-layout: fixed` with explicit column widths + `tabular-nums` |
| Header/sidebar/theme flashes from logged-out or light default to real state | Auth, sidebar collapse, or theme read only on client (`if (!mounted) return null`) | Resolve session/cookie on server; blocking `<head>` script for `data-theme`; CSS media queries (never JS `useMediaQuery`) for layout |
| Mobile full-height view resizes while scrolling, or `100vw` shifts sideways | `dvh`/`vh` tracks collapsing browser chrome; `100vw` includes scrollbar | `svh` for stable layout heights (`dvh` only for full-screen overlays); `width: 100%` instead of `100vw` |

## Post-interaction shifts (the ones that cause mis-taps)

Check every one of these on interactive screens:

1. **Form errors pushing Submit down** → reserve one line under inputs or summarize above without shifting the button target while the user clicks.
2. **Button resizing when label or spinner changes** (`Save` → `Saving…`, `Copy` → `Copied!`) → stack labels in one `inline-grid` cell (`grid-area: 1 / 1`, inactive `visibility: hidden`) or overlay the spinner over hidden text so width stays fixed.
3. **Counters, timers, and prices nudging neighbors** (`9` → `10`, live digits) → `font-variant-numeric: tabular-nums` + `min-width` in `ch` or right-aligned placement.
4. **Hover/active state nudging 1–2px or reflowing text** → transparent resting border instead of adding border on hover; hidden `font-weight: 600` pseudo-element (`height: 0; visibility: hidden`) when tabs bold on select.
5. **Scrollbar appearance or dialog scroll-lock shifting page ~15px** → `scrollbar-gutter: stable` on `html` (or matching `padding-right` on fixed headers too); test with macOS scrollbars set to *Always*.
6. **Toasts, "Saved!" notices, or update bars pushing flow** → fixed-position overlays, never inserted into document flow above what the user is reading.
7. **Layout-property animations moving neighbors** → animate `transform` and `opacity` (see `animate` skill), never `width`/`height`/`margin`/`top` unless neighbors are meant to move (accordion).
