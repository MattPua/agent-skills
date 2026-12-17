---
name: a11y
description: "Check and fix accessibility in a UI: keyboard use, focus, screen-reader names, contrast, color-only meaning, reduced motion, zoom. Use when building or reviewing a screen, dialog, form or custom control, or when asked for an accessibility or a11y pass. For layout and wording use design-ui."
metadata:
  author: mattpua
  version: "1.0.0"
---

# a11y

Some people using this screen can't see it, can't use a mouse, or zoom to 200%. Prove it works for them with the real app, not by reading the JSX.

The project's component library comes first: a library dialog, menu or select already handles focus and roles. Most failures live in custom controls built from `div`s.

## Rules

### Keyboard

- Every action works with the keyboard alone: Tab reaches it, Enter or Space runs it, in a visual order.
- Use real elements: `button` for actions, `a` for navigation, `label` tied to each input. A clickable `div` needs a role, `tabIndex` and key handlers, so prefer the element.
- Esc closes dialogs, popovers and menus. Arrow keys move inside menus, tabs, listboxes and grids.
- No keyboard trap, except inside an open modal.

### Focus

- Focus is always visible (`:focus-visible`), never removed without a replacement.
- A dialog moves focus inside on open, traps it while open, and returns it to the trigger on close.
- After a delete, route change or inline load, focus lands somewhere sensible, not on `body`.

### Names and announcements

- Every control has an accessible name that matches its visible label. Icon-only controls use `aria-label`.
- Images that carry meaning have alt text; decorative ones have `alt=""`.
- Errors are tied to their field (`aria-describedby`, `aria-invalid`) and say how to fix it.
- Status changes that appear without a focus move (toasts, "saved", results counts) use a live region.
- One `h1` per page, headings in order, landmarks (`main`, `nav`) present.

### Seeing it

- Text contrast is at least 4.5:1 (3:1 for large text, icons and control borders), in light and dark mode.
- Color is never the only signal: errors, status and chart series also differ by text, icon or shape.
- At 200% zoom and 320px width nothing is clipped and nothing scrolls sideways except data tables.
- Motion respects `prefers-reduced-motion`. For motion details use the `review-animations` skill.
- Touch targets are at least 24px, 44px for primary controls on phones.

## Check

1. Tab through the whole flow with no mouse: note every unreachable control, invisible focus and wrong order.
2. Open and close each dialog and menu by keyboard; confirm focus returns.
3. Read the accessibility tree (browser snapshot or devtools) for unnamed controls and wrong roles.
4. Run an automated audit (Lighthouse accessibility or axe) and fix every real finding.
5. Check contrast in both themes, 200% zoom, and reduced motion.

**Done when:** each step passes, or you name the step you couldn't run.

## Review mode

Asked to review, or run as a specialist: run the checks on the changed screens, edit nothing, and report one row per problem: where, who is blocked and how, fix.
