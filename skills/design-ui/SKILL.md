---
name: design-ui
description: "Design, build or review a UI: layout, controls, wording, forms, phone and desktop, charts, worst-case data states, and layout shift. Use when adding or changing a screen or component, stress-testing overflow/empty/loading states, fixing jumpy loads or interactions, or redesigning. For motion use animate; for keyboard and screen readers use a11y."
metadata:
  author: mattpua
  version: "2.0.0"
---

# design-ui

The person using this screen has never seen it and doesn't know how the product works. Build for them.

The project's design doc and UI rules come first; this skill fills what they don't cover.

## Before building

1. **Open the closest existing screen.** Match its header, controls, layout, empty state and icon states. A visible difference between siblings needs a reason you can name.
2. **State the screen's job** in one sentence: who is here and the one thing they came to do. That thing is on the first screen and is the loudest.
3. **A real design choice** (several layouts that would each work) → *if installed*, Call the Skill tool with `"prototype"`; otherwise build two or three to compare and let the user pick. A redesign changes structure and usefulness; bigger type and new colors are a restyle.

## Rules

### Words

- A label says what happens to the person, in their words. A toggle or setting says its consequence.
- Every word earns its place: no eyebrow labels, taglines, or descriptions that repeat the title or control.
- No initials, symbols or internal terms the reader has to decode.
- Claims about how the system behaves come from the code.
- An error says what happened and what to do next, in plain words: no raw codes or stack text. For longer copy, Call the Skill tool with `"unslop"`, *if installed*.
- Numbers, dates and plurals follow the locale (`Intl.NumberFormat`, `Intl.PluralRules`): "1 member", "1,284 members".

### Placement and hierarchy

- Jakob's law: controls sit where other apps and the rest of the product put them.
- Gestalt proximity: a control sits next to what it changes; related things group, unrelated ones separate.
- Fitts's law: frequent and primary targets are big and close.
- Overlay ladder: tooltip → popover → toast → drawer → modal; pick the lightest that works. No toast for a minor confirmation.
- Every screen shows where you are and how to get out.
- An icon, badge or line that repeats the words beside it, or reads the same on every row, goes. One thing is loudest; progressive disclosure keeps detail on demand.

### Controls, feedback, and forms

- Clickable things look clickable and have hover and pressed states; other things don't. A row with a hover is clickable as a whole; anything hover reveals also works on tap.
- Icon-only controls have a tooltip and an accessible name. Icons go on all of a group or none.
- One primary action per view; destructive actions use the destructive style and confirm only when hard to undo (otherwise act + undo).
- Tap targets are at least 44px on phones; text inputs at least 16px on phones (no iOS zoom); Esc closes overlays; Enter submits single-field forms.
- Under ~400ms no spinner; longer shows progress in reserved space. An optimistic update that fails rolls back visibly and says why. Disabled controls say why. Save stays on screen in long forms.

### Phone, desktop, and charts

- Phone width first (one column, full-width controls, no stacked indents); desktop uses its width (list beside map/detail) instead of stretching phone rows.
- Pick the chart for the question asked; reuse existing app glyphs/colors; check with sparse realistic data, not only full demo data.

### Worst-case data and states

Demo data hides overflow. Check every rendered field against schema/DB limits and [references/worst-case-data.md](references/worst-case-data.md):

- Every view handles 0, 1 and 1,000+ items, missing optional fields, long unbreakable strings and failed images on purpose.
- When asked to stress-test a component, wire a dev-only fixture toggle (`?data=worst` covering Demo / Worst case / Empty / One / Huge) at the data boundary and fix what breaks.

### Layout stability (no unasked movement)

Nothing moves unless the user just moved it. Check load and interaction shifts against [references/layout-shift.md](references/layout-shift.md):

- On load: images, fonts, skeletons and late banners have their final size reserved.
- After a click: changing labels, errors, counters, toasts and scrollbars don't move the control the user is aiming at.

## Before showing it

Screenshot the real screen at phone (320–390px) and desktop width, plus hover, open, loading, empty, error, and long-data states (signed out and dark mode where they exist). Fix, then look again:

1. Would a first-time user know what each control does?
2. Does worst-case data clip, squish an avatar/badge, push a trailing action off-row, or break at 200% zoom?
3. Does anything shift during cold load, refetch, error display, or label change?
4. Does it match its closest sibling screen, and can any line, icon or block be deleted?

Then, when installed and applicable: new controls, dialogs or forms → Call the Skill tool with `"a11y"`. Motion → Call the Skill tool with `"animate"`.

**Done when:** every question passes on the real screenshots, or you name the state you couldn't capture.

## Review mode

Asked to review, or run as a `critique-me` specialist: read [references/worst-case-data.md](references/worst-case-data.md) and [references/layout-shift.md](references/layout-shift.md), check the changed screens against the rules above, the four questions, and the project's design tokens / spacing scale, edit nothing, and report one row per problem: where (`file:line`), what the person experiences (including the worst-case value or shift trigger), and the fix.
